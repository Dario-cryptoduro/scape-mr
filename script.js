// ===== Matrix background effect =====
const canvas = document.createElement('canvas');
const matrixContainer = document.getElementById('matrix');
if (matrixContainer) {
  matrixContainer.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(10, 14, 20, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00ff9f';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  setInterval(draw, 50);

  window.addEventListener('resize', () => {
    columns = Math.floor(canvas.width / fontSize);
    drops = Array(columns).fill(1);
  });
}

// ===== Terminal typing effect =====
const terminal = document.getElementById('terminal');
if (terminal) {
  const lines = [
    { text: '> Conectando a la red local...', className: '' },
    { text: '> Escaneando puertos...', className: '' },
    { text: '[OK] 3 estaciones detectadas', className: 'success' },
    { text: '> Cargando protocolos de seguridad...', className: '' },
    { text: '[WARN] Nivel de encriptación: MÁXIMO', className: 'warning' },
    { text: '> Esperando input del usuario', className: '', cursor: true }
  ];

  terminal.innerHTML = '';
  let i = 0;

  function typeLine() {
    if (i >= lines.length) return;

    const line = lines[i];
    const p = document.createElement('p');
    if (line.className) p.className = line.className;

    let charIndex = 0;
    const text = line.text;

    function typeChar() {
      if (charIndex < text.length) {
        p.textContent = text.substring(0, charIndex + 1);
        if (line.cursor) {
          p.innerHTML = text.substring(0, charIndex + 1) + '<span class="cursor">_</span>';
        }
        charIndex++;
        setTimeout(typeChar, 25 + Math.random() * 20);
      } else {
        if (line.cursor) {
          p.innerHTML = text + '<span class="cursor">_</span>';
        }
        i++;
        setTimeout(typeLine, 400);
      }
    }

    terminal.appendChild(p);
    typeChar();
  }

  setTimeout(typeLine, 800);
}

// ===== Mobile menu =====
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });
}

// ===== Form handling =====
const form = document.getElementById('reservaForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    btn.textContent = 'ENVIANDO...';
    btn.disabled = true;

    setTimeout(() => {
      btn.textContent = '✓ SOLICITUD RECIBIDA';
      btn.style.background = '#00cc7a';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 2500);
    }, 1200);
  });
}

// ===== Smooth scroll offset for fixed header =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});