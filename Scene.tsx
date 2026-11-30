import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createMausoleumScene,
  createCoffinShowroomScene,
  createCeremonyScene,
  createCemeteryScene,
  createAfterlifeScene,
  SceneController,
} from './3d/scenes';
import { getFunerals } from './data';

export type SceneProps = {
  kind: 'home' | 'coffin' | 'ceremony' | 'cemetery' | 'heaven' | 'hell' | 'preparation' | 'boardroom';
  coffinId?: string;
  title?: string;
  progress?: number;
  reducedMotion?: boolean;
  quality?: string;
  rotation?: number;
  open?: boolean;
  scrollProgress?: number;
  stage?: number;
  selectedGraveIndex?: number;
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
  scrollProgress = 0,
  stage = 0,
  selectedGraveIndex,
  onInspect,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SceneController | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // 1. Core Three.js Engine with Filmic Calibration
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);

    const renderer = new THREE.WebGLRenderer({
      antialias: quality !== 'low',
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality === 'high' ? 2 : 1.5));
    renderer.shadowMap.enabled = quality !== 'low';
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Color Space & Filmic Tone Mapping (prevents crushed blacks and harsh blown highlights)
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32; // Calibrated for visible architectural horror

    container.appendChild(renderer.domElement);

    // 2. Select & Mount Specialized Scene Environment
    let controller: SceneController;

    if (kind === 'home') {
      controller = createMausoleumScene(scene, camera);
    } else if (kind === 'coffin') {
      controller = createCoffinShowroomScene(scene, camera);
      const coffinIndex = ['cardboard', 'wood', 'gold', 'carbon-fibre'].indexOf(coffinId);
      controller.setParam?.('selectIndex', coffinIndex !== -1 ? coffinIndex : 2);
    } else if (kind === 'ceremony') {
      controller = createCeremonyScene(scene, camera);
      controller.setParam?.('stage', stage);
    } else if (kind === 'cemetery') {
      const funerals = getFunerals().filter((f) => f.status === 'completed');
      controller = createCemeteryScene(scene, camera, funerals);
    } else if (kind === 'heaven' || kind === 'hell') {
      controller = createAfterlifeScene(scene, camera, kind);
    } else {
      controller = createMausoleumScene(scene, camera);
    }

    controllerRef.current = controller;

    // 3. Render Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      if (!reducedMotion) {
        controller.update(elapsedTime, delta);
      }
      renderer.render(scene, camera);
    };

    renderLoop();

    // 4. Resize Handling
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
      controller.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [kind]);

  // Update dynamic params into active scene controller
  useEffect(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;

    if (kind === 'home') {
      ctrl.setScrollProgress?.(scrollProgress);
    } else if (kind === 'coffin') {
      const coffinIndex = ['cardboard', 'wood', 'gold', 'carbon-fibre'].indexOf(coffinId);
      ctrl.setParam?.('selectIndex', coffinIndex !== -1 ? coffinIndex : 2);
      ctrl.setParam?.('toggleLid', open);
    } else if (kind === 'ceremony') {
      ctrl.setParam?.('stage', stage);
    } else if (kind === 'cemetery' && typeof selectedGraveIndex === 'number') {
      ctrl.setParam?.('inspectGraveIndex', selectedGraveIndex);
    }
  }, [scrollProgress, coffinId, open, stage, selectedGraveIndex, kind]);

  return (
    <div
      ref={containerRef}
      className={`tabituary-viewport scene-${kind}`}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
      onClick={onInspect}
    />
  );
};

export default Scene;
