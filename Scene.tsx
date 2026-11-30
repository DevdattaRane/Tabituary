import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type SceneProps = {
  kind: 'home' | 'coffin' | 'ceremony' | 'cemetery' | 'heaven' | 'hell' | 'experimental';
  coffinId?: string;
  title?: string;
  progress?: number;
  reducedMotion?: boolean;
  quality?: string;
  rotation?: number;
  open?: boolean;
  onInspect?: () => void;
};

export const Scene: React.FC<SceneProps> = ({
  kind,
  coffinId = 'gold',
  title = 'Learn Python in 10 Hours',
  progress = 0,
  reducedMotion = false,
  quality = 'auto',
  rotation = 0,
  open = false,
  onInspect,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animId: number;
    const width = container.clientWidth || 600;
    const height = container.clientHeight || 400;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 2, 6);

    // 2. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality === 'high' ? 2 : 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 3. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const warmLight = new THREE.PointLight(0xd4af37, 2.5, 15);
    warmLight.position.set(2, 4, 3);
    scene.add(warmLight);

    const rimLight = new THREE.DirectionalLight(0xc9a66b, 1.2);
    rimLight.position.set(-4, 3, -3);
    scene.add(rimLight);

    // 4. Group for models
    const group = new THREE.Group();
    scene.add(group);

    // Helper: Material Creator for Coffins
    const getCoffinMaterial = (id: string) => {
      switch (id) {
        case 'wood':
          return new THREE.MeshStandardMaterial({
            color: 0x3d2314,
            roughness: 0.4,
            metalness: 0.1,
          });
        case 'carbon-fibre':
          return new THREE.MeshStandardMaterial({
            color: 0x111111,
            roughness: 0.2,
            metalness: 0.8,
          });
        case 'cardboard':
          return new THREE.MeshStandardMaterial({
            color: 0x8b6540,
            roughness: 0.9,
            metalness: 0.0,
          });
        case 'gold':
        default:
          return new THREE.MeshStandardMaterial({
            color: 0xc9a66b,
            roughness: 0.25,
            metalness: 0.85,
          });
      }
    };

    // Construct Procedural Coffin Geometry
    const coffinMat = getCoffinMaterial(coffinId);
    const coffinBaseGeo = new THREE.BoxGeometry(1.6, 0.5, 3.2);
    const coffinBase = new THREE.Mesh(coffinBaseGeo, coffinMat);
    coffinBase.position.y = 0.25;
    group.add(coffinBase);

    // Lid
    const coffinLidGeo = new THREE.BoxGeometry(1.65, 0.15, 3.25);
    const coffinLid = new THREE.Mesh(coffinLidGeo, coffinMat);
    coffinLid.position.set(0, 0.55, 0);
    group.add(coffinLid);

    // Gold handles / trims
    const trimMat = new THREE.MeshStandardMaterial({ color: 0xdeb887, metalness: 0.9, roughness: 0.2 });
    const trimGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.8, 8);
    const handleL = new THREE.Mesh(trimGeo, trimMat);
    handleL.rotation.x = Math.PI / 2;
    handleL.position.set(0.85, 0.3, 0);
    group.add(handleL);

    const handleR = handleL.clone();
    handleR.position.x = -0.85;
    group.add(handleR);

    // Floating Browser Tab Model (Procedural)
    const tabGroup = new THREE.Group();
    const tabShape = new THREE.BoxGeometry(1.2, 0.35, 0.04);
    const tabMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      roughness: 0.3,
      metalness: 0.5,
      transparent: true,
      opacity: 0.92,
    });
    const tabMesh = new THREE.Mesh(tabShape, tabMat);
    tabGroup.add(tabMesh);

    // Tab accent bar
    const tabAccentGeo = new THREE.BoxGeometry(1.15, 0.04, 0.05);
    const tabAccentMat = new THREE.MeshBasicMaterial({ color: 0xc9a66b });
    const tabAccent = new THREE.Mesh(tabAccentGeo, tabAccentMat);
    tabAccent.position.set(0, 0.15, 0.01);
    tabGroup.add(tabAccent);

    tabGroup.position.set(0, 1.4, 0);
    group.add(tabGroup);

    // Candle point-lights
    const candleLight1 = new THREE.PointLight(0xffaa33, 1, 4);
    candleLight1.position.set(-1.8, 0.2, 1.2);
    scene.add(candleLight1);

    const candleLight2 = new THREE.PointLight(0xffaa33, 1, 4);
    candleLight2.position.set(1.8, 0.2, -1.2);
    scene.add(candleLight2);

    // Particles system for ceremony disintegration / atmosphere
    const particleCount = quality === 'high' ? 800 : 300;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8;
      positions[i + 1] = Math.random() * 4;
      positions[i + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: kind === 'hell' ? 0x991b1b : kind === 'heaven' ? 0xffffff : 0xc9a66b,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Pedestal / Floor Reflection
    const floorGeo = new THREE.PlaneGeometry(15, 15);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x050505,
      roughness: 0.2,
      metalness: 0.6,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.05;
    scene.add(floor);

    // Camera preset based on Scene kind
    if (kind === 'coffin') {
      camera.position.set(0, 2.5, 4.5);
      camera.lookAt(0, 0.5, 0);
    } else if (kind === 'ceremony') {
      camera.position.set(0, 2, 5);
      camera.lookAt(0, 1, 0);
    } else if (kind === 'cemetery') {
      camera.position.set(2, 3, 6);
      camera.lookAt(0, 0.5, 0);
    } else {
      camera.position.set(0, 2, 5.5);
      camera.lookAt(0, 0.8, 0);
    }

    // Animation Loop
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (!reducedMotion) {
        // Floating tab movement
        tabGroup.position.y = 1.4 + Math.sin(elapsedTime * 1.5) * 0.08;
        tabGroup.rotation.y = Math.sin(elapsedTime * 0.8) * 0.2;

        // Base coffin rotation (inspectable or auto-idle)
        if (kind === 'home') {
          group.rotation.y = elapsedTime * 0.2;
        } else if (kind === 'coffin') {
          group.rotation.y = rotation;
          if (open) {
            coffinLid.position.y = 1.2;
            coffinLid.rotation.z = 0.5;
          } else {
            coffinLid.position.set(0, 0.55, 0);
            coffinLid.rotation.z = 0;
          }
        } else {
          group.rotation.y = rotation || Math.sin(elapsedTime * 0.3) * 0.15;
        }

        // Particle floating
        const pos = particleGeo.attributes.position.array as Float32Array;
        for (let i = 1; i < particleCount * 3; i += 3) {
          pos[i] += 0.005;
          if (pos[i] > 4) pos[i] = 0;
        }
        particleGeo.attributes.position.needsUpdate = true;

        // Candle flicker
        candleLight1.intensity = 0.8 + Math.sin(elapsedTime * 8) * 0.2;
        candleLight2.intensity = 0.8 + Math.cos(elapsedTime * 6) * 0.2;
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [kind, coffinId, progress, reducedMotion, quality, rotation, open]);

  return (
    <div
      ref={mountRef}
      className={`tabituary-3d-scene scene-${kind}`}
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
      onClick={onInspect}
    />
  );
};

export default Scene;
