/* === KIANA PORTFOLIO — interactions, theme === */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNav();
  initScrollAnim();
  initParallax();
  initMobileMenu();
  initCursor();
  initLang();
});

/* ── THEME ──────────────────────────────── */
function initTheme() {
  const saved = localStorage.getItem('kj-theme') || 'dark';
  applyTheme(saved);
  document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', toggleTheme));
}

function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  document.querySelectorAll('.theme-icon').forEach(el => {
    el.textContent = t === 'dark' ? '☀' : '☾';
  });
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem('kj-theme', next);
}

/* ── NAV ────────────────────────────────── */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  const tick = () => nav.classList.toggle('scrolled', window.scrollY > 48);
  window.addEventListener('scroll', tick, { passive: true });
  tick();
}

/* ── SCROLL ANIMATIONS ──────────────────── */
function initScrollAnim() {
  const els = document.querySelectorAll('[data-aos]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });
  els.forEach(el => io.observe(el));
}

/* ── HERO PARALLAX ──────────────────────── */
function initParallax() {
  const visual = document.querySelector('.hero-visual');
  if (!visual) return;
  let ticking = false;
  document.addEventListener('mousemove', (e) => {
    if (ticking || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    ticking = true;
    requestAnimationFrame(() => {
      const cx = (e.clientX / window.innerWidth  - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;
      visual.querySelectorAll('[data-d]').forEach(el => {
        const d = parseFloat(el.dataset.d);
        el.style.setProperty('--px', `${cx * d}px`);
        el.style.setProperty('--py', `${cy * d}px`);
        el.style.transform = el.dataset.base
          ? `${el.dataset.base} translate(var(--px),var(--py))`
          : `translate(var(--px),var(--py))`;
      });
      ticking = false;
    });
  });
}


/* ── MOBILE MENU ────────────────────────── */
function initMobileMenu() {
  const btn  = document.querySelector('.menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    document.body.style.overflow = open ? 'hidden' : '';
    btn.querySelectorAll('span')[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
    btn.querySelectorAll('span')[1].style.opacity   = open ? '0' : '1';
    btn.querySelectorAll('span')[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }));
}

/* ── LANGUAGE TOGGLE EN / FA ─────────────── */
const FA_STRINGS = {
  /* NAV */
  'nav-work':    'کارها',
  'nav-process': 'فرآیند',
  'nav-about':   'درباره',
  'nav-contact': 'تماس',
  'nav-cta':     'رزرو مشاوره',
  /* HERO */
  'hero-label':  'طراح محصول · تهران، ایران',
  'hero-h1':     'طراحی محصولات <em class="accent-txt">هوش مصنوعی و SaaS</em><br>که گردش‌کارهای پیچیده را<br>ساده می‌کند.',
  'hero-sub':    'بیش از ۴ سال تجربه در طراحی پلتفرم‌های B2B، سیستم‌های CRM، داشبوردها، اپلیکیشن‌های موبایل و تجربه‌های دیجیتالی که تیم‌های واقعی از آن‌ها استفاده می‌کنند.',
  'hero-cta1':   'مشاهده کیس استادی‌ها',
  'hero-cta2':   'دانلود رزومه ↗',
  'stat-l1':     'سال تجربه',
  'stat-l2':     'پروژه',
  'stat-l3':     'کیس استادی',
  /* SECTIONS */
  'sh-work-lbl':    'کارهای منتخب',
  'sh-work-title':  'کیس استادی‌ها',
  'sh-work-sub':    'پلتفرم‌های B2B، هوش مصنوعی، داشبوردها و اپ‌های موبایل — طراحی شده با تفکر محصولی واقعی.',
  'sh-cap-lbl':     'چه کاری انجام می‌دهم',
  'sh-cap-title':   'توانمندی‌های طراحی',
  'sh-cap-sub':     'از تحقیق کاربری تا تحویل نهایی — طراحی محصول کامل برای وب و موبایل.',
  'sh-proc-lbl':    'نحوه کار من',
  'sh-proc-title':  'فرآیند طراحی',
  'sh-proc-sub':    'ساختارمند، تکرارشونده و مبتنی بر شواهد — نه حدس و گمان.',
  'sh-exp-lbl':     'سابقه',
  'sh-exp-title':   'تجربه',
  'sh-about-lbl':   'درباره من',
  /* CONTACT */
  'contact-lbl':    'ارتباط با من',
  'contact-h2':     'بیایید محصولات بهتری بسازیم.',
  'contact-sub':    'آماده همکاری در نقش‌های full-time طراح محصول، پروژه‌های فریلنس و مشاوره طراحی هستم.',
  'contact-cta1':   'ارسال ایمیل',
  'contact-cta2':   'دانلود رزومه ↗',
  /* FOOTER */
  'footer-copy': '© ۱۴۰۵ — طراح محصول · تهران',
};

function initLang() {
  const saved = localStorage.getItem('kj-lang') || 'en';
  if (saved === 'fa') applyLang('fa');
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-lang') || 'en';
      applyLang(cur === 'en' ? 'fa' : 'en');
    });
  });
}

function applyLang(lang) {
  const html = document.documentElement;
  html.setAttribute('data-lang', lang);
  localStorage.setItem('kj-lang', lang);

  // Update all lang-btn text
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.textContent = lang === 'en' ? 'FA' : 'EN';
  });

  // Swap content of elements with data-en / data-fa
  document.querySelectorAll('[data-en]').forEach(el => {
    el.innerHTML = lang === 'fa' ? (el.dataset.fa || el.dataset.en) : el.dataset.en;
  });
}

/* ── MAGNETIC BUTTON ────────────────────── */
function initCursor() {
  document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 12;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * 12;
      btn.style.transform = `translate(${x}px,${y}px) translateY(-2px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}
