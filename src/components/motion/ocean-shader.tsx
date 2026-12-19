"use client";

import { useEffect, useRef } from "react";

/**
 * The animated ocean behind the hero: a small WebGL fragment shader, no library.
 *
 * Performance rules:
 * - draws at a fraction of screen resolution (the picture is soft anyway)
 * - 30 fps: the water moves slowly, so more frames would only cost battery
 * - pauses when the hero is off screen or the tab is hidden
 * - with reduced motion: one still frame, no loop
 * - starts only once the browser is idle, so it never competes with the first paint
 * If WebGL is missing, the canvas stays hidden and the CSS glow behind it remains.
 */

const vertex = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const fragment = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uBg;
uniform vec3 uDeep;
uniform vec3 uLight;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;          // 0 at the bottom, 1 at the top
  float aspect = uRes.x / uRes.y;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.045;

  // Warp the space with noise so the water drifts instead of scrolling.
  vec2 q = vec2(fbm(p * 1.4 + vec2(0.0, t)), fbm(p * 1.4 + vec2(5.2, -t)));
  float n = fbm(p * 2.2 + q * 1.6 + vec2(t * 2.0, 0.0));

  // Long, slow swells that are strongest near the bottom.
  float swell = sin(uv.y * 10.0 + n * 3.2 - t * 7.0) * 0.5 + 0.5;
  swell = smoothstep(0.6, 1.0, swell);
  float depth = pow(1.0 - uv.y, 1.4);

  vec3 col = mix(uBg, uDeep, depth * (0.55 + 0.45 * n));
  col = mix(col, uLight, swell * depth * n * 0.32);

  // A soft light under the pointer.
  float d = distance(p, vec2(uPointer.x * aspect, uPointer.y));
  col = mix(col, uLight, 0.07 * exp(-d * d * 5.0));

  gl_FragColor = vec4(col, 1.0);
}
`;

function readColor(name: string): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().replace("#", "");
  const v = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;
  const int = Number.parseInt(v, 16);
  return [((int >> 16) & 255) / 255, ((int >> 8) & 255) / 255, (int & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export function OceanShader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const begin = () => {
      cleanup = start(canvasRef.current);
    };
    // Wait for an idle moment (max 1.5 s) before compiling the shader.
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(begin, { timeout: 1500 });
      return () => {
        window.cancelIdleCallback(id);
        cleanup?.();
      };
    }
    const id = setTimeout(begin, 300);
    return () => {
      clearTimeout(id);
      cleanup?.();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100"
    />
  );
}

/** Sets up WebGL and the render loop. Returns a cleanup function. */
function start(canvas: HTMLCanvasElement | null): (() => void) | undefined {
  {
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const vs = compile(gl, gl.VERTEX_SHADER, vertex);
    const fs = compile(gl, gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    // One triangle that covers the whole screen.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u("uRes"), uTime = u("uTime"), uPointer = u("uPointer");
    const uBg = u("uBg"), uDeep = u("uDeep"), uLight = u("uLight");

    const setColors = () => {
      gl.uniform3fv(uBg, readColor("--bg"));
      gl.uniform3fv(uDeep, readColor("--ocean-deep"));
      gl.uniform3fv(uLight, readColor("--ocean-light"));
    };
    setColors();

    const touch = matchMedia("(pointer: coarse)").matches;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const scale = touch ? 0.35 : 0.5;
    const frameMs = 1000 / 30;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const pointer = { x: 0.7, y: 0.25, tx: 0.7, ty: 0.25 };
    const start = performance.now();
    let raf = 0;
    let last = 0;
    let visible = true;

    const draw = (now: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      gl.uniform1f(uTime, reduced.matches ? 12 : (now - start) / 1000);
      gl.uniform2f(uPointer, pointer.x, pointer.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "true";
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < frameMs) return;
      last = now;
      draw(now);
    };

    const play = () => {
      cancelAnimationFrame(raf);
      resize();
      if (reduced.matches) draw(performance.now());
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / rect.width;
      pointer.ty = 1 - (e.clientY - rect.top) / rect.height;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else cancelAnimationFrame(raf);
    });
    io.observe(canvas);

    const themeWatcher = new MutationObserver(() => {
      setColors();
      if (reduced.matches) draw(performance.now());
    });
    themeWatcher.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced.matches) draw(performance.now());
    });
    ro.observe(canvas);

    document.addEventListener("visibilitychange", play);
    reduced.addEventListener("change", play);
    if (!touch) window.addEventListener("pointermove", onPointer, { passive: true });
    play();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      themeWatcher.disconnect();
      document.removeEventListener("visibilitychange", play);
      reduced.removeEventListener("change", play);
      window.removeEventListener("pointermove", onPointer);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }
}
