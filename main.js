/* Premium Romantic 3D Surprise Website - JS (main)
   Responsibilities:
   - Cursor glow + mouse-trail hearts
   - Ambient floating hearts
   - Scroll reveal via IntersectionObserver
   - Header quick action navigation
*/

(() => {
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  // Cursor glow
  const glow = $('.cursor-glow');
  let glowEnabled = true;

  function setGlow(x, y){
    if(!glowEnabled || !glow) return;
    glow.style.left = x + 'px';
    glow.style.top = y + 'px';
    glow.style.opacity = 1;
  }

  window.addEventListener('mousemove', (e) => {
    setGlow(e.clientX, e.clientY);

    // Mouse trail hearts
    const layer = $('#heart-mouse-trail');
    if(!layer) return;

    const now = performance.now();
    if(!setGlow._lastTrail) setGlow._lastTrail = 0;
    if(now - setGlow._lastTrail < 80) return;
    setGlow._lastTrail = now;

    const heart = document.createElement('div');
    heart.textContent = '❤';
    heart.style.position = 'absolute';
    heart.style.left = e.clientX + 'px';
    heart.style.top = e.clientY + 'px';
    heart.style.fontSize = (12 + Math.random()*10) + 'px';
    heart.style.opacity = '0.9';
    heart.style.color = 'rgba(255,90,165,0.95)';
    heart.style.textShadow = '0 0 18px rgba(255,90,165,.6)';
    heart.style.transform = 'translate(-50%, -50%)';
    heart.style.pointerEvents = 'none';

    const dx = (Math.random()*2 - 1) * 18;
    const dy = -(20 + Math.random()*30);

    heart.animate([
      { transform: 'translate(-50%, -50%) scale(.9)', opacity: .9, offset: 0 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`, opacity: .0, offset: 1 },
    ], { duration: 800, easing: 'ease-out' });

    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 900);
  });

  window.addEventListener('mouseleave', () => { if(glow) glow.style.opacity = 0; });

  // Ambient floating hearts
  const particleLayer = $('#particle-layer');
  if(particleLayer){
    const count = Math.min(22, Math.floor(window.innerWidth / 50));
    for(let i=0;i<count;i++){
      const h = document.createElement('div');
      h.className = 'float-heart';
      h.textContent = Math.random() > .65 ? '💗' : '❤';
      h.style.left = (Math.random()*100) + 'vw';
      h.style.animationDuration = (8 + Math.random()*10) + 's';
      h.style.animationDelay = (-Math.random()*10) + 's';
      h.style.fontSize = (10 + Math.random()*16) + 'px';
      particleLayer.appendChild(h);
    }
  }

  // Scroll reveal
  const revealEls = $$('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if(e.isIntersecting){
        e.target.classList.add('reveal-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.14 });
  revealEls.forEach(el => io.observe(el));

  // Year
  const year = $('#year');
  if(year) year.textContent = new Date().getFullYear();

  // Header navigation: scroll to sections
  const nav = $('.quick-actions');
  const map = {
    openHeart: '#surprise',
    letter: '#letter',
    gallery: '#gallery',
    reasons: '#reasons',
    surprise: '#surprise',
    music: '#surprise',
    final: '#final'
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if(!btn) return;

    const action = btn.getAttribute('data-action');
    const target = map[action];
    if(target){
      const el = document.querySelector(target);
      if(el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Trigger specific JS events
    if(action === 'music') document.dispatchEvent(new CustomEvent('romance:musicToggle'));
    if(action === 'openHeart') document.dispatchEvent(new CustomEvent('romance:openHeart'));
    if(action === 'letter') document.dispatchEvent(new CustomEvent('romance:readLetter'));
    if(action === 'final') document.dispatchEvent(new CustomEvent('romance:finalStart'));
  });

  // Button ripple coordinates
  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if(!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    btn.style.setProperty('--x', x + '%');
    btn.style.setProperty('--y', y + '%');
  });

  // Hide glow on touch devices (optional)
  if('ontouchstart' in window){
    glowEnabled = false;
  }
})();

