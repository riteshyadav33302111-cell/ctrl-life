// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

/* =========================================
   1. CUSTOM AWWWARDS-STYLE CURSOR
   ========================================= */
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

// Inject Cursor CSS dynamically
const cursorStyle = document.createElement('style');
cursorStyle.innerHTML = `
  body { cursor: none; }
  .custom-cursor {
    position: fixed; top: 0; left: 0; width: 20px; height: 20px;
    border: 2px solid var(--green); border-radius: 50%;
    transform: translate(-50%, -50%); pointer-events: none; z-index: 9999;
    transition: width 0.2s, height 0.2s, background 0.2s;
    mix-blend-mode: difference;
  }
  .custom-cursor.hover {
    width: 50px; height: 50px; background: rgba(0, 255, 159, 0.2);
  }
`;
document.head.appendChild(cursorStyle);

// Track Mouse Movement
document.addEventListener('mousemove', (e) => {
  gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
});

// Add hover effect to interactive elements
const interactives = document.querySelectorAll('a, button, .error-card');
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

/* =========================================
   2. SCROLL PROGRESS BAR
   ========================================= */
gsap.to("#progress-bar", {
  width: "100%", ease: "none",
  scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 0.1 }
});

/* =========================================
   3. HERO TERMINAL TYPING EFFECT
   ========================================= */
const terminalText = `Initializing life.exe...
Loading developer environment...
[WARN] Sleep cycle corrupted.
[ERROR] Overthinking process taking 99% CPU.

User attempting to master DSA and Web Dev...
Proceed with extreme caution.`;

let i = 0;
const terminalEl = document.getElementById('terminal-text');
function typeWriter() {
  if (i < terminalText.length) {
    terminalEl.innerHTML += terminalText.charAt(i);
    i++;
    setTimeout(typeWriter, 35);
  }
}
setTimeout(typeWriter, 1000);

/* =========================================
   4. CHAOS SECTION - BUG FIXING
   ========================================= */
gsap.utils.toArray('.error-card').forEach((card, index) => {
  gsap.to(card, {
    opacity: 1, y: 0,
    scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
    delay: index * 0.15
  });
});

let fixedCount = 0;
function fixError(btn) {
  const card = btn.parentElement;
  if (card.classList.contains('fixed')) return;
  
  card.classList.add('fixed');
  btn.innerText = "Fixed ✓";
  btn.style.color = "var(--green)";
  btn.style.borderColor = "var(--green)";
  
  fixedCount++;
  showToast(`Bug fixed! (${fixedCount}/4)`);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.innerText = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
}

/* =========================================
   5. DEBUG SECTION - SCROLL SCRUBBING
   ========================================= */
const debugTl = gsap.timeline({
  scrollTrigger: { trigger: "#debug", start: "top 50%", end: "bottom 80%", scrub: 1 }
});

debugTl.to("#cv0", { textContent: "true", color: "var(--green)", duration: 1 })
       .to("#cv1", { textContent: "100", color: "#f0a500", duration: 1 }, "<")
       .to("#cv2", { textContent: "true", color: "var(--green)", duration: 1 }, "<")
       .to("#cv3", { textContent: '"SWE"', color: "#79b8ff", duration: 1 }, "<")
       .to("#dpf", { width: "100%", backgroundColor: "var(--green)", duration: 1 }, "<")
       .to(".debug-box", { borderColor: "var(--green)", duration: 0.5 });

/* =========================================
   6. GROWTH SECTION - BAR FILLS
   ========================================= */
gsap.utils.toArray('.skill').forEach(skill => {
  const fill = skill.querySelector('.fill');
  const targetWidth = skill.getAttribute('data-width') + '%';
  
  gsap.to(skill, {
    opacity: 1, x: 0,
    scrollTrigger: { trigger: skill, start: "top 85%" }
  });

  gsap.to(fill, {
    width: targetWidth, duration: 1.5, ease: "power3.out",
    scrollTrigger: { trigger: skill, start: "top 85%" }
  });
});

/* =========================================
   7. SUCCESS SECTION - COUNTERS & CARDS
   ========================================= */
gsap.utils.toArray('.counter-num').forEach(counter => {
  gsap.to(counter, {
    innerHTML: counter.getAttribute('data-target'),
    scrollTrigger: { trigger: counter, start: "top 90%" },
    duration: 2, snap: { innerHTML: 1 }, ease: "power1.out"
  });
});

gsap.utils.toArray('.success-card').forEach((card, index) => {
  gsap.to(card, {
    opacity: 1, scale: 1,
    scrollTrigger: { trigger: "#success", start: "top 60%" },
    delay: index * 0.2, duration: 0.5, ease: "back.out(1.7)"
  });
});

/* =========================================
   8. BACKGROUND GALAXY CANVAS
   ========================================= */
const galCanvas = document.getElementById('galaxy-canvas');
const gCtx = galCanvas.getContext('2d');
galCanvas.width = window.innerWidth;
galCanvas.height = window.innerHeight;

const particles = Array.from({ length: 60 }, () => ({
  x: Math.random() * galCanvas.width,
  y: Math.random() * galCanvas.height,
  speed: Math.random() * 0.5 + 0.1,
  size: Math.random() * 2
}));

function drawGalaxy() {
  gCtx.clearRect(0, 0, galCanvas.width, galCanvas.height);
  gCtx.fillStyle = 'rgba(0, 255, 159, 0.4)';
  particles.forEach(p => {
    gCtx.beginPath();
    gCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    gCtx.fill();
    p.y -= p.speed;
    if (p.y < 0) p.y = galCanvas.height;
  });
  requestAnimationFrame(drawGalaxy);
}
drawGalaxy();

/* =========================================
   9. CONCLUSION MATRIX RAIN CANVAS
   ========================================= */
const matCanvas = document.getElementById('matrix-canvas');
const mCtx = matCanvas.getContext('2d');
matCanvas.width = window.innerWidth;
matCanvas.height = window.innerHeight;

const chars = '01'.split('');
const fontSize = 14;
const columns = matCanvas.width / fontSize;
const drops = Array.from({ length: columns }).fill(1);

function drawMatrix() {
  mCtx.fillStyle = 'rgba(0, 0, 0, 0.05)';
  mCtx.fillRect(0, 0, matCanvas.width, matCanvas.height);
  mCtx.fillStyle = '#0F0'; 
  mCtx.font = fontSize + 'px monospace';

  for (let i = 0; i < drops.length; i++) {
    const text = chars[Math.floor(Math.random() * chars.length)];
    mCtx.fillText(text, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > matCanvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
}
setInterval(drawMatrix, 50);

/* =========================================
   10. SHARE FUNCTION
   ========================================= */
function shareLife() {
  if (navigator.share) {
    navigator.share({
      title: 'CTRL + LIFE',
      text: 'Check out my interactive developer journey!',
      url: window.location.href,
    });
  } else {
    navigator.clipboard.writeText(window.location.href);
    showToast("Link copied to clipboard!");
  }
}