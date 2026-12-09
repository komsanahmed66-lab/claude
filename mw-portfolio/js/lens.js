/* ------------------------------------------------------------------
   The latent lens — MW's answer to the "helmet reveal".
   The portrait is drawn in WebGL. A liquid trail follows the cursor;
   inside it the photo is shown as the model "sees" it: a field of
   glowing glyphs in silver and white, with a chrome rim.
   On load the whole portrait denoises from that state, like a
   diffusion model finishing its last steps.
------------------------------------------------------------------- */
(() => {
  'use strict';

  const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

  const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uImg;
uniform sampler2D uMask;
uniform sampler2D uGlyph;
uniform vec2  uRes;      // hero size, css px
uniform vec4  uRect;     // portrait rect, css px (x, y, w, h), top-left origin
uniform float uTime;
uniform float uIntro;    // 1 -> 0 while the portrait "generates"
uniform float uScroll;   // 0 -> 1 as the hero scrolls away
uniform float uCell;     // glyph cell, css px
uniform float uGlyphN;
uniform vec3  uInk, uSilver, uLinen;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  float a = hash(i), b = hash(i + vec2(1., 0.)), c = hash(i + vec2(0., 1.)), d = hash(i + vec2(1., 1.));
  vec2 u = f * f * (3. - 2. * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec4 portrait(vec2 px){
  vec2 uv = (px - uRect.xy) / uRect.zw;
  if (uv.x < 0. || uv.y < 0. || uv.x > 1. || uv.y > 1.) return vec4(0.);
  return texture2D(uImg, uv);
}

void main(){
  vec2 muv = vec2(vUv.x, 1. - vUv.y);
  vec2 px = muv * uRes;

  // liquid mask from the cursor trail
  float m = texture2D(uMask, muv).r;
  float n = noise(px * 0.011 + vec2(uTime * 0.21, -uTime * 0.17));
  float e = m + (n - 0.5) * 0.38;
  float lens = smoothstep(0.40, 0.50, e);
  float rim = exp(-pow((e - 0.45) / 0.045, 2.)) * step(0.02, m);

  // refraction from the mask gradient
  vec2 o = vec2(3.0) / uRes;
  vec2 grad = vec2(texture2D(uMask, muv + vec2(o.x, 0.)).r - texture2D(uMask, muv - vec2(o.x, 0.)).r,
                   texture2D(uMask, muv + vec2(0., o.y)).r - texture2D(uMask, muv - vec2(0., o.y)).r);
  vec2 refr = grad * 26.;

  // the photograph, with chromatic split along the rim
  float ca = rim * 5. + uIntro * 3.;
  vec4 c0 = portrait(px + refr);
  vec4 cr = portrait(px + refr + vec2(ca, 0.));
  vec4 cb = portrait(px + refr - vec2(ca, 0.));
  vec4 base = vec4(cr.r, c0.g, cb.b, c0.a);

  // the machine view: one glyph per cell
  float cell = uCell;
  vec2 cid = floor(px / cell);
  vec2 cuv = fract(px / cell);
  vec4 s = portrait((cid + 0.5) * cell);
  vec3 srgb = s.rgb / max(s.a, 0.001);
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  float idx = floor(clamp(pow(lum, 0.72) * 1.08, 0., 0.999) * uGlyphN);
  float flick = hash(cid + floor(uTime * 9.));
  float chaos = step(1. - (0.06 + uIntro * 0.85), hash(cid * 1.7 + floor(uTime * 16.)));
  idx = mix(idx, floor(flick * uGlyphN), chaos);
  float g = texture2D(uGlyph, vec2((idx + cuv.x) / uGlyphN, cuv.y)).r;
  vec3 gcol = mix(uSilver, uLinen, smoothstep(0.55, 0.9, lum));
  vec3 under = uInk * 0.85 * s.a + c0.rgb * 0.3;
  vec3 subj = mix(under, gcol * 1.15 * s.a, g);

  // the empty latent field around him
  float bidx = floor(hash(cid + floor(uTime * 2.5)) * uGlyphN * 0.55);
  float gb = texture2D(uGlyph, vec2((bidx + cuv.x) / uGlyphN, cuv.y)).r * 0.28 * (1. - s.a);
  vec4 machine = vec4(subj + uSilver * gb, s.a + gb);
  machine.rgb *= 0.9 + 0.1 * sin(px.y * 1.6);

  float dissolve = smoothstep(0.18, 0.95, uScroll);
  float L = max(max(lens, uIntro), dissolve);
  vec4 col = mix(base, machine, L);

  float ra = rim * 0.85 * (0.55 + 0.45 * n) * (1. - uIntro);
  col.rgb += uSilver * ra;
  col.a = max(col.a, ra);
  gl_FragColor = col;
}`;

  const CHARS = ' .:-=+*%#@';

  function glyphAtlas(size) {
    const c = document.createElement('canvas');
    c.width = size * CHARS.length; c.height = size;
    const x = c.getContext('2d');
    x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = `600 ${Math.round(size * 0.82)}px "JetBrains Mono", ui-monospace, monospace`;
    [...CHARS].forEach((ch, i) => x.fillText(ch, i * size + size / 2, size / 2 + size * 0.05));
    return c;
  }

  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function init({ hero, canvas, img, reduced }) {
    let gl;
    try { gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false }); } catch (e) { gl = null; }
    if (!gl) return null;

    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    try {
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (err) { console.warn('[lens]', err); return null; }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const U = {};
    ['uImg', 'uMask', 'uGlyph', 'uRes', 'uRect', 'uTime', 'uIntro', 'uScroll', 'uCell', 'uGlyphN', 'uInk', 'uSilver', 'uLinen']
      .forEach((k) => { U[k] = gl.getUniformLocation(prog, k); });

    const tex = (unit, source, premult) => {
      const t = gl.createTexture();
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premult);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      return t;
    };

    const mask = document.createElement('canvas');
    const mctx = mask.getContext('2d');
    const MS = 0.25;

    tex(0, img, true);
    const tMask = tex(1, mask, false);
    tex(2, glyphAtlas(64), false);

    gl.uniform1i(U.uImg, 0); gl.uniform1i(U.uMask, 1); gl.uniform1i(U.uGlyph, 2);
    gl.uniform1f(U.uGlyphN, CHARS.length);
    gl.uniform3fv(U.uInk, hex('#060607'));
    gl.uniform3fv(U.uSilver, hex('#C4CAD2'));
    gl.uniform3fv(U.uLinen, hex('#FFFFFF'));

    let W = 1, H = 1, rect = [0, 0, 1, 1];
    const ptr = { x: 0, y: 0, tx: 0, ty: 0, px: 0, py: 0, last: -1e9, seeded: false, inside: false };
    const bursts = [];
    let intro = 1, introStart = -1, scrollP = 0, visible = true, raf = 0, now = 0;

    function layout() {
      const r = hero.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      mask.width = Math.max(2, Math.round(W * MS)); mask.height = Math.max(2, Math.round(H * MS));
      mctx.fillStyle = '#000'; mctx.fillRect(0, 0, mask.width, mask.height);
      const ar = img.naturalWidth / img.naturalHeight;
      const ph = H * (W < 700 ? 0.74 : 0.92);
      const pw = ph * ar;
      rect = [(W - pw) / 2, H - ph, pw, ph];
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    function stamp(x, y, r, a) {
      const g = mctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,255,255,${a})`);
      g.addColorStop(0.55, `rgba(255,255,255,${a * 0.75})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      mctx.fillStyle = g;
      mctx.beginPath(); mctx.arc(x, y, r, 0, Math.PI * 2); mctx.fill();
    }

    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      now = t / 1000;

      if (introStart >= 0) intro = 1 - easeInOut(Math.min(1, (now - introStart) / 2.6));

      const idle = !ptr.inside && now - ptr.last > 1.8;
      if (idle && !reduced) {
        const cx = rect[0] + rect[2] * 0.5, cy = rect[1] + rect[3] * 0.36;
        ptr.tx = cx + Math.sin(now * 0.62) * rect[2] * 0.3;
        ptr.ty = cy + Math.sin(now * 1.07 + 1.2) * rect[3] * 0.2;
        if (!ptr.seeded) { ptr.x = ptr.tx; ptr.y = ptr.ty; ptr.seeded = true; }
      }
      ptr.px = ptr.x; ptr.py = ptr.y;
      ptr.x += (ptr.tx - ptr.x) * 0.15;
      ptr.y += (ptr.ty - ptr.y) * 0.15;

      mctx.globalCompositeOperation = 'source-over';
      mctx.fillStyle = 'rgba(0,0,0,0.075)';
      mctx.fillRect(0, 0, mask.width, mask.height);
      mctx.globalCompositeOperation = 'lighter';

      if (ptr.seeded && (!idle || !reduced)) {
        const dx = ptr.x - ptr.px, dy = ptr.y - ptr.py, dist = Math.hypot(dx, dy);
        const speed = Math.min(dist / 28, 1);
        const R = (W < 700 ? 90 : 140) * (0.85 + speed * 0.45) * MS;
        const steps = Math.max(1, Math.min(24, Math.ceil((dist * MS) / (R * 0.3))));
        for (let i = 1; i <= steps; i++) {
          stamp((ptr.px + (dx * i) / steps) * MS, (ptr.py + (dy * i) / steps) * MS, R, 0.2 / Math.sqrt(steps));
        }
      }
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i], k = (now - b.t) / 0.9;
        if (k >= 1) { bursts.splice(i, 1); continue; }
        stamp(b.x * MS, b.y * MS, (140 + k * 520) * MS, 0.16 * (1 - k));
      }

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, tMask);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mask);

      const baseCell = W < 700 ? 6 : 8;
      gl.uniform2f(U.uRes, W, H);
      gl.uniform4f(U.uRect, rect[0], rect[1], rect[2], rect[3]);
      gl.uniform1f(U.uTime, now);
      gl.uniform1f(U.uIntro, intro);
      gl.uniform1f(U.uScroll, scrollP);
      gl.uniform1f(U.uCell, baseCell + Math.pow(intro, 1.6) * 30);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    const local = (e) => { const r = hero.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    hero.addEventListener('pointermove', (e) => {
      const [x, y] = local(e);
      ptr.tx = x; ptr.ty = y; ptr.last = now;
      ptr.inside = e.pointerType === 'mouse' || e.pointerType === 'pen';
      if (!ptr.seeded) { ptr.x = x; ptr.y = y; ptr.seeded = true; }
    }, { passive: true });
    const leave = () => { ptr.inside = false; ptr.last = now; };
    hero.addEventListener('pointerleave', leave);
    hero.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') leave(); });
    hero.addEventListener('pointercancel', leave);
    hero.addEventListener('pointerdown', (e) => {
      const [x, y] = local(e);
      bursts.push({ x, y, t: now });
      ptr.tx = x; ptr.ty = y; ptr.last = now;
    });

    const ro = new ResizeObserver(layout);
    ro.observe(hero);
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
    io.observe(hero);

    layout();
    hero.classList.add('gl-on');
    raf = requestAnimationFrame(frame);

    return {
      startIntro() { introStart = reduced ? now - 10 : now; },
      setScroll(p) { scrollP = p; },
      destroy() { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); }
    };
  }

  window.MWLens = { init };
})();
