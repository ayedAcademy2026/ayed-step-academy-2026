/* =============================================
   أكاديمية عايد - JavaScript المشترك
   ============================================= */

'use strict';

// ==========================================
// Navbar: Scroll Effect + Mobile Menu
// ==========================================
(function () {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }
})();

// ==========================================
// Animate on Scroll
// ==========================================
(function () {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
})();

// ==========================================
// Page Loader
// ==========================================
(function () {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 500);
  });
})();

// ==========================================
// Floating Assistant
// ==========================================
(function () {
  const fabBtn = document.getElementById('fab-btn');
  const fabPanel = document.getElementById('fab-panel');
  if (!fabBtn || !fabPanel) return;

  fabBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    fabPanel.classList.toggle('open');
  });

  document.addEventListener('click', () => {
    fabPanel.classList.remove('open');
  });

  fabPanel.addEventListener('click', e => e.stopPropagation());
})();

// ==========================================
// Trust Toasts
// ==========================================
const trustMessages = [
  { city: 'الرياض', action: 'سجّل للتو في الدورة المكثفة' },
  { city: 'جدة', action: 'أنهى اختبار تحديد المستوى' },
  { city: 'الدمام', action: 'سجّل للتو في الدورة المكثفة' },
  { city: 'مكة المكرمة', action: 'أنهى اختبار تحديد المستوى' },
  { city: 'المدينة المنورة', action: 'سجّل للتو في الدورة المكثفة' },
  { city: 'تبوك', action: 'أنهى الاختبار وتلقّى خطته الدراسية' },
  { city: 'القصيم', action: 'سجّل للتو في الدورة المكثفة' },
  { city: 'أبها', action: 'أنهى اختبار تحديد المستوى' },
  { city: 'حائل', action: 'سجّل للتو في الدورة المكثفة' },
  { city: 'نجران', action: 'أنهى الاختبار وتلقّى خطته الدراسية' },
];

(function () {
  const container = document.getElementById('trust-toast');
  if (!container) return;

  let idx = 0;

  function showToast() {
    const msg = trustMessages[idx % trustMessages.length];
    idx++;

    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = `
      <div class="toast-icon">🎓</div>
      <div>
        <strong>طالب من ${msg.city}</strong>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-top:2px">${msg.action} • منذ لحظات</div>
      </div>
    `;
    container.appendChild(item);
    setTimeout(() => item.remove(), 4800);
  }

  setTimeout(() => {
    showToast();
    setInterval(showToast, 7000);
  }, 3000);
})();

// ==========================================
// Accordion / FAQ
// ==========================================
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.closest('.accordion-item');
    const body = item.querySelector('.accordion-body');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.accordion-item').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.accordion-body').style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add('open');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ==========================================
// Copy to Clipboard
// ==========================================
function copyText(text, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btnEl.innerHTML;
    btnEl.innerHTML = '<span>✅ تم النسخ</span>';
    btnEl.style.background = 'rgba(34,197,94,0.15)';
    btnEl.style.borderColor = '#22c55e';
    setTimeout(() => {
      btnEl.innerHTML = orig;
      btnEl.style.background = '';
      btnEl.style.borderColor = '';
    }, 2000);
  }).catch(() => {
    // fallback
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    const orig = btnEl.innerHTML;
    btnEl.innerHTML = '<span>✅ تم النسخ</span>';
    setTimeout(() => { btnEl.innerHTML = orig; }, 2000);
  });
}

window.copyText = copyText;

// ==========================================
// LocalStorage Helpers
// ==========================================
const Store = {
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { console.warn('Store.set error:', e); }
  },
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) { return null; }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }
};

window.Store = Store;

// ==========================================
// Smooth Scroll for Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Close mobile menu if open
      const mm = document.getElementById('mobile-menu');
      if (mm) mm.classList.remove('open');
    }
  });
});

// ==========================================
// Numbers Counter Animation
// ==========================================
function animateCounter(el, target, duration = 2000) {
  const start = performance.now();
  const from = parseInt(el.dataset.from || '0');
  const suffix = el.dataset.suffix || '';

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(from + (target - from) * eased) + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

window.animateCounter = animateCounter;

// Trigger counters when visible
(function () {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target || '0');
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-target]').forEach(el => observer.observe(el));
})();

// ==========================================
// Skill Bars Animation
// ==========================================
(function () {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const width = fill.dataset.width;
        setTimeout(() => { fill.style.width = width + '%'; }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.skill-fill').forEach(el => {
    el.style.width = '0%';
    observer.observe(el);
  });
})();

// ==========================================
// Active nav link detection
// ==========================================
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.includes(currentPage) && currentPage !== '') {
      link.classList.add('active');
    }
  });
})();

// ==========================================
// Kinetic Typography (Hero text shimmer)
// ==========================================
(function () {
  const heroTitle = document.querySelector('.hero-title .gradient-text');
  if (!heroTitle) return;
  // CSS handles this via animation
})();

// ==========================================
// Utility Functions
// ==========================================
window.formatDate = function (d) {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric', month: 'long', day: 'numeric'
  }).format(d || new Date());
};

window.formatTime = function (seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
};

window.shuffleArray = function (arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

window.buildTelegramURL = function (data) {
  const lines = [];
  lines.push('🎓 *طلب تسجيل جديد — أكاديمية عايد*');
  lines.push('━━━━━━━━━━━━━━━━━━');
  if (data.name)  lines.push(`👤 الاسم: ${data.name}`);
  if (data.phone) lines.push(`📱 الجوال: ${data.phone}`);
  if (data.goal)  lines.push(`🎯 الهدف: ${data.goal}`);
  if (data.examDate) lines.push(`📅 تاريخ الاختبار المخطط: ${data.examDate}`);
  if (data.hours) lines.push(`⏱ ساعات المذاكرة/أسبوع: ${data.hours}`);
  lines.push('━━━━━━━━━━━━━━━━━━');
  lines.push('📊 *نتائج تحديد المستوى:*');
  if (data.score !== undefined) lines.push(`✅ الدرجة الكلية: ${data.score}/20 (${Math.round(data.score/20*100)}%)`);
  if (data.level)  lines.push(`📈 المستوى: ${data.level}`);
  if (data.sections) {
    Object.entries(data.sections).forEach(([k, v]) => {
      lines.push(`  • ${k}: ${v}%`);
    });
  }
  lines.push('━━━━━━━━━━━━━━━━━━');
  lines.push('💳 *معلومات الدفع:*');
  lines.push(`💰 الرسوم: ${data.price || '٣٩٩ ريال (بعد الخصم)'}`);
  lines.push(`🏦 مصرف الإنماء — ${data.accountName || 'كريتيفا جلوبال لتقنية المعلومات'}`);
  lines.push(`🔢 رقم الحساب: 68206067557000`);
  lines.push(`📄 آيبان: SA0805000068206067557000`);
  lines.push('━━━━━━━━━━━━━━━━━━');
  lines.push('📎 يُرجى إرفاق إيصال التحويل البنكي لإتمام التسجيل');

  const text = lines.join('\n');
  return `https://t.me/Ayed_Academy_2026?text=${encodeURIComponent(text)}`;
};

console.log('✅ أكاديمية عايد — تم تحميل السكريبت الرئيسي');

// ==========================================
// PWA Service Worker Registration
// ==========================================
(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js')
        .then(reg => console.log('[PWA] Service Worker registered:', reg.scope))
        .catch(err => console.warn('[PWA] Service Worker registration failed:', err));
    });
  }
})();
