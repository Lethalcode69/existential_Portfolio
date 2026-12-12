/* ===== Original inline script 3 from Portfolio(9).html ===== */
(function () {
  const $ = id => document.getElementById(id);
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const nav = $('nav'), reflection = $('reflection-field'), heroEl = $('hero'), capEl = $('cap'),
    loadEl = $('load'), hintEl = $('hint'), cats = $('hero-categories'), spacer = $('spacer'), bar = $('progress');
  const mb = $('mbtn'), mn = $('menu');
  const links = [...mn.querySelectorAll('a[data-key]')];
  const PROJECTS = ['kinetic', 'lms', 'ai-insurance', 'asuretify', 'web-x'];

  /* Hero -> sections handoff (scroll-linked fade of the hero; the nav logo stays put). */
  function applyStaticState() {
    const vh = innerHeight, vw = innerWidth;
    spacer.style.height = (vh * .9) + 'px';
    const p = clamp(scrollY / (vh * .9)), ease = p * p * (3 - 2 * p);
    reflection.style.opacity = String(1 - ease * .98); reflection.style.transform = 'scale(' + (1 + ease * .14) + ')';
    const onSection = scrollY > vh * .9;
    document.body.classList.toggle('section-mode', onSection);
    document.body.classList.remove('lock');
    const smt = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t) };
    heroEl.style.opacity = String(1 - smt(.1, .58, p)); heroEl.style.visibility = p > .65 ? 'hidden' : 'visible';
    /* the 2nd section fades in after the hero begins clearing, landing flush on #evolve */
    capEl.style.opacity = String(onSection ? 1 : smt(.44, .92, p)); capEl.style.visibility = (onSection || p > .38) ? 'visible' : 'hidden'; capEl.style.transform = 'none';
    loadEl.style.display = 'none'; hintEl.style.opacity = String(1 - ease); cats.style.opacity = String(1 - ease);
    nav.classList.add('ready'); nav.style.opacity = '1'; nav.style.visibility = 'visible';
    const max = document.documentElement.scrollHeight - vh;
    bar.style.transform = 'scaleX(' + (max > 0 ? clamp(scrollY / max) : 0) + ')';
  }

  /* Section tracking (drives the active marker in the menu). */
  const topOf = sel => { if (sel === 'top') return 0; const el = document.querySelector(sel); return el ? el.getBoundingClientRect().top + scrollY : null };
  let current = '';
  function spy() {
    const vh = innerHeight, probe = scrollY + vh * .4;
    let key = 'home';
    if (scrollY > vh * .9) {
      key = 'services';
      links.forEach(a => { const sel = a.dataset.target; if (sel === 'top') return; const y = topOf(sel); if (y !== null && y <= probe) key = a.dataset.key });
    }
    if (key === current) return; current = key;
    const inProject = PROJECTS.includes(key);
    links.forEach(a => {
      const k = a.dataset.key, on = k === key || (k === 'work' && inProject);
      a.classList.toggle('is-active', on);
      if (k === key) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }

  /* Navigation */
  function go(sel, key, instant) {
    let y = topOf(sel); if (y === null) return;
    if (sel !== 'top') y = Math.max(Math.ceil(y), Math.ceil(innerHeight * .9) + 4);
    scrollTo({ top: y, behavior: (reduce || instant) ? 'auto' : 'smooth' });
    try { history.replaceState(null, '', '#' + key) } catch (e) { }
  }
  function tog(o) {
    mn.classList.toggle('open', o);
    mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
    mb.setAttribute('aria-expanded', o);
    if (o) { spy(); setTimeout(() => { const a = mn.querySelector('a.is-active') || links[0]; if (a) a.focus({ preventScroll: true }) }, 60) }
  }
  mb.onclick = () => tog(!mn.classList.contains('open'));
  links.forEach(a => a.addEventListener('click', e => { e.preventDefault(); tog(false); go(a.dataset.target, a.dataset.key) }));
  document.querySelectorAll('[data-jump]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); tog(false); go(a.dataset.jump, a.dataset.key) }));
  document.querySelectorAll('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); tog(false); go('top', 'home') }));
  addEventListener('keydown', e => { if (e.key === 'Escape' && mn.classList.contains('open')) { tog(false); mb.focus() } });

  /* Events */
  let ticking = false;
  addEventListener('scroll', () => { applyStaticState(); if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; spy() }) } }, { passive: true });
  addEventListener('resize', () => { applyStaticState(); spy() });
  applyStaticState(); spy();

  /* Deep links such as #kinetic or #process */
  addEventListener('load', () => {
    const h = location.hash.slice(1), hit = links.find(a => a.dataset.key === h);
    if (hit && h !== 'home') go(hit.dataset.target, hit.dataset.key, true);
    applyStaticState(); spy();
  });
})();


/* ===== Original inline script 14 from Portfolio(9).html ===== */
(() => {
  const root = document.documentElement, spacer = document.getElementById('spacer');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* Focus rows ease in as they arrive. Rows already passed by a fast scroll are revealed too, so none are left blank. */
  if (!reduce && 'IntersectionObserver' in window) {
    const els = [...document.querySelectorAll('#cap .cap-head,#cap .offer')];
    if (els.length) {
      root.classList.add('fx-on');
      const io = new IntersectionObserver(es => {
        let k = 0; es.forEach(e => {
          if (e.isIntersecting || e.boundingClientRect.bottom <= 0) { e.target.style.setProperty('--fxd', e.isIntersecting ? (k++ * .08) + 's' : '0s'); e.target.classList.add('fx-in'); io.unobserve(e.target) }
        })
      },
        { rootMargin: '0px 0px -8% 0px', threshold: .06 });
      els.forEach(el => io.observe(el));
    }
  }

  /* Guided hero -> 2nd section: a scroll gesture from the hero glides to the top of the 2nd section and stops there,
     so a flick cannot carry the page past it. After that, scrolling is native. */
  if (!spacer || reduce) return;
  const gateY = () => Math.round(spacer.offsetHeight) + 3;
  const menu = document.getElementById('menu');
  const locked = () => root.classList.contains('kc-open') || (menu && menu.classList.contains('open'));
  const inZone = () => scrollY < gateY() - 4 && !locked();
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let gliding = false, raf = 0, hold = 0;
  function glide(to) {
    const from = scrollY, dist = to - from; if (Math.abs(dist) < 2) return;
    const dur = Math.min(1300, Math.max(850, Math.abs(dist) * 1.15)), t0 = performance.now();
    gliding = true; cancelAnimationFrame(raf);
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      scrollTo({ top: from + dist * ease(k), left: 0, behavior: 'instant' });
      if (k < 1) raf = requestAnimationFrame(step); else { gliding = false; hold = performance.now() + 650 }
    };
    raf = requestAnimationFrame(step);
  }
  const stop = () => { if (gliding) { cancelAnimationFrame(raf); gliding = false } };

  addEventListener('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    if (e.deltaY < 0) { stop(); return }                       /* scrolling back up is never held */
    if (Math.abs(e.deltaY) < 2) return;
    if (gliding || performance.now() < hold) { e.preventDefault(); return }   /* swallow the rest of the flick while we glide */
    if (inZone()) { e.preventDefault(); glide(gateY()) }
  }, { passive: false });

  let ty = 0, tx = 0, tracking = false;
  addEventListener('touchstart', e => { stop(); tracking = inZone() && e.touches.length === 1; if (tracking) { ty = e.touches[0].clientY; tx = e.touches[0].clientX } }, { passive: true });
  addEventListener('touchmove', e => {
    if (gliding) { if (e.cancelable) e.preventDefault(); return }
    if (!tracking) return;
    const t = e.touches[0], dy = ty - t.clientY, dx = Math.abs(tx - t.clientX);
    if (dy > 14 && dy > dx && e.cancelable) { e.preventDefault(); tracking = false; glide(gateY()) }
  }, { passive: false });

  addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!['ArrowDown', 'PageDown', ' '].includes(e.key)) return;
    const t = e.target;
    if (t && (/^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(t.tagName) || t.isContentEditable)) return;
    if (inZone() && !gliding) { e.preventDefault(); glide(gateY()) }
  });
})();


/* ===== Original inline script 15 from Portfolio.html ===== */
/* Infinite hole, ported from the Originkit component to plain JS (WebGL2, one instanced draw, no libraries).
   Kept as in the source: the field is geometric, the per-cycle step is derived from the column count so the loop is exactly seamless,
   and the boxes are frusta so each ring closes. Added here: scroll drives the camera, the fall speed and the palette; the whole thing is
   held to a dim ceiling so text on top stays readable; it plays on a loop for good, and only a reduced-motion preference holds it on a still frame.
   It runs behind the page and, inside a case study or the brand guide, it moves into the open page. */
(() => {
  const cap = document.getElementById('cap'); if (!cap) return;
  const root = document.documentElement, reduceMQ = matchMedia('(prefers-reduced-motion: reduce)'), mob = matchMedia('(max-width:760px)');
  const cv = document.createElement('canvas'); cv.id = 'hole'; cv.setAttribute('aria-hidden', 'true');
  const gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true }); if (!gl) return;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x) }, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const SHIFT0 = 3, LOOK = [0, 0, 1], NEAR = 1, FAR = 1000, SPEED_REF = 50, MAX_COLORS = 8;
  /* --- matrices (column-major) --- */
  const perspective = (fov, asp) => { const f = 1 / Math.tan(fov * Math.PI / 360), nf = 1 / (NEAR - FAR), m = new Float32Array(16); m[0] = f / asp; m[5] = f; m[10] = (FAR + NEAR) * nf; m[11] = -1; m[14] = 2 * FAR * NEAR * nf; return m };
  const lookAt = (e, c, u) => {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    let xx = u[1] * zz - u[2] * zy, xy = u[2] * zx - u[0] * zz, xz = u[0] * zy - u[1] * zx; l = Math.hypot(xx, xy, xz) || 1; xx /= l; xy /= l; xz /= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx, m = new Float32Array(16);
    m[0] = xx; m[1] = yx; m[2] = zx; m[4] = xy; m[5] = yy; m[6] = zy; m[8] = xz; m[9] = yz; m[10] = zz; m[12] = -(xx * e[0] + xy * e[1] + xz * e[2]); m[13] = -(yx * e[0] + yy * e[1] + yz * e[2]); m[14] = -(zx * e[0] + zy * e[1] + zz * e[2]); m[15] = 1; return m
  };
  const multiply = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++)for (let r = 0; r < 4; r++)o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o };
  const rotY = a => { const c = Math.cos(a), s = Math.sin(a), m = new Float32Array(16); m[0] = c; m[2] = -s; m[5] = 1; m[8] = s; m[10] = c; m[15] = 1; return m };
  /* --- geometry: a unit box, 24 vertices --- */
  function unitBox() {
    const P = [], UV = [], I = [], F = [{ n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] }, { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] }, { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1] }, { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, -1] }, { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] }, { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] }];
    for (const f of F) { const b = P.length / 3; for (const [su, sv] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { P.push((f.n[0] + su * f.u[0] + sv * f.v[0]) * .5, (f.n[1] + su * f.u[1] + sv * f.v[1]) * .5, (f.n[2] + su * f.u[2] + sv * f.v[2]) * .5); UV.push((su + 1) * .5, (sv + 1) * .5) } I.push(b, b + 1, b + 2, b, b + 2, b + 3) }
    return { position: new Float32Array(P), uv: new Float32Array(UV), index: new Uint16Array(I) }
  }
  const instanceData = (rows, cols, layers) => { const o = new Float32Array(rows * cols * layers * 3); let n = 0; for (let i = 0; i < rows; i++)for (let j = 0; j < layers; j++)for (let k = 0; k < cols; k++) { o[n++] = i; o[n++] = k; o[n++] = j } return o };
  /* --- shaders --- */
  const VERT = `#version 300 es
precision highp float;
in vec3 aPosition;in vec2 aUv;in vec3 aRcl;
uniform mat4 uProjection;uniform mat4 uModelView;
uniform float uArc,uShift,uPhase,uSeam,uDepth,uFalloff,uWave,uRipple,uColorSpread;
uniform vec3 uColors[8];uniform int uColorCount;
out vec2 vUv;out vec3 vColor;out vec2 vNdc;out float vRing;
void main(){
 float radius=uShift,zShift=0.0;int row=int(aRcl.x+0.5);
 for(int i=0;i<row;i++){radius+=radius*uArc;zShift+=radius*uArc;}
 vec4 p=vec4(aPosition,1.0);
 if(p.z>0.0)radius+=radius*uArc;
 p.xz*=radius*uArc;
 p.z+=zShift+uShift-uSeam;
 float c=aRcl.y*uRipple;
 float wave=sin(c/5.3)*1.1+sin(c/1.3)*1.5+cos(c/1.7)*2.5;wave*=uWave;
 float t=uFalloff-aRcl.x+abs(wave)+uPhase;
 t+=aRcl.z*abs(sin(aRcl.y));t=max(t,0.0);
 p.y-=t*t*t*uDepth+aRcl.z;
 float a=aRcl.y*uArc,sn=sin(a),cs=cos(a);
 p.xz=p.xz*mat2(cs,-sn,sn,cs);
 float span=uColorSpread>0.0?mod(aRcl.x,uColorSpread)/uColorSpread*float(uColorCount):0.0;
 float idxF=floor(span),fracT=span-idxF;
 int i0=int(mod(idxF,float(uColorCount))),i1=int(mod(idxF+1.0,float(uColorCount)));
 vec3 c0=uColors[0],c1=uColors[0];
 for(int k=0;k<8;k++){if(k==i0)c0=uColors[k];if(k==i1)c1=uColors[k];}
 vColor=mix(c0,c1,fracT);vUv=aUv;vRing=aRcl.x;
 gl_Position=uProjection*uModelView*p;
 vNdc=gl_Position.xy/max(gl_Position.w,0.0001);}`;
  const FRAG = `#version 300 es
precision highp float;
in vec2 vUv;in vec3 vColor;in vec2 vNdc;in float vRing;
uniform vec3 uBackground;uniform float uThickness,uIntensity;
out vec4 fragColor;
void main(){
 float d=min(min(vUv.x,1.0-vUv.x),min(vUv.y,1.0-vUv.y));
 float aa=max(fwidth(d),1e-5)*1.8;
 float frame=1.0-smoothstep(uThickness*0.35-aa,uThickness+aa,d);
 /* soft radial vignette + center-pit fade so lines blend smoothly and keep high text contrast */
 float rad=length(vNdc*vec2(0.85,1.0));
 float vig=1.0-smoothstep(0.32,1.12,rad);
 float depth=smoothstep(0.0,6.5,vRing)*(1.0-0.35*smoothstep(18.0,36.0,vRing));
 float inten=uIntensity*(0.24+0.76*vig)*depth;
 vec3 line=mix(uBackground,vColor,inten);
 fragColor=vec4(mix(uBackground,line,frame),1.0);}`;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG); if (!vs || !fs) return;
  const pg = gl.createProgram(); gl.attachShader(pg, vs); gl.attachShader(pg, fs); gl.linkProgram(pg); if (!gl.getProgramParameter(pg, gl.LINK_STATUS)) return;
  gl.useProgram(pg);
  const U = {};['uProjection', 'uModelView', 'uArc', 'uShift', 'uPhase', 'uSeam', 'uDepth', 'uFalloff', 'uWave', 'uRipple', 'uColorCount', 'uColorSpread', 'uBackground', 'uThickness', 'uIntensity'].forEach(n => U[n] = gl.getUniformLocation(pg, n)); U.uColors = gl.getUniformLocation(pg, 'uColors[0]');
  const box = unitBox(), vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const attr = (data, name, size, div) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (data) gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); const l = gl.getAttribLocation(pg, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); if (div) gl.vertexAttribDivisor(l, 1); return b };
  attr(box.position, 'aPosition', 3); attr(box.uv, 'aUv', 2); const rcl = attr(null, 'aRcl', 3, true);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, box.index, gl.STATIC_DRAW);
  let instances = 0, gRows = -1, gCols = -1; const LAYERS = 2;
  const rebuild = () => { const r = mob.matches ? 26 : 36, c = mob.matches ? 64 : 93; if (r === gRows && c === gCols) return; gRows = r; gCols = c; gl.bindBuffer(gl.ARRAY_BUFFER, rcl); gl.bufferData(gl.ARRAY_BUFFER, instanceData(r, c, LAYERS), gl.STATIC_DRAW); instances = r * c * LAYERS };
  rebuild(); mob.addEventListener && mob.addEventListener('change', () => { rebuild(); dirty = true });
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);
  /* --- size --- */
  let cw = 1, ch = 1; const fit = () => { const w = cv.clientWidth || 1, h = cv.clientHeight || 1, d = Math.min(devicePixelRatio || 1, mob.matches ? 1 : 1.5), bw = Math.max(1, Math.round(w * d)), bh = Math.max(1, Math.round(h * d)); if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh } cw = w; ch = h; gl.viewport(0, 0, bw, bh); dirty = true };
  document.body.insertBefore(cv, document.body.firstChild); root.classList.add('hole-on');
  let dirty = true; fit(); new ResizeObserver(fit).observe(cv);
  /* --- where the canvas lives: behind the page, or inside whichever case study or the brand guide is open --- */
  const OV = []; /* static-gradient case-study heroes: keep the animated tunnel on the homepage only */
  let host = null, pend = 0, kcT0 = 0, lastY = 0;
  const openOne = () => OV.find(e => e.classList.contains('is-open')) || null;
  function sync() {
    const o = openOne(); if (o === host && !pend) return; clearTimeout(pend); pend = 0;
    if (!o) { /* back to the page straight away, so the grid is already there while the overlay fades out */
      if (host) { host = null; document.body.insertBefore(cv, document.body.firstChild); cv.classList.remove('in-kc'); lastY = scrollY; dirty = true } return
    }
    if (o === host) return;
    pend = setTimeout(() => { pend = 0; const o2 = openOne(); if (!o2) return; host = o2; o2.insertBefore(cv, o2.querySelector('.kc-scroll')); cv.classList.add('in-kc'); kcT0 = performance.now(); lastY = 0; dirty = true }, 300)
  } /* let the page come in first, then the grid fades in on it */
  OV.forEach(e => new MutationObserver(sync).observe(e, { attributes: true, attributeFilter: ['class'] })); sync();
  const still = () => reduceMQ.matches; /* the grid autoplays for good; only a reduced-motion preference holds it on a still frame */
  reduceMQ.addEventListener && reduceMQ.addEventListener('change', () => { dirty = true });
  /* --- the scene --- */
  const TEAL = hex('#2de6d2'), VIO = hex('#8b5cf6'), BG0 = [0, 0, 0], BG1 = hex('#05080d'), about = document.getElementById('about');
  const INTENSITY = .135; /* darker, blended ceiling for high text contrast and smooth edges */
  let cycles = .18, angle = 0, boost = 0, last = performance.now(); lastY = scrollY;
  function draw(dt, animate) {
    const sc = host && host.querySelector('.kc-scroll'), sy = sc ? sc.scrollTop : scrollY, maxY = Math.max(1, sc ? sc.scrollHeight - sc.clientHeight : root.scrollHeight - innerHeight), p = clamp(sy / maxY, 0, 1);
    if (animate) { const v = Math.abs(sy - lastY) / Math.max(dt, .001); boost += (Math.min(v / 1400, 1.2) - boost) * (1 - Math.exp(-dt / .45)); cycles = (cycles + dt * (10 * (1 + boost * 1.1) / SPEED_REF)) % 1; angle = (angle + dt * (4 * Math.PI / 180)) % (Math.PI * 2) }
    lastY = sy;
    const f = .5 - .5 * Math.cos(p * Math.PI * 2); /* teal-led at the top, violet-led mid-page, teal again at the end */
    let m = 0; if (about && !host) { const r = about.getBoundingClientRect(); m = sm(0, 1, 1 - clamp(Math.abs(r.top + r.height / 2 - innerHeight / 2) / (r.height / 2 + innerHeight * .6), 0, 1)) }
    const bg = mix(BG0, BG1, m); cv.style.backgroundColor = 'rgb(' + bg.map(v => Math.round(v * 255)).join(',') + ')';
    const cols = gCols, arc = 2 * Math.PI / cols, step = SHIFT0 * arc / (1 + arc), shift = SHIFT0 - cycles * step;
    const eye = [0, 20 - 5 * p, 34], view = lookAt(eye, LOOK, [0, 1, 0]), mv = multiply(view, rotY(angle)), proj = perspective(19, cw / ch);
    const A = mix(TEAL, VIO, f), B = mix(VIO, TEAL, f), flat = new Float32Array(MAX_COLORS * 3); for (let i = 0; i < MAX_COLORS; i++) { const c = i % 2 ? B : A; flat.set(c, i * 3) }
    gl.useProgram(pg); gl.bindVertexArray(vao);
    gl.uniformMatrix4fv(U.uProjection, false, proj); gl.uniformMatrix4fv(U.uModelView, false, mv);
    gl.uniform1f(U.uArc, arc); gl.uniform1f(U.uShift, shift); gl.uniform1f(U.uPhase, cycles); gl.uniform1f(U.uSeam, (SHIFT0 - shift) * arc);
    gl.uniform1f(U.uDepth, 3); gl.uniform1f(U.uFalloff, 7); gl.uniform1f(U.uWave, 3); gl.uniform1f(U.uRipple, 3.66);
    gl.uniform3fv(U.uColors, flat); gl.uniform1i(U.uColorCount, 2); gl.uniform1f(U.uColorSpread, 8);
    gl.uniform3f(U.uBackground, bg[0], bg[1], bg[2]); gl.uniform1f(U.uThickness, .026); gl.uniform1f(U.uIntensity, INTENSITY);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.drawElementsInstanced(gl.TRIANGLES, box.index.length, gl.UNSIGNED_SHORT, 0, instances)
  }
  function frame(now) {
    const dt = clamp((now - last) / 1000, 0, .05); last = now;
    const o = host ? 1 : (parseFloat(cap.style.opacity) || 0), show = o > .01 && !document.hidden, f = host ? clamp((now - kcT0) / 450, 0, 1) : 1, play = !still();
    cv.style.opacity = (o * f).toFixed(3); cv.style.visibility = o > .01 ? 'visible' : 'hidden';
    if (show && (play || dirty)) { draw(dt, play); dirty = false }
    requestAnimationFrame(frame)
  }
  document.addEventListener('scroll', () => { dirty = true }, { passive: true, capture: true }); /* the page, and the open case study's own scroller */
  document.addEventListener('visibilitychange', () => { last = performance.now() });
  requestAnimationFrame(frame);
})();
