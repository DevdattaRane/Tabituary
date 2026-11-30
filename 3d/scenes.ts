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
// 1. THE GRAND MAUSOLEUM (HOMEPAGE) - Bloodborne/RE Village Lighting
// ==========================================
export function createMausoleumScene(scene: THREE.Scene, camera: THREE.PerspectiveCamera): SceneController {
  // Desaturated Grey-Green atmospheric fog
  scene.fog = new THREE.FogExp2(0x19211e, 0.038);

  // 1. Environmental & Hemisphere Lighting (Prevents crushed black shadows)
  const hemiLight = new THREE.HemisphereLight(0x8fa8a3, 0x171c1a, 0.85); // Ghostlight sky / Midnight Forest ground
  scene.add(hemiLight);

  const amb = new THREE.AmbientLight(0x27312c, 0.6);
  scene.add(amb);

  // Black-Green Marble reflection floor
  const floorGeo = new THREE.PlaneGeometry(70, 70);
  const floor = new THREE.Mesh(floorGeo, Materials.blackGreenMarble);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Monumental Gothic Entrance Doors
  const doorGroup = new THREE.Group();
  const doorGeo = new THREE.BoxGeometry(2.6, 8.2, 0.25);
  const doorL = new THREE.Mesh(doorGeo, Materials.weatheredStone);
  doorL.position.set(-1.3, 4.1, 9);
  const doorR = new THREE.Mesh(doorGeo, Materials.weatheredStone);
  doorR.position.set(1.3, 4.1, 9);
  doorGroup.add(doorL, doorR);
  scene.add(doorGroup);

  // Pointed Gothic Arches & Fluted Pillars Nave
  for (let z = 9; z >= -22; z -= 6.5) {
    const arch = createGothicArch(7.5, 9.5, 0.85);
    arch.position.set(0, 0, z);
    scene.add(arch);

    const pillarL = createPillar(9.5, 0.52);
    pillarL.position.set(-3.75, 0, z);
    const pillarR = createPillar(9.5, 0.52);
    pillarR.position.set(3.75, 0, z);
    scene.add(pillarL, pillarR);
  }

  // Central ceremonial stone platform & Coffin
  const pedestalGeo = new THREE.BoxGeometry(4.0, 0.75, 5.5);
  const pedestal = new THREE.Mesh(pedestalGeo, Materials.weatheredStone);
  pedestal.position.set(0, 0.375, 0);
  pedestal.receiveShadow = true;
  scene.add(pedestal);

  const coffin = createCoffinModel('gold');
  coffin.group.position.set(0, 0.75, 0);
  scene.add(coffin.group);

  // Central Floating Browser Tab
  const floatingTab = createBrowserTabMesh('Learn Python in 10 Hours');
  floatingTab.position.set(0, 2.55, 0);
  scene.add(floatingTab);

  // Warm Amber Candlelights on Altar
  const candles: THREE.Group[] = [];
  const candlePositions = [
    [-1.5, 0.75, 1.9],
    [1.5, 0.75, 1.9],
    [-1.5, 0.75, -1.9],
    [1.5, 0.75, -1.9],
    [-2.3, 0, 0],
    [2.3, 0, 0],
    [-2.8, 0, 4.0],
    [2.8, 0, 4.0],
  ];
  candlePositions.forEach(([x, y, z]) => {
    const candle = createCandle();
    candle.position.set(x, y, z);
    scene.add(candle);
    candles.push(candle);
  });

  // 2. Key Lighting: Large, soft golden directional spotlight on coffin
  const keySpot = new THREE.SpotLight(0xd6b47c, 6.5, 30, Math.PI / 4, 0.45, 1.2);
  keySpot.position.set(0, 11, 4);
  keySpot.target = coffin.group;
  keySpot.castShadow = true;
  scene.add(keySpot);

  // 3. Cool Ghostlight Rim Light: Separates silhouettes from dark background
  const rimLight = new THREE.DirectionalLight(0x8fa8a3, 2.2);
  rimLight.position.set(0, 6, -14);
  scene.add(rimLight);

  // High window moonlight streaks
  const moonLight = new THREE.DirectionalLight(0x8fa8a3, 1.4);
  moonLight.position.set(-8, 14, 5);
  scene.add(moonLight);

  // Subtle floating dust motes
  const particleGeo = new THREE.BufferGeometry();
  const count = 1000;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    pos[i] = (Math.random() - 0.5) * 22;
    pos[i + 1] = Math.random() * 8.5;
    pos[i + 2] = (Math.random() - 0.5) * 38;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xd6b47c,
    size: 0.038,
    transparent: true,
    opacity: 0.5,
  });
  const dust = new THREE.Points(particleGeo, particleMat);
  scene.add(dust);

  camera.position.set(0, 2.8, 12);
  camera.lookAt(0, 1.8, 0);

  let scrollProgress = 0;
  let targetCamZ = 12;
  let targetCamY = 2.8;
  let doorOpenAngle = 0;

  return {
    setScrollProgress: (p: number) => {
      scrollProgress = p;
    },
    update: (time: number) => {
      // Opening door cinematic
      if (doorOpenAngle < Math.PI * 0.48) {
        doorOpenAngle = Math.min(Math.PI * 0.48, doorOpenAngle + 0.012);
        doorL.rotation.y = -doorOpenAngle;
        doorR.rotation.y = doorOpenAngle;
      }

      // Smooth camera interpolation down the nave
      targetCamZ = 11.5 - scrollProgress * 23;
      targetCamY = 2.8 + Math.sin(scrollProgress * Math.PI) * 1.2;
      camera.position.z += (targetCamZ - camera.position.z) * 0.075;
      camera.position.y += (targetCamY - camera.position.y) * 0.075;
      camera.lookAt(0, 1.6, camera.position.z - 6.5);

      // Floating tab oscillation
      floatingTab.position.y = 2.5 + Math.sin(time * 1.6) * 0.12;
      floatingTab.rotation.y = Math.sin(time * 0.75) * 0.22;

      // Candle flicker
      candles.forEach((c, idx) => {
        const { light, flame } = c.userData;
        if (light && flame) {
          const f = Math.sin(time * 8 + idx * 2.1) * 0.25 + Math.cos(time * 12 + idx) * 0.15;
          light.intensity = 1.8 + f;
          flame.scale.set(1 + f * 0.18, 1 + f * 0.35, 1 + f * 0.18);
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
  scene.fog = new THREE.FogExp2(0x19211e, 0.04);

  // Environmental lighting
  const hemi = new THREE.HemisphereLight(0x8fa8a3, 0x171c1a, 0.95);
  scene.add(hemi);

  const floorGeo = new THREE.CircleGeometry(14, 32);
  const floor = new THREE.Mesh(floorGeo, Materials.blackGreenMarble);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // 4 luxury coffins arranged around a cylindrical carousel
  const coffinTypes = ['cardboard', 'wood', 'gold', 'carbon-fibre'];
  const carouselRadius = 4.4;
  const coffinObjects: CoffinObject[] = [];

  const carouselGroup = new THREE.Group();
  scene.add(carouselGroup);

  coffinTypes.forEach((type, idx) => {
    const c = createCoffinModel(type);
    const angle = (idx / 4) * Math.PI * 2;
    c.group.position.set(Math.sin(angle) * carouselRadius, 0.65, Math.cos(angle) * carouselRadius);
    c.group.rotation.y = angle + Math.PI; // Face outwards
    carouselGroup.add(c.group);
    coffinObjects.push(c);
  });

  // Dedicated museum product spotlight
  const spot = new THREE.SpotLight(0xd6b47c, 6.0, 22, Math.PI / 4, 0.35);
  spot.position.set(0, 9, 4.5);
  spot.castShadow = true;
  scene.add(spot);

  // Ghostlight rim light on the active front model
  const rim = new THREE.DirectionalLight(0x8fa8a3, 1.8);
  rim.position.set(0, 4, -8);
  scene.add(rim);

  camera.position.set(0, 2.3, 5.8);
  camera.lookAt(0, 1.1, 0);

  let selectedIndex = 2; // gold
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
      carouselGroup.rotation.y += (targetRotation - carouselGroup.rotation.y) * 0.12;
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
  scene.fog = new THREE.FogExp2(0x19211e, 0.042);

  const hemi = new THREE.HemisphereLight(0x8fa8a3, 0x171c1a, 0.85);
  scene.add(hemi);

  const floorGeo = new THREE.PlaneGeometry(35, 35);
  const floor = new THREE.Mesh(floorGeo, Materials.blackGreenMarble);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Ceremonial catafalque & Coffin
  const coffin = createCoffinModel('gold');
  coffin.group.position.set(0, 0.55, 0);
  scene.add(coffin.group);

  const tab = createBrowserTabMesh('Departed Companion');
  tab.position.set(0, 2.5, 0);
  scene.add(tab);

  // Candles
  const candles: THREE.Group[] = [];
  [
    [-1.6, 0, 1.6],
    [1.6, 0, 1.6],
    [-1.6, 0, -1.6],
    [1.6, 0, -1.6],
  ].forEach(([x, y, z]) => {
    const c = createCandle();
    c.position.set(x, y, z);
    scene.add(c);
    candles.push(c);
  });

  // Digital Ash Disintegration (3,000 particles)
  const particleCount = 3000;
  const pGeo = new THREE.BufferGeometry();
  const pPositions = new Float32Array(particleCount * 3);
  const pVelocities = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const idx = i * 3;
    pPositions[idx] = (Math.random() - 0.5) * 2.2;
    pPositions[idx + 1] = 2.5 + (Math.random() - 0.5) * 0.65;
    pPositions[idx + 2] = (Math.random() - 0.5) * 0.2;

    pVelocities[idx] = (Math.random() - 0.5) * 0.016;
    pVelocities[idx + 1] = Math.random() * 0.026 + 0.006; // float upward
    pVelocities[idx + 2] = (Math.random() - 0.5) * 0.016;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));

  const pMat = new THREE.PointsMaterial({
    color: 0xd6b47c,
    size: 0.045,
    transparent: true,
    opacity: 0.0,
  });
  const ashParticles = new THREE.Points(pGeo, pMat);
  scene.add(ashParticles);

  // Overhead Key spotlight
  const spot = new THREE.SpotLight(0xd6b47c, 6.5, 24, Math.PI / 4, 0.4);
  spot.position.set(0, 8, 3.5);
  spot.castShadow = true;
  scene.add(spot);

  // Rim back-illumination
  const rim = new THREE.DirectionalLight(0x8fa8a3, 2.0);
  rim.position.set(0, 4, -10);
  scene.add(rim);

  let stage = 0;
  let stageTimer = 0;

  return {
    setParam: (key: string, val: any) => {
      if (key === 'stage') {
        stage = val;
      }
    },
    update: (time: number, delta: number) => {
      stageTimer += delta;

      if (stage === 0) {
        camera.position.set(0, 2.6, 8.5 - stageTimer * 0.5);
        camera.lookAt(0, 1.6, 0);
      } else if (stage === 1) {
        const angle = time * 0.4;
        camera.position.set(Math.sin(angle) * 4.8, 2.7, Math.cos(angle) * 4.8);
        camera.lookAt(0, 2.3, 0);
      } else if (stage === 2) {
        camera.position.set(0, 2.4, 3.4);
        camera.lookAt(0, 2.3, 0);
      } else if (stage === 3) {
        camera.position.set(3.2, 2.9, 3.8);
        camera.lookAt(0, 1.1, 0);
        coffin.openLid(1.0);
        tab.position.y = Math.max(0.85, tab.position.y - 0.014);
      } else if (stage >= 4) {
        camera.position.set(0, 3.1, 4.2);
        camera.lookAt(0, 1.1, 0);

        tab.scale.multiplyScalar(0.985);
        if (tab.scale.x < 0.05) tab.visible = false;

        pMat.opacity = Math.min(1.0, pMat.opacity + 0.035);
        const posArr = pGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < particleCount; i++) {
          const idx = i * 3;
          posArr[idx] += pVelocities[idx];
          posArr[idx + 1] += pVelocities[idx + 1];
          posArr[idx + 2] += pVelocities[idx + 2];
        }
        pGeo.attributes.position.needsUpdate = true;
      }

      candles.forEach((c, idx) => {
        const { light } = c.userData;
        if (light) light.intensity = 1.8 + Math.sin(time * 9 + idx) * 0.3;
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
  // Desaturated green-grey moonlit fog
  scene.fog = new THREE.FogExp2(0x19211e, 0.035);

  const hemi = new THREE.HemisphereLight(0x8fa8a3, 0x171c1a, 0.95);
  scene.add(hemi);

  // Weathered ground terrain
  const groundGeo = new THREE.PlaneGeometry(85, 85, 40, 40);
  const posArr = groundGeo.attributes.position.array as Float32Array;
  for (let i = 2; i < posArr.length; i += 3) {
    posArr[i] = Math.sin(posArr[i - 2] * 0.14) * Math.cos(posArr[i - 1] * 0.14) * 0.65;
  }
  groundGeo.computeVertexNormals();
  groundGeo.rotateX(-Math.PI / 2);
  const ground = new THREE.Mesh(groundGeo, Materials.weatheredStone);
  ground.receiveShadow = true;
  scene.add(ground);

  // Cemetery Gate at front
  const gateArch = createGothicArch(8.5, 9.8, 0.85);
  gateArch.position.set(0, 0, 16);
  scene.add(gateArch);

  // Rows of Gravestones
  const gravePositions: THREE.Vector3[] = [];
  const cols = 5;
  funerals.forEach((f, idx) => {
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const x = (col - (cols - 1) / 2) * 4.4;
    const z = 8 - row * 5.2;

    const grave = createGravestoneMesh(f.title, f.graveId);
    grave.position.set(x, 0, z);
    scene.add(grave);
    gravePositions.push(new THREE.Vector3(x, 1.25, z));

    const candle = createCandle();
    candle.position.set(x + 0.65, 0, z + 0.55);
    scene.add(candle);
  });

  // Distant stone pillars in background
  for (let i = 0; i < 14; i++) {
    const angle = (i / 14) * Math.PI * 2;
    const p = createPillar(13, 0.75);
    p.position.set(Math.sin(angle) * 34, 0, Math.cos(angle) * 34);
    scene.add(p);
  }

  // Moonlit Directional Key
  const moon = new THREE.DirectionalLight(0x8fa8a3, 1.5);
  moon.position.set(12, 28, -16);
  moon.castShadow = true;
  scene.add(moon);

  let targetCamPos = new THREE.Vector3(0, 4.2, 18.5);
  let targetCamLook = new THREE.Vector3(0, 1.6, 5);

  return {
    setParam: (key: string, val: any) => {
      if (key === 'inspectGraveIndex') {
        const target = gravePositions[val];
        if (target) {
          targetCamPos.set(target.x, target.y + 1.2, target.z + 3.4);
          targetCamLook.copy(target);
        }
      } else if (key === 'resetCamera') {
        targetCamPos.set(0, 4.2, 18.5);
        targetCamLook.set(0, 1.6, 5);
      }
    },
    update: () => {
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
  scene.fog = new THREE.FogExp2(isHeaven ? 0x222a27 : 0x241115, 0.038);

  const hemi = new THREE.HemisphereLight(
    isHeaven ? 0xe8e1d0 : 0x733d43,
    isHeaven ? 0x171c1a : 0x110708,
    1.2
  );
  scene.add(hemi);

  // 16 geometric portal rings
  const tunnelRings: THREE.Mesh[] = [];
  for (let z = 10; z >= -42; z -= 3.5) {
    const ringGeo = new THREE.TorusGeometry(isHeaven ? 4.6 : 3.9, 0.16, 8, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: isHeaven ? 0xd6b47c : 0x733d43,
      wireframe: true,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.set(0, 2, z);
    scene.add(ring);
    tunnelRings.push(ring);
  }

  // Floating platforms
  const platGeo = new THREE.CylinderGeometry(5.2, 5.8, 1, 24);
  const platMat = isHeaven ? Materials.agedChampagneGold : Materials.weatheredStone;
  const plat = new THREE.Mesh(platGeo, platMat);
  plat.position.set(0, -0.5, -30);
  scene.add(plat);

  for (let i = 0; i < 5; i++) {
    const title = isHeaven ? 'Assignment Submitted' : 'POPUP: Claim Reward!';
    const tab = createBrowserTabMesh(title);
    tab.position.set((i - 2) * 2.3, 2.5 + (i % 2) * 0.8, -28 + (i % 3) * 2);
    scene.add(tab);
  }

  camera.position.set(0, 2, 8);

  return {
    update: (time: number) => {
      camera.position.z = 8 - ((time * 4) % 36);
      camera.lookAt(0, 2, camera.position.z - 10);

      tunnelRings.forEach((ring, idx) => {
        ring.rotation.z = time * 0.45 + idx * 0.2;
      });
    },
    dispose: () => {
      scene.clear();
    },
  };
}
