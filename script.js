(() => {
  'use strict';
  const cfg = window.PORTFOLIO || {};
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  function closeMenu() {
    nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', String(nav.classList.toggle('open')));
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.getElementById('year').textContent = new Date().getFullYear();

  const theme = document.querySelector('.theme-toggle');
  function applyTheme(value) {
    const light = value === 'light';
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    theme.firstElementChild.textContent = light ? '☾' : '☀';
    theme.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    document.querySelector('meta[name="theme-color"]').content = light ? '#f4f5f0' : '#101412';
  }
  try { applyTheme(localStorage.getItem('vamsi-theme') || 'dark'); } catch { applyTheme('dark'); }
  theme.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    applyTheme(next); try { localStorage.setItem('vamsi-theme', next); } catch {}
  });

  const email = typeof cfg.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email.trim()) ? cfg.email.trim() : '';
  const phone = String(cfg.whatsapp || '').replace(/[^0-9]/g, '');
  const callPhone = String(cfg.calling || cfg.whatsapp || '').replace(/[^0-9]/g, '');
  const inferredGithub = location.hostname.endsWith('.github.io')
    ? 'https://github.com/' + location.hostname.slice(0, -10) : '';
  function safeLink(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    if (/^assets\/[\w./ -]+$/i.test(value) && !value.includes('..')) return value;
    try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; }
  }
  const links = {
    email: email ? 'mailto:' + email : '',
    linkedIn: safeLink(cfg.linkedIn), github: safeLink(cfg.github) || inferredGithub, instagram: safeLink(cfg.instagram),
    call: /^\d{8,15}$/.test(callPhone) ? 'tel:+' + callPhone : '',
    resume: safeLink(cfg.resume), foodkartLive: safeLink(cfg.foodkartLive), foodkartCode: safeLink(cfg.foodkartCode),
    'certificates.sql': safeLink(cfg.certificates?.sql),
    whatsapp: /^\d{8,15}$/.test(phone) ? 'https://wa.me/' + phone : ''
  };
  document.querySelectorAll('[data-link]').forEach(a => {
    const key = a.dataset.link;
    const url = links[key];
    if (url) { a.href = url; a.classList.remove('unavailable'); a.removeAttribute('aria-disabled'); a.hidden = false; }
    else {
      a.removeAttribute('href');
      a.classList.add('unavailable'); a.setAttribute('aria-disabled', 'true');
      if (key === 'whatsapp') a.hidden = true;
      else if (key.startsWith('certificates')) a.textContent = 'Credential link coming soon';
      else a.title = 'Not available yet';
    }
  });
  if (email) document.getElementById('public-email').textContent = email;
  if (links.whatsapp) {
    const publicWa = document.getElementById('public-whatsapp');
    publicWa.textContent = '+' + phone + ' ↗';
    document.querySelectorAll('[data-whatsapp-service]').forEach(a => {
      a.href = links.whatsapp + '?text=' + encodeURIComponent('Hi Vamsi! I am interested in ' + a.dataset.whatsappService + '. Can we discuss the details?');
      a.hidden = false;
    });
  }
  if (links.call) document.getElementById('public-call').textContent = '+' + callPhone + ' ↗';
  document.querySelectorAll('[data-asset]').forEach(img => {
    const parent = img.parentElement;
    img.addEventListener('load', () => { img.hidden = false; parent.classList.add('has-image'); });
    img.addEventListener('error', () => { img.hidden = true; });
    img.src = img.dataset.asset;
  });
  // Hide empty optional gallery slots instead of showing broken images.
  document.querySelectorAll('.gallery-item img').forEach(img => {
    const parent = img.parentElement;
    img.addEventListener('load', () => parent.hidden = false);
    if (!parent.classList.contains('has-image')) parent.hidden = true;
  });

  const form = document.querySelector('#contact-form');
  const serviceSelect = document.querySelector('#service-select');
  document.querySelectorAll('[data-service]').forEach(link => {
    link.addEventListener('click', () => { serviceSelect.value = link.dataset.service; });
  });
  const status = document.querySelector('#form-status');
  const submit = document.querySelector('#send-button');
  const endpoint = safeLink(cfg.contactEndpoint);
  const hasEndpoint = endpoint.startsWith('https://');
  if (!email && !hasEndpoint) {
    submit.disabled = true; status.textContent = 'Message delivery is not set up yet.';
  } else if (!hasEndpoint) {
    submit.firstChild.textContent = 'Open email app ';
    status.textContent = 'This opens your email app with your message filled in.';
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (hasEndpoint) {
      submit.disabled = true; status.textContent = 'Sending…';
      try {
        const response = await fetch(endpoint, {method: 'POST', body: data, headers:{Accept:'application/json'}});
        if (!response.ok) throw new Error('Delivery failed');
        status.textContent = 'Message sent. Thank you!'; form.reset();
      } catch { status.textContent = 'Could not send your message. Please try again later.'; }
      finally { submit.disabled = false; }
    } else if (email) {
      const body = 'Name: ' + data.get('name') + '\nEmail: ' + data.get('email') + '\nService: ' + data.get('service') + '\n\n' + data.get('message');
      location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('Portfolio enquiry — ' + data.get('service')) + '&body=' + encodeURIComponent(body);
      status.textContent = 'Complete and send your message in your email app.';
    }
  });

  // Scroll progress, current section navigation and back-to-top.
  const progress = document.querySelector('.scroll-progress');
  const backTop = document.querySelector('.back-top');
  const currentNav = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = currentNav.map(a => ({link:a, element:document.querySelector(a.getAttribute('href'))})).filter(item => item.element);
  const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function updateScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    progress.style.transform = 'scaleX(' + Math.max(0,Math.min(1,scrollY/max)) + ')';
    backTop.hidden = scrollY < 600;
    const active = sections.reduce((prev,item) => item.element.getBoundingClientRect().top <= 160 ? item : prev, null);
    sections.forEach(item => {
      item.link.classList.toggle('active',item === active);
      if (item === active) item.link.setAttribute('aria-current','location'); else item.link.removeAttribute('aria-current');
    });
  }
  let queued = false;
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(() => {queued = false;updateScroll();}); }
  }, {passive:true});
  window.addEventListener('resize',updateScroll,{passive:true});
  backTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:motionOK ? 'smooth' : 'instant'}));
  updateScroll();
  // Restrained pointer-reactive card highlights, never required for usability.
  if (motionOK && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.skill-card,.service-card').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r=card.getBoundingClientRect();
        card.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
        card.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
      });
    });
  }
  if ('IntersectionObserver' in window && motionOK) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
    }), {threshold: 0.1});
    document.querySelectorAll('.section-heading,.about-content,.skill-card,.project-card,.timeline-item,.cert-card,.service-card,.contact-panel').forEach(el => {
      const index=Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty('--reveal-delay',Math.min(index,4)*65+'ms');
      el.classList.add('reveal'); observer.observe(el);
    });
  }
})();
