let disposePage = () => {};

function initializePage() {
  disposePage();
  const controller = new AbortController();
  const { signal } = controller;
  const cleanups: (() => void)[] = [];
  disposePage = () => { controller.abort(); cleanups.forEach(fn => fn()); };
  const root = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const themeToggle = document.querySelector<HTMLButtonElement>('#theme-toggle');
  const syncTheme = () => {
    const dark = root.classList.contains('dark');
    themeToggle?.setAttribute('aria-pressed', String(dark));
    themeToggle?.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => {
      meta.content = dark ? '#0d141c' : '#f6f3ef';
    });
  };
  syncTheme();
  themeToggle?.addEventListener('click', () => {
    root.classList.toggle('dark');
    try { localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light'); } catch {}
    syncTheme();
  }, { signal });
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  systemTheme.addEventListener('change', event => {
    try { if (localStorage.getItem('theme')) return; } catch {}
    root.classList.add('dark');
    syncTheme();
  }, { signal });

  const menuButton = document.querySelector<HTMLButtonElement>('#menu-toggle');
  const menu = document.querySelector<HTMLElement>('#mobile-menu');
  const setMenu = (open: boolean) => {
    if (menu) menu.hidden = !open;
    menuButton?.setAttribute('aria-expanded', String(open));
    if (menuButton) menuButton.textContent = open ? 'Close' : 'Menu';
  };
  menuButton?.addEventListener('click', () => setMenu(menu?.hidden ?? true), { signal });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu && !menu.hidden) { setMenu(false); menuButton?.focus(); }
  }, { signal });
  document.addEventListener('click', event => {
    if (menu && !menu.hidden && event.target instanceof Node && !document.querySelector('.site-header')?.contains(event.target)) setMenu(false);
  }, { signal });
  matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) setMenu(false); }, { signal });
  menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false), { signal }));

  const filterControls = document.querySelector<HTMLElement>('[data-filter-controls]');
  const filters = [...document.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...document.querySelectorAll<HTMLElement>('[data-project]')];
  const grid = document.querySelector<HTMLElement>('[data-project-grid]');
  const status = document.querySelector<HTMLElement>('#filter-status');
  if (filterControls && filters.length) {
    filterControls.hidden = false;
    const applyFilter = (value: string, updateUrl = true) => {
      const category = filters.some(button => button.dataset.filter === value) ? value : 'all';
      let shown = 0;
      cards.forEach(card => {
        card.hidden = category !== 'all' && !(card.dataset.categories || '').split('|').includes(category);
        if (!card.hidden) shown++;
      });
      filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
      if (grid) grid.dataset.filtered = String(category !== 'all');
      if (status) status.textContent = category === 'all' ? `All ${shown} projects` : `${shown} ${shown === 1 ? 'project' : 'projects'} in ${category}`;
      const empty = document.querySelector<HTMLElement>('#empty-state');
      if (empty) empty.hidden = shown > 0;
      if (updateUrl) {
        const url = new URL(location.href);
        if (category === 'all') url.searchParams.delete('category'); else url.searchParams.set('category', category);
        history.replaceState(history.state, '', url);
      }
    };
    applyFilter(new URL(location.href).searchParams.get('category') || 'all', false);
    filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter || 'all'), { signal }));
  }

  const scene = document.querySelector<HTMLElement>('[data-hero-scene]');
  if (scene) {
    // Static SVG paints first. Only home needs the optional inspector runtime.
    const frame = requestAnimationFrame(() => {
      import('./hero-scene').then(({ initializeScene }) => {
        if (!signal.aborted && scene.isConnected) cleanups.push(initializeScene(scene, signal));
      }).catch(() => { /* The complete static illustration remains available. */ });
    });
    cleanups.push(() => cancelAnimationFrame(frame));
  }

  const experience = document.querySelector<HTMLElement>('[data-experience]');
  if (experience) {
    const tabs = [...experience.querySelectorAll<HTMLButtonElement>('[data-experience-tab]')];
    const panels = [...experience.querySelectorAll<HTMLElement>('[data-experience-panel]')];
    experience.querySelector<HTMLElement>('[data-experience-controls]')!.hidden = false;
    const select = (index: number) => {
      tabs.forEach((tab, i) => {tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1;});
      panels.forEach((panel, i) => {panel.hidden = i !== index; panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', tabs[i].id); panel.tabIndex = 0;});
    };
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => select(index), { signal });
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault(); select(next); tabs[next].focus();
      }, { signal });
    });
    select(0);
  }

  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero && !motion.matches && !hero.dataset.played) {
    // Nothing is hidden before the optional engine is ready.
    import('gsap').then(({ gsap }) => {
      if (signal.aborted || motion.matches || !hero.isConnected) return;
      hero.dataset.played = 'true';
      hero.dataset.heroState = 'playing';
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: () => { hero.dataset.heroState = 'complete'; } });
        timeline.fromTo('[data-hero-line]', { yPercent: 110 }, { yPercent: 0, duration: .7, stagger: .05 }, 0);
        timeline.fromTo('.hero-rule', { scaleX: 0 }, { scaleX: 1, duration: .5 }, .12);
      }, hero);
      cleanups.push(() => { context.revert(); delete hero.dataset.played; delete hero.dataset.heroState; });
      motion.addEventListener('change', event => { if (event.matches) { context.revert(); hero.dataset.heroState = 'static'; } }, { signal });
    }).catch(() => { hero.dataset.heroState = 'static'; });
  }

  // One earned scroll moment on home: introduce the project figures as a list.
  // Their titles, captions, and links remain static and usable throughout.
  const gallery = document.querySelector<HTMLElement>('[data-work-gallery]');
  if (gallery && !motion.matches && 'IntersectionObserver' in window) {
    const animations: Animation[] = [];
    let visible = false;
    let scrolled = window.scrollY > 0;
    let revealed = false;
    const revealGallery = () => {
      if (!visible || !scrolled || revealed || motion.matches || signal.aborted) return;
      revealed = true;
      observer.disconnect();
      gallery.dataset.revealed = 'true';
      gallery.querySelectorAll<HTMLElement>('.project-figure').forEach((figure, index) => {
        animations.push(figure.animate(
          [{ opacity: .25, transform: 'scale(.97)' }, { opacity: 1, transform: 'scale(1)' }],
          { duration: 460, delay: Math.min(index, 9) * 50, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
        ));
      });
    };
    const observer = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .25);
      revealGallery();
    }, { threshold: .25 });
    observer.observe(gallery.querySelector('.project-figure') || gallery);
    document.addEventListener('scroll', () => { scrolled = true; revealGallery(); }, { once: true, passive: true, signal });
    cleanups.push(() => { observer.disconnect(); animations.forEach(animation => animation.cancel()); });
    motion.addEventListener('change', event => { if (event.matches) { observer.disconnect(); animations.forEach(animation => animation.cancel()); } }, { signal });
  }

  const outcome = document.querySelector<HTMLElement>('[data-outcome-visual]');
  if (outcome && !motion.matches && 'IntersectionObserver' in window) {
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (!motion.matches) animation = outcome.animate(
        [{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 400, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
    }, { threshold: .12 });
    observer.observe(outcome);
    cleanups.push(() => { observer.disconnect(); animation?.cancel(); });
    motion.addEventListener('change', event => { if (event.matches) { observer.disconnect(); animation?.cancel(); } }, { signal });
  }

  const form = document.querySelector<HTMLFormElement>('#contact-form');
  if (form) {
    form.noValidate = true;
    const rules: Record<string, (value: string) => string | null> = {
      name: value => value.trim().length < 2 ? 'Please enter your name.' : null,
      email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : 'Please enter a valid email address.',
      message: value => value.trim().length < 10 ? 'Please write at least 10 characters.' : null,
    };
    const fields = Object.keys(rules).map(name => form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement);
    const validate = (field: HTMLInputElement | HTMLTextAreaElement) => {
      const message = rules[field.name](field.value);
      const error = form.querySelector<HTMLElement>(`#error-${field.name}`);
      if (error) { error.textContent = message || ''; error.hidden = !message; }
      if (message) { field.setAttribute('aria-invalid', 'true'); field.setAttribute('aria-describedby', `error-${field.name}`); }
      else { field.removeAttribute('aria-invalid'); field.removeAttribute('aria-describedby'); }
      return !message;
    };
    fields.forEach(field => {
      field.addEventListener('blur', () => validate(field), { signal });
      field.addEventListener('input', () => { if (field.hasAttribute('aria-invalid')) validate(field); }, { signal });
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
      if (button.disabled) return;
      const success = form.querySelector<HTMLElement>('#form-success')!;
      const failure = form.querySelector<HTMLElement>('#form-error')!;
      success.hidden = failure.hidden = true;
      const invalid = fields.filter(field => !validate(field));
      if (invalid.length) { invalid[0].focus(); return; }
      button.disabled = true; button.textContent = 'Sending…'; form.setAttribute('aria-busy', 'true');
      try {
        const body = new URLSearchParams();
        new FormData(form).forEach((value, key) => { if (typeof value === 'string') body.append(key, value); });
        const response = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body, signal });
        if (!response.ok) throw new Error(String(response.status));
        form.reset(); success.hidden = false; success.focus();
      } catch {
        if (!signal.aborted) { failure.hidden = false; failure.focus(); }
      } finally {
        if (!signal.aborted) { button.disabled = false; button.textContent = 'Send message'; form.removeAttribute('aria-busy'); }
      }
    }, { signal });
  }
}

document.addEventListener('astro:page-load', initializePage);
document.addEventListener('astro:before-swap', () => disposePage());
