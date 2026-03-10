const setupLang = () => {
  document.querySelectorAll('[data-lang]').forEach((wrap) => {
    const toggle = wrap.querySelector('.lang-toggle');
    const menu = wrap.querySelector('.lang-menu');
    toggle?.addEventListener('click', () => {
      const open = wrap.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove('open');
        toggle?.setAttribute('aria-expanded', 'false');
      }
    });
  });
};

const setupDrawer = () => {
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const openBtn = document.getElementById('drawerOpen');
  const closeBtn = document.getElementById('drawerClose');
  if (!drawer || !backdrop || !openBtn || !closeBtn) return;

  let lastFocus = null;
  const focusable = () => drawer.querySelectorAll('a, button, input, [tabindex]:not([tabindex="-1"])');

  const close = () => {
    drawer.classList.remove('open');
    backdrop.classList.remove('active');
    drawer.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('body-lock');
    if (lastFocus) lastFocus.focus();
  };

  const open = () => {
    lastFocus = document.activeElement;
    drawer.classList.add('open');
    backdrop.classList.add('active');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('body-lock');
    const first = focusable()[0];
    if (first) first.focus();
  };

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab' && drawer.classList.contains('open')) {
      const nodes = [...focusable()];
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
};

const setupFaq = () => {
  const faqs = document.querySelectorAll('.faq-item');
  faqs.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqs.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });
};

const setupPrivacyModal = () => {
  const modal = document.getElementById('privacyModal');
  const openers = document.querySelectorAll('[data-open-privacy]');
  const closes = document.querySelectorAll('[data-close-privacy]');
  const overlay = modal?.querySelector('.modal-overlay');
  if (!modal) return;
  let last = null;

  const open = () => {
    last = document.activeElement;
    modal.classList.add('active');
    document.body.classList.add('body-lock');
    modal.querySelector('.modal-close-x')?.focus();
  };
  const close = () => {
    modal.classList.remove('active');
    document.body.classList.remove('body-lock');
    if (last) last.focus();
  };

  openers.forEach((el) => el.addEventListener('click', (e) => { e.preventDefault(); open(); }));
  closes.forEach((el) => el.addEventListener('click', close));
  overlay?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) close();
  });
};

const setupReveal = () => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
};

setupLang();
setupDrawer();
setupFaq();
setupPrivacyModal();
setupReveal();
