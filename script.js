const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

// Small, low-contrast pixel stars keep the page alive without needing image assets.
const canvas = $('#starfield');
const ctx = canvas.getContext('2d');
let stars = [];
function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio; canvas.height = innerHeight * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.floor(innerWidth / 13) }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, size: Math.random() > .9 ? 2 : 1, alpha: .12 + Math.random() * .22 }));
}
function drawStars() { ctx.clearRect(0, 0, innerWidth, innerHeight); stars.forEach(s => { ctx.fillStyle = `rgba(111,72,216,${s.alpha})`; ctx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size); }); requestAnimationFrame(drawStars); }
resizeStars(); drawStars(); addEventListener('resize', resizeStars);

const subjectOrder = ['history', 'art', 'science', 'math', 'tech', 'language'];
const subjectNames = {
  history: 'History + Teamwork', art: 'Art + Design', science: 'Science',
  math: 'Math', tech: 'Engineering + Tech', language: 'Reading + Writing'
};
function completedSubjects() {
  try { return JSON.parse(localStorage.getItem('spaceSubjectProgress') || '[]'); }
  catch { return []; }
}
const completionCountKey = 'spaceSubjectCompletionCounts';
const rewardKey = 'spaceCourseRewards';
function completionCounts() {
  let counts = {};
  try { counts = JSON.parse(localStorage.getItem(completionCountKey) || '{}'); } catch { counts = {}; }
  completedSubjects().forEach(subject => { if (!Number.isFinite(counts[subject]) || counts[subject] < 1) counts[subject] = 1; });
  return counts;
}
function renderCourseRewards() {
  const panel = $('#course-rewards');
  if (!panel) return;
  const counts = completionCounts();
  const fullCourses = Math.min(...subjectOrder.map(subject => Number(counts[subject] || 0)));
  const rewards = { mission: fullCourses >= 1, mastery: fullCourses >= 10 };
  try {
    localStorage.setItem(completionCountKey, JSON.stringify(counts));
    localStorage.setItem(rewardKey, JSON.stringify(rewards));
  } catch {}
  const runCount = $('#course-run-count');
  if (runCount) runCount.textContent = `${Math.max(0, fullCourses)} OF 10 FULL COURSES`;
  const missionProgress = $('[data-reward-progress="mission"]');
  const masteryProgress = $('[data-reward-progress="mastery"]');
  if (missionProgress) missionProgress.textContent = rewards.mission ? 'UNLOCKED' : 'COMPLETE ALL 6 SUBJECTS';
  if (masteryProgress) masteryProgress.textContent = rewards.mastery ? 'UNLOCKED' : `${Math.max(0, fullCourses)}/10 FULL COURSES`;
  $$('[data-reward]').forEach(badge => {
    const unlocked = Boolean(rewards[badge.dataset.reward]);
    badge.classList.toggle('unlocked', unlocked);
    badge.setAttribute('aria-label', `${badge.querySelector('b')?.textContent || 'Course badge'}: ${unlocked ? 'unlocked' : 'locked'}`);
  });
}
function subjectIsUnlocked(subject, progress = completedSubjects()) {
  const position = subjectOrder.indexOf(subject);
  return position <= 0 || subjectOrder.slice(0, position).every(previous => progress.includes(previous));
}
let carouselRotation = 0;
let carouselReady = false;
function renderPlanetCarousel() {
  const carousel = $('#planet-carousel');
  if (!carousel) return;
  const planets = $$('.subject-planet', carousel);
  const step = 360 / planets.length;
  const progress = completedSubjects();
  const nextIndex = subjectOrder.findIndex(subject => !progress.includes(subject));
  if (!carouselReady) {
    carouselRotation = -(nextIndex < 0 ? 0 : nextIndex) * step;
    carouselReady = true;
  }
  planets.forEach((planet, index) => {
    const radians = ((index * step + carouselRotation) * Math.PI) / 180;
    const x = Math.sin(radians) * 285;
    const depth = Math.cos(radians);
    const y = depth * 68;
    const scale = .68 + ((depth + 1) / 2) * .34;
    const opacity = .32 + ((depth + 1) / 2) * .68;
    planet.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${depth * 190}px) scale(${scale})`;
    planet.style.opacity = opacity.toFixed(2);
    planet.style.zIndex = String(Math.round((depth + 1) * 100));
  });
}
function refreshSubjectLinks() {
  const progress = completedSubjects();
  const finishedCount = subjectOrder.filter(subject => progress.includes(subject)).length;
  const count = $('#journey-count');
  const fill = $('#journey-fill');
  const nextLink = $('#next-subject-link');
  const certificate = $('#completion-certificate');
  if (count) count.textContent = `${finishedCount} OF 6 SUBJECTS COMPLETE`;
  if (fill) fill.style.width = `${(finishedCount / subjectOrder.length) * 100}%`;
  const nextSubject = subjectOrder.find(subject => !progress.includes(subject));
  if (nextLink && nextSubject) {
    nextLink.href = `${nextSubject}.html`;
    nextLink.textContent = `CONTINUE WITH ${subjectNames[nextSubject].toUpperCase()} →`;
    nextLink.hidden = false;
  } else if (nextLink) {
    nextLink.hidden = true;
  }
  if (certificate) certificate.hidden = finishedCount !== subjectOrder.length;
  renderCourseRewards();
  $$('[data-subject]').forEach(link => {
    const subject = link.dataset.subject;
    const unlocked = subjectIsUnlocked(subject, progress);
    const card = link.closest('.subject-card');
    link.classList.toggle('locked', !unlocked);
    link.setAttribute('aria-disabled', String(!unlocked));
    link.setAttribute('title', unlocked ? `Open ${subjectNames[subject]}` : `Complete the previous subject to unlock ${subjectNames[subject]}`);
    if (card) card.classList.toggle('complete', progress.includes(subject));
  });
  const message = $('.subject-message');
  if (message && finishedCount === subjectOrder.length) message.textContent = 'All six subject activities are finished. Your mission is complete.';
  else if (message && finishedCount > 0 && nextSubject) message.textContent = `${subjectNames[nextSubject]} is ready when you are.`;
  renderPlanetCarousel();
}
refreshSubjectLinks();
$$('[data-subject]').forEach(link => link.addEventListener('click', event => {
  if (subjectIsUnlocked(link.dataset.subject)) return;
  event.preventDefault();
  const position = subjectOrder.indexOf(link.dataset.subject);
  const required = subjectNames[subjectOrder[position - 1]];
  const message = $('.subject-message');
  if (message) message.textContent = `${subjectNames[link.dataset.subject]} becomes available after ${required} is complete.`;
}));
const planetCarousel = $('#planet-carousel');
if (planetCarousel) {
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startRotation = 0;
  let suppressClick = false;
  planetCarousel.addEventListener('pointerdown', event => {
    if (event.target.closest('a.subject-planet')) return;
    dragging = true; moved = false; startX = event.clientX; startRotation = carouselRotation;
    planetCarousel.classList.add('dragging');
    planetCarousel.setPointerCapture?.(event.pointerId);
  });
  planetCarousel.addEventListener('pointermove', event => {
    if (!dragging) return;
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 6) moved = true;
    carouselRotation = startRotation + distance * .32;
    renderPlanetCarousel();
  });
  const stopDragging = () => {
    if (!dragging) return;
    dragging = false; planetCarousel.classList.remove('dragging');
    if (moved) {
      const step = 360 / $$('.subject-planet', planetCarousel).length;
      carouselRotation = Math.round(carouselRotation / step) * step;
      renderPlanetCarousel();
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 400);
    }
  };
  planetCarousel.addEventListener('pointerup', stopDragging);
  planetCarousel.addEventListener('pointercancel', stopDragging);
  planetCarousel.addEventListener('click', event => {
    const planetLink = event.target.closest('a.subject-planet');
    if (!planetLink) return;
    if (suppressClick) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (!subjectIsUnlocked(planetLink.dataset.subject)) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    window.location.assign(planetLink.getAttribute('href'));
  }, true);
}
$$('.subject-card').forEach(card => {
  const link = $('.card-link', card);
  if (!link) return;
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'link');
  card.addEventListener('click', event => {
    if (event.target.closest('a')) return;
    link.click();
  });
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); link.click(); }
  });
});

