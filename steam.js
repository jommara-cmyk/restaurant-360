/* Soft rising steam over food photos — WebGL shader, no images, no libraries.
   Add data-steam to any positioned element; a canvas is laid over it.
   Pauses off-screen and is skipped entirely under prefers-reduced-motion. */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const FS = `precision mediump float;
  uniform vec2 r; uniform float t; uniform float s; uniform vec2 c;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
  void main(){
    vec2 uv=gl_FragCoord.xy/r; vec2 p=uv; p.x*=r.x/r.y;
    float y=uv.y;
    vec2 q=vec2(p.x*2.6+sin(y*4.+t*.4)*.22, y*3.0-t*.38);
    float d=fbm(q+fbm(q*1.6+t*.05));
    float cy=1.-c.y; float plume=smoothstep(cy-.14,cy+.08,y)*smoothstep(cy+.46,cy+.24,y);
    float col=smoothstep(.22,.0,abs(uv.x-c.x)-.16);
    float strands=smoothstep(.2,1.,.5+.5*sin(q.x*7.+d*6.));
    float a=smoothstep(.36,.7,d)*strands*plume*col*s*1.15;
    gl_FragColor=vec4(vec3(1.),a);
  }`;
  const VS = `attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
  function mount(el) {
    const c = document.createElement("canvas");
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2";
    el.appendChild(c);
    const g = c.getContext("webgl", { premultipliedAlpha: false, alpha: true, preserveDrawingBuffer: true });
    if (!g) { c.remove(); return; }
    const sh = (type, src) => { const o = g.createShader(type); g.shaderSource(o, src); g.compileShader(o); return o; };
    const pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, VS)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS)); g.linkProgram(pr); g.useProgram(pr);
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
    const loc = g.getAttribLocation(pr, "a"); g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
    g.enable(g.BLEND); g.blendFunc(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA);
    const ur = g.getUniformLocation(pr, "r"), ut = g.getUniformLocation(pr, "t"), us = g.getUniformLocation(pr, "s"), uc = g.getUniformLocation(pr, "c");
    const cx = parseFloat(el.dataset.sx || "0.5"), cyy = parseFloat(el.dataset.sy || "0.45");
    const strength = parseFloat(el.dataset.steam || "0.55");
    let on = false, raf = 0, t0 = performance.now();
    const size = () => { const d = Math.min(devicePixelRatio, 1.5); c.width = c.clientWidth * d; c.height = c.clientHeight * d; g.viewport(0, 0, c.width, c.height); };
    const frame = now => {
      if (!on) return;
      g.uniform2f(ur, c.width, c.height); g.uniform1f(ut, (now - t0) / 1000); g.uniform1f(us, strength); g.uniform2f(uc, cx, cyy);
      g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(frame);
    };
    new ResizeObserver(size).observe(c); size();
    new IntersectionObserver(es => { on = es[0].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(frame); }).observe(el);
  }
  const go = () => document.querySelectorAll("[data-steam]").forEach(mount);
  document.readyState === "loading" ? addEventListener("DOMContentLoaded", go) : go();
})();
