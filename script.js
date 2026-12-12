/* ============================================================
   53 Studios · script.js
   Küçük etkileşimler, büyük gülümsemeler.
   ============================================================ */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- yıl ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- mobil menü ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Menüyü aç');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Menüyü kapat' : 'Menüyü aç');
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeNav();
    });
  }

  /* ---------- kaydırınca beliren bölümler ---------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- dekoratif ribbon ---------- */
  const ribbonTrack = document.getElementById('ribbon-track');
  if (ribbonTrack) {
    const words = ['🎮 oyun', '✨ öğrenme', '🎈 eğlence', '🧩 merak', '🌈 hayal', '💛 sevgi'];
    const copy = words.map((word) => `<span>${word}</span>`).join('');
    ribbonTrack.innerHTML = copy + copy + copy + copy;
  }

  /* ---------- maskot ---------- */
  const mascot = document.getElementById('mascot');
  const speech = document.getElementById('speech');
  const artWrap = mascot ? mascot.closest('.hero-art-wrap') : null;
  const confettiColors = ['#7ED9C3', '#FFD66B', '#FFB7A5', '#8EC9FF', '#C9B6FF', '#FF8A7A'];
  const messages = [
    'Merhaba! Oynamaya hazır mısın? 🎈',
    'Bugün yeni bir şey öğrenmek için harika bir gün! 🌟',
    'Birlikte bir oyun tasarlayalım mı? 🎮',
    'Kıkırdamak en sevdiğim şey! 😄',
    'Aşağıda bir bilmece var, denemek ister misin? 🔍',
    'Küçük adımlarla büyük keşifler! 🚀'
  ];

  let speechTimer;
  let lastMessage = -1;

  function burstConfetti() {
    if (!artWrap || prefersReducedMotion) return;

    for (let i = 0; i < 14; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = `${35 + Math.random() * 30}%`;
      piece.style.top = `${30 + Math.random() * 25}%`;
      piece.style.background = confettiColors[i % confettiColors.length];
      piece.style.setProperty('--dx', `${(Math.random() - 0.5) * 260}px`);
      piece.style.setProperty('--dy', `${80 + Math.random() * 180}px`);
      piece.style.setProperty('--rot', `${(Math.random() - 0.5) * 720}deg`);
      if (Math.random() > 0.5) piece.style.borderRadius = '50%';

      artWrap.appendChild(piece);
      piece.addEventListener('animationend', () => piece.remove(), { once: true });
    }
  }

  if (mascot && speech) {
    mascot.addEventListener('click', () => {
      let index = Math.floor(Math.random() * messages.length);
      if (messages.length > 1 && index === lastMessage) index = (index + 1) % messages.length;
      lastMessage = index;

      speech.textContent = messages[index];
      speech.hidden = false;
      speech.classList.remove('pop');
      void speech.offsetWidth;
      speech.classList.add('pop');

      clearTimeout(speechTimer);
      speechTimer = window.setTimeout(() => {
        speech.hidden = true;
      }, 3600);

      mascot.classList.remove('boing');
      void mascot.offsetWidth;
      mascot.classList.add('boing');

      burstConfetti();
    });
  }

  /* ---------- bilmece köşesi ---------- */
  const riddles = [
    { q: 'Rengârenk kanatlarım var, çiçekten çiçeğe uçarım. Nedir?', a: 'Kelebek 🦋' },
    { q: 'Evim sırtımda, yavaş yavaş yürürüm. Nedir?', a: 'Kaplumbağa 🐢' },
    { q: 'Gökyüzünde parlarım, geceleri yol gösteririm. Nedir?', a: 'Yıldız ⭐' },
    { q: 'Havada süzülürüm, ipim senin elinde. Nedir?', a: 'Uçurtma 🪁' },
    { q: 'Kırmızıyım, yuvarlağım, salataya da girerim. Nedir?', a: 'Domates 🍅' },
    { q: 'Sabah erkenden öterim, herkesi uyandırırım. Nedir?', a: 'Horoz 🐓' },
    { q: 'Yağmur yağdığında açılırım, güneş çıkınca kapanırım. Nedir?', a: 'Şemsiye ☂️' },
    { q: 'Dört ayağım var, kuyruğum sallanır, kemikleri çok severim. Nedir?', a: 'Köpek 🐶' },
    { q: 'İki tekerleğim var, pedal çevirirsin. Nedir?', a: 'Bisiklet 🚲' },
    { q: 'Maymunlar çok sever, kabuğumu soyarım. Nedir?', a: 'Muz 🍌' },
    { q: 'Küçüğüm, tüylüyüm, "miyav" derim. Nedir?', a: 'Kedi 🐱' },
    { q: 'Ne kadar çok alırsam o kadar büyürüm. Nedir?', a: 'Bilgi 📚' }
  ];

  const riddleQuestion = document.getElementById('riddle-question');
  const riddleAnswer = document.getElementById('riddle-answer');
  const riddleNew = document.getElementById('riddle-new');
  const riddleShow = document.getElementById('riddle-show');
  let currentRiddle = -1;

  function pickRiddle() {
    if (!riddles.length) return;

    let index = Math.floor(Math.random() * riddles.length);
    if (riddles.length > 1 && index === currentRiddle) index = (index + 1) % riddles.length;
    currentRiddle = index;

    if (riddleQuestion) riddleQuestion.textContent = riddles[index].q;
    if (riddleAnswer) {
      riddleAnswer.textContent = '';
      riddleAnswer.classList.remove('is-shown');
    }
    if (riddleShow) riddleShow.disabled = false;
  }

  if (riddleQuestion && riddleAnswer && riddleNew && riddleShow) {
    pickRiddle();

    riddleNew.addEventListener('click', pickRiddle);

    riddleShow.addEventListener('click', () => {
      if (currentRiddle < 0) return;
      riddleAnswer.textContent = `Cevap: ${riddles[currentRiddle].a}`;
      riddleAnswer.classList.add('is-shown');
      riddleShow.disabled = true;
    });
  }
})();
