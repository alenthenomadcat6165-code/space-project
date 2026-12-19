const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const result = $('#challenge-result');
function say(message) { if (result) result.textContent = message; }
const footerFacts = {
  history: 'History fact: mission records help later teams improve their plans.',
  art: 'Design fact: color and shape can make equipment easier to recognize and use.',
  science: 'Science fact: rocket thrust comes from gases moving out of an engine.',
  math: 'Math fact: a small change in angle can change a spacecraft’s path.',
  tech: 'Technology fact: spacecraft computers follow carefully ordered instructions.',
  language: 'Writing fact: clear observation logs let another team understand a discovery.'
};
const subjectOrder = ['history', 'art', 'science', 'math', 'tech', 'language'];
const subjectNames = { history: 'History + Teamwork', art: 'Art + Design', science: 'Science', math: 'Math', tech: 'Engineering + Tech', language: 'Reading + Writing' };
const currentSubject = document.body.dataset.activity;
const footerFact = document.querySelector('.footer > span');
if (footerFact) footerFact.textContent = footerFacts[currentSubject];
if (currentSubject === 'history') {
  const challengeSection = document.querySelector('.challenge');
  if (challengeSection) {
    const videoSection = document.createElement('section');
    videoSection.className = 'lesson-video';
    const watchUrl = 'https://www.youtube.com/watch?v=8ivsZdIP4XE&t=13s';
    const player = location.protocol === 'file:'
      ? `<a class="video-fallback" href="${watchUrl}" target="_blank" rel="noopener">Open the history video on YouTube <span>↗</span></a>`
      : `<iframe src="https://www.youtube-nocookie.com/embed/8ivsZdIP4XE?start=13&rel=0&origin=${encodeURIComponent(location.origin)}" title="History and teamwork in space exploration" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
    videoSection.innerHTML = `<p class="eyebrow">HISTORY VIDEO</p><h2>Learning from earlier missions</h2><div class="video-frame">${player}</div>`;
    challengeSection.before(videoSection);
  }
}
const learnGrid = document.querySelector('.learn-grid');
if (learnGrid) {
  const stepBar = document.createElement('div');
  stepBar.className = 'lesson-steps';
  stepBar.innerHTML = '<span class="lesson-step active"><b>1</b><em>Learn the idea</em></span><span class="lesson-step"><b>2</b><em>Connect it to space</em></span><span class="lesson-step"><b>3</b><em>Try the activity</em></span>';
  learnGrid.before(stepBar);
}
function progress() { try { return JSON.parse(localStorage.getItem('spaceSubjectProgress') || '[]'); } catch { return []; } }
const completionCountKey = 'spaceSubjectCompletionCounts';
const rewardKey = 'spaceCourseRewards';
function completionCounts() {
  let counts = {};
  try { counts = JSON.parse(localStorage.getItem(completionCountKey) || '{}'); } catch { counts = {}; }
  progress().forEach(subject => { if (!Number.isFinite(counts[subject]) || counts[subject] < 1) counts[subject] = 1; });
  return counts;
}
function updateCourseRewards(counts) {
  const allOnce = subjectOrder.every(subject => Number(counts[subject] || 0) >= 1);
  const fullCourses = Math.min(...subjectOrder.map(subject => Number(counts[subject] || 0)));
  const allTen = fullCourses >= 10;
  let previous = {};
  try { previous = JSON.parse(localStorage.getItem(rewardKey) || '{}'); } catch { previous = {}; }
  const rewards = { mission: allOnce, mastery: allTen };
  try {
    localStorage.setItem(completionCountKey, JSON.stringify(counts));
    localStorage.setItem(rewardKey, JSON.stringify(rewards));
  } catch {}
  return { rewards, fullCourses, newMission: allOnce && !previous.mission, newMastery: allTen && !previous.mastery };
}
function completeSubject(explanation) {
  const finished = progress();
  if (!finished.includes(currentSubject)) finished.push(currentSubject);
  localStorage.setItem('spaceSubjectProgress', JSON.stringify(finished));
  const counts = completionCounts();
  counts[currentSubject] = Number(counts[currentSubject] || 0) + 1;
  const rewardResult = updateCourseRewards(counts);
  const next = subjectOrder[subjectOrder.indexOf(currentSubject) + 1];
  const rewardMessage = [rewardResult.newMission ? 'Badge unlocked: Space Explorer.' : '', rewardResult.newMastery ? 'Badge unlocked: Course Master.' : ''].filter(Boolean).join(' ');
  say(`${explanation} ${rewardMessage} ${next ? `${subjectNames[next]} is now available.` : 'All six subjects are complete.'}`.replace(/\s+/g, ' ').trim());
  const challenge = document.querySelector('.challenge');
  if (challenge) {
    challenge.classList.add('completed');
    const steps = $$('.lesson-step');
    steps.forEach(step => step.classList.add('complete'));
  }
  if (result && next) {
    result.append(' ');
    const nextLink = document.createElement('a');
    nextLink.className = 'next-subject-button';
    nextLink.href = `${next}.html`;
    nextLink.textContent = `Continue to ${subjectNames[next]} →`;
    result.append(nextLink);
  }
  if (result && !next) {
    result.append(' Mission complete.');
  }
}
const currentPosition = subjectOrder.indexOf(currentSubject);
if (currentPosition > 0 && !subjectOrder.slice(0, currentPosition).every(previous => progress().includes(previous))) {
  location.replace('index.html#subjects');
}

if (false && document.body.dataset.activity === 'math') {
  const angle = $('#angle'); const fuel = $('#fuel');
  const update = () => { $('#angle-value').textContent = `${angle.value}°`; $('#fuel-value').textContent = `${fuel.value}%`; };
  angle.addEventListener('input', update); fuel.addEventListener('input', update);
  const trajectory = $('#planned-trajectory');
  trajectory.setAttribute('d', 'M280 205 C280 145 325 70 380 90 C435 120 420 170 378 210');
  const rocket = $('#rocket-sprite');
  const crashMark = $('#crash-mark');
  const simulator = $('#trajectory-simulator');
  const stage = $('#trajectory-stage');
  const fireball = $('#fireball');
  const scraps = $('#scraps');
  const earthSystem = $('#earth-system');
  const flightStatus = $('#flight-status');
  const destinationMoon = $('#destination-moon');
  const destinationMars = $('#destination-mars');
  const spaceStation = $('#space-station');
  let mission = 'satellite';
  const earth = earthSystem.querySelector('.earth');
  const earthGlow = earthSystem.querySelector('.earth-glow');
  const earthOrbit = earthSystem.querySelector('.earth-orbit');
  const earthLand = earthSystem.querySelector('.earth-land');
  earth?.setAttribute('cx', '280'); earth?.setAttribute('cy', '210'); earth?.setAttribute('r', '66');
  earthGlow?.setAttribute('cx', '280'); earthGlow?.setAttribute('cy', '210'); earthGlow?.setAttribute('r', '76');
  earthOrbit?.setAttribute('cx', '280'); earthOrbit?.setAttribute('cy', '210'); earthOrbit?.setAttribute('rx', '98'); earthOrbit?.setAttribute('ry', '98');
  earthLand?.setAttribute('d', 'M235 195q25-20 48 0t-5 20q-20 3-28 20l-20-8zm55 20q20-13 35 3t-8 20l-22-2-10-10zm8 30q23-10 43 7t-5 18l-35 2z');
  destinationMoon.classList.add('visible'); destinationMars.classList.add('visible'); spaceStation.classList.add('visible');
  stage.insertAdjacentHTML('afterbegin', '<g class="sun-system" id="sun-system"><ellipse class="mars-orbit" cx="440" cy="62" rx="82" ry="38"/><circle class="sun" cx="440" cy="62" r="16"/></g>');
  stage.querySelector('.earth-system').insertAdjacentHTML('beforebegin', '<g class="launch-scene" id="launch-scene"><rect class="launch-sky" x="0" y="0" width="560" height="280"/><rect class="launch-ground" x="0" y="220" width="560" height="60"/><path class="launch-horizon" d="M0 220H560"/></g>');
  spaceStation.setAttribute('transform', 'translate(0 100)');
  spaceStation.insertAdjacentHTML('afterbegin', '<image class="station-photo" href="file:///Users/cat/Desktop/OIP-29.webp" x="392" y="18" width="56" height="40" preserveAspectRatio="xMidYMid slice"/>');
  destinationMars.querySelector('.mars')?.setAttribute('cx', '500'); destinationMars.querySelector('.mars')?.setAttribute('cy', '62');
  const buildRocket = type => {
    const shapes = {
      satellite: '<path class="rocket-flame" d="M-6 18Q0 44 6 18Q0 27-6 18Z"/><path class="rocket-fin" d="M-7 5-17 18-7 19Z"/><path class="rocket-fin" d="M7 5 17 18 7 19Z"/><rect class="rocket-body" x="-7" y="-23" width="14" height="42" rx="6"/><path class="rocket-nose" d="M-7-22Q0-35 7-22Z"/><circle class="rocket-window" cx="0" cy="-11" r="2.8"/><rect class="rocket-solar" x="-25" y="-1" width="15" height="11"/><rect class="rocket-solar" x="10" y="-1" width="15" height="11"/><path class="rocket-panel" d="M-5 0h10M-5 7h10"/><rect class="rocket-engine" x="-5" y="17" width="10" height="7" rx="2"/>',
      crew: '<path class="rocket-flame" d="M-7 18Q0 45 7 18Q0 27-7 18Z"/><path class="rocket-fin" d="M-8 7-18 19-8 20Z"/><path class="rocket-fin" d="M8 7 18 19 8 20Z"/><rect class="rocket-body" x="-9" y="-18" width="18" height="38" rx="8"/><path class="rocket-nose" d="M-9-17Q0-34 9-17Z"/><circle class="rocket-window" cx="0" cy="-7" r="4"/><path class="rocket-panel" d="M-6 5h12M-6 11h12"/><rect class="rocket-engine" x="-6" y="18" width="12" height="7" rx="3"/>',
      station: '<path class="rocket-flame" d="M-9 18Q0 46 9 18Q0 27-9 18Z"/><path class="rocket-fin" d="M-10 7-22 20-10 21Z"/><path class="rocket-fin" d="M10 7 22 20 10 21Z"/><rect class="rocket-body" x="-11" y="-17" width="22" height="36" rx="5"/><path class="rocket-nose" d="M-11-16Q0-29 11-16Z"/><rect class="station-tank" x="-17" y="-10" width="6" height="22" rx="3"/><rect class="station-tank" x="11" y="-10" width="6" height="22" rx="3"/><path class="rocket-panel" d="M-7-5h14M-7 2h14M-7 9h14"/><rect class="rocket-engine" x="-8" y="17" width="16" height="7" rx="3"/>'
    };
    rocket.innerHTML = shapes[type];
    rocket.classList.remove('mission-satellite', 'mission-crew', 'mission-station');
    rocket.classList.add(`mission-${type}`);
  };
  buildRocket('satellite');
  $$('.mission-option').forEach(option => option.addEventListener('click', () => {
    $$('.mission-option').forEach(item => item.classList.remove('active'));
    option.classList.add('active'); mission = option.dataset.mission;
    buildRocket(mission);
    destinationMoon.classList.add('visible');
    destinationMars.classList.add('visible');
    spaceStation.classList.add('visible');
    flightStatus.textContent = mission === 'station' ? 'STATION MODULE READY' : mission === 'crew' ? 'CREWED VEHICLE READY' : 'SATELLITE READY';
  }));
  let flightFrame;
  rocket.setAttribute('transform', 'translate(280 205) scale(.42)');
  const resetFlight = () => { cancelAnimationFrame(flightFrame); simulator.classList.remove('ground-view', 'space-view', 'orbit-view', 'takeoff', 'screen-shake', 'landing-view', 'moon-view', 'mars-view', 'dock-view'); simulator.classList.add('ground-view'); rocket.classList.remove('rocket-orbiting', 'rocket-crashed', 'rocket-docked', 'rocket-landing', 'flame-active', 'booster-dropped'); spaceStation.classList.remove('docked'); crashMark?.classList.remove('visible'); fireball.classList.remove('visible'); scraps.classList.remove('visible'); fireball.removeAttribute('transform'); scraps.removeAttribute('transform'); earthSystem.classList.remove('earth-active'); rocket.style.opacity = '1'; rocket.setAttribute('transform', 'translate(280 205) scale(.42)'); stage.querySelectorAll('.landing-dust').forEach(node => node.remove()); trajectory.classList.remove('orbit-path', 'crash-path'); };
  simulator.classList.add('ground-view');
  const orbitEarth = () => {
    earthSystem.classList.add('earth-active');
    const started = performance.now();
    const orbit = now => {
      const angle = -0.45 + (now - started) / 3600 * Math.PI * 2;
      const x = 280 + Math.cos(angle) * 98;
      const y = 210 + Math.sin(angle) * 98;
      const nextX = 280 + Math.cos(angle + .04) * 98;
      const nextY = 210 + Math.sin(angle + .04) * 98;
      const direction = Math.atan2(nextY - y, nextX - x) * 180 / Math.PI + 90;
      rocket.setAttribute('transform', `translate(${x} ${y}) rotate(${direction}) scale(.42)`);
      if (rocket.classList.contains('rocket-orbiting')) flightFrame = requestAnimationFrame(orbit);
    };
    flightFrame = requestAnimationFrame(orbit);
  };
  const flyRocket = (outcome) => {
    cancelAnimationFrame(flightFrame);
    rocket.classList.add('flame-active');
    const length = trajectory.getTotalLength();
    const started = performance.now();
    const duration = outcome === 'orbit' ? 3900 : 3300;
    const move = now => {
      const progress = Math.min(1, (now - started) / duration);
      const distance = length * progress;
      const point = trajectory.getPointAtLength(distance);
      const next = trajectory.getPointAtLength(Math.min(length, distance + 1));
      const direction = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI + 90;
        rocket.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${direction}) scale(.42)`);
      rocket.classList.toggle('flame-active', progress < .96);
      if (outcome !== 'crash' && progress > .2) { simulator.classList.remove('ground-view'); simulator.classList.add('space-view'); }
      flightStatus.textContent = progress < .18 ? 'LIFT-OFF' : outcome === 'orbit' ? 'CLIMBING TO ORBIT' : outcome === 'moon' ? 'LUNAR TRANSFER' : outcome === 'mars' ? 'MARS TRANSFER' : outcome === 'dock' ? 'APPROACHING STATION' : progress < .7 ? 'FOLLOWING PATH' : 'LOSING ALTITUDE';
      if (progress < 1) flightFrame = requestAnimationFrame(move);
      else if (outcome === 'orbit') { rocket.classList.add('rocket-orbiting'); simulator.classList.add('orbit-view'); flightStatus.textContent = 'EARTH ORBIT ACHIEVED'; orbitEarth(); }
      else if (outcome === 'dock') { rocket.classList.add('rocket-docked', 'booster-dropped'); rocket.setAttribute('transform', 'translate(420 154) rotate(90) scale(.42)'); flightStatus.textContent = 'MODULE DOCKED'; spaceStation.classList.add('docked'); simulator.classList.add('dock-view'); }
      else if (outcome === 'moon' || outcome === 'mars') { rocket.classList.add('rocket-landing'); const target = outcome === 'moon' ? 'translate(430 104) rotate(90) scale(.42)' : 'translate(500 62) rotate(90) scale(.42)'; rocket.setAttribute('transform', target); flightStatus.textContent = outcome === 'moon' ? 'MOON LANDING COMPLETE' : 'MARS LANDING COMPLETE'; simulator.classList.add(outcome === 'moon' ? 'moon-view' : 'mars-view'); stage.insertAdjacentHTML('beforeend', `<g class="landing-dust ${outcome}-dust"><circle cx="${outcome === 'moon' ? 430 : 500}" cy="${outcome === 'moon' ? 122 : 80}" r="10"/><circle cx="${outcome === 'moon' ? 418 : 488}" cy="${outcome === 'moon' ? 119 : 78}" r="6"/><circle cx="${outcome === 'moon' ? 442 : 512}" cy="${outcome === 'moon' ? 119 : 78}" r="7"/></g>`); simulator.classList.add('landing-view'); }
      else { rocket.classList.add('rocket-crashed'); rocket.setAttribute('transform', 'translate(330 258) rotate(112) scale(.42)'); fireball.setAttribute('transform', 'translate(-90 38)'); scraps.setAttribute('transform', 'translate(-90 38)'); simulator.classList.add('screen-shake'); fireball.classList.add('visible'); scraps.classList.add('visible'); flightStatus.textContent = 'IMPACT ON EARTH'; setTimeout(() => simulator.classList.remove('screen-shake'), 750); }
    };
    simulator.classList.add('takeoff');
    setTimeout(() => simulator.classList.remove('takeoff'), 950);
    setTimeout(() => simulator.classList.remove('screen-shake'), 520);
    flightFrame = requestAnimationFrame(move);
  };
  $('#math-launch').addEventListener('click', () => {
    const angleValue = Number(angle.value); const fuelValue = Number(fuel.value);
    const score = Math.max(0, Math.min(100, Math.round(100 - Math.abs(angleValue - 5) * 6 - Math.abs(fuelValue - 90) * .35)));
    const angleLesson = angleValue < 5 ? 'A small pitch-over keeps the vehicle climbing through the dense lower atmosphere before it turns.' : angleValue > 5 ? 'A larger pitch-over turns the vehicle too soon and increases atmospheric drag and gravity losses.' : 'A small pitch-over from vertical matches the beginning of a gravity-turn ascent.';
    const fuelLesson = fuelValue < 50 ? 'A smaller fuel load limits the distance.' : 'A larger fuel load gives the model more energy for the flight.';
    const outcome = mission === 'station' ? (score >= 88 ? 'dock' : 'crash') : mission === 'crew' ? (score >= 96 && score < 100 ? 'mars' : score > 90 && score < 96 ? 'moon' : score >= 80 && score <= 90 ? 'orbit' : 'crash') : (score >= 90 ? 'orbit' : 'crash');
    const peak = Math.max(72, 145 - score * .45);
    const pitchX = 108 + angleValue * 5;
    const destinations = { orbit: [378, 210], dock: [420, 154], moon: [430, 104], mars: [500, 62], crash: [330, 258] };
    const [targetX, targetY] = destinations[outcome];
    const missionPath = outcome === 'dock' ? `M280 205 C280 165 320 100 360 100 C390 112 407 136 ${targetX} ${targetY}` : outcome === 'moon' ? `M280 205 C280 150 330 70 382 72 C425 86 452 100 ${targetX} ${targetY}` : outcome === 'mars' ? `M280 205 C280 145 338 55 405 58 C450 66 480 62 ${targetX} ${targetY}` : outcome === 'crash' ? `M280 205 C280 165 300 130 326 150 C350 180 350 220 ${targetX} ${targetY}` : `M280 205 C280 145 325 70 380 90 C435 120 420 170 ${targetX} ${targetY}`;
    trajectory.setAttribute('d', missionPath);
    trajectory.classList.toggle('orbit-path', outcome === 'orbit');
    trajectory.classList.toggle('crash-path', outcome === 'crash');
    resetFlight();
    trajectory.classList.toggle('orbit-path', outcome === 'orbit');
    trajectory.classList.toggle('crash-path', outcome === 'crash');
    const resultText = { orbit: 'The satellite settled into Earth orbit.', dock: 'The module matched velocity and docked with the space station.', moon: 'The crewed vehicle completed a lunar transfer and landed on the Moon.', mars: 'The crewed vehicle completed an interplanetary transfer and landed on Mars.', crash: 'The rocket will rise, lose altitude, and crash because the trajectory is below the mission threshold.' };
    const explanation = `The ${mission} mission scored ${score}% with a ${angleValue}° pitch-over and ${fuelValue}% fuel. ${angleLesson} ${fuelLesson} ${resultText[outcome]}`;
    say(explanation); flyRocket(outcome); if (outcome !== 'crash') completeSubject(explanation);
  });
}

if (document.body.dataset.activity === 'math') {
  const angle = $('#angle');
  const fuel = $('#fuel');
  const trajectory = $('#planned-trajectory');
  const rocket = $('#rocket-sprite');
  const simulator = $('#trajectory-simulator');
  const flightStatus = $('#flight-status');
  const crashEffects = $('#crash-effects');
  const debris = $('#debris');
  const crashFlames = $('#crash-flames');
  const mushroomCloud = $('#mushroom-cloud');
  let flightFrame;
  let flightTimer;
  let wreckTimer;
  let isFlying = false;

  const flightModel = () => {
    const angleValue = Number(angle.value);
    const fuelValue = Number(fuel.value);
    const score = Math.max(0, Math.min(100, 100 - Math.abs(angleValue - 5) * 4.5 - Math.abs(fuelValue - 100) * .42));
    const roundedScore = Math.round(score);
    if (score >= 90) {
      const turnX = 286 + score * .55;
      const turnY = 176 - score * .24;
      const arcX = 360 + score * .78;
      const arcY = 80 - score * .34;
      const exitX = 520 + score * 1.2;
      const exitY = 68 - score * 1.2;
      const smoothJoinX = arcX + (arcX - turnX);
      const smoothJoinY = arcY + (arcY - turnY);
      return {
        score,
        roundedScore,
        outcome: 'space',
        path: `M280 205 C280 178 ${turnX.toFixed(2)} ${turnY.toFixed(2)} ${arcX.toFixed(2)} ${arcY.toFixed(2)} C${smoothJoinX.toFixed(2)} ${smoothJoinY.toFixed(2)} ${(exitX - 48).toFixed(2)} ${(exitY + 62).toFixed(2)} ${exitX.toFixed(2)} ${exitY.toFixed(2)}`
      };
    }
    const impactX = 348 + score * 1.1;
    const apexX = 300 + score * .78;
    const apexY = 158 - score * .34;
    const smoothJoinX = apexX + 28;
    const smoothJoinY = apexY - 28;
    return {
      score,
      roundedScore,
      outcome: 'crash',
      path: `M280 205 C280 183 ${(apexX - 28).toFixed(2)} ${(apexY + 28).toFixed(2)} ${apexX.toFixed(2)} ${apexY.toFixed(2)} C${smoothJoinX.toFixed(2)} ${smoothJoinY.toFixed(2)} ${(impactX - 34).toFixed(2)} 204 ${impactX.toFixed(2)} 220`
    };
  };

  const setTrajectory = model => {
    trajectory.setAttribute('d', model.path);
    trajectory.classList.toggle('orbit-path', model.outcome === 'space');
    trajectory.classList.toggle('crash-path', model.outcome === 'crash');
  };

  const update = () => {
    $('#angle-value').textContent = `${angle.value}°`;
    $('#fuel-value').textContent = `${fuel.value}%`;
    if (!isFlying) setTrajectory(flightModel());
  };
  angle.addEventListener('input', update);
  fuel.addEventListener('input', update);

  const resetFlight = () => {
    cancelAnimationFrame(flightFrame);
    window.clearTimeout(flightTimer);
    window.clearTimeout(wreckTimer);
    isFlying = false;
    simulator.classList.remove('takeoff', 'screen-shake');
    simulator.classList.add('ground-view');
    rocket.classList.remove('flame-active', 'rocket-crashed', 'rocket-orbiting');
    rocket.style.opacity = '1';
    rocket.setAttribute('transform', 'translate(280 205) scale(.42)');
    crashEffects.classList.remove('visible');
    debris.classList.remove('visible');
    crashFlames.classList.remove('visible');
    mushroomCloud.classList.remove('visible');
    flightStatus.textContent = 'READY ON PAD';
  };

  const flyRocket = model => {
    const length = trajectory.getTotalLength();
    const started = performance.now();
    const duration = model.outcome === 'space' ? 3900 : 3100;
    const outcome = model.outcome;
    isFlying = true;
    rocket.classList.add('flame-active');
    simulator.classList.add('takeoff');
    flightTimer = window.setTimeout(() => simulator.classList.remove('takeoff'), 950);
    const move = now => {
      const progress = Math.min(1, (now - started) / duration);
      const distance = length * progress;
      const point = trajectory.getPointAtLength(distance);
      const next = trajectory.getPointAtLength(Math.min(length, distance + 1));
      const direction = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI + 90;
      rocket.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${direction}) scale(.42)`);
      rocket.classList.toggle('flame-active', progress < .96);
      flightStatus.textContent = progress < .2 ? 'LIFT-OFF' : progress < 1 ? 'FOLLOWING TRAJECTORY' : outcome === 'space' ? 'REACHED SPACE' : 'CRASH IMPACT';
      if (progress < 1) flightFrame = requestAnimationFrame(move);
      else if (outcome === 'space') {
        isFlying = false;
        rocket.classList.add('rocket-orbiting');
        flightStatus.textContent = 'REACHED SPACE';
      } else {
        isFlying = false;
        rocket.classList.add('rocket-crashed');
        simulator.classList.add('screen-shake');
        crashEffects.classList.add('visible');
        debris.classList.add('visible');
        crashFlames.classList.add('visible');
        mushroomCloud.classList.add('visible');
        flightStatus.textContent = 'CRASHED';
        wreckTimer = window.setTimeout(() => {
          rocket.style.opacity = '0';
        }, 650);
        flightTimer = window.setTimeout(() => simulator.classList.remove('screen-shake'), 850);
      }
    };
    flightFrame = requestAnimationFrame(move);
  };

  resetFlight();
  update();
  $('#math-launch').addEventListener('click', () => {
    const angleValue = Number(angle.value);
    const fuelValue = Number(fuel.value);
    const model = flightModel();
    const score = model.roundedScore;
    resetFlight();
    setTrajectory(model);
    const explanation = model.outcome === 'space'
      ? `The trajectory scored ${score}% with a ${angleValue}° pitch-over and ${fuelValue}% fuel. The rocket followed a smooth gravity-turn path and reached space.`
      : `The trajectory scored ${score}% with a ${angleValue}° pitch-over and ${fuelValue}% fuel. The rocket rose, lost altitude, and returned to the ground.`;
    say(explanation);
    flyRocket(model);
    if (model.outcome === 'space') completeSubject(explanation);
  });
}

if (document.body.dataset.activity === 'science') {
  const amounts = { oxygen: 0, hydrogen: 0, methane: 0, water: 0, nitrogen: 0 };
  const substanceLessons = {
    oxygen: 'Oxygen is an oxidizer: it helps a fuel release energy during combustion.',
    hydrogen: 'Hydrogen is a light fuel. With oxygen, it can form water and release energy.',
    methane: 'Methane is a fuel made of carbon and hydrogen. It needs oxygen to burn.',
    water: 'Water is a product of hydrogen and oxygen reacting, and it usually cools or dilutes this model.',
    nitrogen: 'Nitrogen is mostly unreactive here, so it acts like a background gas in the mixture.'
  };
  const fuelNames = ['hydrogen', 'methane'];
  const tube = $('#reaction-tube');
  const liquid = $('#tube-liquid');
  const powerReadout = $('#reaction-power');
  const stateReadout = $('#reaction-state');
  const tubeNote = $('#tube-note');
  const inputs = $$('.science-amount');
  const substanceColors = { oxygen: '#6de0e4', hydrogen: '#b9a5ff', methane: '#ff9b72', water: '#85c7ff', nitrogen: '#c4bfd0' };
  const totalAmount = () => Object.values(amounts).reduce((sum, value) => sum + value, 0);
  const updateLiquidAppearance = () => {
    const total = totalAmount();
    if (!total) { liquid.style.background = ''; return; }
    let cursor = 0;
    const stops = Object.entries(amounts).filter(([, amount]) => amount > 0).map(([name, amount]) => {
      const start = cursor;
      cursor += amount / total * 100;
      return `${substanceColors[name]} ${start.toFixed(1)}% ${cursor.toFixed(1)}%`;
    });
    liquid.style.background = `linear-gradient(to top, ${stops.join(', ')})`;
  };
  const updateSubstance = input => {
    const card = input.closest('.science-substance');
    const substance = card.dataset.substance;
    amounts[substance] = Number(input.value);
    card.querySelector('output').textContent = `${input.value}%`;
    card.classList.toggle('has-amount', amounts[substance] > 0);
    if (tube && !tube.classList.contains('reaction-active')) say(`${substanceLessons[substance]} Current amount: ${input.value}%.`);
  };
  inputs.forEach(input => input.addEventListener('input', () => updateSubstance(input)));
  $('#science-pour').addEventListener('click', () => {
    const total = totalAmount();
    if (!total) { say('Choose an amount for at least one material before pouring.'); return; }
    const height = Math.min(100, Math.max(8, total));
    liquid.style.height = `${height}%`;
    liquid.style.setProperty('--liquid-energy', `${Math.min(100, total)}%`);
    updateLiquidAppearance();
    tube.classList.add('poured');
    tube.classList.remove('reaction-active');
    stateReadout.textContent = 'MIXTURE READY';
    powerReadout.textContent = '0%';
    tubeNote.textContent = `${Object.values(amounts).filter(Boolean).length} materials are in the tube. Start the reaction to compare their behavior.`;
    say('The materials are poured. Watch what happens when the mixture reacts.');
  });
  $('#science-mix').addEventListener('click', () => {
    const total = totalAmount();
    if (!total) { say('Add amounts and pour them into the tube before starting a reaction.'); return; }
    const oxygen = amounts.oxygen;
    const fuel = Math.max(...fuelNames.map(name => amounts[name]));
    const fuelType = fuelNames.find(name => amounts[name] === fuel && fuel > 0);
    const otherMaterials = amounts.water + amounts.nitrogen;
    const balance = fuel && oxygen ? Math.min(oxygen, fuel) / Math.max(oxygen, fuel) : 0;
    const dilution = total ? otherMaterials / total : 0;
    const energy = Math.min(100, Math.max(0, Math.round((balance * 78 + Math.min(22, Math.min(oxygen, fuel) / 4)) * (1 - dilution * .55))));
    tube.classList.add('poured', 'reaction-active');
    tube.classList.remove('reaction-hydrogen', 'reaction-methane', 'reaction-diluted', 'reaction-stable');
    tube.style.setProperty('--bubble-speed', `${Math.max(.9, 3.2 - energy / 45)}s`);
    tube.style.setProperty('--reaction-glow', `${Math.max(.12, energy / 180)}`);
    powerReadout.textContent = `${energy}%`;
    if (oxygen > 0 && fuel > 0) {
      tube.classList.add(fuelType === 'hydrogen' ? 'reaction-hydrogen' : 'reaction-methane');
      if (dilution > .35) tube.classList.add('reaction-diluted');
      stateReadout.textContent = energy > 65 ? 'VIGOROUS REACTION' : energy > 30 ? 'BUBBLING REACTION' : 'GENTLE REACTION';
      const ratioLesson = balance > .75 ? 'The amounts are well balanced, so the model releases more energy.' : 'The uneven amounts leave extra material behind, so the model releases less energy.';
      tubeNote.textContent = `${fuelType === 'hydrogen' ? 'Hydrogen and oxygen form water and release energy.' : 'Methane and oxygen form hot gases and release energy.'} ${otherMaterials ? 'Water or nitrogen dilutes the mixture.' : ''} ${ratioLesson}`;
      completeSubject(tubeNote.textContent);
    } else if (fuel > 0) {
      tube.classList.add('reaction-stable');
      stateReadout.textContent = 'WAITING FOR OXYGEN';
      tubeNote.textContent = 'Fuel is present, but the model needs oxygen as an oxidizer before it can release much energy.';
      say(tubeNote.textContent);
    } else if (oxygen > 0 && amounts.water > 0) {
      tube.classList.add('reaction-diluted');
      stateReadout.textContent = 'DILUTED MIXTURE';
      tubeNote.textContent = 'Oxygen and water do not provide a fuel-and-oxidizer pair, so this mixture stays mostly calm.';
      say(tubeNote.textContent);
    } else {
      tube.classList.add('reaction-stable');
      stateReadout.textContent = 'LOW REACTIVITY';
      tubeNote.textContent = 'This mixture is mostly stable. Try oxygen with hydrogen or methane.';
      say(tubeNote.textContent);
    }
  });
  $('#science-reset').addEventListener('click', () => {
    inputs.forEach(input => { input.value = 0; updateSubstance(input); });
    liquid.style.height = '0%';
    liquid.style.background = '';
    tube.classList.remove('poured', 'reaction-active');
    stateReadout.textContent = 'READY';
    powerReadout.textContent = '0%';
    tubeNote.textContent = 'The tube is empty. Add materials to begin.';
    say('The tube is empty. Choose amounts for a new mixture.');
  });
}

if (document.body.dataset.activity === 'language') {
  $('#star-name-form').addEventListener('submit', event => { event.preventDefault(); const typedName = $('#star-name').value.trim(); const name = typedName || 'Nova'; const note = typedName ? `A specific name helps other people refer to a discovery.` : 'A temporary name can be used until the team agrees on a final name.'; completeSubject(`Observation recorded: ${name} is a bright star visible in the night sky. ${note}`); });
}

if (document.body.dataset.activity === 'art') {
  const placedPieces = [];
  const placedParts = [];
  let selectedPiece = null;
  const pieceLessons = {
    nose: 'The nose cone guides air around the front of the rocket and protects the spacecraft inside.',
    body: 'The main body holds the spacecraft, fuel lines, and equipment together.',
    tank: 'A fuel tank stores propellant that the engine can use during the flight.',
    window: 'A window gives people or instruments a view of the surroundings.',
    fin: 'A fin helps stabilize a rocket while it moves through the atmosphere.',
    'fin-left': 'The left fin helps keep the rocket pointed straight during flight.',
    'fin-right': 'The right fin balances the left fin and helps control the rocket during flight.',
    engine: 'An engine produces the force that moves the rocket.',
    antenna: 'An antenna can send information to Earth or receive commands.',
    dish: 'A dish can help a spacecraft communicate with distant receivers.'
  };
  const pieceArt = {
    nose: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 7 42h34L24 4Z" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M15 33h18M12 39h24M24 7v32" fill="none" stroke="#777381" stroke-width="2"/></svg>',
    body: '<svg viewBox="0 0 48 72" aria-hidden="true"><rect x="7" y="3" width="34" height="66" rx="10" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M8 16h32M8 56h32" stroke="#777381" stroke-width="2"/><circle cx="24" cy="34" r="8" fill="#777381" stroke="#343343" stroke-width="3"/><circle cx="21" cy="31" r="2" fill="#f4f0e8"/></svg>',
    tank: '<svg viewBox="0 0 58 32" aria-hidden="true"><rect x="3" y="5" width="52" height="22" rx="11" fill="#aaa7b0" stroke="#f4f0e8" stroke-width="3"/><path d="M14 5v22M44 5v22M3 16h52" stroke="#777381" stroke-width="2"/><path d="M1 11h6M51 11h6M1 21h6M51 21h6" stroke="#f4f0e8" stroke-width="2"/></svg>',
    fin: '<svg viewBox="0 0 44 58" aria-hidden="true"><path d="M5 53 30 5l9 48H5Z" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M13 49 28 15l5 34" fill="none" stroke="#777381" stroke-width="2"/></svg>',
    'fin-left': '<svg viewBox="0 0 44 58" aria-hidden="true"><path d="M5 53 30 5l9 48H5Z" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M13 49 28 15l5 34" fill="none" stroke="#777381" stroke-width="2"/></svg>',
    'fin-right': '<svg viewBox="0 0 44 58" aria-hidden="true"><path d="M39 53 14 5 5 53h34Z" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M31 49 16 15l-5 34" fill="none" stroke="#777381" stroke-width="2"/></svg>',
    window: '<svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="15" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><circle cx="19" cy="19" r="10" fill="#555260"/><path d="M13 13 25 25" stroke="#f7f5ee" stroke-width="2"/></svg>',
    engine: '<svg viewBox="0 0 52 52" aria-hidden="true"><path d="M8 5h36v24c0 9-8 15-18 15S8 38 8 29V5Z" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M16 5v24M36 5v24" stroke="#777381" stroke-width="2"/><path d="M16 44h20l-4 7H20l-4-7Z" fill="#777381" stroke="#f4f0e8" stroke-width="2"/></svg>',
    antenna: '<svg viewBox="0 0 42 58" aria-hidden="true"><path d="M21 4v50M7 16h28M7 29h28" stroke="#eee9df" stroke-width="4"/><path d="M13 4h16M14 54h14" stroke="#777381" stroke-width="3"/><circle cx="21" cy="4" r="4" fill="#eee9df"/></svg>',
    dish: '<svg viewBox="0 0 58 48" aria-hidden="true"><path d="M7 8c8 21 23 30 42 27C32 14 19 5 7 8Z" fill="#eee9df" stroke="#f4f0e8" stroke-width="3"/><path d="M16 12c7 11 15 17 27 20" fill="none" stroke="#777381" stroke-width="2"/><path d="M45 35 55 44M49 38l4-4" stroke="#f4f0e8" stroke-width="3"/><circle cx="55" cy="44" r="3" fill="#eee9df"/></svg>'
  };
  const guideTargets = { nose: [50, 24], body: [50, 49], window: [50, 47], 'fin-left': [46, 64], 'fin-right': [54, 64], engine: [50, 70] };
  const guideLayer = $('.blueprint-guides');
  Object.keys(guideTargets).forEach(piece => {
    const guide = document.createElement('span'); guide.className = `guide-piece guide-${piece}`; guide.innerHTML = pieceArt[piece]; guideLayer?.appendChild(guide);
  });
  $$('.part-tab').forEach(tab => tab.addEventListener('click', () => {
    const category = tab.dataset.category;
    $$('.part-tab').forEach(item => { item.classList.toggle('active', item === tab); item.setAttribute('aria-selected', item === tab ? 'true' : 'false'); });
    $$('.part-panel').forEach(panel => { const visible = panel.dataset.categoryPanel === category; panel.hidden = !visible; panel.classList.toggle('active', visible); });
  }));
  function addPiece(piece, x = 50, y = 50) {
    const item = document.createElement('span'); item.className = `placed-piece placed-piece-${piece}`; item.dataset.piece = piece; item.style.left = `${x}%`; item.style.top = `${y}%`; item.setAttribute('role', 'button'); item.setAttribute('aria-label', `Placed ${piece} part`); item.tabIndex = 0;
    item.innerHTML = pieceArt[piece] || '';
    $('#blueprint-board').appendChild(item); placedPieces.push(piece); placedParts.push({ piece, item }); selectPiece(item); say(pieceLessons[piece]);
    item.addEventListener('pointerdown', event => {
      if (drawingEnabled) return;
      event.stopPropagation();
      selectPiece(item);
      movingPiece = item;
      item.setPointerCapture?.(event.pointerId);
      item.style.cursor = 'grabbing';
    });
    item.addEventListener('pointermove', movePiece);
    item.addEventListener('focus', () => selectPiece(item));
    return item;
  }
  function selectPiece(item) { if (selectedPiece) selectedPiece.classList.remove('selected'); selectedPiece = item; selectedPiece?.classList.add('selected'); $('#delete-piece').disabled = drawingEnabled || !selectedPiece; }
  function snapToGuide(item) { const target = guideTargets[item.dataset.piece]; if (!target) return; const x = parseFloat(item.style.left); const y = parseFloat(item.style.top); if (Math.abs(x - target[0]) < 14 && Math.abs(y - target[1]) < 14) { item.style.left = `${target[0]}%`; item.style.top = `${target[1]}%`; say(`${item.dataset.piece} placed in its outline.`); } }
  $$('.part-tool').forEach(tool => {
    tool.addEventListener('dragstart', event => event.dataTransfer.setData('text/plain', tool.dataset.piece));
    tool.addEventListener('click', () => { const target = guideTargets[tool.dataset.piece]; addPiece(tool.dataset.piece, target ? target[0] : 50 + (placedPieces.length % 3) * 9, target ? target[1] : 42 + (placedPieces.length % 4) * 12); });
  });
  const board = $('#blueprint-board');
  let movingPiece = null;
  const movePiece = event => {
    if (!movingPiece) return;
    const bounds = board.getBoundingClientRect();
    const x = Math.max(2, Math.min(98, ((event.clientX - bounds.left) / bounds.width) * 100));
    const y = Math.max(2, Math.min(98, ((event.clientY - bounds.top) / bounds.height) * 100));
    movingPiece.style.left = `${x}%`;
    movingPiece.style.top = `${y}%`;
  };
  const stopMovingPiece = () => {
    if (!movingPiece) return;
    snapToGuide(movingPiece);
    movingPiece.style.cursor = 'grab';
    movingPiece = null;
  };
  board.addEventListener('pointermove', movePiece);
  board.addEventListener('pointerup', stopMovingPiece);
  board.addEventListener('pointercancel', stopMovingPiece);
  board.addEventListener('dragover', event => event.preventDefault());
  board.addEventListener('drop', event => { event.preventDefault(); const piece = event.dataTransfer.getData('text/plain'); if (!piece) return; const bounds = board.getBoundingClientRect(); const item = addPiece(piece, ((event.clientX - bounds.left) / bounds.width) * 100, ((event.clientY - bounds.top) / bounds.height) * 100); snapToGuide(item); });
  $('#delete-piece').addEventListener('click', () => { if (!selectedPiece) return; const index = placedParts.findIndex(part => part.item === selectedPiece); if (index >= 0) { placedParts.splice(index, 1); placedPieces.splice(index, 1); } const name = selectedPiece.dataset.piece; selectedPiece.remove(); selectedPiece = null; $('#delete-piece').disabled = true; say(`The ${name} was removed. Choose another part when you are ready.`); });
  const canvas = $('#paint-canvas'); const paint = canvas.getContext('2d'); let drawing = false; let drawingEnabled = false; let paintColor = '#d7f36a';
  function draw(event) { if (!drawing || !drawingEnabled) return; const bounds = canvas.getBoundingClientRect(); const x = (event.clientX - bounds.left) * canvas.width / bounds.width; const y = (event.clientY - bounds.top) * canvas.height / bounds.height; paint.lineWidth = 5; paint.lineCap = 'square'; paint.strokeStyle = paintColor; paint.lineTo(x, y); paint.stroke(); }
  canvas.addEventListener('pointerdown', event => { if (!drawingEnabled) { say('Press Start Drawing on Blueprint before marking the rocket.'); return; } drawing = true; canvas.setPointerCapture?.(event.pointerId); const bounds = canvas.getBoundingClientRect(); paint.beginPath(); paint.moveTo((event.clientX - bounds.left) * canvas.width / bounds.width, (event.clientY - bounds.top) * canvas.height / bounds.height); });
  canvas.addEventListener('pointermove', draw); canvas.addEventListener('pointerup', () => { drawing = false; }); canvas.addEventListener('pointercancel', () => { drawing = false; });
  $('#start-drawing').addEventListener('click', () => { drawingEnabled = !drawingEnabled; board.classList.toggle('drawing-mode', drawingEnabled); $('#start-drawing').classList.toggle('active', drawingEnabled); $('#start-drawing').setAttribute('aria-pressed', String(drawingEnabled)); $('#start-drawing').textContent = drawingEnabled ? 'DRAWING ON' : 'START DRAWING ON BLUEPRINT'; $('#delete-piece').disabled = drawingEnabled || !selectedPiece; say(drawingEnabled ? 'Drawing is enabled. Parts are locked. Draw directly over the rocket using the selected color.' : 'Drawing is paused. Parts can be moved again.'); });
  const colorLessons = { purple: 'Purple creates strong contrast against the dark blueprint.', orange: 'Orange makes a marked area easy to notice.', blue: 'Blue separates the drawing from the warmer rocket parts.', lime: 'Lime is bright against the blueprint and works well for guidance marks.' };
  $$('.swatch').forEach(swatch => swatch.addEventListener('click', () => { $$('.swatch').forEach(s => s.classList.remove('selected')); swatch.classList.add('selected'); paintColor = getComputedStyle(swatch).backgroundColor; say(colorLessons[swatch.dataset.color]); }));
  $('#clear-paint').addEventListener('click', () => { paint.clearRect(0, 0, canvas.width, canvas.height); say('The drawing layer is clear. The placed parts are still in the blueprint.'); });
  $('#add-rocket-word').addEventListener('click', () => { const word = $('#rocket-word-input').value.trim(); say(word ? `The label “${word}” identifies the rocket for the rest of the team.` : 'A label needs at least one letter.'); });
  function fitsGuides() { return Object.keys(guideTargets).every(piece => placedParts.some(part => part.piece === piece)); }
  $('#complete-blueprint').addEventListener('click', () => { const word = $('#rocket-word-input').value.trim(); if (!fitsGuides()) say('Add the nose, body, window, left fin, right fin, and engine. Clicking each part places it into the connected rocket outline.'); else if (!word) say('The rocket needs a written label before the blueprint is complete.'); else completeSubject('The rocket is assembled. Drawing and color were optional design choices, while the parts and label communicate the design.'); });
}

if (document.body.dataset.activity === 'tech') {
  const board = $('#route-board');
  const trace = $('#route-trace');
  const rocket = $('#route-rocket');
  const hit = $('#route-hit');
  const explosion = $('#route-explosion');
  const status = $('#route-status');
  const asteroids = $$('.asteroid').map(node => ({ x: Number(node.dataset.x), y: Number(node.dataset.y), r: Number(node.dataset.r) + 9 }));
  const start = { x: 80, y: 380 };
  const goal = { x: 820, y: 80 };
  let points = [];
  let drawing = false;
  let flightFrame;
  let flightInProgress = false;

  const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const pointFromEvent = event => {
    const point = board.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const matrix = board.getScreenCTM();
    const local = matrix ? point.matrixTransform(matrix.inverse()) : point;
    return { x: local.x, y: local.y };
  };
  const pointToSegmentDistance = (point, a, b) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lengthSquared = dx * dx + dy * dy;
    if (!lengthSquared) return distance(point, a);
    const t = Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared));
    return distance(point, { x: a.x + t * dx, y: a.y + t * dy });
  };
  const totalLength = path => path.slice(1).reduce((sum, point, index) => sum + distance(path[index], point), 0);
  const renderRoute = () => {
    trace.setAttribute('d', points.length ? `M${points.map(point => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' L')}` : '');
  };
  const resetRoute = () => {
    cancelAnimationFrame(flightFrame);
    flightInProgress = false;
    points = [];
    drawing = false;
    renderRoute();
    rocket.classList.remove('visible', 'flying');
    hit.classList.remove('visible');
    explosion.classList.remove('visible');
    board.classList.remove('route-complete', 'route-failed');
    status.textContent = 'READY TO DRAW';
    say('Draw from START to DOCK without touching an asteroid.');
  };
  const drawStart = event => {
    if (flightInProgress) { say('Wait for the current flight to finish before drawing another route.'); return; }
    if (event.button !== 0 || distance(pointFromEvent(event), start) > 42) {
      say('Start your line inside the START launch pad.');
      return;
    }
    event.preventDefault();
    points = [start];
    drawing = true;
    board.setPointerCapture?.(event.pointerId);
    board.classList.remove('route-complete', 'route-failed');
    hit.classList.remove('visible');
    explosion.classList.remove('visible');
    status.textContent = 'DRAWING ROUTE';
    renderRoute();
  };
  const drawMove = event => {
    if (!drawing) return;
    const point = pointFromEvent(event);
    const previous = points[points.length - 1];
    if (distance(point, previous) > 4) {
      points.push({ x: Math.max(18, Math.min(882, point.x)), y: Math.max(18, Math.min(442, point.y)) });
      renderRoute();
    }
  };
  const finishDrawing = event => {
    if (!drawing) return;
    drawing = false;
    board.releasePointerCapture?.(event.pointerId);
    status.textContent = distance(points.at(-1), goal) <= 44 ? 'ROUTE READY' : 'KEEP DRAWING TO DOCK';
    say(distance(points.at(-1), goal) <= 44 ? 'Route drawn. Test the flight path.' : 'Keep the line going until it reaches the DOCK beacon.');
  };
  const closestPointOnSegment = (point, a, b) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lengthSquared = dx * dx + dy * dy;
    const t = lengthSquared ? Math.max(0, Math.min(1, ((point.x - a.x) * dx + (point.y - a.y) * dy) / lengthSquared)) : 0;
    return { t, point: { x: a.x + t * dx, y: a.y + t * dy } };
  };
  const collisionForRoute = () => {
    for (let index = 1; index < points.length; index += 1) {
      const a = points[index - 1];
      const b = points[index];
      const obstacle = asteroids.find(item => pointToSegmentDistance(item, a, b) <= item.r);
      if (obstacle) {
        const closest = closestPointOnSegment(obstacle, a, b);
        const routeDistance = points.slice(1, index).reduce((sum, point, pointIndex) => sum + distance(points[pointIndex], point), 0) + distance(a, b) * closest.t;
        return { ...obstacle, point: closest.point, routeDistance };
      }
    }
    return null;
  };
  const animateFlight = (onFinish, endDistance = trace.getTotalLength()) => {
    const length = trace.getTotalLength();
    const startTime = performance.now();
    flightInProgress = true;
    rocket.classList.add('visible', 'flying');
    const move = now => {
      const progress = Math.min(1, (now - startTime) / Math.max(1300, Math.min(3000, endDistance * 2.2)));
      const traveled = endDistance * progress;
      const along = trace.getPointAtLength(traveled);
      const next = trace.getPointAtLength(Math.min(length, traveled + 2));
      const rotation = Math.atan2(next.y - along.y, next.x - along.x) * 180 / Math.PI + 90;
      rocket.setAttribute('transform', `translate(${along.x} ${along.y}) rotate(${rotation})`);
      if (progress < 1) flightFrame = requestAnimationFrame(move);
      else {
        flightInProgress = false;
        onFinish();
      }
    };
    flightFrame = requestAnimationFrame(move);
  };

  board.addEventListener('pointerdown', drawStart);
  board.addEventListener('pointermove', drawMove);
  board.addEventListener('pointerup', finishDrawing);
  board.addEventListener('pointercancel', finishDrawing);
  $('#clear-route').addEventListener('click', resetRoute);
  $('#check-route').addEventListener('click', () => {
    if (flightInProgress) { say('The rocket is already flying this route. Wait for the result.'); return; }
    if (points.length < 2) { say('Draw a route from START to DOCK first.'); return; }
    if (distance(points[0], start) > 42 || distance(points.at(-1), goal) > 44) { status.textContent = 'ROUTE INCOMPLETE'; say('The route must begin at START and finish inside the DOCK beacon.'); return; }
    const collision = collisionForRoute();
    if (collision) {
      board.classList.add('route-failed');
      hit.setAttribute('transform', `translate(${collision.point.x} ${collision.point.y})`);
      hit.classList.add('visible');
      status.textContent = 'FLIGHT IN PROGRESS';
      say('The rocket is following the route. Watch for the first asteroid impact.');
      animateFlight(() => {
        rocket.setAttribute('transform', `translate(${collision.point.x} ${collision.point.y}) rotate(90)`);
        rocket.classList.remove('visible', 'flying');
        explosion.setAttribute('transform', `translate(${collision.point.x} ${collision.point.y})`);
        explosion.classList.remove('visible');
        void explosion.getBoundingClientRect();
        explosion.classList.add('visible');
        status.textContent = 'ASTEROID IMPACT';
        say('Impact! The rocket exploded after hitting an asteroid. Clear the route and draw around the field.');
      }, Math.max(0, Math.min(trace.getTotalLength(), collision.routeDistance)));
      return;
    }
    const efficiency = Math.round(Math.max(0, Math.min(100, 100 - Math.max(0, totalLength(points) / distance(start, goal) - 1) * 55)));
    board.classList.add('route-complete');
    status.textContent = 'ROUTE CLEAR';
    say(`Route verified at ${efficiency}% efficiency. The rocket is following your safe flight plan.`);
    animateFlight(() => {
      status.textContent = 'DOCKED AT BEACON';
      completeSubject(`The rocket avoided every asteroid and reached the beacon on a ${efficiency}% efficient route.`);
    });
  });
  resetRoute();
}

if (document.body.dataset.activity === 'history') {
  const historyButton = $('#history-win');
  const crewStatus = $('#crew-status');
  const updateCrewState = () => {
    const selected = $$('.role-choice.selected');
    const hasPilot = selected.some(role => role.dataset.role === 'PILOT');
    const count = selected.length;
    historyButton.disabled = !hasPilot;
    if (!hasPilot) {
      crewStatus.textContent = 'Assign a pilot before the crew can begin the mission.';
      return;
    }
    crewStatus.textContent = count < 2 ? 'Pilot assigned. Add at least one specialist to support the mission.' : `${count} crew members assigned. The mission lead is ready.`;
  };
  $$('.role-choice').forEach(choice => choice.addEventListener('click', () => {
    const hasPilot = $$('.role-choice.selected').some(role => role.dataset.role === 'PILOT');
    if (choice.dataset.role !== 'PILOT' && !hasPilot) { say('Assign the pilot first. The crew cannot begin without a mission lead.'); updateCrewState(); return; }
    if (choice.classList.contains('selected')) { choice.classList.remove('selected'); }
    else if ($$('.role-choice.selected').length < 4) { choice.classList.add('selected'); }
    else { say('The crew can hold four specialists. Remove one before choosing another.'); return; }
    const selected = $$('.role-choice.selected').map(role => role.dataset.role);
    updateCrewState();
    say(selected.length ? `${selected.join(', ')} ${selected.length === 1 ? 'is' : 'are'} assigned to the crew.` : 'Choose a pilot and at least one specialist.');
  }));
  const roleLessons = { PILOT: 'The pilot focuses on navigation and safe flight.', SCIENTIST: 'The scientist studies observations and evidence.', ENGINEER: 'The engineer designs and tests spacecraft systems.', NAVIGATOR: 'The navigator checks the route, timing, and destination.', MEDIC: 'The medic protects crew health during the mission.', WRITER: 'The writer records details so the team can share what it learned.' };
  historyButton.addEventListener('click', () => {
    const selected = $$('.role-choice.selected').map(role => role.dataset.role);
    if (!selected.includes('PILOT')) { say('The mission cannot begin without a pilot to lead navigation and safe flight.'); updateCrewState(); return; }
    if (selected.length < 2) { say('The pilot is ready, but the mission needs at least one specialist.'); return; }
    completeSubject(`${selected.map(role => roleLessons[role]).join(' ')} A pilot gives the crew a safe route while the other specialists add evidence, care, design, and communication.`);
  });
  updateCrewState();
}
