import * as THREE from 'three';
import {
  createGothicArch,
  createPillar,
  createCoffinModel,
  createBrowserTabMesh,
  createCandle,
  createGravestoneMesh,
  Materials,
  CoffinObject,
} from './assets';

export type SceneType =
  | 'mausoleum'
  | 'preparation'
  | 'coffin-showroom'
  | 'ceremony'
  | 'cemetery'
  | 'heaven'
  | 'hell'
  | 'resurrection'
  | 'boardroom';

export interface SceneController {
  dispose: () => void;
  update: (time: number, delta: number) => void;
  onPointerMove?: (x: number, y: number) => void;
  onPointerClick?: (x: number, y: number) => void;
  setScrollProgress?: (progress: number) => void;
  setParam?: (key: string, val: any) => void;
}

// ==========================================
// 1. THE GRAND MAUSOLEUM (HOMEPAGE)
// ==========================================
export function createMausoleumScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera): SceneController {
  scene.fog = new THREE.FogExp2(0x060607, 0.045);

  // Black marble reflection floor
  const floorGeo = new THREE.PlaneGeometry(60, 60);
  const floor = new THREE.Mesh(floorGeo, Materials.blackMarble);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Monumental Gothic Entrance Doors
  const doorGroup = new THREE.Group();
  const doorGeo = new THREE.BoxGeometry(2.4, 7.5, 0.2);
  const doorL = new THREE.Mesh(doorGeo, Materials.gothicStone);
  doorL.position.set(-1.2, 3.75, 8);
  const doorR = new THREE.Mesh(doorGeo, Materials.gothicStone);
  doorR.position.set(1.2, 3.75, 8);
  doorGroup.add(doorL, doorR);
  scene.add(doorGroup);

  // Pointed Gothic Arches corridor
  for (let z = 8; z >= -18; z -= 6) {
    const arch = createGothicArch(7, 9, 0.8);
    arch.position.set(0, 0, z);
    scene.add(arch);

    const pillarL = createPillar(9, 0.5);
    pillarL.position.set(-3.5, 0, z);
    const pillarR = createPillar(9, 0.5);
    pillarR.position.set(3.5, 0, z);
    scene.add(pillarL, pillarR);
  }

  // Central ceremonial pedestal & Coffin
  const pedestalGeo = new THREE.BoxGeometry(3.5, 0.8, 5.0);
  const pedestal = new THREE.Mesh(pedestalGeo, Materials.gothicStone);
  pedestal.position.set(0, 0.4, 0);
  scene.add(pedestal);

  const coffin = createCoffinModel('gold');
  coffin.group.position.set(0, 0.8, 0);
  scene.add(coffin.group);

  // Central Floating Browser Tab
  const floatingTab = createBrowserTabMesh('Learn Python in 10 Hours');
  floatingTab.position.set(0, 2.5, 0);
  scene.add(floatingTab);

  // Altar Candles with flickering pointlights
  const candles: THREE.Group[] = [];
  const candlePositions = [
    [-1.4, 0.8, 1.8],
    [1.4, 0.8, 1.8],
    [-1.4, 0.8, -1.8],
    [1.4, 0.8, -1.8],
    [-2.2, 0, 0],
    [2.2, 0, 0],
  ];
  candlePositions.forEach(([x, y, z]) => {
    const candle = createCandle();
    candle.position.set(x, y, z);
    scene.add(candle);
    candles.push(candle);
  });

  // Dramatic Golden Spotlight on Coffin
  const spot = new THREE.SpotLight(0xf3d692, 5, 25, Math.PI / 5, 0.5, 1);
  spot.position.set(0, 10, 2);
  spot.target = coffin.group;
  spot.castShadow = true;
  scene.add(spot);

  // Ambient fill
  const amb = new THREE.AmbientLight(0x201c18, 1.2);
  scene.add(amb);

  // Dust particles in air
  const particleGeo = new THREE.BufferGeometry();
  const count = 1200;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    pos[i] = (Math.random() - 0.5) * 20;
    pos[i + 1] = Math.random() * 8;
    pos[i + 2] = (Math.random() - 0.5) * 35;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xc9a66b,
    size: 0.035,
    transparent: true,
    opacity: 0.55,
  });
  const dust = new THREE.Points(particleGeo, particleMat);
  scene.add(dust);

  // Camera initial position
  camera.position.set(0, 3.2, 12);
  camera.lookAt(0, 2.0, 0);

  let scrollProgress = 0;
  let targetCamZ = 12;
  let targetCamY = 3.2;
  let doorOpenAngle = 0;

  return {
    setScrollProgress: (p: number) => {
      scrollProgress = p;
    },
    update: (time: number) => {
      // Opening door cinematic
      if (doorOpenAngle < Math.PI * 0.45) {
        doorOpenAngle = Math.min(Math.PI * 0.45, doorOpenAngle + 0.012);
        doorL.rotation.y = -doorOpenAngle;
        doorR.rotation.y = doorOpenAngle;
      }

      // Scroll camera flight down the gothic corridor
      // 0% -> entrance (z=11), 30% -> above coffin (z=4), 60% -> deep archive (z=-4), 100% -> memorial altars (z=-12)
      targetCamZ = 11 - scrollProgress * 22;
      targetCamY = 3.0 + Math.sin(scrollProgress * Math.PI) * 1.5;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.position.y += (targetCamY - camera.position.y) * 0.08;
      camera.lookAt(0, 1.5, camera.position.z - 6);

      // Gentle tab float and breathing rotation
      floatingTab.position.y = 2.4 + Math.sin(time * 1.8) * 0.12;
      floatingTab.rotation.y = Math.sin(time * 0.8) * 0.25;

      // Candle flame flickers
      candles.forEach((c, idx) => {
        const { light, flame } = c.userData;
        if (light && flame) {
          const f = Math.sin(time * 8 + idx * 2.3) * 0.25 + Math.cos(time * 13 + idx) * 0.15;
          light.intensity = 1.2 + f;
          flame.scale.set(1 + f * 0.2, 1 + f * 0.4, 1 + f * 0.2);
        }
      });
    },
    dispose: () => {
      scene.clear();
    },
  };
}

// ==========================================
// 2. THE COFFIN SHOWROOM & CYLINDRICAL CAROUSEL
// ==========================================
export function createCoffinShowroomScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera): SceneController {
  scene.fog = new THREE.FogExp2(0x0a0a0d, 0.05);

  const floorGeo = new THREE.CircleGeometry(12, 32);
  const floor = new THREE.Mesh(floorGeo, Materials.blackMarble);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // 4 luxury coffins arranged around a cylindrical carousel
  const coffinTypes = ['cardboard', 'wood', 'gold', 'carbon-fibre'];
  const carouselRadius = 4.2;
  const coffinObjects: CoffinObject[] = [];

  const carouselGroup = new THREE.Group();
  scene.add(carouselGroup);

  coffinTypes.forEach((type, idx) => {
    const c = createCoffinModel(type);
    const angle = (idx / 4) * Math.PI * 2;
    c.group.position.set(Math.sin(angle) * carouselRadius, 0.6, Math.cos(angle) * carouselRadius);
    c.group.rotation.y = angle + Math.PI; // Face outwards
    carouselGroup.add(c.group);
    coffinObjects.push(c);
  });

  // Spotlight overhead
  const spot = new THREE.SpotLight(0xffeedd, 4, 18, Math.PI / 4, 0.3);
  spot.position.set(0, 8, 4);
  scene.add(spot);

  const amb = new THREE.AmbientLight(0x222222, 1.2);
  scene.add(amb);

  camera.position.set(0, 2.2, 5.5);
  camera.lookAt(0, 1.0, 0);

  let selectedIndex = 2; // default gold
  let currentRotation = (2 / 4) * Math.PI * 2;
  let targetRotation = currentRotation;
  let lidOpen = false;
  let lidProgress = 0;

  return {
    setParam: (key: string, val: any) => {
      if (key === 'selectIndex') {
        selectedIndex = (val + 4) % 4;
        targetRotation = -(selectedIndex / 4) * Math.PI * 2;
      } else if (key === 'toggleLid') {
        lidOpen = Boolean(val);
      } else if (key === 'rotateStep') {
        targetRotation += val;
      }
    },
    update: (time: number, delta: number) => {
      // Spring damping towards target carousel angle
      carouselGroup.rotation.y += (targetRotation - carouselGroup.rotation.y) * 0.12;

      // Animate lid opening on the active coffin
      const targetLid = lidOpen ? 1 : 0;
      lidProgress += (targetLid - lidProgress) * 0.15;
      coffinObjects[selectedIndex]?.openLid(lidProgress);
    },
    dispose: () => {
      scene.clear();
    },
  };
}

// ==========================================
// 3. THE 7-STAGE FUNERAL CEREMONY & ASH DISINTEGRATION
// ==========================================
export function createCeremonyScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera): SceneController {
  scene.fog = new THREE.FogExp2(0x050406, 0.05);

  const floorGeo = new THREE.PlaneGeometry(30, 30);
  const floor = new THREE.Mesh(floorGeo, Materials.blackMarble);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // Ceremonial altar & Coffin
  const coffin = createCoffinModel('gold');
  coffin.group.position.set(0, 0.5, 0);
  scene.add(coffin.group);

  // Floating tab destined for disintegration
  const tab = createBrowserTabMesh('Departed Companion');
  tab.position.set(0, 2.4, 0);
  scene.add(tab);

  // 4 altar candles
  const candles: THREE.Group[] = [];
  [
    [-1.5, 0, 1.5],
    [1.5, 0, 1.5],
    [-1.5, 0, -1.5],
    [1.5, 0, -1.5],
  ].forEach(([x, y, z]) => {
    const c = createCandle();
    c.position.set(x, y, z);
    scene.add(c);
    candles.push(c);
  });

  // Digital Ash Disintegration Particle System (3,000 particles)
  const particleCount = 3000;
  const pGeo = new THREE.BufferGeometry();
  const pPositions = new Float32Array(particleCount * 3);
  const pVelocities = new Float32Array(particleCount * 3);
  const pLifespans = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const idx = i * 3;
    // Spawn across tab bounding volume
    pPositions[idx] = (Math.random() - 0.5) * 2.0;
    pPositions[idx + 1] = 2.4 + (Math.random() - 0.5) * 0.6;
    pPositions[idx + 2] = (Math.random() - 0.5) * 0.2;

    pVelocities[idx] = (Math.random() - 0.5) * 0.015;
    pVelocities[idx + 1] = Math.random() * 0.025 + 0.005; // float upward
    pVelocities[idx + 2] = (Math.random() - 0.5) * 0.015;

    pLifespans[i] = Math.random();
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));

  const pMat = new THREE.PointsMaterial({
    color: 0xf3d692,
    size: 0.04,
    transparent: true,
    opacity: 0.0, // starts invisible until disintegration
  });
  const ashParticles = new THREE.Points(pGeo, pMat);
  scene.add(ashParticles);

  // Dramatic ceremonial lighting
  const spot = new THREE.SpotLight(0xc9a66b, 6, 20, Math.PI / 4, 0.4);
  spot.position.set(0, 7, 3);
  scene.add(spot);

  const amb = new THREE.AmbientLight(0x181412, 1.0);
  scene.add(amb);

  let stage = 0; // 0 to 6
  let stageTimer = 0;

  return {
    setParam: (key: string, val: any) => {
      if (key === 'stage') {
        stage = val;
      } else if (key === 'title') {
        // Tab updated
      }
    },
    update: (time: number, delta: number) => {
      stageTimer += delta;

      // Stage-specific cinematic camera director
      if (stage === 0) {
        // Stage 1 Entrance: camera approaches down center
        camera.position.set(0, 2.5, 8 - stageTimer * 0.6);
        camera.lookAt(0, 1.5, 0);
      } else if (stage === 1) {
        // Stage 2 Remembrance: orbit tab
        const angle = time * 0.4;
        camera.position.set(Math.sin(angle) * 4.5, 2.6, Math.cos(angle) * 4.5);
        camera.lookAt(0, 2.2, 0);
      } else if (stage === 2) {
        // Stage 3 Eulogy: intimate close-up
        camera.position.set(0, 2.3, 3.2);
        camera.lookAt(0, 2.2, 0);
      } else if (stage === 3) {
        // Stage 4 Final departure: Coffin lid opens, tab descends
        camera.position.set(3.0, 2.8, 3.5);
        camera.lookAt(0, 1.0, 0);
        coffin.openLid(1.0);
        tab.position.y = Math.max(0.8, tab.position.y - 0.015);
      } else if (stage >= 4) {
        // Stage 5 Particle Disintegration & Ashes
        camera.position.set(0, 3.0, 4.0);
        camera.lookAt(0, 1.0, 0);

        // Disintegrate tab mesh into particles
        tab.scale.multiplyScalar(0.985);
        if (tab.scale.x < 0.05) tab.visible = false;

        pMat.opacity = Math.min(1.0, pMat.opacity + 0.03);
        const posArr = pGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          posArr[idx] += pVelocities[idx];
          posArr[idx + 1] += pVelocities[idx + 1];
          posArr[idx + 2] += pVelocities[idx + 2];
        }
        pGeo.attributes.position.needsUpdate = true;
      }

      // Candle flicker
      candles.forEach((c, idx) => {
        const { light } = c.userData;
        if (light) light.intensity = 1.0 + Math.sin(time * 10 + idx) * 0.3;
      });
    },
    dispose: () => {
      scene.clear();
    },
  };
}

// ==========================================
// 4. THE EXPLORABLE 3D CEMETERY (THE NECROPOLIS)
// ==========================================
export function createCemeteryScene(
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  funerals: Array<{ id: string; title: string; graveId: string }>
): SceneController {
  scene.fog = new THREE.FogExp2(0x08090b, 0.04);

  // Uneven weathered terrain
  const groundGeo = new THREE.PlaneGeometry(80, 80, 40, 40);
  const posArr = groundGeo.attributes.position.array as Float32Array;
  for (let i = 2; i < posArr.length; i += 3) {
    posArr[i] = Math.sin(posArr[i - 2] * 0.15) * Math.cos(posArr[i - 1] * 0.15) * 0.6;
  }
  groundGeo.computeVertexNormals();
  groundGeo.rotateX(-Math.PI / 2);
  const ground = new THREE.Mesh(groundGeo, Materials.gothicStone);
  ground.receiveShadow = true;
  scene.add(ground);

  // Cemetery Gate at front
  const gateArch = createGothicArch(8, 9, 0.8);
  gateArch.position.set(0, 0, 16);
  scene.add(gateArch);

  // Instanced Rows of Gravestones corresponding to stored funerals
  const graveMeshes: THREE.Group[] = [];
  const gravePositions: THREE.Vector3[] = [];

  const cols = 5;
  funerals.forEach((f, idx) => {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const x = (col - (cols - 1) / 2) * 4.2;
    const z = 8 - row * 5.0;

    const grave = createGravestoneMesh(f.title, f.graveId);
    grave.position.set(x, 0, z);
    scene.add(grave);
    graveMeshes.push(grave);
    gravePositions.push(new THREE.Vector3(x, 1.2, z));

    // Candle at grave
    const candle = createCandle();
    candle.position.set(x + 0.6, 0, z + 0.5);
    scene.add(candle);
  });

  // Distant bare gothic trees / monoliths
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const p = createPillar(12, 0.7);
    p.position.set(Math.sin(angle) * 32, 0, Math.cos(angle) * 32);
    scene.add(p);
  }

  // Atmospheric moonlight
  const moon = new THREE.DirectionalLight(0xaaccff, 0.8);
  moon.position.set(10, 25, -15);
  moon.castShadow = true;
  scene.add(moon);

  const amb = new THREE.AmbientLight(0x0e1116, 1.2);
  scene.add(amb);

  let targetCamPos = new THREE.Vector3(0, 4, 18);
  let targetCamLook = new THREE.Vector3(0, 1.5, 5);

  return {
    setParam: (key: string, val: any) => {
      if (key === 'inspectGraveIndex') {
        const target = gravePositions[val];
        if (target) {
          targetCamPos.set(target.x, target.y + 1.2, target.z + 3.2);
          targetCamLook.copy(target);
        }
      } else if (key === 'resetCamera') {
        targetCamPos.set(0, 4, 18);
        targetCamLook.set(0, 1.5, 5);
      }
    },
    update: (time: number) => {
      camera.position.lerp(targetCamPos, 0.08);
      camera.lookAt(targetCamLook);
    },
    dispose: () => {
      scene.clear();
    },
  };
}

// ==========================================
// 5. HYPERSPACE AFTERLIFE (HEAVEN & HELL)
// ==========================================
export function createAfterlifeScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera, realm: 'heaven' | 'hell'): SceneController {
  const isHeaven = realm === 'heaven';
  scene.fog = new THREE.FogExp2(isHeaven ? 0x161a22 : 0x1a0609, 0.04);

  // Hyperspace Tunnel: 16 geometric portal rings
  const tunnelRings: THREE.Mesh[] = [];
  for (let z = 10; z >= -40; z -= 3.5) {
    const ringGeo = new THREE.TorusGeometry(isHeaven ? 4.5 : 3.8, 0.15, 8, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isHeaven ? 0xf0e6d2 : 0x7a192b,
      wireframe: true,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0, 2, z);
    scene.add(ring);
    tunnelRings.push(ring);
  }

  // Floating platforms
  const platGeo = new THREE.CylinderGeometry(5, 5.5, 1, 24);
  const platMat = isHeaven ? Materials.antiqueGold : Materials.gothicStone;
  const plat = new THREE.Mesh(platGeo, platMat);
  plat.position.set(0, -0.5, -30);
  scene.add(plat);

  // Floating tabs in heaven or popups in hell
  for (let i = 0; i < 5; i++) {
    const title = isHeaven ? 'Assignment Submitted' : 'POPUP: Click Here to Claim!';
    const tab = createBrowserTabMesh(title);
    tab.position.set((i - 2) * 2.2, 2.5 + (i % 2) * 0.8, -28 + (i % 3) * 2);
    scene.add(tab);
  }

  const amb = new THREE.AmbientLight(isHeaven ? 0xffffff : 0x4a0e19, 1.8);
  scene.add(amb);

  camera.position.set(0, 2, 8);

  return {
    update: (time: number) => {
      // Hyperspace camera fly-through
      camera.position.z = 8 - ((time * 4) % 36);
      camera.lookAt(0, 2, camera.position.z - 10);

      tunnelRings.forEach((ring, idx) => {
        ring.rotation.z = time * 0.5 + idx * 0.2;
      });
    },
    dispose: () => {
      scene.clear();
    },
  };
}
