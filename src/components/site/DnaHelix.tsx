import { useEffect, useRef } from "react";
import * as THREE from "three";

// Particle DNA double helix: rotation, organic dispersion, cursor repulsion, scroll response.
export default function DnaHelix() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.innerWidth < 768;

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, mount.clientWidth / mount.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 18);

    const group = new THREE.Group();
    group.rotation.z = -0.42;
    scene.add(group);

    const turns = 3.2, height = 22, radius = 2.6;
    const strandCount = isSmall ? 5000 : 11000;
    const rungs = isSmall ? 34 : 46;
    const perRung = isSmall ? 50 : 80;
    const dust = isSmall ? 1200 : 2600;
    const total = strandCount * 2 + rungs * perRung + dust;

    const base = new Float32Array(total * 3);
    const seed = new Float32Array(total * 4);
    const colors = new Float32Array(total * 3);
    const sizes = new Float32Array(total);
    const cA = new THREE.Color("#1d4ed8"), cB = new THREE.Color("#38bdf8"), cC = new THREE.Color("#6d5bd0"), tmp = new THREE.Color();
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;

    let i = 0;
    const push = (x: number, y: number, z: number, col: THREE.Color, s: number, spread: number) => {
      base[i * 3] = x; base[i * 3 + 1] = y; base[i * 3 + 2] = z;
      seed[i * 4] = Math.random() * Math.PI * 2; seed[i * 4 + 1] = Math.random();
      seed[i * 4 + 2] = spread; seed[i * 4 + 3] = Math.random();
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
      sizes[i] = s; i++;
    };
    for (let s = 0; s < 2; s++) {
      for (let k = 0; k < strandCount; k++) {
        const t = Math.random();
        const a = t * turns * Math.PI * 2 + s * Math.PI;
        const r = radius + gauss() * 0.32;
        const y = (t - 0.5) * height;
        const blob = Math.pow(Math.random(), 3) * 0.9;
        tmp.copy(s ? cA : cC).lerp(cB, Math.random() * 0.55 * t + 0.1);
        push(Math.cos(a) * r + gauss() * blob, y + gauss() * 0.2, Math.sin(a) * r + gauss() * blob, tmp.clone(), 0.6 + Math.random() * 1.6, Math.random());
      }
    }
    for (let k = 0; k < rungs; k++) {
      const t = (k + 0.5) / rungs;
      const a = t * turns * Math.PI * 2, y = (t - 0.5) * height;
      for (let p = 0; p < perRung; p++) {
        const u = Math.random() * 2 - 1;
        tmp.copy(cB).lerp(cA, Math.abs(u));
        push(Math.cos(a) * radius * u + gauss() * 0.08, y + gauss() * 0.08, Math.sin(a) * radius * u + gauss() * 0.08, tmp.clone(), 0.5 + Math.random(), Math.random() * 0.6);
      }
    }
    for (let k = 0; k < dust; k++) {
      const t = Math.random(); const a = Math.random() * Math.PI * 2; const r = radius + 0.5 + Math.random() * 4.5;
      tmp.copy(cB).lerp(cC, Math.random());
      push(Math.cos(a) * r, (t - 0.5) * height * 1.1, Math.sin(a) * r, tmp.clone(), 0.4 + Math.random() * 1.2, 1.5);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(base, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 4));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector3(999, 999, 0) },
      uDisperse: { value: 0 },
      uPixel: { value: renderer.getPixelRatio() },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms, transparent: true, depthWrite: false,
      vertexShader: /* glsl */ `
        attribute vec4 aSeed; attribute vec3 aColor; attribute float aSize;
        uniform float uTime; uniform vec3 uMouse; uniform float uDisperse; uniform float uPixel;
        varying vec3 vColor; varying float vAlpha;
        void main(){
          vec3 p = position;
          float ph = aSeed.x; float sp = aSeed.z;
          p += vec3(sin(uTime*0.6+ph), cos(uTime*0.5+ph*1.3), sin(uTime*0.4+ph*0.7)) * (0.05 + sp*0.18);
          vec3 dir = normalize(vec3(p.x, aSeed.y-0.5, p.z) + 0.0001);
          p += dir * uDisperse * (0.5 + sp*3.0) * (0.4 + aSeed.w);
          vec4 world = modelMatrix * vec4(p,1.0);
          vec3 d = world.xyz - uMouse; float dist = length(d.xy);
          float push = smoothstep(2.6, 0.0, dist);
          world.xyz += normalize(d + vec3(0.0001)) * push * (1.2 + sp*1.4);
          vec4 mv = viewMatrix * world;
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixel * (34.0 / -mv.z);
          vColor = aColor;
          vAlpha = (0.55 + 0.45*aSeed.w) * (1.0 - smoothstep(10.0, 13.0, abs(world.y))) * (1.0 - uDisperse*0.35);
        }`,
      fragmentShader: /* glsl */ `
        varying vec3 vColor; varying float vAlpha;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.15, d) * vAlpha;
          if (a < 0.01) discard;
          gl_FragColor = vec4(vColor, a);
        }`,
    });
    const points = new THREE.Points(geo, mat);
    group.add(points);

    const mouseNdc = new THREE.Vector2(9, 9);
    const target = new THREE.Vector3(999, 999, 0);
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    let tilt = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      mouseNdc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouseNdc, camera);
      ray.ray.intersectPlane(plane, target);
      tilt = { x: mouseNdc.y * 0.12, y: mouseNdc.x * 0.2 };
    };
    const onLeave = () => target.set(999, 999, 0);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);

    let scroll = 0;
    const onScroll = () => { scroll = Math.min(window.scrollY / window.innerHeight, 1.5); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    const ro = new ResizeObserver(onResize); ro.observe(mount);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; });
    io.observe(mount);

    const clock = new THREE.Clock();
    let raf = 0, spin = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;
      if (!reduce) spin += dt * (0.18 + scroll * 0.5);
      uniforms.uTime.value = reduce ? 0 : t;
      uniforms.uMouse.value.lerp(target, 0.12);
      uniforms.uDisperse.value += (scroll * 1.1 + (reduce ? 0 : Math.sin(t * 0.35) * 0.08 + 0.08) - uniforms.uDisperse.value) * 0.06;
      group.rotation.y = spin;
      group.rotation.x += (tilt.x - group.rotation.x) * 0.04;
      group.position.y = scroll * 3.5;
      group.rotation.z += (-0.42 + tilt.y * 0.3 - scroll * 0.25 - group.rotation.z) * 0.04;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect(); io.disconnect();
      geo.dispose(); mat.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
