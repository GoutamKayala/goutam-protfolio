import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

function createBokehTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(37, 99, 235, 0.92)');
    grad.addColorStop(0.35, 'rgba(56, 189, 248, 0.45)');
    grad.addColorStop(0.7, 'rgba(30, 64, 175, 0.12)');
    grad.addColorStop(1, 'rgba(242, 244, 248, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloorGridTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    ctx.strokeStyle = 'rgba(30, 64, 175, 0.16)';
    ctx.lineWidth = 1.5;
    const step = 32;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }
    const radial = ctx.createRadialGradient(size / 2, size / 2, 16, size / 2, size / 2, size / 2);
    radial.addColorStop(0, 'rgba(0,0,0,1)');
    radial.addColorStop(0.55, 'rgba(0,0,0,0.4)');
    radial.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalCompositeOperation = 'destination-in';
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function lerpKeyframes(t: number, stops: Array<[number, number]>): number {
  if (t <= stops[0][0]) return stops[0][1];
  for (let i = 0; i < stops.length - 1; i++) {
    const [t0, v0] = stops[i];
    const [t1, v1] = stops[i + 1];
    if (t <= t1) {
      const local = (t - t0) / Math.max(t1 - t0, 0.0001);
      const smooth = local * local * (3 - 2 * local);
      return v0 + (v1 - v0) * smooth;
    }
  }
  return stops[stops.length - 1][1];
}

export function WorldScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = false;
    renderer.setClearColor(0xf2f4f8, 0);

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf2f4f8, 0.028);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0.3, 8.6);

    // Rich Studio PBR 3-point + iridescent fill lighting rig
    const hemi = new THREE.HemisphereLight(0xffffff, 0x94a3b8, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff6e5, 3.1);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const skyRim = new THREE.DirectionalLight(0x38bdf8, 2.9);
    skyRim.position.set(-7, 4, -4);
    scene.add(skyRim);

    const indigoUnder = new THREE.DirectionalLight(0x4f46e5, 2.1);
    indigoUnder.position.set(2, -6, 3);
    scene.add(indigoUnder);

    const champagneFill = new THREE.PointLight(0xfde68a, 11, 20, 1.4);
    champagneFill.position.set(2.8, 1.5, 4.5);
    scene.add(champagneFill);

    const disposables: Array<{ dispose: () => void }> = [envTarget];

    // Subtle spatial floor grid beneath the hero world
    const gridTex = createFloorGridTexture();
    gridTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const gridGeo = new THREE.PlaneGeometry(26, 26);
    const gridMat = new THREE.MeshBasicMaterial({
      map: gridTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    });
    const gridPlane = new THREE.Mesh(gridGeo, gridMat);
    gridPlane.rotation.x = -Math.PI / 2;
    gridPlane.position.y = -3.4;
    scene.add(gridPlane);
    disposables.push(gridGeo, gridMat, gridTex);

    // PRIMARY HERO SCULPTURE GROUP (travels gracefully across the whole site on scroll)
    const sculpture = new THREE.Group();
    const isDesktop = width >= 1024;
    sculpture.position.set(isDesktop ? 2.15 : 0, isDesktop ? 0.22 : -0.85, -0.35);
    sculpture.scale.setScalar(isDesktop ? 1.02 : 0.62);
    scene.add(sculpture);

    // 1. Sculpted Iridescent Royal-Sapphire Braid (TorusKnot p=3, q=4)
    const knotGeo = new THREE.TorusKnotGeometry(1.16, 0.26, 128, 22, 3, 4);
    const sapphireMat = new THREE.MeshPhysicalMaterial({
      color: 0x1d4ed8,
      emissive: 0x0f1f5c,
      emissiveIntensity: 0.22,
      metalness: 0.76,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      iridescence: 1.0,
      iridescenceIOR: 1.38,
      iridescenceThicknessMinimum: 180,
      iridescenceThicknessMaximum: 520,
    });
    const knot = new THREE.Mesh(knotGeo, sapphireMat);
    sculpture.add(knot);
    disposables.push(knotGeo, sapphireMat);

    // 2. Outer Liquid-Chrome Machined Gimbal Ring
    const outerRingGeo = new THREE.TorusGeometry(2.14, 0.068, 16, 72);
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.96,
      roughness: 0.12,
      clearcoat: 0.8,
      clearcoatRoughness: 0.08,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, chromeMat);
    outerRing.rotation.x = Math.PI * 0.36;
    outerRing.rotation.y = -Math.PI * 0.12;
    sculpture.add(outerRing);
    disposables.push(outerRingGeo, chromeMat);

    // 3. 18 Instanced Machined Collar Beads along the Chrome Ring
    const beadGeo = new THREE.CylinderGeometry(0.046, 0.046, 0.18, 12);
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.9,
      roughness: 0.2,
    });
    const beads = new THREE.InstancedMesh(beadGeo, beadMat, 18);
    const beadPalette = [0x1e40af, 0xd4af37, 0x0ea5e9];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 2.14, Math.sin(a) * 2.14, 0);
      _dummy.rotation.set(0, 0, a + Math.PI / 2);
      _dummy.scale.set(1, i % 3 === 0 ? 1.45 : 0.85, 1);
      _dummy.updateMatrix();
      beads.setMatrixAt(i, _dummy.matrix);
      _color.setHex(beadPalette[i % beadPalette.length]);
      beads.setColorAt(i, _color);
    }
    beads.instanceMatrix.needsUpdate = true;
    if (beads.instanceColor) beads.instanceColor.needsUpdate = true;
    beads.computeBoundingSphere();
    outerRing.add(beads);
    disposables.push(beadGeo, beadMat);

    // 4. Inner Diagonal Champagne-Gold Orbital Ring
    const goldRingGeo = new THREE.TorusGeometry(1.74, 0.036, 14, 64);
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: 0xd4af37,
      metalness: 0.94,
      roughness: 0.16,
      clearcoat: 0.6,
    });
    const goldRing = new THREE.Mesh(goldRingGeo, goldMat);
    goldRing.rotation.x = -Math.PI * 0.24;
    goldRing.rotation.z = Math.PI * 0.2;
    sculpture.add(goldRing);
    disposables.push(goldRingGeo, goldMat);

    // 5. Inner Faceted Optical Crystal Icosahedron Core
    const crystalGeo = new THREE.IcosahedronGeometry(0.66, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x60a5fa,
      metalness: 0.28,
      roughness: 0.08,
      ior: 1.65,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    sculpture.add(crystal);
    disposables.push(crystalGeo, crystalMat);

    const edgesGeo = new THREE.EdgesGeometry(crystalGeo);
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.45,
    });
    const crystalEdges = new THREE.LineSegments(edgesGeo, edgesMat);
    crystalEdges.scale.setScalar(1.02);
    crystal.add(crystalEdges);
    disposables.push(edgesGeo, edgesMat);

    // 6. FULL-SITE SPATIAL FIELD: 28 floating 3D metallic & sapphire octahedrons drifting across depth
    const floatGeo = new THREE.OctahedronGeometry(0.24, 0);
    const floatMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.86,
      roughness: 0.18,
      clearcoat: 0.8,
    });
    const floatCount = 28;
    const floatMesh = new THREE.InstancedMesh(floatGeo, floatMat, floatCount);
    const floatPalette = [0x1d4ed8, 0xcbd5e1, 0x0ea5e9, 0xd4af37, 0x1e3a8a];
    const floatSeeds: Array<{ x: number; y: number; z: number; s: number; spd: number; ph: number }> = [];
    for (let i = 0; i < floatCount; i++) {
      const sd = (i + 1) * 9301 + 49297;
      const r1 = ((sd * 13) % 1000) / 1000;
      const r2 = ((sd * 29) % 1000) / 1000;
      const r3 = ((sd * 47) % 1000) / 1000;
      const r4 = ((sd * 61) % 1000) / 1000;
      const x = (r1 - 0.5) * 14;
      const y = (r2 - 0.5) * 9.5;
      const z = -1.8 - r3 * 6.5;
      const s = 0.42 + r4 * 0.9;
      floatSeeds.push({ x, y, z, s, spd: 0.35 + r4 * 0.55, ph: r1 * Math.PI * 2 });
      _dummy.position.set(x, y, z);
      _dummy.rotation.set(r2 * Math.PI, r3 * Math.PI, 0);
      _dummy.scale.setScalar(s);
      _dummy.updateMatrix();
      floatMesh.setMatrixAt(i, _dummy.matrix);
      _color.setHex(floatPalette[i % floatPalette.length]);
      floatMesh.setColorAt(i, _color);
    }
    floatMesh.instanceMatrix.needsUpdate = true;
    if (floatMesh.instanceColor) floatMesh.instanceColor.needsUpdate = true;
    floatMesh.computeBoundingSphere();
    floatMesh.frustumCulled = false;
    scene.add(floatMesh);
    disposables.push(floatGeo, floatMat);

    // 7. Atmospheric depth particle bokeh cloud
    const pCount = 130;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const sd = (i + 1) * 16807;
      const r1 = ((sd * 17) % 1000) / 1000;
      const r2 = ((sd * 31) % 1000) / 1000;
      const r3 = ((sd * 53) % 1000) / 1000;
      positions[i * 3] = (r1 - 0.5) * 18;
      positions[i * 3 + 1] = (r2 - 0.5) * 11;
      positions[i * 3 + 2] = (r3 - 0.5) * 12 - 2.2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pTex = createBokehTexture();
    const pMat = new THREE.PointsMaterial({
      map: pTex,
      size: 0.16,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);
    disposables.push(pGeo, pTex, pMat);

    // Interactive state
    let targetPtrX = 0;
    let targetPtrY = 0;
    let targetScroll = 0;
    let smoothScroll = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetPtrX = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      targetPtrY = e.clientY / Math.max(window.innerHeight, 1) - 0.5;
    };

    const resetPointer = () => {
      targetPtrX = 0;
      targetPtrY = 0;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      targetScroll = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallback(true);
    };

    const onContextRestored = () => {
      setFallback(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });
    window.addEventListener('blur', resetPointer);
    document.addEventListener('mouseleave', resetPointer);
    document.addEventListener('visibilitychange', resetPointer);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    onScroll();

    const renderFrame = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      smoothScroll = THREE.MathUtils.damp(smoothScroll, targetScroll, 4.5, dt);
      const desktop = window.innerWidth >= 1024;

      // Choreographed 3D path gliding gracefully across every section on scroll
      const pathX = desktop
        ? lerpKeyframes(smoothScroll, [
            [0, 2.15],
            [0.25, -2.55],
            [0.5, 0.0],
            [0.75, 2.75],
            [1.0, 0.0],
          ])
        : 0;
      const pathY = desktop
        ? lerpKeyframes(smoothScroll, [
            [0, 0.22],
            [0.25, -0.1],
            [0.5, 0.15],
            [0.75, 0.1],
            [1.0, 0.55],
          ])
        : lerpKeyframes(smoothScroll, [
            [0, -0.85],
            [0.5, 0.0],
            [1.0, 0.3],
          ]);
      const pathZ = lerpKeyframes(smoothScroll, [
        [0, -0.35],
        [0.25, -1.6],
        [0.5, -2.3],
        [0.75, -1.7],
        [1.0, -1.9],
      ]);
      const pathScale = desktop
        ? lerpKeyframes(smoothScroll, [
            [0, 1.02],
            [0.25, 0.92],
            [0.5, 1.15],
            [0.75, 0.96],
            [1.0, 1.05],
          ])
        : 0.62;

      sculpture.position.x = THREE.MathUtils.damp(sculpture.position.x, pathX + targetPtrX * 0.45, 6.5, dt);
      sculpture.position.y = THREE.MathUtils.damp(sculpture.position.y, pathY - targetPtrY * 0.32, 6.5, dt);
      sculpture.position.z = THREE.MathUtils.damp(sculpture.position.z, pathZ, 6, dt);
      sculpture.scale.setScalar(THREE.MathUtils.damp(sculpture.scale.x, pathScale, 6, dt));

      sculpture.rotation.y = THREE.MathUtils.damp(
        sculpture.rotation.y,
        targetPtrX * 0.55 + smoothScroll * Math.PI * 1.45,
        6,
        dt,
      );
      sculpture.rotation.x = THREE.MathUtils.damp(
        sculpture.rotation.x,
        targetPtrY * 0.35 + Math.sin(elapsed * 0.38) * 0.08,
        6,
        dt,
      );

      knot.rotation.y = elapsed * 0.22;
      knot.rotation.z = elapsed * 0.09;
      outerRing.rotation.z = elapsed * 0.16;
      goldRing.rotation.y = -elapsed * 0.28;
      crystal.rotation.y = -elapsed * 0.45;
      crystal.rotation.x = elapsed * 0.32;

      // Floating spatial monoliths across the whole page
      for (let i = 0; i < floatCount; i++) {
        const f = floatSeeds[i];
        _dummy.position.set(
          f.x + Math.sin(elapsed * f.spd * 0.4 + f.ph) * 0.25,
          f.y + Math.cos(elapsed * f.spd * 0.5 + f.ph) * 0.35 + smoothScroll * 1.4 - 0.5,
          f.z,
        );
        _dummy.rotation.set(elapsed * f.spd * 0.4 + f.ph, elapsed * f.spd * 0.3, f.ph);
        _dummy.scale.setScalar(f.s);
        _dummy.updateMatrix();
        floatMesh.setMatrixAt(i, _dummy.matrix);
      }
      floatMesh.instanceMatrix.needsUpdate = true;

      particles.rotation.y = elapsed * 0.022 + smoothScroll * 0.4;
      particles.position.y = smoothScroll * 1.1;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPtrX * 0.5, 5.5, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.3 - targetPtrY * 0.35, 5.5, dt);
      camera.lookAt(0, 0, -1.2);

      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(() => renderFrame(performance.now()));
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(lastTime);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      window.removeEventListener('blur', resetPointer);
      document.removeEventListener('mouseleave', resetPointer);
      document.removeEventListener('visibilitychange', resetPointer);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      for (const item of disposables) {
        item.dispose();
      }
      renderer.dispose();
    };
  }, []);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_72%_28%,rgba(37,99,235,0.16),transparent_48%),radial-gradient(circle_at_24%_72%,rgba(14,165,233,0.12),transparent_46%)]"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      data-testid="world-3d-canvas-mount"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
