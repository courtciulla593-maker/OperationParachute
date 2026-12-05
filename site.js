{
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    const spots = [
      { x: 1, y: 16, s: 70, d: 0.0 },
      { x: 89, y: 24, s: 88, d: 0.35 },
      { x: 62, y: 10, s: 54, d: 0.7, wide: true },
      { x: 2, y: 60, s: 58, d: 1.0, wide: true },
      { x: 90, y: 66, s: 64, d: 1.3 }
    ];
    const layer = document.createElement('div');
    layer.className = 'drops';
    layer.setAttribute('aria-hidden', 'true');
    const items = spots.map(sp => {
      const el = document.createElement('div');
      el.className = 'drop' + (sp.wide ? ' wide' : '');
      el.style.left = sp.x + '%';
      el.style.top = sp.y + '%';
      el.style.width = 'clamp(' + Math.round(sp.s * 0.6) + 'px,' + (sp.s / 12).toFixed(1) + 'vw,' + sp.s + 'px)';
      el.innerHTML = '<div class="fall"><div class="land" style="animation-delay:' + sp.d + 's"><img src="logo.png" alt=""></div></div>';
      layer.appendChild(el);
      return { fall: el.firstChild, y: sp.y };
    });
    document.body.appendChild(layer);
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const op = p > 0.8 ? Math.max(0, 1 - (p - 0.8) / 0.2) : 1;
      for (const it of items) {
        const dist = (100 - it.y + 10) * window.innerHeight / 100;
        it.fall.style.transform = 'translateY(' + Math.round(p * dist) + 'px)';
        it.fall.style.opacity = op;
      }
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }
}
