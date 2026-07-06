/* Premium Romantic 3D Surprise Website - JS (surprise)
   Implements:
   - Surprise sequence (hearts explode, music controls, floating messages, sparkles, transitions)
   - Typing love letter animation + replay
   - Love counter (animated)
   - Heart catch game
   - Final cinematic love + confetti/heart explosion
*/

(() => {
  const $ = (sel, root=document) => root.querySelector(sel);

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Elements
  const bgMusic = $('#bgMusic');
  const musicToggleBtn = $('#musicToggle');

  const openHeartBtn = $('#openHeartBtn');
  const startSurpriseBtn = $('#startSurpriseBtn');
  const toggleSparklesBtn = $('#toggleSparklesBtn');

  const letterText = $('#letterText');
  const replayLetterBtn = $('#replayLetterBtn');
  const jumpGalleryBtn = $('#jumpGalleryBtn');

  const daysEl = $('#days');
  const hoursEl = $('#hours');
  const minutesEl = $('#minutes');
  const secondsEl = $('#seconds');

  const scoreEl = $('#score');
  const targetEl = $('#target');
  const gameArea = $('#gameArea');
  const startGameBtn = $('#startGameBtn');
  const resetGameBtn = $('#resetGameBtn');
  const gameMessage = $('#gameMessage');

  const startGameCard = gameMessage;

  const gameUnlocked = { done: false };

  const iloveyou = $('#iloveyou');
  const finalQuestion = $('#finalQuestion');
  const finalButtons = $('.final-buttons');
  const yesBtn = $('#yesBtn');
  const ofcourseBtn = $('#ofcourseBtn');
  const finalSuccess = $('#finalSuccess');

  const confettiLayer = $('#confetti');
  const fireworksLayer = $('#fireworks');
  const sparkleOverlay = $('#sparkle-overlay');
  const heartExplosionLayer = $('#heart-explosion-layer');

  // Music
  function setMusicButtonPlaying(playing){
    if(!musicToggleBtn) return;
    musicToggleBtn.textContent = playing ? '⏸ Pause' : '▶ Play';
  }

  function toggleMusic(){
    if(!bgMusic) return;
    if(bgMusic.paused){
      bgMusic.play().then(()=>{
        setMusicButtonPlaying(true);
      }).catch(()=>{
        // Autoplay may be blocked; keep UI consistent
        setMusicButtonPlaying(false);
      });
    } else {
      bgMusic.pause();
      setMusicButtonPlaying(false);
    }
  }

  if(musicToggleBtn){
    musicToggleBtn.addEventListener('click', () => toggleMusic());
  }

  document.addEventListener('romance:musicToggle', () => toggleMusic());

  // Surprise: hearts explode
  function spawnHeartBurst(){
    if(prefersReduced) return;
    const layer = heartExplosionLayer;
    if(!layer) return;
    layer.innerHTML = '';

    const burstCount = 70;
    for(let i=0;i<burstCount;i++){
      const dot = document.createElement('div');
      const txt = Math.random()>.6 ? '💖' : (Math.random()>.5 ? '❤' : '💗');
      dot.textContent = txt;
      dot.style.position='absolute';
      dot.style.left = (50 + (Math.random()*2-1)*18) + '%';
      dot.style.top = (40 + (Math.random()*2-1)*18) + '%';
      dot.style.fontSize = (12 + Math.random()*18) + 'px';
      dot.style.opacity = '0.95';
      dot.style.textShadow = '0 0 22px rgba(255,90,165,.6)';
      dot.style.pointerEvents='none';

      const angle = (Math.PI*2) * (i/burstCount);
      const radius = 120 + Math.random()*100;
      const dx = Math.cos(angle) * radius;
      const dy = Math.sin(angle) * radius;

      dot.animate([
        { transform: 'translate(-50%, -50%) scale(.7)', opacity: .0 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.2)`, opacity: .95, offset: .25 },
        { transform: `translate(calc(-50% + ${dx*1.2}px), calc(-50% + ${dy*1.2}px)) scale(.7)`, opacity: 0 }
      ], { duration: 1100 + Math.random()*400, easing:'cubic-bezier(.2,.9,.2,1)' });

      layer.appendChild(dot);
    }
    setTimeout(()=>{ layer.innerHTML=''; }, 1700);
  }

  // Sparkles fill screen
  let sparklesOn = true;
  function toggleSparkles(force){
    sparklesOn = typeof force === 'boolean' ? force : !sparklesOn;
    if(!sparklesOn) sparkleOverlay.style.display = 'none';
    else sparkleOverlay.style.display = 'block';
  }

  function startSparkles(){
    if(prefersReduced) return;
    if(!sparkleOverlay) return;
    sparkleOverlay.style.display = 'block';
    sparkleOverlay.innerHTML = '';

    const count = Math.min(140, Math.floor(window.innerWidth/8));
    for(let i=0;i<count;i++){
      const s = document.createElement('div');
      s.textContent = Math.random() > .5 ? '✦' : '✧';
      s.style.position='absolute';
      s.style.left = (Math.random()*100) + 'vw';
      s.style.top = (Math.random()*100) + 'vh';
      s.style.fontSize = (10 + Math.random()*16) + 'px';
      s.style.opacity = 0;
      s.style.textShadow = '0 0 25px rgba(255,90,165,.45), 0 0 45px rgba(184,156,255,.28)';
      s.style.pointerEvents='none';

      const dur = 900 + Math.random()*1100;
      const delay = Math.random()*600;
      s.animate([
        { transform: 'translateZ(0) scale(.6) rotate(0deg)', opacity: 0 },
        { opacity: 1, offset: .25 },
        { transform: 'translateZ(0) scale(1.25) rotate(220deg)', opacity: 0 }
      ], { duration: dur, delay, easing:'ease-out', iterations: 1 });

      sparkleOverlay.appendChild(s);
    }

    setTimeout(()=>{ sparkleOverlay.innerHTML=''; }, 1900);
  }

  if(toggleSparklesBtn){
    toggleSparklesBtn.addEventListener('click', ()=>{
      toggleSparkles();
      if(sparklesOn) startSparkles();
    });
  }

  // Floating love messages
  function showLoveMessages(){
    const container = document.createElement('div');
    container.style.position='fixed';
    container.style.inset='0';
    container.style.pointerEvents='none';
    container.style.zIndex='60';
    document.body.appendChild(container);

    const messages = [
      'You are my favorite place 💞',
      'Forever looks good on us ✨',
      'I choose you. Always ❤️',
      'My heart is yours 💗',
      'You make life magical ✦'
    ];

    const count = 8;
    for(let i=0;i<count;i++){
      const p = document.createElement('div');
      p.textContent = messages[Math.floor(Math.random()*messages.length)];
      p.style.position='absolute';
      p.style.left = (10 + Math.random()*80) + 'vw';
      p.style.top = (50 + Math.random()*10) + 'vh';
      p.style.transform='translate(-50%, -50%)';
      p.style.fontFamily='"Dancing Script"', cursive;
      p.style.fontSize = (14 + Math.random()*16) + 'px';
      p.style.color = 'rgba(255,255,255,.92)';
      p.style.textShadow = '0 0 22px rgba(255,90,165,.35)';
      p.style.opacity='0';

      const dur = 1500 + Math.random()*900;
      p.animate([
        { opacity: 0, transform: 'translate(-50%, -10%) scale(.92) rotate(-2deg)' },
        { opacity: 1, transform: 'translate(-50%, -50%) scale(1.02) rotate(2deg)', offset: .35 },
        { opacity: 0, transform: 'translate(-50%, -120%) scale(1.08) rotate(12deg)' }
      ], { duration: dur, easing:'ease-out', iterations: 1 });

      container.appendChild(p);
    }

    setTimeout(()=>container.remove(), 2400);
  }

  // Cinematic transition
  function cinematicTransition(){
    if(prefersReduced) return;
    document.body.animate([
      { filter:'blur(0px)', opacity:1 },
      { filter:'blur(6px)', opacity:.78 },
      { filter:'blur(0px)', opacity:1 }
    ], { duration: 950, easing:'cubic-bezier(.2,.9,.2,1)' });
  }

  let surpriseDone = false;
  function runSurprise(){
    if(surpriseDone) return;
    surpriseDone = true;

    // sequence with timings
    spawnHeartBurst();

    setTimeout(() => {
      // Music starts
      if(bgMusic){
        toggleMusic();
      }
    }, 350);

    setTimeout(() => showLoveMessages(), 650);

    setTimeout(() => {
      toggleSparkles(true);
      startSparkles();
    }, 900);

    setTimeout(() => {
      cinematicTransition();
      // Smoothly scroll to letter
      const letter = document.querySelector('#letter');
      if(letter) letter.scrollIntoView({ behavior:'smooth', block:'start' });
    }, 1450);
  }

  if(openHeartBtn) openHeartBtn.addEventListener('click', () => {
    runSurprise();
    // also start letter typing later
    setTimeout(()=>document.dispatchEvent(new CustomEvent('romance:readLetter')), 1200);
  });

  if(startSurpriseBtn) startSurpriseBtn.addEventListener('click', () => runSurprise());
  document.addEventListener('romance:openHeart', ()=>{
    runSurprise();
    setTimeout(()=>document.dispatchEvent(new CustomEvent('romance:readLetter')), 1200);
  });

  // Letter typing
  const fullLetter = `My Dear Love,

Every moment with you is my favorite memory.
You make my life brighter, happier, and more beautiful.
Thank you for always being there.
You are my biggest happiness.
I love you forever. ❤️`;

  function typeLetter(text){
    if(!letterText) return;
    letterText.textContent = '';

    const speed = prefersReduced ? 0 : 22; // ms per char
    let i = 0;

    function tick(){
      letterText.textContent = text.slice(0, i);
      i++;
      if(i <= text.length) setTimeout(tick, speed);
    }

    tick();
  }

  function readLetter(){
    // Restart typing
    typeLetter(fullLetter);
  }

  if(replayLetterBtn) replayLetterBtn.addEventListener('click', readLetter);
  if(jumpGalleryBtn) jumpGalleryBtn.addEventListener('click', ()=>{
    document.querySelector('#gallery')?.scrollIntoView({behavior:'smooth', block:'start'});
  });

  document.addEventListener('romance:readLetter', ()=>{
    const letter = document.querySelector('#letter');
    if(letter) letter.scrollIntoView({behavior:'smooth', block:'start'});
    readLetter();
  });

  // Start letter typing on load (subtle)
  setTimeout(readLetter, 900);

  // Love counter
  // You can edit START_DATE to your anniversary.
  const START_DATE = new Date('2024-01-01T00:00:00');

  function pad2(n){ return String(n).padStart(2,'0'); }

  function updateCounter(){
    const now = new Date();
    const diff = Math.max(0, now - START_DATE);
    const totalSeconds = Math.floor(diff/1000);
    const days = Math.floor(totalSeconds / (3600*24));
    const hours = Math.floor((totalSeconds % (3600*24)) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl && (daysEl.textContent = pad2(Math.min(days, 99)).toString().padStart(2,'0'));
    hoursEl && (hoursEl.textContent = pad2(hours));
    minutesEl && (minutesEl.textContent = pad2(minutes));
    secondsEl && (secondsEl.textContent = pad2(seconds));
  }

  updateCounter();
  setInterval(updateCounter, 1000);

  // Heart Catch Game
  let score = 0;
  let running = false;
  let spawnTimer = null;
  let hearts = [];

  const target = 25;
  if(targetEl) targetEl.textContent = String(target);

  function setScore(v){ score = v; if(scoreEl) scoreEl.textContent = String(score); }

  function showGameMessage(text){
    if(!gameMessage) return;
    gameMessage.innerHTML = `<div class="game-msg-card"><div class="game-msg-title">${text}</div><p class="muted">Tap falling hearts and keep going 💗</p></div>`;
  }

  function spawnHeart(){
    if(!running) return;
    const heart = document.createElement('div');
    heart.className = 'fall-heart';
    heart.textContent = Math.random() > .5 ? '💖' : '❤';

    const rect = gameArea.getBoundingClientRect();
    const x = Math.random()*rect.width;
    const duration = 1200 + Math.random()*900;

    heart.style.left = x + 'px';
    heart.style.animationDuration = duration + 'ms';

    const life = duration;
    heart.addEventListener('click', () => {
      if(!running) return;
      score += 1;
      setScore(score);
      heart.style.transition = 'transform .15s ease, opacity .15s ease';
      heart.style.transform = 'translate(-50%, -50%) scale(1.6)';
      heart.style.opacity = '0';
      heart.remove();

      if(score >= target && !gameUnlocked.done){
        gameUnlocked.done = true;
        running = false;
        stopSpawning();
        showUnlockedMessage();
      }
    });

    hearts.push(heart);
    gameArea.appendChild(heart);

    setTimeout(()=>{
      if(heart && heart.parentElement){
        heart.remove();
      }
    }, life);
  }

  function startSpawning(){
    running = true;
    gameUnlocked.done = false;
    setScore(0);
    if(gameArea) gameArea.innerHTML='';
    if(spawnTimer) clearInterval(spawnTimer);

    showGameMessage('Go catch my love!');

    spawnTimer = setInterval(()=>{
      if(!running) return;
      // spawn 1 or sometimes 2
      spawnHeart();
      if(Math.random()>.7) setTimeout(spawnHeart, 220);
    }, 700);
  }

  function stopSpawning(){
    running = false;
    if(spawnTimer) clearInterval(spawnTimer);
  }

  function showUnlockedMessage(){
    if(!gameMessage) return;
    gameMessage.innerHTML = `
      <div class="game-msg-card">
        <div class="game-msg-title">You have unlocked my biggest surprise ❤️</div>
        <p class="muted">Scroll for the final cinematic moment ✨</p>
      </div>`;

    setTimeout(()=>{
      document.dispatchEvent(new CustomEvent('romance:finalStart'));
    }, 700);
  }

  startGameBtn && startGameBtn.addEventListener('click', () => startSpawning());
  resetGameBtn && resetGameBtn.addEventListener('click', () => {
    stopSpawning();
    gameArea && (gameArea.innerHTML='');
    gameUnlocked.done = false;
    setScore(0);
    if(gameMessage){
      gameMessage.innerHTML = `
        <div class="game-msg-card">
          <div class="game-msg-title">Ready?</div>
          <p class="muted">Press Start. Collect enough hearts to unlock the biggest surprise.</p>
        </div>`;
    }
  });

  // Final Surprise
  function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }

  function makeConfetti(){
    if(prefersReduced) return;
    if(!confettiLayer) return;
    confettiLayer.innerHTML='';

    const colors = ['#ff5aa5','#b89cff','#ffd3c2','#ffffff','#f6c177'];
    const count = 220;

    for(let i=0;i<count;i++){
      const c = document.createElement('div');
      const w = 6 + Math.random()*8;
      const h = 10 + Math.random()*14;
      c.style.width = w+'px';
      c.style.height = h+'px';
      c.style.position='absolute';
      c.style.left = (20 + Math.random()*60) + 'vw';
      c.style.top = (-10 - Math.random()*30) + 'vh';
      c.style.background = colors[Math.floor(Math.random()*colors.length)];
      c.style.borderRadius = (Math.random()>.5?'2px 6px 2px 6px':'999px');
      c.style.opacity = .95;
      c.style.transform = 'rotate(0deg)';
      c.style.pointerEvents='none';

      const rot = (Math.random()*360);
      const dx = (Math.random()*2-1)*240;
      const dy = 110 + Math.random()*20;
      const dur = 1600 + Math.random()*1100;

      c.animate([
        { transform: `translate(-50%, -50%) rotate(0deg)`, offset:0 },
        { transform: `translate(calc(-50% + ${dx}px), calc(${dy}vh - 50%)) rotate(${rot}deg)`, offset:1 }
      ], { duration: dur, easing:'cubic-bezier(.2,.9,.2,1)', fill:'forwards' });

      confettiLayer.appendChild(c);
    }

    setTimeout(()=>{ confettiLayer.innerHTML=''; }, 3200);
  }

  async function playIAmLoveYou(){
    if(!iloveyou) return;
    iloveyou.innerHTML='';
    iloveyou.classList.add('letter-anim');

    const text = 'I LOVE YOU';
    const spans = text.split('').map(ch => `<span>${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
    iloveyou.innerHTML = spans;

    const all = iloveyou.querySelectorAll('span');
    all.forEach((sp, idx) => {
      sp.style.animationDelay = (idx * 60) + 'ms';
    });

    await sleep(prefersReduced ? 50 : text.length*60 + 350);
  }

  let finalPlayed = false;

  async function startFinal(){
    if(finalPlayed) return;
    finalPlayed = true;

    const finalSection = document.querySelector('#final');
    if(finalSection) finalSection.scrollIntoView({behavior:'smooth', block:'start'});

    await playIAmLoveYou();

    finalQuestion && (finalQuestion.hidden = false);
    startSparkles();
  }

  document.addEventListener('romance:finalStart', ()=>{ startFinal(); });
  document.addEventListener('click', (e)=>{
    const b = e.target.closest('#finalQuestion button');
    if(!b) return;
  });

  function heartExplosionSmall(){
    spawnHeartBurst();
  }

  function glowPulse(){
    const el = document.querySelector('#final');
    if(!el || prefersReduced) return;
    el.animate([
      { boxShadow:'0 0 0 rgba(0,0,0,0)', transform:'translateZ(0)' },
      { boxShadow:'0 0 120px rgba(255,90,165,.22)', transform:'translateY(-2px)' },
      { boxShadow:'0 0 0 rgba(0,0,0,0)', transform:'translateY(0px)' }
    ], { duration: 900, easing:'cubic-bezier(.2,.9,.2,1)' });
  }

  async function onYes(){
    // Confetti + heart explosion + glow + message
    await Promise.resolve();
    makeConfetti();
    heartExplosionSmall();
    glowPulse();

    finalQuestion && (finalQuestion.hidden = true);
    finalSuccess && (finalSuccess.hidden = false);

    if(finalSuccess){
      finalSuccess.animate([
        { transform:'translateY(10px) scale(.98)', opacity:.6 },
        { transform:'translateY(0) scale(1)', opacity:1 }
      ], { duration: 650, easing:'ease-out' });
    }

    // Fireworks overlay: simple sparkle burst
    if(prefersReduced) return;
    if(fireworksLayer){
      fireworksLayer.innerHTML='';
      for(let i=0;i<18;i++){
        const f = document.createElement('div');
        f.textContent = Math.random()>.5?'✨':'✦';
        f.style.position='absolute';
        f.style.left=(45 + Math.random()*10)+'%';
        f.style.top=(35 + Math.random()*20)+'%';
        f.style.fontSize=(18 + Math.random()*22)+'px';
        f.style.opacity='0';
        f.style.textShadow='0 0 30px rgba(184,156,255,.35)';
        f.style.pointerEvents='none';
        f.animate([
          { opacity:0, transform:'translate(-50%,-50%) scale(.8)' },
          { opacity:1, transform:'translate(calc(-50% + 0px), calc(-50% - '+(120+Math.random()*120)+'px)) scale(1.2)' },
          { opacity:0, transform:'translate(calc(-50% + 0px), calc(-50% - '+(260+Math.random()*160)+'px)) scale(.9)' }
        ], { duration: 1200 + Math.random()*700, easing:'ease-out', fill:'forwards' });
        fireworksLayer.appendChild(f);
      }
      setTimeout(()=>{ fireworksLayer.innerHTML=''; }, 2400);
    }
  }

  yesBtn && yesBtn.addEventListener('click', onYes);
  ofcourseBtn && ofcourseBtn.addEventListener('click', onYes);

  // Sparkles overlay initial hidden state
  if(sparkleOverlay) sparkleOverlay.style.display = 'none';
  if(confettiLayer) confettiLayer.style.display = 'block';
})();

