/* =========================================================================
   Robot companion: a self-contained add-on for the portfolio.
   It only reads the page (sections, cards, scroll position) and draws itself in
   its own fixed layer with pointer-events off, so it can never block a click.

   How it works: each ACTION returns a target pose for a moment in time, and the
   rig eases towards it. That is why any action blends smoothly into any other.
   Click, tap or hold the robot and it answers with a short synthesised sound and a
   matching reaction (see VOICES). Sound only ever starts from that gesture.
   Public API: PortfolioRobot.celebrate(), PortfolioRobot.mute(true|false), PortfolioRobot.destroy()
   ========================================================================= */
(() => {
  'use strict';
  const sections = [...document.querySelectorAll('main > .section')];
  if (!sections.length || !('IntersectionObserver' in window) || window.PortfolioRobot) return;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const { sin, cos, abs, PI } = Math;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DESKTOP = 1024; // same breakpoint as the site

  /* ---------------------------------------------------------------------
     Drawing
     --------------------------------------------------------------------- */
  const arm = (id) => `
    <g data-p="${id}"><rect x="-7.5" y="-5" width="15" height="33" rx="7.5" fill="url(#rb-limb)"/>
      <g data-p="${id}f"><rect x="-7" y="-6" width="14" height="27" rx="7" fill="url(#rb-limb)"/>
        <circle cy="22" r="9.5" fill="url(#rb-shell)"/><path d="M-6 16.5a8 8 0 0 1 12 0" fill="none" stroke="#60a5fa" stroke-width="2.4" stroke-linecap="round"/></g></g>`;
  const leg = (id, x) => `
    <g data-p="${id}"><rect x="${x - 8}" y="182" width="16" height="36" rx="8" fill="url(#rb-limb)"/>
      <path d="M${x - 14} 229c-1-11 6-17 15-17s15 7 15 17c0 2-1 3-3 3H${x - 11}c-2 0-3-1-3-3z" fill="url(#rb-shell)"/></g>`;
  const eye = (id) => `
    <g data-p="${id}"><ellipse rx="15" ry="17" fill="url(#rb-glow)"/><rect x="-7.5" y="-11" width="15" height="22" rx="7.5" fill="#7cc0ff"/><circle cx="-2" cy="-5" r="2.6" fill="#fff"/></g>`;

  const SVG = `
  <svg class="robo__svg" viewBox="0 0 200 250" focusable="false">
    <defs>
      <radialGradient id="rb-shell" cx=".34" cy=".22" r=".95"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#e6ebf3"/><stop offset=".8" stop-color="#a9b4c6"/><stop offset="1" stop-color="#6f7c92"/></radialGradient>
      <linearGradient id="rb-limb" x1="0" x2="1"><stop offset="0" stop-color="#dfe5ee"/><stop offset=".4" stop-color="#c3ccd9"/><stop offset="1" stop-color="#6b778c"/></linearGradient>
      <radialGradient id="rb-visor" cx=".4" cy=".15" r="1.1"><stop offset="0" stop-color="#27324a"/><stop offset=".5" stop-color="#0c1220"/><stop offset="1" stop-color="#04060c"/></radialGradient>
      <radialGradient id="rb-glow"><stop offset="0" stop-color="#60a5fa" stop-opacity=".6"/><stop offset="1" stop-color="#60a5fa" stop-opacity="0"/></radialGradient>
      <linearGradient id="rb-gold" x1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0b0"/><stop offset=".5" stop-color="#f5c042"/><stop offset="1" stop-color="#b57a12"/></linearGradient>
      <linearGradient id="rb-beam" x1="1" x2="0"><stop offset="0" stop-color="#60a5fa" stop-opacity=".45"/><stop offset="1" stop-color="#60a5fa" stop-opacity="0"/></linearGradient>
    </defs>
    <g data-p="flip">
      <ellipse data-p="shadow" cx="100" cy="234" rx="44" ry="7" fill="url(#rb-glow)"/>
      <g class="robo__prop" data-prop="disc"><ellipse cx="100" cy="239" rx="50" ry="8" fill="#16213a"/><ellipse cx="100" cy="236" rx="50" ry="7.5" fill="#0b1120" stroke="#60a5fa" stroke-width="2"/><ellipse cx="100" cy="236" rx="30" ry="4" fill="url(#rb-glow)"/></g>
      <g data-p="jump">
        ${leg('l1', 84)}${leg('l2', 116)}
        <g data-p="torso">
          <rect x="64" y="124" width="72" height="72" rx="30" fill="url(#rb-shell)"/>
          <g data-p="chest"><rect x="82" y="143" width="36" height="26" rx="11" fill="url(#rb-visor)"/><path data-p="heart" d="M100 163c-6-4-9-7-9-10.5a4.7 4.7 0 0 1 9-2 4.7 4.7 0 0 1 9 2c0 3.5-3 6.5-9 10.500z" fill="#60a5fa"/></g>

          <g class="robo__prop" data-prop="book"><path d="M100 152c-10-7-22-8-32-5v30c10-3 22-2 32 5 10-7 22-8 32-5v-30c-10-3-22-2-32 5z" fill="#3b82f6"/><path d="M100 152c-9-6-19-7-28-5v25c9-2 19-1 28 5 9-6 19-7 28-5v-25c-9-2-19-1-28 5z" fill="#f4f7fb"/><path d="M100 152v25M77 154q9-1 17 3M77 161q9-1 17 3M106 157q8-4 17-3M106 164q8-4 17-3" fill="none" stroke="#9db0cc" stroke-width="2" stroke-linecap="round"/></g>
          <g class="robo__prop" data-prop="cert"><rect x="66" y="143" width="68" height="43" rx="4" fill="#fbfaf5" stroke="#f5c042" stroke-width="2.5"/><path d="M82 153h36M76 161h48M76 168h30" stroke="#a8b3c5" stroke-width="2.5" stroke-linecap="round"/><path d="M117 176l-3 13 6-3 6 3-3-13z" fill="#3b82f6"/><circle cx="120" cy="174" r="6.5" fill="url(#rb-gold)"/></g>

          ${arm('aL')}${arm('aR')}

          <g class="robo__prop" data-prop="laptop"><path d="M106 172L176 170 190 126 112 124z" fill="url(#rb-beam)"/><path d="M172 172l15-46c.6-2 2-3 4-2.5s2.6 2 2 4l-15 46z" fill="#c9d2df"/><rect x="104" y="171" width="76" height="6.5" rx="3.2" fill="#dfe5ee"/><path d="M112 171h48" stroke="#60a5fa" stroke-width="2.5" stroke-dasharray="5 3"/><ellipse cx="142" cy="186" rx="34" ry="4.5" fill="url(#rb-glow)"/></g>

          <g data-p="hold">
            <g class="robo__prop" data-prop="trophy"><g transform="scale(1.4)"><path d="M-11-34h22v10c0 8-5 13-11 13s-11-5-11-13z" fill="url(#rb-gold)"/><path d="M-11-31h-7c0 9 3 13 9 13M11-31h7c0 9-3 13-9 13" fill="none" stroke="#f5c042" stroke-width="3"/><path d="M-3-12h6v7h-6zM-9-5H9v6H-9z" fill="#b57a12"/><circle cy="-25" r="4" fill="#fff6d6"/></g></g>
            <g class="robo__prop" data-prop="envelope"><rect x="-21" y="-19" width="42" height="28" rx="4" fill="#f4f7fb"/><path d="M-19-17L0-2 19-17" fill="none" stroke="#9db0cc" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 4c-4-3-6-5-6-7a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 2-2 4-6 7z" fill="#60a5fa"/></g>
          </g>

          <g data-p="head">
            <path d="M100 30V16" stroke="#8c98ac" stroke-width="4" stroke-linecap="round"/><circle data-p="bulb" cx="100" cy="12" r="14" fill="url(#rb-glow)"/><circle cx="100" cy="12" r="6.5" fill="#60a5fa"/><circle cx="98" cy="10" r="2" fill="#e8f2ff"/>
            <rect x="34" y="62" width="14" height="30" rx="7" fill="#7c889d"/><rect x="152" y="62" width="14" height="30" rx="7" fill="#7c889d"/>
            <rect x="41" y="28" width="118" height="96" rx="42" fill="url(#rb-shell)"/>
            <ellipse cx="78" cy="38" rx="20" ry="5" fill="#fff" opacity=".75" transform="rotate(-12 78 38)"/>
            <g data-p="visor"><rect x="53" y="47" width="94" height="62" rx="28" fill="url(#rb-visor)"/><path d="M66 58q10-7 24-7" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="3.5" stroke-linecap="round"/></g>
            <g data-p="face">
              <g data-p="eyes">${eye('e1')}${eye('e2')}</g>
              <path data-p="happy" d="M71 81q10-15 20 0M109 81q10-15 20 0" fill="none" stroke="#7cc0ff" stroke-width="5.5" stroke-linecap="round"/>
              <path data-p="smile" d="M94 92q6 6 12 0" fill="none" stroke="#7cc0ff" stroke-width="3.2" stroke-linecap="round"/>
              <path data-p="grin" d="M91 89h18c0 7-4 11-9 11s-9-4-9-11z" fill="#7cc0ff"/>
              <g data-p="blush" fill="#ff8fb1"><ellipse cx="66" cy="92" rx="6" ry="3.5"/><ellipse cx="134" cy="92" rx="6" ry="3.5"/></g>
            </g>
            <g class="robo__prop" data-prop="cap"><path d="M66 34v-12h68v12q-34-12-68 0z" fill="#1e2a44"/><path d="M100 2l54 17-54 17-54-17z" fill="#2c3d63" stroke="#4a6196" stroke-width="1.5"/><path d="M100 19l42 6v17" fill="none" stroke="#f5c042" stroke-width="2.5"/><circle cx="142" cy="44" r="4" fill="#f5c042"/></g>
            <g class="robo__prop" data-prop="lens"><path d="M136 93l17 18" stroke="#8c98ac" stroke-width="8" stroke-linecap="round"/><circle cx="121" cy="76" r="23" fill="#60a5fa" fill-opacity=".14" stroke="#dfe5ee" stroke-width="5.5"/><path d="M107 70q4-10 13-11" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/></g>
          </g>
        </g>
      </g>
    </g>
  </svg>`;

  const root = document.createElement('div');
  root.className = 'robo';
  root.innerHTML = `<div class="robo__pop" aria-hidden="true"><div class="robo__icons"><i class="robo__icon"></i><i class="robo__icon"></i><i class="robo__icon"></i></div>${SVG}<div class="robo__fx"></div></div>
    <button class="robo__mute" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="robo__spk" d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path class="robo__on" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="robo__off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button>`;
  document.body.appendChild(root);
  const part = {};
  $$('[data-p]', root).forEach((el) => (part[el.dataset.p] = el));
  const props = $$('[data-prop]', root);
  const iconEls = $$('.robo__icon', root);
  const fx = $('.robo__fx', root);

  /* ---------------------------------------------------------------------
     State
     --------------------------------------------------------------------- */
  const S = {
    section: sections[0].id,
    since: 0, // when the current action began
    atEnd: false,
    shot: null, // one-off reaction on top of the section action
    lastShot: -9,
    skill: 0,
    skillSince: 0,
    hoverSkill: null,
    milestone: null,
    milestoneAt: -9,
    pointer: null,
    look: { x: 0, y: 0, until: 0 },
    blinkAt: 2,
    beat: {}, // "already done" markers, so nothing re-fires
    voice: null, // what he is saying right now: { notes, at, dur }
    pokedAt: -9,
    pokes: [], // recent clicks, to notice when someone keeps going
    live: false,
  };
  const pos = { x: 0, y: 0, tx: 0, ty: 0, dir: 1, face: 1, h: 120, w: 96, phase: 0, walk: 0, placed: false };
  let now = 0; // seconds

  /* ---------------------------------------------------------------------
     Little effects
     --------------------------------------------------------------------- */
  const COLORS = ['#60a5fa', '#ffffff', '#f5c042', '#a5d0ff'];
  function burst(glyphs, n = 6, spread = 1) {
    if (reduced || !S.live || !fx.animate || fx.childElementCount > 24) return;
    for (let i = 0; i < n; i++) {
      const b = document.createElement('span');
      b.className = `robo__bit${glyphs ? '' : ' robo__bit--dot'}`;
      if (glyphs) b.textContent = glyphs[i % glyphs.length];
      else b.style.background = COLORS[i % COLORS.length];
      fx.appendChild(b);
      const a = -PI / 2 + (n > 1 ? i / (n - 1) - 0.5 : 0) * 2.3 * spread + (Math.random() - 0.5) * 0.3;
      const r = pos.h * (0.42 + Math.random() * 0.22);
      const dx = cos(a) * r;
      const dy = sin(a) * r;
      const at = (x, y, s, rot) => `translate(-50%,-50%) translate(${x}px,${y}px) scale(${s}) rotate(${rot}deg)`;
      const spin = glyphs ? 14 : 260;
      b.animate(
        [
          { transform: at(0, 0, 0.3, 0), opacity: 0 },
          { transform: at(dx * 0.75, dy * 0.85, 1, spin * 0.6), opacity: 1, offset: 0.35 },
          { transform: at(dx, dy + (glyphs ? -8 : pos.h * 0.22), 0.7, spin), opacity: 0 },
        ],
        { duration: 1100 + Math.random() * 400, delay: glyphs ? i * 90 : 0, easing: 'cubic-bezier(.2,.7,.3,1)' }
      ).onfinish = () => b.remove();
    }
  }
  /** Runs fn once per `every` seconds inside the current action, first at `offset`. */
  function beat(key, t, every, offset, fn) {
    const k = Math.floor((t - offset) / every);
    if (k >= 0 && S.beat[key] !== k) {
      S.beat[key] = k;
      fn();
    }
  }
  function celebrate(kind = 'jump', cooldown = 2.2) {
    if (reduced || !S.live || now - S.lastShot < cooldown) return;
    S.lastShot = now;
    S.shot = { kind, at: now, dur: kind === 'hop' ? 0.9 : 1.6 };
    if (kind === 'jump') burst(null, 12);
    else burst(['♥', '✦'], 3, 0.6);
  }

  /* ---------------------------------------------------------------------
     Poses. Arms: degrees raised outward, then the elbow bend. The robot is drawn
     facing right; the rig mirrors it when its content is on the left.
     --------------------------------------------------------------------- */
  const REST = { x: 0, y: 0, lean: 0, sq: 0, hr: 0, turn: 0, nod: 0, aL: 14, eL: -8, aR: 14, eR: -8, l1: 0, l2: 0, lift1: 0, lift2: 0, eye: 1, big: 1, happy: 0, grin: 0, blush: 0.35, lens: 1, wink: 0 };
  const cur = { ...REST };

  const HOLD = { aL: 16, eL: -88, aR: 16, eR: -88 };
  const HAPPY = { happy: 1, blush: 0.9 };
  const breathe = (t) => ({ sq: sin(t * 2.1) * 0.012, aL: 14 + sin(t * 2.1) * 3, aR: 14 + sin(t * 2.1) * 3, hr: sin(t * 0.9) * 2.5 });
  const wave = (t) => ({ aR: 128, eR: 24 + sin(t * 10) * 26, hr: -6 + sin(t * 5) * 3 });
  const think = (t) => ({ aR: 58, eR: 152, hr: 9 + sin(t * 1.6) * 2, turn: 0.35, nod: -0.6, eye: 0.9, aL: 20, eL: -70 });
  const typing = (t) => ({ aL: -58 + sin(t * 19) * 4, eL: -18, aR: 22 + sin(t * 19 + 2) * 5, eR: 58 + sin(t * 23) * 7, turn: 0.65, nod: 0.45, lean: 2, hr: 3 + sin(t * 1.7) * 2, eye: 0.88 });

  /* each skill category gets its own reaction */
  const SKILLS = [
    { test: /search engine/i, icons: ['Search Console', 'SEMrush'], pose: 'inspect', party: true },
    { test: /social/i, icons: ['Instagram', 'Facebook'], pose: 'love', bits: ['♥'] },
    { test: /paid|advert/i, icons: ['Google Ads', 'Meta Ads'], pose: 'cheer', bits: ['$', '↑'] },
    { test: /website opt/i, icons: ['GA4', 'Search Console'], pose: 'run', bits: ['»'] },
    { test: /analytics/i, icons: ['GA4', 'SEMrush', 'Canva'], pose: 'think', bits: ['%', '?'] },
    { test: /web tech/i, icons: ['HTML5', 'React', 'JavaScript'], pose: 'code', bits: ['</>', '{ }'] },
  ];
  const skillCards = $$('#skills .skill').map((el) => ({ el, kind: SKILLS.find((k) => k.test.test($('h3', el)?.textContent || '')) || SKILLS[0] }));
  const SKILL_POSES = {
    inspect: (t) => ({ p: { aR: 88, eR: 104, turn: sin(t * 1.3) * 0.7, nod: sin(t * 0.9) * 0.4, hr: sin(t * 1.3) * 6, lean: sin(t * 1.3) * 3, lens: 1.3 }, props: 'lens' }),
    love: (t) => ({ p: { ...HAPPY, aL: 34, eL: -120, aR: 34, eR: -120, hr: sin(t * 3.2) * 9, x: sin(t * 3.2) * 4 } }),
    cheer: (t) => ({ p: { grin: 1, big: 1.12, aL: 120 + sin(t * 7) * 18, eL: 15, aR: 120 - sin(t * 7) * 18, eR: 15, y: -abs(sin(t * 5)) * 7 } }),
    run: (t) => ({
      p: { eye: 0.75, lean: 7, turn: 0.6, l1: sin(t * 15) * 18, l2: -sin(t * 15) * 18, lift1: Math.max(0, cos(t * 15)) * 8, lift2: Math.max(0, -cos(t * 15)) * 8, aL: sin(t * 15) * 34, eL: -70, aR: sin(t * 15) * 34, eR: 70, y: -abs(sin(t * 15)) * 3 },
    }),
    think: (t) => ({ p: think(t) }),
    code: (t) => ({ p: typing(t), props: 'laptop' }),
  };

  const ACTIONS = {
    hero(t) {
      if (t < 4.2) return { p: { ...wave(t), ...HAPPY, y: t < 0.9 ? -abs(sin(t * 7)) * 12 : 0 } };
      const c = (t - 4.2) % 11;
      if (c > 6 && c < 8.6) return { p: { aL: 62, eL: 18, aR: 62, eR: 18, grin: 1, hr: sin(t * 2.4) * 5, lean: sin(t * 2.4) * 2 } }; // "welcome!"
      if (c > 9.4) return { p: { ...wave(t), ...HAPPY } };
      return { p: breathe(t), look: true };
    },
    about(t) {
      const c = t % 9;
      if (c > 5.4 && c < 8.2) {
        beat('ponder', t, 9, 5.8, () => burst(['?', '·', '·'], 3, 0.5));
        return { p: { ...think(t), aL: 16, eL: -88 }, props: 'book' };
      }
      // eyes sweep line by line across the page
      return { p: { ...HOLD, nod: 0.95, turn: ((c * 0.8) % 1) * 0.9 - 0.45, hr: sin(t * 0.9) * 4, eye: 0.85, y: sin(t * 2) }, props: 'book' };
    },
    skills(t) {
      const card = skillCards[S.skill];
      if (!card) return { p: breathe(t), look: true };
      const { kind } = card;
      const ts = now - S.skillSince;
      if (kind.bits) beat('bits', ts, 2.4, 0.5, () => burst(kind.bits, 2, 0.5));
      if (kind.party) beat('party', ts, 1e6, 2.6, () => celebrate());
      return { ...SKILL_POSES[kind.pose](t), icons: kind.icons };
    },
    experience(t) {
      const fresh = now - S.milestoneAt < 2.6; // just arrived at a milestone
      if (fresh || t % 6 > 3.8) return { p: { ...(fresh ? HAPPY : {}), aR: 84 + sin(t * 6) * 5, eR: 4, turn: 0.75, hr: 4, lean: 2 }, props: 'disc' };
      return { p: { ...breathe(t), turn: 0.75, nod: sin(t * 1.1) * 0.5 }, props: 'disc' };
    },
    projects(t) {
      const c = t % 10;
      if (c > 7.6 && c < 9.4) {
        beat('done', t, 10, 7.7, () => burst(['✓', '✦', '✦'], 3, 0.7));
        return { p: { ...HAPPY, grin: 1, aL: 118, eL: 20, aR: 118, eR: 20, y: -abs(sin(t * 6)) * 9 }, props: 'laptop' };
      }
      beat('code', t, 2.2, 1.2, () => burst([['</>', '{ }', ';'][Math.floor(t) % 3]], 1));
      return { p: typing(t), props: 'laptop' };
    },
    education(t) {
      if (t % 8 > 5.6) return { p: { ...HOLD, ...HAPPY, hr: sin(t * 3) * 6 }, props: 'cap book' };
      return { p: { ...HOLD, nod: 0.8, turn: sin(t * 1.2) * 0.45, hr: sin(t * 0.9) * 3, eye: 0.9 }, props: 'cap book' };
    },
    certifications(t) {
      beat('intro', t, 1e6, 0.6, () => celebrate());
      if (t % 9 < 5) return { p: { ...HAPPY, aR: 118, eR: 14 + sin(t * 4) * 8, aL: 48, eL: -112, hr: -5 + sin(t * 2) * 3, lean: -2, nod: -0.5 }, props: 'trophy' };
      return { p: { ...HOLD, ...HAPPY, hr: sin(t * 2.4) * 6, nod: -0.35, y: -abs(sin(t * 2.4)) * 3 }, props: 'cert' };
    },
    contact(t) {
      if (S.atEnd) {
        beat('bye', t, 3.2, 0.6, () => burst(['♥'], 2, 0.4));
        return { p: { ...HAPPY, aR: 132, eR: 20 + sin(t * 10) * 30, aL: 60, eL: 14, hr: sin(t * 5) * 7, lean: sin(t * 2.5) * 4 } };
      }
      if (t % 8 > 5.4) return { p: { ...HAPPY, aR: 40, eR: 30, aL: 112, eL: 20 + sin(t * 10) * 24, hr: sin(t * 5) * 4 }, props: 'envelope' };
      return { p: { aR: 52, eR: 26 + sin(t * 2.4) * 8, turn: 0.4, hr: 5 + sin(t * 1.6) * 3, lean: 3 }, props: 'envelope' }; // offers the letter
    },
  };
  const SHOTS = {
    jump: (t) => ({ ...HAPPY, grin: 1, aL: 138, eL: 14, aR: 138, eR: 14, y: -abs(sin(t * 5.9)) * 26, l1: 8, l2: -8, hr: sin(t * 9) * 5 }),
    hop: (t) => ({ ...HAPPY, y: -abs(sin(t * 7)) * 14, hr: sin(t * 7) * 8, aL: 50, aR: 50 }),
    send: (t) => ({ ...HAPPY, aR: 100, eR: 10, y: -abs(sin(t * 6)) * 10 }),
    // reactions to being clicked; each one belongs to a voice below
    hello: (t) => ({ ...wave(t), happy: t > 0.25 ? 1 : 0, blush: 0.9, y: -abs(sin(t * 7)) * (t < 0.9 ? 9 : 0) }),
    curious: (t) => ({ hr: 17, turn: 0.3, nod: -0.5, big: 1.12, aR: 44, eR: 120, aL: 18 }),
    giggle: (t) => ({ ...HAPPY, aL: 30, eL: -105, aR: 30, eR: -105, hr: sin(t * 24) * 5, x: sin(t * 24) * 2.5, sq: sin(t * 24) * 0.02 }),
    whee: (t) => ({ ...HAPPY, aL: 138, eL: 14, aR: 138, eR: 14, y: t < 0.75 ? -sin((t / 0.75) * PI) * 34 : 0, l1: 9, l2: -9 }),
    bop: (t) => ({ hr: sin(t * 13) * 11, lean: -sin(t * 13) * 3, y: -abs(sin(t * 13)) * 5, aL: 46 + sin(t * 13) * 22, aR: 46 - sin(t * 13) * 22, blush: 0.8 }),
    startle: (t) => (t < 0.45 ? { big: 1.25, aL: 74, eL: 30, aR: 74, eR: 30, y: -sin(Math.min(1, t / 0.3) * PI) * 16 } : { ...HAPPY, aR: 46, eR: 120, hr: 7 }),
    wink: () => ({ wink: 1, hr: -9, blush: 1, aR: 70, eR: 70, lean: -2 }),
    purr: (t) => ({ ...HAPPY, blush: 1, hr: sin(t * 4) * 10, x: sin(t * 4) * 3, aL: 34, eL: -120, aR: 34, eR: -120 }),
    dizzy: (t) => ({ eye: 0.5, hr: sin(t * 9) * 15, turn: cos(t * 9) * 0.8, nod: sin(t * 9) * 0.8, lean: sin(t * 9 - 1) * 5, aL: 50 + sin(t * 9) * 12, aR: 50 - sin(t * 9) * 12 }),
  };

  /* ---------------------------------------------------------------------
     Voice: tiny synthesised beeps (Web Audio, no files, no page audio elements).
     A voice is a list of notes [start, length, from Hz, to Hz, loudness, vibrato Hz].
     The same list drives the mouth and antenna, so face and sound stay in step.
     --------------------------------------------------------------------- */
  const VOICES = [
    { shot: 'hello', dur: 1.5, notes: () => [[0, 0.1, 620, 660, 0.8], [0.14, 0.18, 880, 1040, 1]] },
    { shot: 'curious', dur: 1.1, notes: () => [[0, 0.08, 540, 520, 0.7], [0.12, 0.26, 560, 1120, 0.9]] },
    { shot: 'giggle', dur: 1, notes: () => [0, 1, 2, 3, 4].map((i) => [i * 0.095, 0.07, 1080 - i * 55 + (i % 2) * 130, 840 - i * 40, 0.8 - i * 0.07]) },
    { shot: 'whee', dur: 1.1, notes: () => [[0, 0.3, 460, 1240, 0.9, 11], [0.3, 0.28, 1240, 620, 0.8, 11]] },
    { shot: 'bop', dur: 1.1, notes: () => [0, 0.13, 0.26, 0.42].map((at, i) => { const f = 523 * 2 ** (PENTA[Math.floor(Math.random() * PENTA.length)] / 12); return [at, i === 3 ? 0.14 : 0.085, f, f * 1.02, 0.8]; }) },
    { shot: 'startle', dur: 1.2, notes: () => [[0, 0.11, 480, 1300, 0.9], [0.3, 0.09, 780, 740, 0.6], [0.43, 0.13, 930, 1000, 0.6]] },
    { shot: 'wink', dur: 0.95, notes: () => [[0, 0.04, 760, 720, 0.6], [0.09, 0.28, 1180, 1175, 0.7]] },
  ];
  const PENTA = [0, 2, 4, 7, 9, 12];
  // special ones: a held press, someone who keeps clicking, and "sound is back on"
  const PURR = { shot: 'purr', dur: 1.4, bits: ['♥'], notes: () => [[0, 0.42, 330, 400, 0.8, 15], [0.46, 0.36, 400, 520, 0.8, 15]] };
  const DIZZY = { shot: 'dizzy', dur: 1.5, bits: ['✦', '?'], notes: () => [[0, 0.26, 980, 640, 0.75, 9], [0.27, 0.26, 800, 500, 0.7, 8], [0.54, 0.3, 640, 360, 0.65, 7]] };
  const PING = { shot: 'hop', dur: 0.8, notes: () => [[0, 0.07, 700, 720, 0.7], [0.1, 0.12, 1050, 1080, 0.8]] };
  // each section tunes him a little differently (semitones)
  const KEYS = { hero: 0, about: -3, skills: 2, projects: 4, experience: -1, education: -2, certifications: 5, contact: 1 };

  const VOLUME = 0.13;
  const STORE = 'robot-muted';
  const audio = { ctx: null, out: null, now: null, idle: 0, muted: false };
  try {
    audio.muted = localStorage.getItem(STORE) === '1';
  } catch {
    /* storage blocked: start unmuted, just don't remember */
  }

  /** Fades the current sound out instead of cutting it, so there is never a click. */
  function hush() {
    const v = audio.now;
    audio.now = null;
    if (!v) return;
    v.dropped = true;
    if (!v.bus) return;
    const t = audio.ctx.currentTime;
    v.bus.gain.setTargetAtTime(0, t, 0.012);
    v.oscs.forEach((o) => o.stop(t + 0.08));
  }
  function play(notes) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (audio.muted || !AC) return;
    hush();
    clearTimeout(audio.idle);
    try {
      if (!audio.ctx) {
        // first made here, inside a click: nothing can sound before that
        const c = (audio.ctx = new AC());
        const soft = c.createBiquadFilter(); // takes the edge off
        soft.type = 'lowpass';
        soft.frequency.value = 3200;
        soft.connect(c.destination);
        audio.out = soft;
      }
      const { ctx } = audio;
      const v = (audio.now = { bus: null, oscs: [], dropped: false });
      const asked = performance.now();
      const go = () => {
        // a late wake-up would be out of step with the animation: stay quiet
        if (!v.dropped && ctx.state === 'running' && performance.now() - asked < 350) sing(v, notes);
      };
      if (ctx.state === 'running') go();
      else ctx.resume().then(go, () => {});
      // let the audio hardware sleep when he has been quiet for a while
      audio.idle = setTimeout(() => ctx.suspend().catch(() => {}), 15000);
    } catch {
      /* no audio available: the animation still plays */
    }
  }
  function sing(v, notes) {
    const { ctx } = audio;
    const t0 = ctx.currentTime + 0.01;
    v.bus = ctx.createGain();
    // speak softly while the site's own narration is talking
    v.bus.gain.value = VOLUME * (window.speechSynthesis?.speaking ? 0.35 : 1);
    v.bus.connect(audio.out);
    notes.forEach(([at, len, f0, f1, loud, vib]) => {
      const a = t0 + at;
      const b = a + len;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, a);
      env.gain.linearRampToValueAtTime(loud, a + 0.012);
      env.gain.setValueAtTime(loud, Math.max(a + 0.013, b - 0.035));
      env.gain.linearRampToValueAtTime(0, b + 0.03);
      env.connect(v.bus);
      // a round body plus a quiet square an octave up for the "electronic" colour
      [['triangle', 1, 1], ['square', 2, 0.07]].forEach(([type, mul, level]) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = type;
        g.gain.value = level;
        o.frequency.setValueAtTime(f0 * mul, a);
        o.frequency.exponentialRampToValueAtTime(f1 * mul, b);
        if (vib) {
          const lfo = ctx.createOscillator();
          const depth = ctx.createGain();
          lfo.frequency.value = vib;
          depth.gain.value = f0 * mul * 0.045;
          lfo.connect(depth).connect(o.frequency);
          lfo.start(a);
          lfo.stop(b + 0.04);
          v.oscs.push(lfo);
        }
        o.connect(g).connect(env);
        o.start(a);
        o.stop(b + 0.04);
        v.oscs.push(o);
      });
    });
  }

  /** Shuffled, so every voice gets a turn and none plays twice in a row. */
  let bag = [];
  let lastVoice = null;
  function nextVoice() {
    if (!bag.length) {
      bag = VOICES.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map((e) => e[1]);
      if (bag.at(-1) === lastVoice) bag.reverse();
    }
    return (lastVoice = bag.pop());
  }

  function say(voice) {
    const tune = 2 ** (((KEYS[S.section] || 0) + (Math.random() - 0.5) * 2) / 12);
    const pace = 0.94 + Math.random() * 0.12;
    const notes = voice.notes().map(([at, len, f0, f1, loud, vib]) => [at * pace, len * pace, f0 * tune, f1 * tune, loud, vib]);
    const end = notes.at(-1);
    S.lastShot = now; // hover reactions wait their turn
    play(notes);
    if (reduced) return smileStill();
    S.voice = { notes, at: performance.now(), dur: end[0] + end[1] }; // real time, so slow frames can't drift from the audio
    S.shot = { kind: voice.shot, at: now, dur: voice.dur };
    if (voice.bits) burst(voice.bits, 3, 0.6);
    else if (voice.shot === 'whee') burst(null, 9);
    else if (voice.shot === 'hello') burst(['♪', '✦'], 2, 0.5);
  }
  /** Reduced motion: no movement, just a happy face for a moment. */
  let smiling = 0;
  function smileStill() {
    clearTimeout(smiling);
    Object.assign(cur, HAPPY, { grin: 1 });
    draw();
    smiling = setTimeout(still, 900);
  }

  let busyUntil = 0;
  function poke(held) {
    const at = performance.now();
    S.pokedAt = now; // every click gets at least a small squish
    S.pokes = S.pokes.filter((p) => at - p < 2600);
    S.pokes.push(at);
    showMute(3200);
    if (at < busyUntil) return; // still talking: don't pile sounds on top of each other
    const voice = held ? PURR : S.pokes.length >= 6 ? DIZZY : nextVoice();
    if (voice === DIZZY) S.pokes = [];
    const last = voice.notes().at(-1);
    busyUntil = at + (last[0] + last[1]) * 1000 + 120;
    say(voice);
  }
  /** 0..1: how loud he is at this moment. */
  function loudness() {
    if (!S.voice) return 0;
    const t = (performance.now() - S.voice.at) / 1000;
    if (t > S.voice.dur + 0.1) S.voice = null;
    else for (const [at, len, , , loud] of S.voice.notes) if (t >= at && t < at + len) return loud * sin(clamp((t - at) / len, 0.15, 0.85) * PI);
    return 0;
  }

  /* mute button: hidden until someone hovers or clicks the robot */
  const muteBtn = $('.robo__mute', root);
  let muteTimer = 0;
  function showMute(ms) {
    clearTimeout(muteTimer);
    muteBtn.classList.add('is-on');
    muteTimer = setTimeout(() => {
      if (muteBtn.matches(':hover, :focus-visible')) showMute(1200);
      else muteBtn.classList.remove('is-on');
    }, ms);
  }
  function paintMute() {
    muteBtn.classList.toggle('is-muted', audio.muted);
    const label = audio.muted ? 'Unmute robot sounds' : 'Mute robot sounds';
    muteBtn.setAttribute('aria-label', label);
    muteBtn.title = label;
  }
  function mute(v) {
    audio.muted = !!v;
    if (v) hush();
    paintMute();
    try {
      localStorage.setItem(STORE, v ? '1' : '0');
    } catch {
      /* not remembered */
    }
  }
  paintMute();

  /* ---------------------------------------------------------------------
     Placement: in the free space next to the video character, not on the
     content column. Small screens use a compact bottom-right spot.
     --------------------------------------------------------------------- */
  let vw = innerWidth;
  let vh = innerHeight;
  const badge = $('#hero .badge');
  const job = $('#experience .job');
  const gap = $('#skills .skills-gap');
  const serviceGrid = $('#skills .services-grid');
  const lastSkill = $$('#skills .skill').at(-1);
  const milestones = $$('#experience .milestone');

  function layout() {
    vw = document.documentElement.clientWidth;
    vh = innerHeight;
    pos.h = vw >= DESKTOP ? clamp(vh * 0.18, 96, 176) : clamp(vh * 0.11, 58, 100);
    pos.w = pos.h * 0.8;
    root.style.width = `${pos.w}px`;
    place();
  }
  function place() {
    const dx = +document.getElementById(S.section).dataset.x || 0;
    // small screens: peek in from the edge, over the page gutter rather than the text
    let x = vw - pos.w * 0.34;
    let y = vh - 8;
    let tucked = false;
    pos.face = -1;
    if (vw >= DESKTOP) {
      const man = vw * (0.5 + dx / 100);
      const half = vh * 0.147; // half the width of the figure in the video
      if (S.section === 'skills') {
        // stands between the columns, or on top of the full-width service cards as they arrive
        if (serviceGrid) y = Math.min(y, serviceGrid.getBoundingClientRect().top - 4);
        // measured from the column, because the card itself may still be sliding in
        const col = lastSkill?.parentElement;
        const clear = col && col.getBoundingClientRect().top + lastSkill.offsetTop - col.offsetTop + lastSkill.offsetHeight < y - pos.h * 0.85;
        x = (gap ? gap.getBoundingClientRect().right : vw * 0.66) - pos.w * (clear ? -0.2 : 0.5);
        if (y < vh * 0.62) {
          tucked = true; // no free spot left: wait in the page margin
          x = vw - Math.max((vw - 1216) / 4, 18);
          y = vh - 8;
        }
      } else if (S.section === 'experience' && job) {
        x = (job.getBoundingClientRect().right + man - half) / 2; // walks beside the timeline
        const m = activeMilestone();
        if (m) {
          const r = m.getBoundingClientRect();
          y = clamp(r.top + r.height / 2 + pos.h * 0.55, vh * 0.6, vh - 14);
        }
      } else if (dx > 0) {
        x = (man + half + vw) / 2;
      } else {
        x = (man - half) / 2;
        pos.face = 1;
      }
      // the next section is scrolling in underneath: ride up on top of it instead of covering it
      const next = sections[sections.findIndex((el) => el.id === S.section) + 1]?.firstElementChild?.getBoundingClientRect();
      if (next && next.top - 4 < y && next.left < x + pos.w / 2 && next.right > x - pos.w / 2) y = next.top - 4;
    } else if (S.section === 'hero' && badge) {
      // beside the video character, in the empty space above the intro text
      const b = badge.getBoundingClientRect().bottom;
      if (b > vh * 0.35) {
        x = vw - pos.w * 0.6;
        y = Math.min(y, b);
      }
    }
    pos.tx = x;
    pos.ty = y;
    pos.tucked = tucked;
    if (!pos.placed || reduced) arrive();
    else if (abs(x - pos.x) > vw * 0.2) hopAcross();
    else if (!hopping) root.classList.toggle('is-tucked', tucked);
  }
  function arrive() {
    pos.x = pos.tx;
    pos.y = pos.ty;
    pos.dir = pos.face;
    pos.walk = 0;
    pos.placed = true;
    root.classList.toggle('is-tucked', pos.tucked);
  }
  /** Long trips: duck out and pop up on the other side, so he never walks over the text. */
  let hopping = 0;
  function hopAcross() {
    if (hopping) return;
    root.classList.add('is-hopping');
    hopping = setTimeout(() => {
      hopping = 0;
      arrive();
      S.since = S.skillSince = now; // the new action starts when he is visible
      S.beat = {};
      root.classList.remove('is-hopping');
    }, 260);
  }
  function activeMilestone() {
    let best = null;
    let d = vh * 0.42;
    milestones.forEach((m) => {
      const r = m.getBoundingClientRect();
      const k = abs(r.top + r.height / 2 - vh * 0.55);
      if (k < d) {
        d = k;
        best = m;
      }
    });
    if (best && best !== S.milestone) S.milestoneAt = now;
    S.milestone = best;
    return best;
  }

  /* ---------------------------------------------------------------------
     What is on screen, and what is the visitor doing?
     --------------------------------------------------------------------- */
  let settle;
  function setSection(id) {
    clearTimeout(settle);
    // short settle, so flying past sections doesn't fire a burst of actions
    settle = setTimeout(() => {
      if (id === S.section) return;
      S.section = id;
      S.since = S.skillSince = now;
      S.beat = {};
      S.shot = null;
      place();
      if (reduced) still();
    }, 180);
  }
  const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && setSection(e.target.id)), { rootMargin: '-50% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));

  const off = new AbortController();
  const on = (el, type, fn) => el.addEventListener(type, fn, { passive: true, signal: off.signal });

  let dirty = false;
  on(window, 'scroll', () => {
    dirty = true;
    if (reduced && S.live) {
      onScrolled();
      still();
    }
  });
  on(window, 'resize', () => {
    if (!S.live) return;
    layout();
    if (reduced) still();
  });
  function onScrolled() {
    const end = scrollY > 0 && scrollY >= document.documentElement.scrollHeight - vh - 4;
    if (end !== S.atEnd) {
      S.atEnd = end;
      if (S.section === 'contact') {
        S.since = now;
        S.beat = {};
      }
    }
    place();
  }

  function setSkill(i) {
    if (i === S.skill) return;
    S.skill = i;
    S.skillSince = now;
    S.beat = {};
  }
  /** Hovered card first; otherwise cycle on desktop, or follow the centred card on small screens. */
  function pickSkill(scrolled) {
    if (S.section !== 'skills' || !skillCards.length) return;
    if (S.hoverSkill !== null) setSkill(S.hoverSkill);
    else if (vw >= DESKTOP) {
      if (now - S.skillSince > 5.5) setSkill((S.skill + 1) % skillCards.length);
    } else if (scrolled) {
      let best = S.skill;
      let d = Infinity;
      skillCards.forEach((c, i) => {
        const r = c.el.getBoundingClientRect();
        const k = abs(r.top + r.height / 2 - vh / 2);
        if (k < d) {
          d = k;
          best = i;
        }
      });
      setSkill(best);
    }
  }
  const onMouseEnter = (el, fn) => on(el, 'pointerenter', (e) => e.pointerType === 'mouse' && fn());
  skillCards.forEach((c, i) => {
    onMouseEnter(c.el, () => (S.hoverSkill = i));
    on(c.el, 'pointerleave', () => (S.hoverSkill = null));
  });
  $$('#projects .project').forEach((el) => onMouseEnter(el, () => celebrate('jump', 5)));
  $$('#certifications .cert').forEach((el) => onMouseEnter(el, () => celebrate('hop', 4)));
  $$('#hero .btn').forEach((el) => onMouseEnter(el, () => celebrate('hop', 4)));

  on(window, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    S.pointer = { x: e.clientX, y: e.clientY, at: now };
    if (S.live && onRobot(e) && !blocked(e.target)) showMute(1600);
  });

  /* Clicking the robot. He never takes the pointer away from the page: we only compare
     coordinates, and anything clickable underneath or above him wins. */
  const onRobot = (e) => !hopping && !root.classList.contains('is-away') && abs(e.clientX - pos.x) < pos.w * 0.45 && e.clientY > pos.y - pos.h && e.clientY < pos.y;
  const blocked = (el) => !!el.closest?.('.overlay, .modal, .header, .loader, a, button, input, textarea, select, label, summary, [role="button"], [contenteditable]');
  let press = null;
  on(document, 'pointerdown', (e) => {
    press = S.live && e.isPrimary && e.button === 0 && onRobot(e) && !blocked(e.target) ? { x: e.clientX, y: e.clientY, at: e.timeStamp } : null;
  });
  on(document, 'pointercancel', () => (press = null));
  on(document, 'pointerup', (e) => {
    const p = press;
    if (e.isPrimary) press = null;
    if (!p || !e.isPrimary || Math.hypot(e.clientX - p.x, e.clientY - p.y) > 12) return; // a drag or scroll
    poke(e.timeStamp - p.at > 450);
  });
  // quick clicks on him would otherwise select the text behind him
  document.addEventListener('mousedown', (e) => press && e.detail > 1 && e.preventDefault(), { signal: off.signal });
  on(document, 'visibilitychange', () => document.hidden && hush());
  on(muteBtn, 'click', () => {
    mute(!audio.muted);
    showMute(3200);
    if (!audio.muted) say(PING);
  });

  on(document, 'click', (e) => {
    if (e.target.closest('.overlay, .modal, .header, .robo__mute')) return;
    if (onRobot(e)) {
      if (blocked(e.target)) celebrate('jump', 1.6); // otherwise poke() has answered already
    } else if (S.section === 'hero' || e.target.closest('.project')) celebrate('jump', 3);
  });
  on(document, 'submit', (e) => {
    if (reduced || e.target.id !== 'contactForm' || $('.is-invalid', e.target)) return;
    S.shot = { kind: 'send', at: now, dur: 1.6 };
    burst(['✉', '♥', '✉'], 3, 0.6);
  });
  // step aside while someone types on a small screen
  on(document, 'focusin', (e) => {
    if (vw < DESKTOP && e.target.matches('input, textarea')) root.classList.add('is-away');
  });
  on(document, 'focusout', () => root.classList.remove('is-away'));

  /* ---------------------------------------------------------------------
     Rig: ease the current pose to the target and write it to the SVG
     --------------------------------------------------------------------- */
  const written = {};
  const set = (name, v, attr = 'transform') => {
    const k = name + attr;
    if (written[k] === v) return;
    written[k] = v;
    part[name].setAttribute(attr, v);
  };
  const r2 = (v) => Math.round(v * 100) / 100;

  let shownProps = '';
  function showProps(list = '') {
    if (list === shownProps) return;
    shownProps = list;
    const want = list.split(' ');
    props.forEach((el) => el.classList.toggle('is-on', want.includes(el.dataset.prop)));
  }
  let shownIcons = '';
  function showIcons(list = []) {
    const key = list.join();
    if (key === shownIcons) return;
    shownIcons = key;
    iconEls.forEach((el, i) => {
      const ic = list[i] && (window.ORBIT_ICONS || []).find((o) => o.label === list[i]);
      el.classList.toggle('is-on', !!ic);
      if (ic) el.innerHTML = `<svg viewBox="0 0 24 24"><path fill="#${ic.hex}" d="${ic.path}"/></svg>`;
    });
  }

  function target() {
    const t = now - S.since;
    const act = (ACTIONS[S.section] || ACTIONS.hero)(t);
    const p = { ...REST, ...act.p };
    if (S.shot) {
      const st = now - S.shot.at;
      if (st > S.shot.dur) S.shot = null;
      else {
        Object.assign(p, REST, SHOTS[S.shot.kind](st));
        act.props = (/disc|cap|trophy/.exec(act.props || '') || [''])[0];
        act.look = false;
      }
    }
    if (!S.shot && (hopping || abs(pos.tx - pos.x) > 70)) {
      // on the way to another spot: put things down and walk
      const s = sin(pos.phase);
      Object.assign(p, REST, { turn: 0.7, aL: 14 + s * 30, aR: 14 - s * 30, lean: 4 });
      act.props = '';
      act.icons = [];
    } else if (act.look) {
      if (S.pointer && now - S.pointer.at < 2.5) {
        S.look.x = clamp((S.pointer.x - pos.x) / (vw * 0.4), -1, 1);
        S.look.y = clamp((S.pointer.y - pos.y + pos.h * 0.7) / (vh * 0.5), -1, 1);
      } else if (now > S.look.until) {
        S.look = { x: [-0.9, 0, 0, 0.9, 0.5][Math.floor(Math.random() * 5)], y: Math.random() * 0.8 - 0.4, until: now + 1.6 + Math.random() * 2 };
      }
      p.turn = S.look.x * pos.dir;
      p.nod = S.look.y;
      p.hr += p.turn * 4;
    }
    if (pos.walk > 0.05) {
      const s = sin(pos.phase);
      const c = cos(pos.phase);
      p.l1 += s * 26 * pos.walk;
      p.l2 -= s * 26 * pos.walk;
      p.lift1 += Math.max(0, c) * 8 * pos.walk;
      p.lift2 += Math.max(0, -c) * 8 * pos.walk;
      p.y -= abs(s) * 4 * pos.walk;
    }
    const since = now - S.pokedAt;
    if (since < 0.24) p.sq -= sin((since / 0.24) * PI) * 0.09;
    showProps(act.props);
    showIcons(act.icons);
    return p;
  }

  function draw() {
    const c = cur;
    let blink = 1;
    if (!reduced && now > S.blinkAt) {
      const b = (now - S.blinkAt) / 0.15;
      if (b >= 1) S.blinkAt = now + (Math.random() < 0.2 ? 0.12 : 2 + Math.random() * 3.2);
      else blink = 1 - sin(b * PI) * 0.92;
    }
    // turning squashes through the side view, so a change of direction reads as a spin
    const d = abs(pos.dir) < 0.12 ? (pos.dir < 0 ? -0.12 : 0.12) : pos.dir;
    set('flip', `translate(100 0) scale(${r2(d)} 1) translate(-100 0)`);
    set('shadow', r2(44 + c.y * 0.6), 'rx');
    set('jump', `translate(${r2(c.x)} ${r2(c.y)})`);
    set('l1', `translate(0 ${r2(-c.lift1)}) rotate(${r2(c.l1)} 84 188)`);
    set('l2', `translate(0 ${r2(-c.lift2)}) rotate(${r2(c.l2)} 116 188)`);
    set('torso', `translate(0 ${r2(196 * -c.sq)}) scale(1 ${(1 + c.sq).toFixed(4)}) rotate(${r2(c.lean)} 100 196)`);
    set('chest', `translate(${r2(c.turn * 7)} 0)`);
    set('heart', r2(0.75 + sin(now * 3) * 0.25), 'opacity');
    set('aL', `translate(66 143) rotate(${r2(c.aL)})`);
    set('aLf', `translate(0 24) rotate(${r2(c.eL)})`);
    set('aR', `translate(134 143) rotate(${r2(-c.aR)})`);
    set('aRf', `translate(0 24) rotate(${r2(-c.eR)})`);
    const a = (c.aR * PI) / 180;
    const b = a + (c.eR * PI) / 180;
    set('hold', `translate(${r2(134 + sin(a) * 24 + sin(b) * 22)} ${r2(143 + cos(a) * 24 + cos(b) * 22)}) rotate(${r2(sin(now * 4) * 4)})`);
    set('head', `translate(${r2(c.turn * 2)} ${r2(c.nod * 2)}) rotate(${r2(c.hr)} 100 120)`);
    set('visor', `translate(${r2(c.turn * 6)} ${r2(c.nod * 3)})`);
    set('face', `translate(${r2(c.turn * 12)} ${r2(c.nod * 6)})`);
    const eh = c.eye * blink * c.big;
    set('e1', `translate(81 76) scale(${r2(c.big)} ${r2(eh)})`);
    set('e2', `translate(119 76) scale(${r2(c.big * c.lens)} ${r2(eh * c.lens * (1 - c.wink * 0.9))})`);
    const hp = clamp(c.happy * 2 - 0.5, 0, 1);
    set('eyes', r2(1 - hp), 'opacity');
    set('happy', r2(hp), 'opacity');
    // while he speaks, the mouth and antenna follow the notes directly
    const loud = loudness();
    const grin = S.voice ? (loud ? 1 : 0) : c.grin;
    set('smile', r2(1 - grin), 'opacity');
    set('grin', r2(grin), 'opacity');
    set('grin', loud ? `translate(0 ${r2(89 * (0.65 - loud * 0.75))}) scale(1 ${r2(0.35 + loud * 0.75)})` : 'translate(0 0)');
    set('bulb', r2(14 + loud * 12), 'r');
    set('blush', r2(c.blush * 0.8), 'opacity');
    root.style.transform = `translate3d(${r2(pos.x - pos.w / 2)}px, ${r2(pos.y - pos.h)}px, 0)`;
  }

  /** Reduced motion: one friendly pose per section, no animation. */
  function still() {
    now = S.since + 1;
    Object.assign(cur, target());
    draw();
  }

  let raf = 0;
  let last = 0;
  function frame(ms) {
    raf = requestAnimationFrame(frame);
    const dt = clamp((ms - last) / 1000, 0, 0.05);
    last = ms;
    now += dt;
    const scrolled = dirty;
    dirty = false;
    if (scrolled) onScrolled();
    pickSkill(scrolled);

    const dx = hopping ? 0 : pos.tx - pos.x;
    const dy = hopping ? 0 : pos.ty - pos.y;
    const vx = clamp(dx * 4, -vw * 0.75, vw * 0.75);
    const vy = clamp(dy * 4, -vh * 0.5, vh * 0.5);
    pos.x += vx * dt;
    pos.y += vy * dt;
    const speed = Math.hypot(vx, vy);
    pos.walk += (clamp((speed - 12) / 90, 0, 1) - pos.walk) * Math.min(1, dt * 10);
    pos.phase += dt * (7 + Math.min(speed, 700) * 0.011);
    const want = abs(dx) > 70 ? Math.sign(dx) : pos.face;
    pos.dir += (want - pos.dir) * Math.min(1, dt * 11);

    const p = target();
    const k = Math.min(1, dt * 13);
    for (const key in p) cur[key] += (p[key] - cur[key]) * k;
    draw();
  }

  /* ---------------------------------------------------------------------
     Start once the site's own loader has finished, so the hello is seen
     --------------------------------------------------------------------- */
  function start() {
    if (S.live) return;
    S.live = true;
    layout();
    root.classList.add('is-in');
    if (reduced) return still();
    raf = requestAnimationFrame((ms) => {
      last = ms;
      frame(ms);
    });
  }
  const loader = document.getElementById('loader');
  let mo;
  if (!loader || loader.classList.contains('is-done')) start();
  else {
    mo = new MutationObserver(() => {
      if (!loader.classList.contains('is-done')) return;
      mo.disconnect();
      setTimeout(start, 500);
    });
    mo.observe(loader, { attributes: true, attributeFilter: ['class'] });
  }

  window.PortfolioRobot = {
    celebrate: () => celebrate('jump', 0),
    mute,
    destroy() {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
      clearTimeout(hopping);
      clearTimeout(muteTimer);
      clearTimeout(smiling);
      clearTimeout(audio.idle);
      audio.ctx?.close().catch(() => {});
      mo?.disconnect();
      io.disconnect();
      off.abort();
      root.remove();
      delete window.PortfolioRobot;
    },
  };
})();
