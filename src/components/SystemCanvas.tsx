"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface SystemCanvasProps {
  scrollProgress: number;
  activeChapterIndex: number;
}

/**
 * Persistent continuous digital environment.
 * Evolves smoothly from a single illuminated signal point (01) into an
 * interconnected architectural blueprint, active modules, living ecosystem,
 * and converging nexus (09) as the visitor scrolls.
 */
export function SystemCanvas({ scrollProgress, activeChapterIndex }: SystemCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(scrollProgress);
  const chapterRef = useRef(activeChapterIndex);

  useEffect(() => {
    progressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    chapterRef.current = activeChapterIndex;
  }, [activeChapterIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        52,
        window.innerWidth / window.innerHeight,
        0.1,
        120
      );
      camera.position.set(0, 0.8, 16);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setClearColor(0x000000, 0);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // 1. Subtle deep architectural perspective grid
      const gridHelper = new THREE.GridHelper(48, 32, 0x263244, 0x151c29);
      gridHelper.position.set(0, -4.8, -6);
      const gridMat = gridHelper.material as THREE.Material | THREE.Material[];
      const setMatOpacity = (m: THREE.Material, op: number) => {
        m.transparent = true;
        m.opacity = op;
      };
      if (Array.isArray(gridMat)) {
        gridMat.forEach((m) => setMatOpacity(m, 0.28));
      } else {
        setMatOpacity(gridMat, 0.28);
      }
      scene.add(gridHelper);

      // 2. Central Signal Core (always present, pulsing softly at init and converging at finale)
      const coreGeo = new THREE.SphereGeometry(0.18, 24, 24);
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0x54d9e8,
        transparent: true,
        opacity: 0.92,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      coreMesh.position.set(0, 0.2, 0);
      scene.add(coreMesh);

      const ringGeo = new THREE.RingGeometry(0.45, 0.48, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x4285ff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(coreMesh.position);
      scene.add(ringMesh);

      // 3. Architectural Network Nodes & Connecting Vectors
      const isMobile = window.innerWidth < 768;
      const nodeCount = isMobile ? 28 : 48;

      const basePositions: THREE.Vector3[] = [];
      const blueprintPositions: THREE.Vector3[] = [];

      for (let i = 0; i < nodeCount; i++) {
        const angle = (i / nodeCount) * Math.PI * 2;
        const layer = i % 3;
        const radius = 3.2 + layer * 2.4;
        const bx = Math.cos(angle) * radius;
        const by = (Math.sin(angle * 2) * 1.8) + (layer - 1) * 1.4;
        const bz = -((i / nodeCount) * 10) + 2;

        // Initial collapsed state near signal origin
        basePositions.push(new THREE.Vector3(bx * 0.16, by * 0.16 + 0.2, bz * 0.1));
        // Expanded architectural lattice state
        blueprintPositions.push(new THREE.Vector3(bx, by, bz));
      }

      const pointsGeo = new THREE.BufferGeometry();
      const pointArray = new Float32Array(nodeCount * 3);
      pointsGeo.setAttribute("position", new THREE.BufferAttribute(pointArray, 3));

      const pointsMat = new THREE.PointsMaterial({
        color: 0x54d9e8,
        size: isMobile ? 0.11 : 0.09,
        transparent: true,
        opacity: 0.72,
      });
      const pointsCloud = new THREE.Points(pointsGeo, pointsMat);
      scene.add(pointsCloud);

      // Build deterministic architectural connection pairs
      const pairs: Array<[number, number]> = [];
      for (let i = 0; i < nodeCount; i++) {
        pairs.push([i, (i + 1) % nodeCount]);
        if (i + 3 < nodeCount && i % 2 === 0) {
          pairs.push([i, i + 3]);
        }
        if (i + 7 < nodeCount && i % 4 === 0) {
          pairs.push([i, i + 7]);
        }
      }

      const lineGeo = new THREE.BufferGeometry();
      const lineArray = new Float32Array(pairs.length * 6);
      lineGeo.setAttribute("position", new THREE.BufferAttribute(lineArray, 3));

      const lineMat = new THREE.LineBasicMaterial({
        color: 0x4285ff,
        transparent: true,
        opacity: 0.26,
      });
      const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
      scene.add(lineSegments);

      // 4. Subtle Architectural Frame Rings (emerge during Blueprint -> Build -> Knowledge)
      const frameGroup = new THREE.Group();
      const frameDistances = [-2, -5.5, -9, -12.5];
      const frameMeshes: THREE.LineLoop[] = [];
      frameDistances.forEach((zPos, idx) => {
        const w = 6.5 + idx * 1.1;
        const h = 3.8 + idx * 0.65;
        const rectPts = [
          new THREE.Vector3(-w, -h, 0),
          new THREE.Vector3(w, -h, 0),
          new THREE.Vector3(w, h, 0),
          new THREE.Vector3(-w, h, 0),
        ];
        const fg = new THREE.BufferGeometry().setFromPoints(rectPts);
        const fm = new THREE.LineBasicMaterial({
          color: idx % 2 === 0 ? 0x263244 : 0x4285ff,
          transparent: true,
          opacity: 0.0,
        });
        const loop = new THREE.LineLoop(fg, fm);
        loop.position.set(0, 0, zPos);
        frameGroup.add(loop);
        frameMeshes.push(loop);
      });
      scene.add(frameGroup);

      // Pointer parallax state (very subtle)
      let targetPointerX = 0;
      let targetPointerY = 0;
      let currentPointerX = 0;
      let currentPointerY = 0;

      const onPointerMove = (e: PointerEvent) => {
        if (prefersReducedMotion) return;
        targetPointerX = (e.clientX / window.innerWidth - 0.5) * 0.7;
        targetPointerY = (e.clientY / window.innerHeight - 0.5) * -0.45;
      };

      const onResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("resize", onResize);

      const clock = new THREE.Clock();
      let smoothProgress = progressRef.current;

      const renderFrame = () => {
        const elapsed = clock.getElapsedTime();
        smoothProgress += (progressRef.current - smoothProgress) * 0.08;
        const p = Math.min(1, Math.max(0, smoothProgress));

        currentPointerX += (targetPointerX - currentPointerX) * 0.05;
        currentPointerY += (targetPointerY - currentPointerY) * 0.05;

        // Evolution curve:
        // 0..0.15 expands from signal; 0.15..0.85 full system; 0.85..1.0 converges toward core
        let expansion = 1;
        if (p < 0.16) {
          expansion = 0.12 + (p / 0.16) * 0.88;
        } else if (p > 0.86) {
          const convergeT = (p - 0.86) / 0.14;
          expansion = 1 - convergeT * 0.62;
        }

        const posAttr = pointsGeo.getAttribute("position") as THREE.BufferAttribute;
        const pArr = posAttr.array as Float32Array;

        for (let i = 0; i < nodeCount; i++) {
          const base = basePositions[i];
          const target = blueprintPositions[i];
          const drift = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.45 + i * 0.4) * 0.12;
          const nx = THREE.MathUtils.lerp(base.x, target.x, expansion) + drift * 0.5;
          const ny = THREE.MathUtils.lerp(base.y, target.y, expansion) + drift;
          const nz = THREE.MathUtils.lerp(base.z, target.z, expansion);

          pArr[i * 3] = nx;
          pArr[i * 3 + 1] = ny;
          pArr[i * 3 + 2] = nz;
        }
        posAttr.needsUpdate = true;

        const lineAttr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
        const lArr = lineAttr.array as Float32Array;
        for (let j = 0; j < pairs.length; j++) {
          const [a, b] = pairs[j];
          lArr[j * 6] = pArr[a * 3];
          lArr[j * 6 + 1] = pArr[a * 3 + 1];
          lArr[j * 6 + 2] = pArr[a * 3 + 2];
          lArr[j * 6 + 3] = pArr[b * 3];
          lArr[j * 6 + 4] = pArr[b * 3 + 1];
          lArr[j * 6 + 5] = pArr[b * 3 + 2];
        }
        lineAttr.needsUpdate = true;

        // Camera travel along the Z-corridor with subtle horizontal drift
        camera.position.z = 15.5 - p * 9.5;
        camera.position.x = currentPointerX + Math.sin(p * Math.PI * 2) * 0.6;
        camera.position.y = 0.7 + currentPointerY - p * 0.4;
        camera.lookAt(0, 0, -4);

        // Signal core pulse & convergence glow
        const coreScale =
          p < 0.08
            ? 1 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 2.2) * 0.16)
            : p > 0.88
            ? 1.35 + (p - 0.88) * 3.0
            : 0.75;
        coreMesh.scale.setScalar(coreScale);
        coreMat.opacity = p < 0.12 ? 0.95 : p > 0.86 ? 0.92 : 0.35;

        ringMesh.scale.setScalar(
          1 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 1.6) * 0.18) + p * 1.2
        );
        ringMat.opacity = p < 0.15 ? 0.45 : p > 0.86 ? 0.65 : 0.16;

        // Architectural frames appear smoothly between Blueprint (0.12) and Live System (0.85)
        const frameVisibility =
          p < 0.12 ? p / 0.12 : p > 0.88 ? Math.max(0.08, (1 - p) / 0.12) : 1;
        frameMeshes.forEach((loop, idx) => {
          const mat = loop.material as THREE.LineBasicMaterial;
          mat.opacity = frameVisibility * (0.16 + idx * 0.03);
          loop.rotation.z = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.12 + idx) * 0.015;
        });

        // Subtle network rotation
        if (!prefersReducedMotion) {
          pointsCloud.rotation.y = elapsed * 0.025 + p * 0.45;
          lineSegments.rotation.y = elapsed * 0.025 + p * 0.45;
        } else {
          pointsCloud.rotation.y = p * 0.45;
          lineSegments.rotation.y = p * 0.45;
        }

        lineMat.opacity = 0.14 + Math.sin(p * Math.PI) * 0.18;

        renderer?.render(scene, camera);

        if (!prefersReducedMotion) {
          animationId = window.requestAnimationFrame(renderFrame);
        }
      };

      renderFrame();

      // Re-render on scroll if reduced-motion is enabled (no animation loop)
      const onReducedScroll = () => {
        if (prefersReducedMotion) renderFrame();
      };
      if (prefersReducedMotion) {
        window.addEventListener("scroll", onReducedScroll, { passive: true });
      }

      return () => {
        window.cancelAnimationFrame(animationId);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", onReducedScroll);
        coreGeo.dispose();
        coreMat.dispose();
        ringGeo.dispose();
        ringMat.dispose();
        pointsGeo.dispose();
        pointsMat.dispose();
        lineGeo.dispose();
        lineMat.dispose();
        frameMeshes.forEach((m) => {
          m.geometry.dispose();
          (m.material as THREE.Material).dispose();
        });
        renderer?.dispose();
      };
    } catch {
      // Graceful fallback to CSS architectural background if WebGL unavailable
      return undefined;
    }
  }, []);

  // Subtle ambient gradient tint shifting quietly across chapters
  const radialShift =
    activeChapterIndex <= 1
      ? "radial-gradient(circle at 50% 42%, rgba(66,133,255,0.12), transparent 58%)"
      : activeChapterIndex <= 3
      ? "radial-gradient(circle at 70% 35%, rgba(84,217,232,0.11), transparent 60%)"
      : activeChapterIndex <= 6
      ? "radial-gradient(circle at 28% 48%, rgba(66,133,255,0.11), transparent 62%)"
      : "radial-gradient(circle at 50% 60%, rgba(84,217,232,0.14), transparent 58%)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080B12]"
    >
      {/* Subtle blueprint grid foundation */}
      <div className="blueprint-grid-overlay absolute inset-0 opacity-45" />
      {/* Evolving tonal ambient gradient */}
      <div
        className="absolute inset-0 transition-[background] duration-1000 ease-out"
        style={{ backgroundImage: radialShift }}
      />
      {/* WebGL evolving topology */}
      <div ref={containerRef} className="absolute inset-0" />
      {/* Soft edge vignette for high contrast editorial readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 42%, rgba(8, 11, 18, 0.78) 100%)",
        }}
      />
    </div>
  );
}
