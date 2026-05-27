/* ═══════════════════════════════════════════════════
   FELIZ DÍA MAMÁ MARIBEL — script.js
   Animaciones, interactividad, audio procedural
═══════════════════════════════════════════════════ */

'use strict';

// ─── ESTADO GLOBAL ────────────────────────────────
let currentSection = 1;
let audioCtx = null;
let musicPlaying = false;
let musicNodes = [];
let envelopeOpened = false;
let typewriterInterval = null;
let typewriterPhraseIndex = 0;
let typewriterCharIndex = 0;

// ─── FRASES MÁQUINA DE ESCRIBIR ──────────────────
const typewriterPhrases = [
  "Querida madre realmente es increible el gran esfuerzo que haces por tus 7 hijas.",
  "Se que esto es poco pero te mereces todo lo mejor",
  "Se que aveces puedes ser estricta pero gracias a ello sabemos que esta mal.",
  "Sin duda todo tu sacrificio es grandioso.",
  "Soy la mas feliz de tenerte como mamá. 💖",
];

// ─── NAVEGACIÓN ENTRE SECCIONES ──────────────────
function goToSection(n) {
  const current = document.getElementById(`section${currentSection}`);
  const next    = document.getElementById(`section${n}`);

  if (!next || currentSection === n) return;

  // Salida suave
  current.classList.add('exit');
  current.classList.remove('active');

  setTimeout(() => {
    current.classList.remove('exit');
    next.classList.add('active');
    currentSection = n;

    // Acciones especiales al llegar a cada sección
    onSectionEnter(n);
  }, 700);
}

function onSectionEnter(n) {
  if (n === 1) resetSection1();
  if (n === 2) initSection2();
  if (n === 3) initSection3();
  if (n === 4) initSection4();
  if (n === 5) initSection5();
  if (n === 6) initSection6();
}

// ─── SECCIÓN 1 — INICIO ──────────────────────────
function resetSection1() {
  envelopeOpened = false;
}

function createPetals() {
  const container = document.getElementById('petalsContainer');
  container.innerHTML = '';
  const emojis = ['🌸', '🌺', '🌷', '💮'];

  for (let i = 0; i < 18; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal-fall';
    petal.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    petal.style.cssText = `
      left: ${Math.random() * 100}%;
      animation-duration: ${4 + Math.random() * 5}s;
      animation-delay: ${Math.random() * 6}s;
      font-size: ${0.7 + Math.random() * 0.8}rem;
    `;
    container.appendChild(petal);
  }
}

// ─── SECCIÓN 2 — CARTA ───────────────────────────
function initSection2() {
  // Resetear estado
  const envelope   = document.getElementById('envelope');
  const paper      = document.getElementById('letterPaper');
  const btn2       = document.getElementById('btn2');
  if (envelope) {
    envelope.classList.remove('open');
    envelope.style.animation = 'envelopeFloat 3s ease-in-out infinite';
  }
  if (paper) {
    paper.classList.remove('revealed');
  }
  if (btn2) btn2.style.display = 'none';
  envelopeOpened = false;

  createLetterHearts();
}

function openEnvelope() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  const envelope = document.getElementById('envelope');
  const paper    = document.getElementById('letterPaper');
  const btn2     = document.getElementById('btn2');

  // Deja de flotar
  envelope.style.animation = 'none';

  // Abre el sobre
  envelope.classList.add('open');

  // Saca el papel después de un momento
  setTimeout(() => {
    paper.classList.add('revealed');
    spawnLetterHearts();
  }, 600);

  // Muestra el botón siguiente
  setTimeout(() => {
    if (btn2) btn2.style.display = 'inline-flex';
  }, 2000);
}

function createLetterHearts() {
  const container = document.getElementById('letterHearts');
  if (!container) return;
  container.innerHTML = '';
}

function spawnLetterHearts() {
  const container = document.getElementById('letterHearts');
  if (!container) return;
  const hearts = ['💖', '💕', '💗', '💓'];

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.style.cssText = `
        position: absolute;
        font-size: ${0.8 + Math.random() * 0.8}rem;
        left: ${20 + Math.random() * 60}%;
        top: -10px;
        animation: heartFall ${2 + Math.random() * 2}s ease-out forwards;
        opacity: 0.8;
      `;
      h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      container.appendChild(h);
      setTimeout(() => h.remove(), 4000);
    }, i * 200);
  }
}

// ─── SECCIÓN 3 — GALAXIA ─────────────────────────
function initSection3() {
  drawCosmicHeart();
  startHeartbeat();
}

function drawCosmicHeart() {
  const canvas = document.getElementById('heartCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = 160;
  canvas.width = size;
  canvas.height = size;

  let frame = 0;
  const particles = [];

  // Genera puntos en forma de corazón
  for (let t = 0; t < Math.PI * 2; t += 0.05) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    particles.push({
      bx: (x / 17) * 55 + size / 2,
      by: (y / 17) * 55 + size / 2,
      x: Math.random() * size,
      y: Math.random() * size,
      vx: 0, vy: 0,
      size: 1 + Math.random() * 2,
      alpha: 0.4 + Math.random() * 0.6,
      hue: Math.random() * 60 + 300, // rojo-rosa
    });
  }

  // Partículas extras de relleno interior
  for (let i = 0; i < 80; i++) {
    const t = Math.random() * Math.PI * 2;
    const r = Math.random();
    const x = 16 * Math.pow(Math.sin(t), 3) * r;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * r;
    particles.push({
      bx: (x / 17) * 55 + size / 2,
      by: (y / 17) * 55 + size / 2,
      x: Math.random() * size,
      y: Math.random() * size,
      vx: 0, vy: 0,
      size: 0.8 + Math.random() * 1.5,
      alpha: 0.2 + Math.random() * 0.5,
      hue: Math.random() * 40 + 320,
    });
  }

  function animate() {
    ctx.clearRect(0, 0, size, size);
    const pulse = 1 + Math.sin(frame * 0.04) * 0.05;

    particles.forEach(p => {
      const tx = p.bx + (p.bx - size / 2) * (pulse - 1);
      const ty = p.by + (p.by - size / 2) * (pulse - 1);

      p.vx += (tx - p.x) * 0.06;
      p.vy += (ty - p.y) * 0.06;
      p.vx *= 0.85;
      p.vy *= 0.85;
      p.x  += p.vx;
      p.y  += p.vy;

      const glimmer = 0.5 + Math.random() * 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * glimmer, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue + Math.sin(frame * 0.02) * 20}, 100%, 70%, ${p.alpha * glimmer})`;
      ctx.fill();
    });

    // Aura
    const grd = ctx.createRadialGradient(size / 2, size / 2, 10, size / 2, size / 2, 80 * pulse);
    grd.addColorStop(0, 'rgba(255,100,180,0.08)');
    grd.addColorStop(1, 'rgba(100,0,200,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, size, size);

    frame++;
    if (currentSection === 3) {
      requestAnimationFrame(animate);
    }
  }

  animate();
}

function startHeartbeat() {
  const heart = document.getElementById('cosmicHeart');
  if (!heart) return;
  let scale = 1;
  let growing = true;
  setInterval(() => {
    if (!document.getElementById('section3').classList.contains('active')) return;
    if (growing) {
      scale += 0.008;
      if (scale >= 1.08) growing = false;
    } else {
      scale -= 0.008;
      if (scale <= 1) growing = true;
    }
    heart.style.transform = `translate(-50%, -50%) scale(${scale})`;
  }, 16);
}

// ─── SECCIÓN 4 — POLAROIDS ───────────────────────
function initSection4() {
  // Reset polaroids
  document.querySelectorAll('.polaroid').forEach(p => p.classList.remove('flipped'));
}

function flipPolaroid(el) {
  el.classList.toggle('flipped');
}

// ─── SECCIÓN 5 — MÁQUINA DE ESCRIBIR ─────────────
function initSection5() {
  clearInterval(typewriterInterval);
  typewriterPhraseIndex = 0;
  typewriterCharIndex   = 0;

  const textEl = document.getElementById('typewriterText');
  const btn5   = document.getElementById('btn5');
  const dotsEl = document.getElementById('phraseDots');

  if (!textEl || !dotsEl) return;

  // Dots indicadores
  dotsEl.innerHTML = '';
  typewriterPhrases.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dotsEl.appendChild(dot);
  });

  textEl.textContent = '';
  btn5.style.opacity = '0';
  btn5.style.pointerEvents = 'none';

  function typeChar() {
    const phrase = typewriterPhrases[typewriterPhraseIndex];

    if (typewriterCharIndex < phrase.length) {
      textEl.textContent = phrase.slice(0, typewriterCharIndex + 1);
      typewriterCharIndex++;
    } else {
      // Pausa al final de frase
      clearInterval(typewriterInterval);
      setTimeout(() => {
        if (!document.getElementById('section5').classList.contains('active')) return;

        // Borrar
        let delIdx = phrase.length;
        const delInterval = setInterval(() => {
          delIdx--;
          textEl.textContent = phrase.slice(0, delIdx);
          if (delIdx <= 0) {
            clearInterval(delInterval);

            typewriterPhraseIndex++;
            typewriterCharIndex = 0;

            if (typewriterPhraseIndex >= typewriterPhrases.length) {
              // Terminó todas las frases
              textEl.textContent = typewriterPhrases[typewriterPhrases.length - 1];
              btn5.style.opacity = '1';
              btn5.style.pointerEvents = 'all';
              return;
            }

            // Actualiza dots
            dotsEl.querySelectorAll('.dot').forEach((d, i) => {
              d.classList.toggle('active', i === typewriterPhraseIndex);
            });

            // Empieza la siguiente frase
            typewriterInterval = setInterval(typeChar, 45);
          }
        }, 25);
      }, 2200);
    }
  }

  typewriterInterval = setInterval(typeChar, 45);
}

// ─── SECCIÓN 6 — FINAL ───────────────────────────
function initSection6() {
  spawnFinalHearts();
}

function spawnFinalHearts() {
  const container = document.getElementById('finalHeartsRain');
  if (!container) return;
  container.innerHTML = '';

  const hearts = ['💖', '💕', '💗', '💓', '💞', '💝', '🌸', '✨'];

  for (let i = 0; i < 30; i++) {
    const h = document.createElement('div');
    h.style.cssText = `
      position: absolute;
      font-size: ${0.8 + Math.random() * 1.5}rem;
      left: ${Math.random() * 100}%;
      top: -40px;
      animation: heartFall ${4 + Math.random() * 6}s linear ${Math.random() * 3}s infinite;
      opacity: 0.6;
    `;
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    container.appendChild(h);
  }
}

// ─── CANVAS FONDO GLOBAL ─────────────────────────
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let w = canvas.width  = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  let frame = 0;

  // Estrellas
  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.3 + Math.random() * 1.5,
    speed: 0.002 + Math.random() * 0.008,
    phase: Math.random() * Math.PI * 2,
  }));

  // Partículas de polvo mágico
  const dust = Array.from({ length: 40 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 3,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    hue: Math.random() * 60 + 280,
    alpha: 0.1 + Math.random() * 0.3,
    phase: Math.random() * Math.PI * 2,
  }));

  function drawFrame() {
    // Fondo degradado
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0d0628');
    grad.addColorStop(0.4, '#150836');
    grad.addColorStop(0.7, '#1a0a4a');
    grad.addColorStop(1, '#0d0628');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Nebulosas suaves
    const nebTime = frame * 0.003;
    const neb1 = ctx.createRadialGradient(
      w * 0.3 + Math.sin(nebTime) * 30, h * 0.3,   10,
      w * 0.3 + Math.sin(nebTime) * 30, h * 0.3, 200
    );
    neb1.addColorStop(0, 'rgba(199,125,255,0.06)');
    neb1.addColorStop(1, 'transparent');
    ctx.fillStyle = neb1;
    ctx.fillRect(0, 0, w, h);

    const neb2 = ctx.createRadialGradient(
      w * 0.7 + Math.cos(nebTime * 0.7) * 40, h * 0.6,  10,
      w * 0.7 + Math.cos(nebTime * 0.7) * 40, h * 0.6, 180
    );
    neb2.addColorStop(0, 'rgba(233,30,140,0.05)');
    neb2.addColorStop(1, 'transparent');
    ctx.fillStyle = neb2;
    ctx.fillRect(0, 0, w, h);

    // Estrellas
    stars.forEach(s => {
      const a = 0.4 + 0.6 * Math.sin(frame * s.speed + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
    });

    // Polvo mágico
    dust.forEach(d => {
      d.x += d.vx;
      d.y += d.vy;
      if (d.x < 0) d.x = w;
      if (d.x > w) d.x = 0;
      if (d.y < 0) d.y = h;
      if (d.y > h) d.y = 0;
      const a = d.alpha * (0.5 + 0.5 * Math.sin(frame * 0.02 + d.phase));
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${d.hue}, 100%, 80%, ${a})`;
      ctx.fill();
    });

    frame++;
    requestAnimationFrame(drawFrame);
  }

  drawFrame();

  window.addEventListener('resize', () => {
    w = canvas.width  = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });
}

// ─── LLUVIA DE CORAZONES GLOBAL ───────────────────
function initGlobalHeartRain() {
  const container = document.getElementById('heartsRain');
  const heartEmojis = ['💖', '💕', '💗', '💓'];

  setInterval(() => {
    if (Math.random() > 0.4) return; // no siempre
    const h = document.createElement('div');
    h.className = 'heart-drop';
    h.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${0.6 + Math.random() * 0.8}rem;
      animation-duration: ${6 + Math.random() * 8}s;
      animation-delay: 0s;
    `;
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    container.appendChild(h);
    setTimeout(() => h.remove(), 15000);
  }, 1200);
}

// ─── MÚSICA PROCEDURAL (Web Audio API) ───────────
function initAudio() {
  const btn = document.getElementById('musicBtn');
  btn.addEventListener('click', toggleMusic);
}

function toggleMusic() {
  if (!musicPlaying) {
    startMusic();
  } else {
    stopMusic();
  }
}

function startMusic() {
  const audio = document.getElementById('bgMusic');
  audio.volume = 0.4;
  audio.play();
  musicPlaying = true;
  document.getElementById('musicBtn').classList.add('playing');
}

function stopMusic() {
  const audio = document.getElementById('bgMusic');
  audio.pause();
  audio.currentTime = 0;
  musicPlaying = false;
  document.getElementById('musicBtn').classList.remove('playing');
}

function playMelody() {
  if (!musicPlaying || !audioCtx) return;

  // Notas de una melodía suave (Hz)
  const notes = [
    261.63, 293.66, 329.63, 349.23, 392.00, 440.00,  // C4-A4
    493.88, 523.25, 587.33, 659.25, 698.46, 783.99    // B4-G5
  ];

  // Progresión armónica sencilla (Do Mayor / La menor suave)
  const melody = [
    523.25, 493.88, 440.00, 392.00,
    349.23, 329.63, 293.66, 261.63,
    293.66, 329.63, 349.23, 392.00,
    440.00, 493.88, 523.25, 523.25,
  ];

  const bpm  = 68;
  const beat = 60 / bpm;
  let time   = audioCtx.currentTime + 0.1;

  // Reverb simple con delay
  const delay = audioCtx.createDelay(1.0);
  delay.delayTime.value = beat * 0.75;

  const feedback = audioCtx.createGain();
  feedback.gain.value = 0.25;

  const masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.08;

  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(masterGain);
  masterGain.connect(audioCtx.destination);
  musicNodes.push(masterGain);

  // Pad de fondo (acorde suave)
  const chords = [261.63, 329.63, 392.00]; // Do Mayor
  chords.forEach(freq => {
    const osc = audioCtx.createOscillator();
    const g   = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0, audioCtx.currentTime);
    g.gain.linearRampToValueAtTime(0.04, audioCtx.currentTime + 2);
    osc.connect(g);
    g.connect(masterGain);
    osc.start();
    musicNodes.push(osc);
    musicNodes.push(g);
  });

  // Melodía principal
  melody.forEach((freq, i) => {
    const osc  = audioCtx.createOscillator();
    const env  = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    const noteStart = time + i * beat;
    const noteDur   = beat * 0.8;

    env.gain.setValueAtTime(0, noteStart);
    env.gain.linearRampToValueAtTime(0.12, noteStart + 0.05);
    env.gain.linearRampToValueAtTime(0.06, noteStart + noteDur * 0.5);
    env.gain.linearRampToValueAtTime(0, noteStart + noteDur);

    osc.connect(env);
    env.connect(delay);
    env.connect(masterGain);
    osc.start(noteStart);
    osc.stop(noteStart + noteDur + 0.1);

    musicNodes.push(osc);
    musicNodes.push(env);
  });

  // Repite la melodía
  const totalDuration = melody.length * beat * 1000;
  setTimeout(() => {
    if (musicPlaying) playMelody();
  }, totalDuration + 200);
}

// ─── INICIALIZACIÓN ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initBackgroundCanvas();
  createPetals();
  initGlobalHeartRain();
  initAudio();
  onSectionEnter(1);

  // Activa la sección 1 con animación de entrada
  setTimeout(() => {
    document.getElementById('section1').classList.add('active');
  }, 100);
});
