/* =====================================================================
   Live flow animations. Any <canvas data-sim="name"> on a page runs one.
   Scenes: taylor, reactive, stenosis, jeffery, swimmers, gravity,
           fingering, settling, moments  (data-deco: quiet background)
   Each scene is drawn in natural colours: pink dye in clear water,
   green algae, red blood cells, sand grains, glacier ice over
   meltwater, plastic fibres, and blue water pushing into honey.
   They pause when off screen and show a still frame when the visitor
   prefers reduced motion. These are illustrations of the physics, not
   reproductions of published results.
   ===================================================================== */
(function () {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = { bg: [[0, "#0d4253"], [1, "#0a3a4a"]], label: "rgba(242,250,251,.94)", ink: "#1f2a2e" };
  const rnd = Math.random;
  const gauss = () => { let u = 0; while (!u) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); };
  const DYE = [224, 56, 106];                       /* rhodamine-like pink dye */
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a == null ? 1 : a})`;
  const scl = c => { const m = c.getTransform ? c.getTransform() : null; return m ? Math.hypot(m.a, m.b) : 1; };
  const lg = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, s]) => g.addColorStop(o, s)); return g; };

  /* Small images drawn once and then stamped many times */
  const SPR = new Map();
  const canvasOf = n => { const cv = document.createElement("canvas"); cv.width = cv.height = n; return cv; };
  const puff = (rgb, r, al) => {                    /* a soft puff of dye */
    const key = "p" + rgb + "|" + r + "|" + al; let s = SPR.get(key); if (s) return s;
    const R = r * 2.2, cv = canvasOf(Math.max(6, Math.ceil(R * 6))), g = cv.getContext("2d"), m = cv.width / 2;
    const gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0, rgba(rgb, al)); gr.addColorStop(.35, rgba(rgb, al * .72)); gr.addColorStop(.7, rgba(rgb, al * .22)); gr.addColorStop(1, rgba(rgb, 0));
    g.fillStyle = gr; g.fillRect(0, 0, cv.width, cv.width);
    s = { cv, R }; SPR.set(key, s); return s;
  };
  const grain = (rgb, r) => {                        /* a solid grain lit from the upper left */
    const key = "g" + rgb + "|" + r; let s = SPR.get(key); if (s) return s;
    const cv = canvasOf(Math.max(6, Math.ceil(r * 6))), g = cv.getContext("2d"), m = cv.width / 2;
    const gr = g.createRadialGradient(m * .65, m * .65, 0, m, m, m);
    gr.addColorStop(0, rgba(mix(rgb, [255, 255, 255], .45))); gr.addColorStop(.6, rgba(rgb)); gr.addColorStop(1, rgba(mix(rgb, [0, 0, 0], .38)));
    g.fillStyle = gr; g.beginPath(); g.arc(m, m, m * .96, 0, 6.2832); g.fill();
    s = { cv, R: r }; SPR.set(key, s); return s;
  };
  const stamp = (c, s, x, y, k) => { const R = s.R * (k || 1); c.drawImage(s.cv, x - R, y - R, 2 * R, 2 * R); };

  const lab = (c, t, x, y, al, color, onLight) => {
    c.save(); c.font = '600 12.5px "Instrument Sans", system-ui, sans-serif';
    c.shadowColor = onLight ? "rgba(255,255,255,.85)" : "rgba(2,12,20,.9)"; c.shadowBlur = 5 * scl(c);
    c.fillStyle = color || (onLight ? C.ink : C.label); c.textAlign = al || "left"; c.textBaseline = "alphabetic"; c.fillText(t, x, y); c.restore();
  };
  const arrow = (c, x0, y0, x1, y1, color, lw) => {
    c.strokeStyle = color; c.fillStyle = color; c.lineWidth = lw || 1.3; c.lineCap = "round";
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    const a = Math.atan2(y1 - y0, x1 - x0), s = 5;
    c.beginPath(); c.moveTo(x1, y1);
    c.lineTo(x1 - s * Math.cos(a - .5), y1 - s * Math.sin(a - .5));
    c.lineTo(x1 - s * Math.cos(a + .5), y1 - s * Math.sin(a + .5)); c.closePath(); c.fill();
  };
  /* Clear acrylic walls seen edge-on. y (or x) is the face that touches the fluid; d is the thickness, negative for above (or left). */
  const GLASS = [[0, "#d3e7ec"], [.5, "#94bac4"], [1, "#bcd8df"]];
  const glassH = (c, W, y, d) => {
    const y0 = Math.min(y, y + d), y1 = Math.max(y, y + d);
    c.fillStyle = lg(c, 0, y0, 0, y1, GLASS); c.fillRect(0, y0, W, y1 - y0);
    c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(0, d < 0 ? y - 1 : y, W, 1);
  };
  const glassV = (c, H, x, d) => {
    const x0 = Math.min(x, x + d), x1 = Math.max(x, x + d);
    c.fillStyle = lg(c, x0, 0, x1, 0, GLASS); c.fillRect(x0, 0, x1 - x0, H);
    c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(d < 0 ? x - 1 : x, 0, 1, H);
  };
  /* Soft shafts of daylight in water */
  const makeRays = W => Array.from({ length: 4 }, (_, i) => ({ x: W * (.06 + .24 * i + .08 * rnd()), w: 16 + rnd() * 34, s: .15 + rnd() * .12, p: rnd() * 6 }));
  const drawRays = (c, R, y0, y1, t) => {
    c.fillStyle = lg(c, 0, y0, 0, y1, [[0, "rgba(255,255,236,.11)"], [1, "rgba(255,255,236,0)"]]);
    for (const r of R) {
      const sh = 6 * Math.sin(t * .35 + r.p), h = y1 - y0;
      c.beginPath(); c.moveTo(r.x + sh, y0); c.lineTo(r.x + r.w + sh, y0); c.lineTo(r.x + r.w + h * r.s, y1); c.lineTo(r.x + h * r.s, y1); c.closePath(); c.fill();
    }
  };

  const S = {};

  /* Taylor dispersion of a dye line in channel flow (hero) ------------- */
  S.taylor = o => {
    let P = [], t = 0, nx = 0, W, H, top, bot, mid, half, ink, speck;
    return {
      fade: o.deco ? .4 : .5,
      bg() {
        if (o.deco) return [[0, "#0c4152"], [1, "#0a3a4a"]];
        const a = top / H, b = bot / H;
        return [[0, "#0a3a4a"], [a, "#0a3a4a"], [a + .001, "#1e6a7f"], [b - .001, "#114b5d"], [b, "#0a3a4a"], [1, "#0a3a4a"]];
      },
      reset(w, h) {
        W = w; H = h; P = []; t = 0; nx = 0;
        top = o.deco ? 0 : Math.max(16, h * .12); bot = o.deco ? h : h - Math.max(16, h * .12);
        mid = (top + bot) / 2; half = (bot - top) / 2;
        ink = puff(DYE, 3.2, .26); speck = puff([214, 236, 240], 1, .4);
        if (o.deco) for (let i = 0; i < Math.min(320, w * h / 1800); i++) P.push({ x: rnd() * w, y: top + rnd() * (bot - top) });
      },
      step(dt) {
        t += dt;
        const U = Math.max(80, W / 7), D = half * half / (o.deco ? 60 : 5), sx = Math.sqrt(16 * dt), s = Math.sqrt(2 * D * dt);
        if (!o.deco && t >= nx) {
          nx = t + Math.max(3.4, W / U * .55);
          const n = Math.round(Math.min(1100, W * .9));
          for (let i = 0; i < n; i++) P.push({ x: W * .03 + gauss() * 2, y: top + rnd() * (bot - top) });
        }
        for (const p of P) {
          p.y += gauss() * s;
          if (p.y < top) p.y = 2 * top - p.y; if (p.y > bot) p.y = 2 * bot - p.y;
          const e = (p.y - mid) / half;
          p.x += U * (1 - e * e) * dt + gauss() * sx;
          if (o.deco && p.x > W + 4) { p.x = -4; p.y = top + rnd() * (bot - top); }
        }
        if (!o.deco) P = P.filter(p => p.x < W + 10);
      },
      draw(c) {
        if (o.deco) { for (const p of P) stamp(c, speck, p.x, p.y); return; }
        for (const p of P) stamp(c, ink, p.x, p.y);
        glassH(c, W, top, -6); glassH(c, W, bot, 6);
        const x0 = W - Math.min(116, W * .12), L = Math.min(74, W * .075);
        c.strokeStyle = "rgba(236,247,249,.45)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0, top);
        for (let i = 0; i <= 24; i++) { const y = top + (bot - top) * i / 24, e = (y - mid) / half; c.lineTo(x0 + L * (1 - e * e), y); }
        c.stroke();
        for (let i = 1; i < 6; i++) { const y = top + (bot - top) * i / 6, e = (y - mid) / half; arrow(c, x0, y, x0 + L * (1 - e * e), y, "rgba(236,247,249,.6)"); }
      }
    };
  };

  /* Reactive transport with absorbing walls: dye taken up stains the wall */
  S.reactive = () => {
    let P = [], M = [], t = 0, nx = 0, n0 = 1, b0 = 0, W, H, top, bot, mid, half, ink, stain, dots = [];
    return {
      fade: .5,
      bg: [[0, "#1e6a7f"], [1, "#114b5d"]],
      reset(w, h) {
        W = w; H = h; top = h * .24; bot = h * .8; mid = (top + bot) / 2; half = (bot - top) / 2; P = []; M = []; t = 0; nx = 0;
        ink = puff(DYE, 3, .26); stain = puff([150, 28, 70], 2.2, .6);
        dots = []; for (let i = 0; i < Math.round(w * h / 700); i++) dots.push({ x: rnd() * w, y: rnd(), r: .7 + rnd() * 1.3, k: rnd() < .5 });
      },
      step(dt) {
        t += dt;
        const U = W / 6, D = half * half / 4, s = Math.sqrt(2 * D * dt);
        if (t >= nx) { nx = t + 6; b0 = t; n0 = Math.round(Math.min(700, W * 1.1)); for (let i = 0; i < n0; i++) P.push({ x: W * .05 + gauss() * 2, y: top + rnd() * (bot - top), b: t }); }
        const keep = [];
        for (const p of P) {
          p.y += gauss() * s;
          let hit = p.y < top ? top : p.y > bot ? bot : 0;
          if (hit) { if (rnd() < .12) { M.push({ x: p.x, y: hit, a: 1 }); continue; } p.y = 2 * hit - p.y; }
          const e = (p.y - mid) / half; p.x += U * (1 - e * e) * dt;
          if (p.x < W + 6) keep.push(p);
        }
        P = keep;
        for (const m of M) m.a -= dt * .18; M = M.filter(m => m.a > 0);
      },
      draw(c) {
        const band = (y0, y1, up) => {
          c.fillStyle = lg(c, 0, y0, 0, y1, up ? [[0, "#8d7a5d"], [1, "#c4b08f"]] : [[0, "#c4b08f"], [1, "#8d7a5d"]]); c.fillRect(0, y0, W, y1 - y0);
          for (const d of dots) { c.fillStyle = d.k ? "rgba(92,74,52,.5)" : "rgba(246,235,212,.55)"; c.fillRect(d.x, y0 + d.y * (y1 - y0), d.r, d.r); }
        };
        band(0, top, true); band(bot, H, false);
        for (const m of M) { c.globalAlpha = m.a; stamp(c, stain, m.x, m.y < mid ? m.y - 2.5 : m.y + 2.5); }
        c.globalAlpha = 1;
        c.fillStyle = "rgba(60,45,30,.7)"; c.fillRect(0, top - 1, W, 1); c.fillRect(0, bot, W, 1);
        for (const p of P) stamp(c, ink, p.x, p.y);
        const frac = n0 ? Math.round(100 * P.filter(p => p.b === b0 && p.x < W).length / n0) : 0, wide = W > 380;
        lab(c, "absorbing wall", 14, top - 12, "left", null, true);
        if (wide) lab(c, "absorbing wall", 14, bot + 22, "left", null, true);
        lab(c, `${wide ? "dye still in the flow" : "left in flow"}: ${frac}%`, W - 14, wide ? top - 12 : bot + 22, "right", null, true);
      }
    };
  };

  /* A drug pulse carried by blood through an artery narrowed by plaque --
     The blood is a viscoplastic fluid: its central plug moves as a solid. */
  S.stenosis = () => {
    let P = [], B = [], t = 0, nx = 0, W, H, R0, yc, xc, L, drug, rbc;
    const ap = .38, dep = .48;
    const R = x => R0 * (1 - dep * Math.exp(-(((x - xc) / L) ** 2)));
    const f = a => a < ap ? 1 : 1 - ((a - ap) / (1 - ap)) ** 2;
    const makeRBC = r => {                             /* a red blood cell: a disc with a pale dimple */
      const cv = canvasOf(Math.ceil(r * 6)), g = cv.getContext("2d"), m = cv.width / 2, gr = g.createRadialGradient(m, m, 0, m, m, m * .95);
      gr.addColorStop(0, "#e9838a"); gr.addColorStop(.42, "#cf3a49"); gr.addColorStop(.78, "#a91a2c"); gr.addColorStop(1, "#7e1020");
      g.fillStyle = gr; g.beginPath(); g.arc(m, m, m * .95, 0, 6.2832); g.fill();
      return { cv, R: r };
    };
    return {
      fade: 1,
      bg: [[0, "#4a1520"], [1, "#4a1520"]],
      reset(w, h) {
        W = w; H = h; R0 = h * .33; yc = h * .52; xc = w * .52; L = w * .1; P = []; t = 0; nx = 0;
        drug = puff([34, 104, 196], 2.4, .22); rbc = makeRBC(Math.max(2.6, Math.min(5, h / 42)));
        B = []; for (let i = 0; i < Math.round(Math.min(110, w * h / 1300)); i++) B.push({ x: rnd() * w, e: rnd() * 1.84 - .92, k: .5 + rnd() * .5 });
      },
      step(dt) {
        t += dt;
        const U = W / 7, D = R0 * R0 / 6;
        if (t >= nx) { nx = t + 4.2; for (let i = 0; i < Math.min(650, W); i++) P.push({ x: W * .04 + gauss() * 2, e: rnd() * 2 - 1 }); }
        const keep = [];
        for (const p of P) {
          const r = R(p.x);
          p.e += gauss() * Math.sqrt(2 * D * dt) / r;
          if (p.e > 1) p.e = 2 - p.e; if (p.e < -1) p.e = -2 - p.e;
          p.x += U * (R0 / r) ** 2 * f(Math.abs(p.e)) * dt;
          if (p.x < W + 6) keep.push(p);
        }
        P = keep;
        for (const b of B) {
          const r = R(b.x);
          b.e += gauss() * Math.sqrt(2 * D * .04 * dt) / r; b.e = Math.max(-.92, Math.min(.92, b.e));
          b.x += U * (R0 / r) ** 2 * f(Math.abs(b.e)) * dt;
          if (b.x > W + 8) { b.x = -8; b.e = rnd() * 1.84 - .92; }
        }
      },
      draw(c) {
        const x1 = W + 6;
        c.fillStyle = lg(c, 0, yc - R0, 0, yc + R0, [[0, "#ecc3b2"], [.5, "#f7e0d3"], [1, "#ecc3b2"]]);
        c.fillRect(0, yc - R0 - 1, W, 2 * R0 + 2);
        /* the artery wall, with a yellow plaque where it narrows */
        c.fillStyle = lg(c, 0, 0, 0, yc - R0, [[0, "#5a1824"], [1, "#b54f5b"]]); c.fillRect(0, 0, W, yc - R0);
        c.fillStyle = lg(c, 0, yc + R0, 0, H, [[0, "#b54f5b"], [1, "#5a1824"]]); c.fillRect(0, yc + R0, W, H - yc - R0);
        const plaque = sg => {
          c.fillStyle = lg(c, 0, yc + sg * R0, 0, yc + sg * R0 * (1 - dep), [[0, "#d9a650"], [1, "#f3d88f"]]);
          c.beginPath(); c.moveTo(0, yc + sg * R0); for (let x = 0; x <= x1; x += 4) c.lineTo(x, yc + sg * R(x)); c.lineTo(x1, yc + sg * R0); c.closePath(); c.fill();
        };
        plaque(-1); plaque(1);
        c.strokeStyle = "rgba(255,238,228,.9)"; c.lineWidth = 1.5; c.beginPath();
        for (let x = 0; x <= x1; x += 4) x ? c.lineTo(x, yc - R(x)) : c.moveTo(x, yc - R(x));
        for (let x = 0; x <= x1; x += 4) x ? c.lineTo(x, yc + R(x)) : c.moveTo(x, yc + R(x));
        c.stroke();
        c.save(); c.setLineDash([5, 6]); c.strokeStyle = "rgba(120,50,50,.45)"; c.lineWidth = 1; c.beginPath();
        for (let x = 0; x <= x1; x += 6) x ? c.lineTo(x, yc - ap * R(x)) : c.moveTo(x, yc - ap * R(x));
        for (let x = 0; x <= x1; x += 6) x ? c.lineTo(x, yc + ap * R(x)) : c.moveTo(x, yc + ap * R(x));
        c.stroke(); c.restore();
        for (const b of B) { const y = yc + b.e * R(b.x), rr = rbc.R; c.drawImage(rbc.cv, b.x - rr * b.k, y - rr, 2 * rr * b.k, 2 * rr); }
        for (const p of P) stamp(c, drug, p.x, yc + p.e * R(p.x));
        lab(c, "plaque", xc, yc - R(xc) - 8, "center", null, true);
        lab(c, "unyielded plug core", 14, yc + 4, "left", null, true);
        lab(c, "artery wall", 14, yc - R0 - 8);
        if (W > 380) lab(c, "drug (blue) and red blood cells", W - 14, yc + R0 + 18, "right");
      }
    };
  };

  /* Plastic fibres tumbling on Jeffery orbits above a filter ----------- */
  S.jeffery = () => {
    let P = [], W, H, yw, a, b, G, gap, sp, t = 0;
    const r = 3.6;
    const PLASTIC = ["#ede8dc", "#6f9cc9", "#e0875c", "#8fbd86", "#d8bb64", "#c94f5c", "#b8b2a4"].map(hex);
    const ext = p => Math.sqrt(a * a * Math.sin(p.f) ** 2 + b * b * Math.cos(p.f) ** 2);
    const inPore = x => { const m = ((x % sp) + sp) % sp; return m > sp - gap; };
    const capsule = c => { c.beginPath(); c.moveTo(-a + b, -b); c.lineTo(a - b, -b); c.arc(a - b, 0, b, -Math.PI / 2, Math.PI / 2); c.lineTo(-a + b, b); c.arc(-a + b, 0, b, Math.PI / 2, 3 * Math.PI / 2); c.closePath(); };
    return {
      fade: 1,
      bg: [[0, "#1f6c79"], [1, "#0f4553"]],
      reset(w, h) {
        W = w; H = h; yw = h * .8; a = Math.max(14, Math.min(30, w * .032)); b = a / r; G = .9; sp = Math.max(70, w / 7); gap = a * 1.1; P = []; t = 0;
        for (let i = 0; i < 7; i++) P.push({ x: rnd() * w, y: yw - a * 1.05 - rnd() * (h * .5), f: rnd() * Math.PI, pin: 0, tr: [], col: PLASTIC[i] });
      },
      step(dt) {
        t += dt;
        for (const p of P) {
          if (p.pin > 0) { p.pin -= dt; if (p.pin <= 0) { p.y -= b * 3; p.f += .6; } continue; }
          p.f += G / (r * r + 1) * (r * r * Math.sin(p.f) ** 2 + Math.cos(p.f) ** 2) * dt * 2.2;
          p.x += G * (yw - p.y) * dt * .9;
          p.y += gauss() * Math.sqrt(2 * 30 * dt);
          const e = ext(p), low = p.y + e;
          if (low > yw) {
            if (inPore(p.x) && Math.abs(Math.sin(p.f)) > .75 && rnd() < .5) { p.pin = 2.6; p.y = yw - e + b * 2.2; }
            else p.y = yw - e;
          }
          if (p.y < H * .1) p.y = H * .1;
          if (p.x > W + a) { p.x = -a; p.tr = []; }
          p.tr.push(p.x, p.y); if (p.tr.length > 160) p.tr.splice(0, 2);
        }
      },
      draw(c) {
        c.fillStyle = lg(c, 0, yw, 0, H, [[0, "#0d3a48"], [1, "#072631"]]); c.fillRect(0, yw, W, H - yw);
        for (let x = -sp; x < W + sp; x += sp) { const px = x + sp - gap / 2; arrow(c, px, yw + 6, px, yw + 22, "rgba(226,240,244,.45)"); }
        c.fillStyle = lg(c, 0, yw, 0, yw + 8, [[0, "#e6edef"], [.5, "#adbcc0"], [1, "#748790"]]);
        for (let x = -sp; x < W + sp; x += sp) c.fillRect(x, yw, sp - gap, 8);
        const x0 = 16;
        for (let i = 1; i <= 5; i++) { const y = yw - (yw - H * .12) * i / 5; arrow(c, x0, y, x0 + (yw - y) * .32, y, "rgba(232,245,248,.42)"); }
        c.fillStyle = "rgba(236,246,248,.3)";
        for (const p of P) for (let i = 0; i < p.tr.length; i += 8) c.fillRect(p.tr[i] - .7, p.tr[i + 1] - .7, 1.4, 1.4);
        const k = scl(c);
        for (const p of P) {
          c.save(); c.translate(p.x, p.y); c.rotate(p.f);
          c.shadowColor = "rgba(0,20,28,.4)"; c.shadowBlur = 4 * k; c.shadowOffsetY = 2 * k;
          capsule(c);
          c.fillStyle = lg(c, 0, -b, 0, b, [[0, rgba(mix(p.col, [255, 255, 255], .45))], [.45, rgba(p.col)], [1, rgba(mix(p.col, [0, 0, 0], .35))]]);
          c.fill();
          c.shadowColor = "transparent"; c.strokeStyle = "rgba(0,0,0,.22)"; c.lineWidth = .7; c.stroke();
          c.restore();
          if (p.pin > 0) {
            c.save(); c.setLineDash([3, 3]); c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1;
            c.beginPath(); c.ellipse(p.x, p.y, a * .9, a * .9, 0, 0, 6.283); c.stroke(); c.restore();
            lab(c, "pinned", p.x, p.y - a - 6, "center");
          }
        }
        lab(c, "permeable wall", W - 14, yw + 26, "right");
        lab(c, "shear flow", 16, H * .1 - 2);
      }
    };
  };

  /* Swimming algae (two-flagellate cells, like Chlamydomonas) in a
     downwelling flow. Gravity and shear turn them; some swim straight,
     others in a helix, and they switch between the two. */
  S.swimmers = () => {
    let P = [], W, H, xc, hw, V, t = 0, L = 8, cell, rays = [];
    const B = .9, Vs = 1;
    const makeCell = L => {                            /* drawn pointing up: front at the top */
      const SS = 3, rx = .38 * L, ry = .52 * L, cw = Math.ceil(rx * 2.5 * SS), ch = Math.ceil(ry * 2.5 * SS);
      const cv = document.createElement("canvas"); cv.width = cw; cv.height = ch;
      const g = cv.getContext("2d"); g.scale(SS, SS);
      const x = cw / SS / 2, y = ch / SS / 2;
      const gr = g.createRadialGradient(x - rx * .35, y - ry * .35, 0, x, y, ry * 1.05);
      gr.addColorStop(0, "#d6f1a6"); gr.addColorStop(.45, "#93c95d"); gr.addColorStop(1, "#4b872d");
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.2832); g.fill();
      g.fillStyle = "rgba(48,104,30,.45)"; g.beginPath(); g.ellipse(x, y + ry * .22, rx * .8, ry * .62, 0, 0, Math.PI); g.fill();
      g.fillStyle = "#e0532c"; g.beginPath(); g.arc(x + rx * .6, y - ry * .08, Math.max(.55, rx * .17), 0, 6.2832); g.fill();
      g.strokeStyle = "rgba(26,62,16,.75)"; g.lineWidth = .6; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 6.2832); g.stroke();
      g.fillStyle = "rgba(255,255,255,.4)"; g.beginPath(); g.ellipse(x - rx * .35, y - ry * .45, rx * .28, ry * .15, -.5, 0, 6.2832); g.fill();
      return { cv, w: cw / SS, h: ch / SS };
    };
    return {
      fade: 1,
      bg: [[0, "#2a7a7a"], [1, "#0f4249"]],
      reset(w, h) {
        W = w; H = h; xc = w / 2; hw = w * .44; V = h * .22; P = []; t = 0;
        L = Math.max(6, Math.min(11, Math.min(w, h * 1.6) / 45)); cell = makeCell(L); rays = makeRays(w);
        for (let i = 0; i < Math.round(Math.min(80, w / 6.5)); i++) P.push({ x: xc + (rnd() * 2 - 1) * hw * .9, y: rnd() * h, th: (rnd() - .5) * 2, hel: rnd() < .5, sw: 2 + rnd() * 4, ph: rnd() * 6.28, tr: [] });
      },
      step(dt) {
        t += dt;
        const vs = V * .62 * Vs, m = L * .5;
        for (const p of P) {
          p.sw -= dt; if (p.sw < 0) { p.hel = !p.hel; p.sw = 2.5 + rnd() * 4; }
          const xi = (p.x - xc) / hw, dvdx = -2 * V * xi / hw;
          p.th += (-Math.sin(p.th) / (2 * B) + .5 * dvdx) * dt + gauss() * Math.sqrt(2 * .12 * dt);
          let ux = vs * Math.sin(p.th), uy = -vs * Math.cos(p.th) + V * (1 - xi * xi);
          if (p.hel) { const w = 9, A = vs * .9; ux += A * Math.cos(w * t + p.ph) * Math.cos(p.th); uy += A * Math.cos(w * t + p.ph) * Math.sin(p.th); }
          p.x += ux * dt; p.y += uy * dt;
          if (p.x < xc - hw + m) p.x = 2 * (xc - hw + m) - p.x; if (p.x > xc + hw - m) p.x = 2 * (xc + hw - m) - p.x;
          let wrap = false;
          if (p.y > H + 8) { p.y = -8; wrap = true; } if (p.y < -8) { p.y = H + 8; wrap = true; }
          if (wrap || !p.hel) p.tr = []; else { p.tr.push(p.x, p.y); if (p.tr.length > 70) p.tr.splice(0, 2); }
        }
      },
      draw(c) {
        drawRays(c, rays, 0, H, t);
        c.fillStyle = "rgba(4,24,30,.5)"; c.fillRect(0, 0, xc - hw - 6, H); c.fillRect(xc + hw + 6, 0, W - xc - hw - 6, H);
        glassV(c, H, xc - hw, -6); glassV(c, H, xc + hw, 6);
        const y0 = 26, Lw = Math.min(56, H * .2);
        for (let i = 1; i < 8; i++) { const x = xc - hw + 2 * hw * i / 8, xi = (x - xc) / hw; arrow(c, x, y0, x, y0 + Lw * (1 - xi * xi), "rgba(230,246,244,.32)"); }
        c.strokeStyle = "rgba(226,246,236,.3)"; c.lineWidth = 1;
        for (const p of P) if (p.tr.length > 6) { c.beginPath(); for (let i = 0; i < p.tr.length; i += 2) i ? c.lineTo(p.tr[i], p.tr[i + 1]) : c.moveTo(p.tr[i], p.tr[i + 1]); c.stroke(); }
        const Lf = L * 1.25;
        for (const p of P) {
          const wob = p.hel ? .4 * Math.sin(9 * t + p.ph) : 0, beat = .5 + .5 * Math.sin(p.ph * 3 + t * 26), ang = .3 + 2.1 * beat;
          c.save(); c.translate(p.x, p.y); c.rotate(p.th + wob);
          c.strokeStyle = "rgba(228,242,224,.85)"; c.lineWidth = .8; c.lineCap = "round"; c.beginPath();
          for (const sg of [-1, 1]) {
            c.moveTo(sg * .1 * L, -.5 * L);
            c.quadraticCurveTo(sg * (.18 * L + Math.sin(ang * .55) * Lf * .6), -.5 * L - Math.cos(ang * .55) * Lf * .6, sg * Math.sin(ang) * Lf, -.5 * L - Math.cos(ang) * Lf);
          }
          c.stroke();
          c.drawImage(cell.cv, -cell.w / 2, -cell.h / 2, cell.w, cell.h);
          c.restore();
        }
        lab(c, "downwelling flow", xc, H - 10, "center");
        if (W > 420) {
          const lx = xc - hw + 14;
          c.strokeStyle = "rgba(236,248,242,.8)"; c.lineWidth = 1.2; c.beginPath();
          for (let i = 0; i <= 18; i++) i ? c.lineTo(lx + i, H - 32 + 2.6 * Math.sin(i * .75)) : c.moveTo(lx, H - 32);
          c.moveTo(lx, H - 14); c.lineTo(lx + 18, H - 14); c.stroke();
          lab(c, "helical swimming", lx + 26, H - 28); lab(c, "straight swimming", lx + 26, H - 10);
        }
      }
    };
  };

  /* A glacier-like viscous current spreading over a thin layer of meltwater */
  S.gravity = () => {
    let W, H, yb, xc, t = 0, peb = [];
    const T = 11;
    return {
      fade: 1,
      bg: [[0, "#123a5a"], [1, "#6c9ab3"]],
      reset(w, h) {
        W = w; H = h; yb = h * .7; xc = w / 2; t = 0;
        peb = []; for (let i = 0; i < Math.round(w / 8); i++) peb.push({ x: rnd() * w, y: rnd(), rx: 1.5 + rnd() * 3.5, ry: 1 + rnd() * 1.8, k: rnd() < .5 });
      },
      step(dt) { t = (t + dt) % T; },
      draw(c) {
        const s = t / T, xn = W * (.05 + .4 * Math.pow(s, .45)), lam = Math.min(1, .55 + .75 * s), xl = lam * xn;
        const Hm = H * .3 * (W * .12 / (xn + W * .07)), Lm = H * .06 * (W * .12 / (xn + W * .07)) + 3;
        const lub = x => { const q = 1 - ((x - xc) / xl) ** 2; return q > 0 ? Lm * Math.sqrt(q) : 0; };
        const cur = x => { const q = 1 - ((x - xc) / xn) ** 2; return q > 0 ? Hm * Math.cbrt(q) : 0; };
        c.fillStyle = lg(c, 0, yb, 0, H, [[0, "#6d5a48"], [1, "#2a211a"]]); c.fillRect(0, yb, W, H - yb);
        c.strokeStyle = "rgba(255,240,220,.07)"; c.lineWidth = 1;
        for (let y = yb + 8; y < H; y += 8) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
        for (const p of peb) { c.fillStyle = p.k ? "rgba(36,27,20,.55)" : "rgba(176,156,130,.5)"; c.beginPath(); c.ellipse(p.x, yb + 5 + p.y * (H - yb - 8), p.rx, p.ry, 0, 0, 6.283); c.fill(); }
        c.fillStyle = "rgba(255,246,232,.35)"; c.fillRect(0, yb, W, 1);
        c.fillStyle = lg(c, 0, yb - Lm, 0, yb, [[0, "#63c4de"], [1, "#1f7ea4"]]);
        c.beginPath(); c.moveTo(xc - xl, yb);
        for (let x = xc - xl; x <= xc + xl; x += 3) c.lineTo(x, yb - lub(x)); c.lineTo(xc + xl, yb); c.fill();
        const k = scl(c);
        c.save(); c.shadowColor = "rgba(8,28,48,.35)"; c.shadowBlur = 6 * k; c.shadowOffsetY = 2 * k;
        c.fillStyle = lg(c, 0, yb - Hm - Lm, 0, yb, [[0, "#ffffff"], [.6, "#e4f2f7"], [1, "#a6d0e1"]]);
        c.beginPath(); c.moveTo(xc - xn, yb - lub(xc - xn));
        for (let x = xc - xn; x <= xc + xn; x += 3) c.lineTo(x, yb - lub(x) - cur(x));
        for (let x = xc + xn; x >= xc - xn; x -= 3) c.lineTo(x, yb - lub(x)); c.fill(); c.restore();
        c.strokeStyle = "rgba(78,140,172,.25)"; c.lineWidth = 1;
        for (let j = 1; j <= 3; j++) { c.beginPath(); for (let x = xc - xn; x <= xc + xn; x += 3) c.lineTo(x, yb - lub(x) - cur(x) * j / 4); c.stroke(); }
        c.fillStyle = lg(c, xc - 5, 0, xc + 5, 0, [[0, "#c9e2ec"], [.5, "#ffffff"], [1, "#b2d4e1"]]);
        c.fillRect(xc - 5, 0, 10, Math.max(0, yb - lub(xc) - cur(xc) + 2));
        c.fillStyle = "#ffffff";
        for (const xf of [xc - xn, xc + xn]) { c.beginPath(); c.moveTo(xf, yb + 3); c.lineTo(xf - 4, yb + 10); c.lineTo(xf + 4, yb + 10); c.closePath(); c.fill(); }
        lab(c, "viscous current", xc - 14, yb - lub(xc) - cur(xc) - 8, "right");
        lab(c, "lubricating layer", Math.max(70, xc - xn * .55), yb + 24, "center");
        if (xn > W * .22 && W > 380) lab(c, lam >= 1 ? "fronts locked" : "current front", Math.min(W - 50, xc + xn), yb + 24, "center");
        lab(c, "source", xc + 14, 20);
      }
    };
  };

  /* Sand settling from a periodic source in a turbulent river ---------- */
  S.settling = () => {
    let P = [], Dp = [], W, H, ys, yb, t = 0, nx = 0, sand, rays = [], spk = [];
    const z0 = .012, ws = .09, K = .055;
    return {
      fade: 1,
      bg: [[0, "#2b7f8e"], [1, "#0f3d4a"]],
      reset(w, h) {
        W = w; H = h; ys = h * .14; yb = h * .84; P = []; Dp = []; t = 0; nx = 0;
        sand = grain([204, 172, 118], 1.7); rays = makeRays(w);
        spk = []; for (let i = 0; i < Math.round(w * 1.2); i++) spk.push({ x: rnd() * w, y: rnd(), k: rnd() < .5 });
      },
      step(dt) {
        t += dt;
        const U = W / 5.5;
        if (t >= nx) { nx = t + 1.1; for (let i = 0; i < 26; i++) P.push({ x: W * .07 + gauss() * 3, z: .86 + gauss() * .02, s: .75 + rnd() * .55 }); }
        const keep = [];
        for (const p of P) {
          const Kz = K * 4 * p.z * (1 - p.z), dK = K * 4 * (1 - 2 * p.z);
          p.z += (-ws + dK) * dt + gauss() * Math.sqrt(2 * Math.max(Kz, 1e-4) * dt);
          if (p.z > .995) p.z = 1.99 - p.z;
          if (p.z <= z0) { Dp.push({ x: p.x, s: p.s, a: 1 }); continue; }
          p.x += U * Math.log(p.z / z0) / Math.log(1 / z0) * dt;
          if (p.x < W + 4) keep.push(p);
        }
        P = keep;
        for (const d of Dp) d.a -= dt * .03; Dp = Dp.filter(d => d.a > 0).slice(-600);
      },
      draw(c) {
        const y = z => yb - z * (yb - ys), sy = x => ys + 2.5 * Math.sin(x / 26 + t * 2);
        drawRays(c, rays, ys, yb, t);
        c.fillStyle = lg(c, 0, 0, 0, ys, [[0, "#8db8c8"], [1, "#d2e6ec"]]);
        c.beginPath(); c.moveTo(0, 0); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, sy(x)); c.lineTo(W + 8, 0); c.closePath(); c.fill();
        c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 1.5; c.beginPath();
        for (let x = 0; x <= W + 8; x += 8) x ? c.lineTo(x, sy(x)) : c.moveTo(x, sy(x)); c.stroke();
        c.fillStyle = lg(c, 0, yb, 0, H, [[0, "#cbad78"], [1, "#7c5f3f"]]); c.fillRect(0, yb, W, H - yb);
        for (const d of spk) { c.fillStyle = d.k ? "rgba(96,72,44,.45)" : "rgba(246,230,196,.5)"; c.fillRect(d.x, yb + 2 + d.y * (H - yb - 3), 1.3, 1.3); }
        const sx = W * .07, sp = y(.86);
        c.fillStyle = lg(c, sx - 4, 0, sx + 4, 0, [[0, "#56656a"], [.4, "#ccd6d9"], [1, "#46535a"]]); c.fillRect(sx - 4, 0, 8, sp - 3);
        c.fillStyle = "#283034"; c.fillRect(sx - 4.5, sp - 5, 9, 2.5);
        const x0 = W - Math.min(120, W * .16), Lw = Math.min(84, W * .1);
        for (let i = 1; i <= 6; i++) { const z = i / 6.2; arrow(c, x0, y(z), x0 + Lw * Math.log(z / z0) / Math.log(1 / z0), y(z), "rgba(236,248,250,.5)"); }
        for (const d of Dp) { c.globalAlpha = Math.min(1, d.a * 2); stamp(c, sand, d.x, yb - .5 * d.s, d.s); }
        c.globalAlpha = 1;
        for (const p of P) stamp(c, sand, p.x, y(p.z), p.s);
        lab(c, "periodic source", sx + 12, sp + 4);
        lab(c, "free surface", sx + 14, ys - 9, "left", null, true);
        lab(c, "log-law velocity", x0 - 6, y(.92), "right");
        lab(c, "sand settled on the bed", 14, Math.min(H - 6, yb + 20), "left", null, true);
      }
    };
  };

  /* Moments of a dispersing dye cloud: towards a Gaussian -------------- */
  S.moments = () => {
    let P = [], W, H, top, bot, mid, half, t = 0, st = {}, ink;
    const nb = 56;
    const seed = () => { P = []; t = 0; for (let i = 0; i < 1600; i++) P.push({ x: W * .06, y: top + rnd() * (bot - top) }); };
    return {
      fade: 1,
      reset(w, h) { W = w; H = h; top = h * .1; bot = h * .38; mid = (top + bot) / 2; half = (bot - top) / 2; ink = puff(DYE, 2.2, .2); seed(); },
      step(dt) {
        t += dt;
        const U = W / 9, D = half * half / 3, s = Math.sqrt(2 * D * dt);
        let m = 0;
        for (const p of P) {
          p.y += gauss() * s; if (p.y < top) p.y = 2 * top - p.y; if (p.y > bot) p.y = 2 * bot - p.y;
          const e = (p.y - mid) / half; p.x += U * (1 - e * e) * dt; m += p.x;
        }
        m /= P.length;
        let v = 0, s3 = 0, s4 = 0;
        for (const p of P) { const d = p.x - m; v += d * d; s3 += d * d * d; s4 += d * d * d * d; }
        v /= P.length; s3 /= P.length; s4 /= P.length;
        st = { m, v, sk: s3 / Math.pow(v, 1.5), ku: s4 / (v * v) - 3 };
        if (m > W * .72) seed();
      },
      draw(c) {
        c.fillStyle = lg(c, 0, top, 0, bot, [[0, "#1e6a7f"], [1, "#114b5d"]]); c.fillRect(0, top, W, bot - top);
        for (const p of P) stamp(c, ink, p.x, p.y);
        glassH(c, W, top, -5); glassH(c, W, bot, 5);
        const hb = H * .88, ht = H * .5, bins = new Array(nb).fill(0), bw = W / nb;
        for (const p of P) { const k = Math.floor(p.x / bw); if (k >= 0 && k < nb) bins[k]++; }
        const mx = Math.max(...bins, 1);
        c.fillStyle = lg(c, 0, ht, 0, hb, [[0, rgba(DYE, .95)], [1, rgba(DYE, .35)]]);
        bins.forEach((n, k) => { const hh = (hb - ht) * n / mx; if (hh > 0) c.fillRect(k * bw + 1, hb - hh, bw - 2, hh); });
        if (st.v > 1) {
          const sd = Math.sqrt(st.v), peak = P.length * bw / (sd * Math.sqrt(2 * Math.PI));
          c.strokeStyle = "#ffffff"; c.lineWidth = 2; c.beginPath();
          for (let x = 0; x <= W; x += 3) { const g = peak * Math.exp(-((x - st.m) ** 2) / (2 * st.v)); c.lineTo(x, hb - (hb - ht) * g / mx); }
          c.stroke();
        }
        c.strokeStyle = "rgba(234,246,247,.4)"; c.lineWidth = 1; c.beginPath(); c.moveTo(0, hb); c.lineTo(W, hb); c.stroke();
        if (W > 520) lab(c, "concentration along the channel, with the Gaussian of the same mean and variance", 14, Math.min(H - 6, hb + 22));
        lab(c, W > 380 ? `skewness ${(st.sk || 0).toFixed(2)}    excess kurtosis ${(st.ku || 0).toFixed(2)}` : `skew ${(st.sk || 0).toFixed(2)}  kurt ${(st.ku || 0).toFixed(2)}`, W - 12, Math.max(ht - 10, bot + 19), "right");
      }
    };
  };

  /* Radial viscous fingering (Saffman–Taylor) in a Hele-Shaw cell, seen from above:
     blue-dyed water pushed into honey-like oil between two glass plates. */
  S.fingering = () => {
    let W, H, xc, yc, Rm, t = 0, M = [];
    const T = 13, kc = 11;
    const seed = () => { t = 0; M = []; for (let k = 2; k <= 22; k++) M.push({ k, ph: rnd() * 6.283, a: (.4 + rnd()) * 2e-3 }); };
    return {
      fade: 1,
      bg: [[0, "#0b2f3d"], [1, "#0a3a4a"]],
      reset(w, h) { W = w; H = h; xc = w / 2; yc = h / 2; Rm = Math.min(w, h) * .46; seed(); },
      step(dt) { t += dt; if (t > T) seed(); },
      draw(c) {
        const s = Math.min(1, t / (T * .82)), R0 = Rm * (.1 + .62 * Math.sqrt(s)), tau = 1.6 * s, Rc = Rm * 1.08;
        const gh = c.createRadialGradient(xc - Rm * .25, yc - Rm * .25, 0, xc, yc, Rc);
        gh.addColorStop(0, "#f8dc92"); gh.addColorStop(.6, "#e8b45a"); gh.addColorStop(1, "#c78734");
        c.fillStyle = gh; c.beginPath(); c.arc(xc, yc, Rc, 0, 6.283); c.fill();
        c.strokeStyle = "rgba(226,238,242,.6)"; c.lineWidth = 3; c.stroke();
        c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 1.5; c.beginPath(); c.arc(xc, yc, Rc - 5, 3.6, 4.9); c.stroke();
        const amps = M.map(m => { const sg = m.k * (1 - (m.k / kc) ** 2); const a = m.a * Math.exp(Math.max(sg, -4) * tau * (R0 / Rm + .3)); return a / (1 + a / .28); });
        const r = th => { let q = 0; M.forEach((m, i) => q += amps[i] * Math.cos(m.k * th + m.ph)); q = q > 0 ? q * 1.5 : q * .55; return R0 * (1 + q); };
        c.beginPath();
        let best = 0, bth = 0;
        for (let i = 0; i <= 360; i++) {
          const th = i / 360 * 6.283, rr = Rm * 1.04 * Math.tanh(r(th) / (Rm * 1.04));
          if (rr > best) { best = rr; bth = th; }
          i ? c.lineTo(xc + rr * Math.cos(th), yc + rr * Math.sin(th)) : c.moveTo(xc + rr * Math.cos(th), yc + rr * Math.sin(th));
        }
        c.closePath();
        const gw = c.createRadialGradient(xc, yc, 0, xc, yc, Rm * 1.05);
        gw.addColorStop(0, "#4b84d2"); gw.addColorStop(.5, "#2a5ba8"); gw.addColorStop(1, "#1a3f82");
        c.save(); c.shadowColor = "rgba(60,30,0,.35)"; c.shadowBlur = 5 * scl(c); c.fillStyle = gw; c.fill(); c.restore();
        c.strokeStyle = "rgba(222,236,255,.55)"; c.lineWidth = 1.2; c.stroke();
        c.fillStyle = "#0d1f3a"; c.beginPath(); c.arc(xc, yc, 3.2, 0, 6.283); c.fill();
        c.fillStyle = "rgba(255,255,255,.6)"; c.beginPath(); c.arc(xc - 1, yc - 1, 1, 0, 6.283); c.fill();
        lab(c, "water injected at the centre", 14, H - 10);
        lab(c, "thicker, honey-like fluid", 14, 20);
        if (s > .45) { const fx = xc + best * Math.cos(bth), fy = yc + best * Math.sin(bth); lab(c, "finger", Math.max(36, Math.min(W - 36, fx + 22 * Math.cos(bth))), Math.max(16, Math.min(H - 8, fy + 22 * Math.sin(bth))), "center"); }
      }
    };
  };

  /* ---------------------------------------------------------------- */
  function mount(cv) {
    if (cv._sim) return;
    const make = S[cv.dataset.sim]; if (!make) return;
    const sc = make({ deco: cv.hasAttribute("data-deco") });
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, raf = 0, vis = false, last = 0, playing = !RM, bgFill = "#0a3a4a";
    const paint = full => {
      ctx.globalCompositeOperation = "source-over"; ctx.shadowBlur = 0;
      ctx.globalAlpha = full ? 1 : sc.fade; ctx.fillStyle = bgFill; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; sc.draw(ctx, W, H);
    };
    const size = () => {
      const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return;
      if (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1) return;
      /* draw at 1.5x to 2x the layout size so edges stay crisp */
      const d = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1)); W = r.width; H = r.height;
      cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
      sc.reset(W, H);
      bgFill = lg(ctx, 0, 0, 0, H, typeof sc.bg === "function" ? sc.bg() : (sc.bg || C.bg));
      for (let i = 0; i < (playing ? 90 : 260); i++) sc.step(1 / 60);
      paint(true);
    };
    const loop = ts => {
      raf = 0; if (!vis || !playing) return;
      const dt = Math.min(.05, last ? (ts - last) / 1000 : 1 / 60); last = ts;
      sc.step(dt); paint(false); raf = requestAnimationFrame(loop);
    };
    const go = () => { if (!raf && vis && playing) { last = 0; raf = requestAnimationFrame(loop); } };
    const simRO = new ResizeObserver(size); simRO.observe(cv);
    const simIO = new IntersectionObserver(es => { vis = es[es.length - 1].isIntersecting; go(); }, { rootMargin: "60px" });
    simIO.observe(cv);
    cv._sim = { toggle() { playing = !playing; go(); return playing; }, get playing() { return playing; } };
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("[data-sim-toggle]"); if (!b) return;
    const cv = document.getElementById(b.dataset.simToggle); if (!cv || !cv._sim) return;
    const on = cv._sim.toggle(); b.textContent = on ? "Pause" : "Play"; b.setAttribute("aria-pressed", String(!on));
  });

  window.SIMS = {
    reduced: RM,
    mountAll(root) { (root || document).querySelectorAll("canvas[data-sim]").forEach(mount); }
  };
})();
