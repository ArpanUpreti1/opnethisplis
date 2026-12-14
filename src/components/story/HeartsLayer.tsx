import { useEffect, useRef } from "react";
import * as THREE from "three";
import { story } from "@/story/config";
import { prefersReducedMotion } from "./ui";

type Drifter = {
  x: number; y: number; z: number; vy: number; phase: number; scale: number;
  rx: number; ry: number; rz: number; sx: number; sy: number; sz: number;
};

function heartShape() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(-0.9, 0.1, -0.55, 0.75, 0, 0.3);
  s.bezierCurveTo(0.55, 0.75, 0.9, 0.1, 0, -0.5);
  return s;
}

function petalShape() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.quadraticCurveTo(0.45, 0, 0, 0.5);
  s.quadraticCurveTo(-0.45, 0, 0, -0.5);
  return s;
}

/** One light 3D layer of drifting paper hearts and petals. Renders nothing if 3D is unavailable. */
export default function HeartsLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      canvas.style.display = "none";
      return;
    }
    const reduced = prefersReducedMotion();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
    camera.position.set(0, 0, 12);

    const pal = story.palette;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const spread = () => Math.max(5, 11 * (window.innerWidth / window.innerHeight));

    const make = (shape: THREE.Shape, n: number, colors: string[], size: number) => {
      const geo = new THREE.ShapeGeometry(shape, 6);
      const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: 0.8, depthWrite: false });
      const mesh = new THREE.InstancedMesh(geo, mat, n);
      const items: Drifter[] = [];
      for (let i = 0; i < n; i++) {
        items.push({
          x: (Math.random() - 0.5) * spread(),
          y: (Math.random() - 0.5) * 14,
          z: -6 + Math.random() * 9,
          vy: 0.25 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          scale: size * (0.6 + Math.random() * 0.7),
          rx: Math.random() * 6, ry: Math.random() * 6, rz: Math.random() * 6,
          sx: (Math.random() - 0.5) * 1.2, sy: (Math.random() - 0.5) * 1.2, sz: (Math.random() - 0.5) * 0.8,
        });
        color.set(colors[i % colors.length] ?? pal.blush);
        mesh.setColorAt(i, color);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      scene.add(mesh);
      return { mesh, items, geo, mat };
    };

    const groups = [
      make(heartShape(), 14, [pal.blushDeep, pal.blush], 0.5),
      make(petalShape(), 20, [pal.blush, pal.sage, pal.paper], 0.42),
    ];

    const place = (t: number, dt: number) => {
      for (const g of groups) {
        g.items.forEach((d, i) => {
          d.y -= d.vy * dt;
          if (d.y < -7.5) {
            d.y = 7.5;
            d.x = (Math.random() - 0.5) * spread();
          }
          d.rx += d.sx * dt;
          d.ry += d.sy * dt;
          d.rz += d.sz * dt;
          dummy.position.set(d.x + Math.sin(t * 0.6 + d.phase) * 0.5, d.y, d.z);
          dummy.rotation.set(d.rx, d.ry, d.rz);
          dummy.scale.setScalar(d.scale);
          dummy.updateMatrix();
          g.mesh.setMatrixAt(i, dummy.matrix);
        });
        g.mesh.instanceMatrix.needsUpdate = true;
      }
    };

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reduced) renderer.render(scene, camera);
    };

    // Gentle depth: the camera leans toward her finger or the tilt of her phone.
    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      target.x = Math.max(-1, Math.min(1, e.gamma / 30));
      target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };

    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      place(now / 1000, dt);
      camera.position.x += (target.x * 1.4 - camera.position.x) * 0.04;
      camera.position.y += (-target.y * 1 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (reduced || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    place(0, 0);
    resize();
    start();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("deviceorientation", onTilt);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onTilt);
      document.removeEventListener("visibilitychange", onVisibility);
      for (const g of groups) {
        g.geo.dispose();
        g.mat.dispose();
      }
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-70" />;
}
