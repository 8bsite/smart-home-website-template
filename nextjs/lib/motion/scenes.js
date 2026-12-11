// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:systems
  motionKit.scene('systems', () => {
    const section = document.getElementById('systems');
    const stage = section.querySelector('.sys-stage');
    const row = section.querySelector('.sys-row');
    const cols = [...row.querySelectorAll(':scope > .sys-col')];
    const count = cols.length;
    if (count < 2) return;
    const desktop = matchMedia('(min-width: 1024px)');
    const wide = Math.min(0.6, 0.36 + 0.04 * count), rest = 1 / count, slim = (1 - wide) / (count - 1);
    const hold = 0.4, total = hold + count * (1 + hold);
    const parts = cols.map(col => {
      const source = col.querySelector('.sys-col__photo img');
      const spill = document.createElement('div');
      spill.className = 'sys-spill';
      spill.setAttribute('aria-hidden', 'true');
      spill.style.width = `calc(${((wide - rest) / rest) * 100}% - 18px)`;
      const image = document.createElement('img');
      image.src = source.currentSrc || source.src;
      image.alt = '';
      spill.append(image);
      col.append(spill);
      return {
        col, spill,
        title: col.querySelector('.sys-col__title'),
        haze: col.querySelector('.sys-col__haze'),
        content: [...col.querySelectorAll('.sys-col__photo, .sys-col__text, .sys-col__tags')]
      };
    });
    const width = (i, k) => (k >= count ? rest : i === k ? wide : slim);
    const left = (i, k) => { let x = 0; for (let j = 0; j < i; j++) x += width(j, k); return x; };
    const narrow = (i, k) => k < count && i !== k;
    const open = (i, k) => k < count && i === k;
    const ease = t => { t = Math.min(1, Math.max(0, t)); return t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3; };
    const value = (t, start, duration, state) => {
      let v = state(0);
      for (let k = 0; k < count; k++) if (t >= start(k)) v = state(k) + (state(k + 1) - state(k)) * ease((t - start(k)) / duration);
      return v;
    };
    const at = k => hold + k * (1 + hold);
    let geo = null, from = 0, room = 1;
    const clear = () => parts.forEach(p => [p.col, p.title, p.haze, p.spill, ...p.content].forEach(node => ['translate', 'rotate', 'opacity', 'clip-path'].forEach(name => node.style.removeProperty(name))));
    motionKit.measure(() => {
      if (!desktop.matches) { if (geo) clear(); geo = null; return; }
      geo = { width: row.clientWidth, lefts: cols.map(col => col.offsetLeft), stands: parts.map(p => p.col.clientHeight - 24 - p.title.offsetTop) };
      const height = stage.offsetHeight;
      const top = height > innerHeight - 24 ? 0 : (innerHeight - height) / 2;
      from = Math.round(motionKit.box(section).y + parseFloat(getComputedStyle(section).paddingTop) - top);
      room = Math.round(innerHeight * 0.72 * count);
      motionKit.set(section, { '--systems-top': `${top}px`, '--systems-room': `${room}px` });
    });
    motionKit.track(section, 'top 100%', 'bottom 0%', () => {
      if (!geo) return;
      const t = total * Math.min(1, Math.max(0, (scrollY - from) / room));
      parts.forEach((p, i) => {
        const dx = k => (k >= count ? 0 : left(i, k) * geo.width - geo.lefts[i]);
        p.col.style.translate = `${value(t, at, 1, dx)}px`;
        const shown = value(t, k => (narrow(i, k + 1) ? at(k) : at(k) + 0.58), 0.42, k => (narrow(i, k) ? 0 : 1));
        p.content.forEach(node => { node.style.opacity = shown; });
        p.haze.style.opacity = value(t, k => at(k) + 0.2, 0.6, k => (narrow(i, k) ? 1 : 0));
        const standing = value(t, k => at(k) + 0.1, 0.8, k => (narrow(i, k) ? 1 : 0));
        p.title.style.translate = `0px ${standing * geo.stands[i]}px`;
        p.title.style.rotate = `${standing * -90}deg`;
        const shut = value(t, k => at(k) + 0.05, 0.9, k => (open(i, k) ? 0 : 100));
        p.spill.style.clipPath = `inset(0% ${shut}% 0% 0% round 10px)`;
      });
    });
  });

  // scene-script:scenes
  motionKit.scene('scenes', () => {
    const section = document.getElementById('scenes');
    const stage = section.querySelector('.sc-stage');
    const items = [...section.querySelectorAll('.sc-list > .sc-item')];
    const grades = items.map((item, i) => section.querySelector(`.sc-grade--${i + 1}`));
    const marker = section.querySelector('.sc-marker');
    const count = items.length;
    if (count < 2 || !marker) return;
    const dim = 0.62, step = 1.3;
    const at = k => 0.3 + (k - 1) * step;
    const end = at(count), total = end + 1.3;
    const ease = t => { t = Math.min(1, Math.max(0, t)); return t < 0.5 ? 4 * t ** 3 : 1 - 4 * (1 - t) ** 3; };
    const mix = (a, b, t) => a + (b - a) * t;
    let ys = [], from = 0, room = 1;
    motionKit.measure(() => {
      ys = items.map(item => item.offsetTop - items[0].offsetTop + items[0].parentElement.offsetTop - marker.offsetTop + 20);
      const height = stage.offsetHeight;
      const top = height > innerHeight - 24 ? 0 : (innerHeight - height) / 2;
      from = Math.round(motionKit.box(section).y + parseFloat(getComputedStyle(section).paddingTop) - top);
      room = Math.round(innerHeight * 0.75 * count);
      motionKit.set(section, { '--scenes-top': `${top}px`, '--scenes-room': `${room}px` });
    });
    motionKit.track(section, 'top 100%', 'bottom 0%', () => {
      const t = total * Math.min(1, Math.max(0, (scrollY - from) / room));
      const levels = items.map((item, i) => (i ? dim : 1)), shades = grades.map((grade, i) => (i ? 0 : 1));
      let y = ys[0];
      for (let k = 1; k < count && t >= at(k); k++) {
        const e = ease(t - at(k));
        levels[k - 1] = mix(1, dim, e);
        levels[k] = mix(dim, 1, e);
        shades[k - 1] = 1 - e;
        shades[k] = e;
        y = mix(ys[k - 1], ys[k], e);
      }
      if (t >= end) {
        const e = ease(t - end);
        for (let i = 0; i < count - 1; i++) levels[i] = mix(dim, 1, e);
        shades[count - 1] = 1 - e;
      }
      items.forEach((item, i) => { item.style.opacity = levels[i]; });
      grades.forEach((grade, i) => { if (grade) grade.style.opacity = shades[i]; });
      marker.style.translate = `0px ${y}px`;
      marker.style.opacity = t >= end ? 1 - ease((t - end) / 0.6) : 1;
    });
  });

  // scene-script:process
  motionKit.scene('process', () => {
    const cells = [...document.querySelectorAll('#process .pr-stair > .pr-cell')];
    motionKit.measure(() => cells.forEach((cell, i) => {
      if (!i) return;
      const previous = cells[i - 1];
      motionKit.set(cell, { '--process-x': `${previous.offsetLeft - cell.offsetLeft}px`, '--process-y': `${previous.offsetTop - cell.offsetTop}px` });
    }));
  });

  // scene-script:care
  motionKit.scene('care', () => {
    const section = document.getElementById('care');
    const log = section.querySelector('.care-log');
    const rail = section.querySelector('.care-rail');
    const entries = [...log.querySelectorAll('.care-entry')];
    motionKit.measure(() => {
      motionKit.set(section, { '--care-rail': `${rail.offsetHeight}px` });
      entries.forEach(entry => motionKit.set(entry, { '--care-at': Math.min(0.96, Math.max(0, (entry.offsetTop - 8) / log.offsetHeight)) }));
    });
  });

  // scene-script:stories
  motionKit.scene('stories', () => {
    const section = document.getElementById('stories');
    const stage = section.querySelector('.st-stage');
    const viewport = section.querySelector('.st-viewport');
    const track = section.querySelector('.st-track');
    const cards = [...track.querySelectorAll(':scope > .st-card')].map(card => ({ card, reeds: card.querySelector('.m-reeds'), quote: card.querySelector('.st-quote'), from: 0, to: 1 }));
    if (!cards.length) return;
    const clamp = t => Math.min(1, Math.max(0, t));
    let from = 0, distance = 0;
    motionKit.measure(() => {
      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const height = stage.offsetHeight;
      const top = height > innerHeight - 24 ? 0 : (innerHeight - height) / 2;
      from = Math.round(motionKit.box(section).y + parseFloat(getComputedStyle(section).paddingTop) - top);
      motionKit.set(section, { '--stories-top': `${top}px`, '--stories-room': `${distance}px` });
      cards.forEach(c => {
        const box = motionKit.box(c.card);
        c.from = box.x - innerWidth * 0.92;
        c.to = box.x + box.w / 2 - innerWidth * 0.52;
      });
    });
    motionKit.track(section, 'top 100%', 'bottom 0%', () => {
      const x = distance * clamp((scrollY - from) / (distance || 1));
      track.style.translate = `${-x}px`;
      cards.forEach(c => {
        const q = clamp((x - c.from) / (c.to - c.from));
        motionKit.set(c.reeds, { '--pane': 100 * (1 - (q < 0.5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2)) });
        const out = 1 - (1 - q) ** 3;
        c.quote.style.translate = `0px ${36 * (1 - out)}px`;
        c.quote.style.opacity = 0.4 + 0.6 * out;
      });
    });
  });

  // scene-script:footer
  motionKit.scene('footer', () => {
    const section = document.getElementById('footer');
    motionKit.track(section, 'bottom 110%', 'bottom 101%', progress => {
      if (progress === 1) section.querySelectorAll('[data-8b-motion]').forEach(block => block.classList.add('is-in'));
    });
  });
}
