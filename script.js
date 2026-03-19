// Smooth scroll for same-page anchors
(function () {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (targetId.length > 1) {
        const el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', targetId);
        }
      }
    });
  });

  // Update year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Simple accordion: one open at a time
  // (Replaced by tabs) — no-op if not present

  // Services cards -> open related accordion and scroll
  const serviceLinks = document.querySelectorAll('.service-link');
  const openTabMap = {
    music: 'tab-music',
    adverts: 'tab-adverts',
    docs: 'tab-docs',
    bts: 'tab-ue-session'
  };

  // Tabs
  const tabs = document.querySelectorAll('.tab-list .tab');
  const panels = document.querySelectorAll('.tab-panel');
  function activateTab(targetId) {
    tabs.forEach(t => t.classList.remove('is-active'));
    panels.forEach(p => { p.classList.remove('active'); p.setAttribute('hidden',''); });
    const tabBtn = Array.from(tabs).find(t => t.dataset.target === targetId);
    const panel = document.getElementById(targetId);
    if (tabBtn && panel) {
      tabBtn.classList.add('is-active');
      panel.removeAttribute('hidden');
      // trigger fade animation
      panel.classList.add('active');
    }
  }
  tabs.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.target));
  });

  // Default to Documentaries tab if present
  if (document.getElementById('tab-docs')) {
    activateTab('tab-docs');
  }

  serviceLinks.forEach((card) => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-open');
      const panelId = openTabMap[key];
      if (panelId) {
        activateTab(panelId);
        const work = document.getElementById('work');
        if (work) work.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', '#work');
      }
    });
  });
})();
