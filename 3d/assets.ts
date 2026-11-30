import * as THREE from 'three';

// Procedural Canvas Textures for Realistic PBR Surface Variation
function createNoiseTexture(color1: string, color2: string, size = 512): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = color1;
  ctx.fillRect(0, 0, size, size);

  // Subtle grain noise
  for (let i = 0; i < 25000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const alpha = Math.random() * 0.15;
    ctx.fillStyle = color2;
    ctx.globalAlpha = alpha;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1.0;
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Procedural Veined Marble Texture
function createMarbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#171C1A'; // Midnight Forest base
  ctx.fillRect(0, 0, 512, 512);

  // Ghostlight veining
  ctx.strokeStyle = 'rgba(143, 168, 163, 0.12)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * 512, Math.random() * 512);
    ctx.bezierCurveTo(
      Math.random() * 512, Math.random() * 512,
      Math.random() * 512, Math.random() * 512,
      Math.random() * 512, Math.random() * 512
    );
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

// Procedural Wood Grain Texture
function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#2c1913';
  ctx.fillRect(0, 0, 512, 512);

  // Grain lines
  for (let y = 0; y < 512; y += 4) {
    ctx.fillStyle = Math.random() > 0.5 ? '#23130e' : '#381f18';
    ctx.fillRect(0, y, 512, 3);
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

const stoneTex = createNoiseTexture('#303831', '#171C1A');
const marbleTex = createMarbleTexture();
const woodTex = createWoodTexture();

// Upgraded PBR Materials
export const Materials = {
  blackGreenMarble: new THREE.MeshStandardMaterial({
    map: marbleTex,
    color: 0x1a211e,
    roughness: 0.18,
    metalness: 0.55,
  }),
  weatheredStone: new THREE.MeshStandardMaterial({
    map: stoneTex,
    color: 0x363e37,
    roughness: 0.78,
    metalness: 0.08,
  }),
  agedChampagneGold: new THREE.MeshStandardMaterial({
    color: 0xd6b47c,
    roughness: 0.26,
    metalness: 0.88,
  }),
  brightGold: new THREE.MeshStandardMaterial({
    color: 0xf5d898,
    roughness: 0.18,
    metalness: 0.95,
  }),
  driedBurgundyVelvet: new THREE.MeshStandardMaterial({
    color: 0x733d43,
    roughness: 0.82,
    metalness: 0.1,
  }),
  cardboard: new THREE.MeshStandardMaterial({
    color: 0x8a6e50,
    roughness: 0.88,
    metalness: 0.0,
  }),
  mahogany: new THREE.MeshStandardMaterial({
    map: woodTex,
    color: 0x48241a,
    roughness: 0.32,
    metalness: 0.12,
  }),
  carbonFibre: new THREE.MeshStandardMaterial({
    color: 0x161819,
    roughness: 0.22,
    metalness: 0.85,
  }),
  tabGlass: new THREE.MeshPhysicalMaterial({
    color: 0x242a27,
    roughness: 0.12,
    metalness: 0.25,
    transmission: 0.65,
    transparent: true,
    opacity: 0.92,
    reflectivity: 0.85,
  }),
};

// Procedural Gothic Archway Geometry
export function createGothicArch(width = 4.5, height = 8, depth = 0.7): THREE.Group {
  const group = new THREE.Group();
  const pillarGeo = new THREE.BoxGeometry(depth, height, depth);
  const leftPillar = new THREE.Mesh(pillarGeo, Materials.weatheredStone);
  leftPillar.position.set(-width / 2, height / 2, 0);
  const rightPillar = leftPillar.clone();
  rightPillar.position.set(width / 2, height / 2, 0);
  group.add(leftPillar, rightPillar);

  // Capital trims in Aged Champagne Gold
  const capitalGeo = new THREE.BoxGeometry(depth * 1.35, 0.35, depth * 1.35);
  const leftCap = new THREE.Mesh(capitalGeo, Materials.agedChampagneGold);
  leftCap.position.set(-width / 2, height, 0);
  const rightCap = leftCap.clone();
  rightCap.position.set(width / 2, height, 0);
  group.add(leftCap, rightCap);

  // Pointed arch curves
  const archSegments = 16;
  const archShape = new THREE.BoxGeometry(width + depth, 0.45, depth);
  archShape.translate(0, height + 0.65, 0);
  const archSpan = new THREE.Mesh(archShape, Materials.weatheredStone);
  group.add(archSpan);

  // Keystones in Gold
  const keystoneGeo = new THREE.BoxGeometry(0.5, 0.6, depth * 1.2);
  const keystone = new THREE.Mesh(keystoneGeo, Materials.agedChampagneGold);
  keystone.position.set(0, height + 0.7, 0);
  group.add(keystone);

  return group;
}

// Procedural Fluted Pillar
export function createPillar(height = 10, radius = 0.5): THREE.Group {
  const group = new THREE.Group();
  const shaftGeo = new THREE.CylinderGeometry(radius * 0.85, radius, height, 24);
  const shaft = new THREE.Mesh(shaftGeo, Materials.weatheredStone);
  shaft.position.y = height / 2;
  group.add(shaft);

  // Base and Capital in Aged Champagne Gold trim
  const baseGeo = new THREE.BoxGeometry(radius * 2.8, 0.55, radius * 2.8);
  const base = new THREE.Mesh(baseGeo, Materials.agedChampagneGold);
  base.position.y = 0.28;
  const cap = base.clone();
  cap.position.y = height - 0.28;
  group.add(base, cap);

  return group;
}

// Procedural 3D Browser Tab with interactive click momentum
export function createBrowserTabMesh(title = 'Deceased Tab'): THREE.Group {
  const tabGroup = new THREE.Group();
  tabGroup.name = 'browserTab';

  // Body in Midnight Glass
  const bodyGeo = new THREE.BoxGeometry(2.2, 0.6, 0.08);
  const body = new THREE.Mesh(bodyGeo, Materials.tabGlass);
  tabGroup.add(body);

  // Aged Gold accent top stripe
  const stripeGeo = new THREE.BoxGeometry(2.14, 0.045, 0.09);
  const stripe = new THREE.Mesh(stripeGeo, Materials.agedChampagneGold);
  stripe.position.set(0, 0.26, 0);
  tabGroup.add(stripe);

  // Close cross icon (Cmd + W)
  const crossGroup = new THREE.Group();
  const barGeo = new THREE.BoxGeometry(0.12, 0.025, 0.095);
  const b1 = new THREE.Mesh(barGeo, Materials.brightGold);
  b1.rotation.z = Math.PI / 4;
  const b2 = new THREE.Mesh(barGeo, Materials.brightGold);
  b2.rotation.z = -Math.PI / 4;
  crossGroup.add(b1, b2);
  crossGroup.position.set(0.92, 0.1, 0);
  tabGroup.add(crossGroup);

  // Ghostlight Favicon dot
  const dotGeo = new THREE.SphereGeometry(0.065, 12, 12);
  const dotMat = new THREE.MeshBasicMaterial({ color: 0x8fa8a3 });
  const dot = new THREE.Mesh(dotGeo, dotMat);
  dot.position.set(-0.9, 0.1, 0.05);
  tabGroup.add(dot);

  // Canvas Texture for Tab Title
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(23, 28, 26, 0.95)';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#D6B47C';
    ctx.font = 'bold 36px "Cinzel", serif';
    ctx.fillText(title.slice(0, 24), 70, 75);
    ctx.fillStyle = '#8FA8A3';
    ctx.font = '22px "Inter", sans-serif';
    ctx.fillText('tabituary://eternal-loading', 70, 105);
  }
  const texture = new THREE.CanvasTexture(canvas);
  const labelGeo = new THREE.PlaneGeometry(1.65, 0.42);
  const labelMat = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.set(-0.02, 0.02, 0.046);
  tabGroup.add(labelMesh);

  return tabGroup;
}

// Procedural Luxury Coffin Mesh with separate rotatable lid
export interface CoffinObject {
  group: THREE.Group;
  lid: THREE.Group;
  openLid: (progress: number) => void;
  setMaterial: (id: string) => void;
}

export function createCoffinModel(coffinType = 'gold'): CoffinObject {
  const group = new THREE.Group();
  const getMat = (t: string) => {
    switch (t) {
      case 'wood': return Materials.mahogany;
      case 'carbon-fibre': return Materials.carbonFibre;
      case 'cardboard': return Materials.cardboard;
      case 'gold':
      default: return Materials.agedChampagneGold;
    }
  };

  let activeMat = getMat(coffinType);

  // Tapered hexagonal Casket Base
  const baseShape = new THREE.Shape();
  baseShape.moveTo(-0.65, -1.9);
  baseShape.lineTo(0.65, -1.9);
  baseShape.lineTo(0.95, -0.2);
  baseShape.lineTo(0.75, 1.9);
  baseShape.lineTo(-0.75, 1.9);
  baseShape.lineTo(-0.95, -0.2);
  baseShape.closePath();

  const extrudeSettings = {
    depth: 0.7,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.07,
    bevelThickness: 0.07,
  };

  const baseGeo = new THREE.ExtrudeGeometry(baseShape, extrudeSettings);
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, activeMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Interior Dried Burgundy Velvet Lining
  const interiorGeo = new THREE.BoxGeometry(1.2, 0.45, 3.4);
  const interior = new THREE.Mesh(interiorGeo, Materials.driedBurgundyVelvet);
  interior.position.y = 0.32;
  group.add(interior);

  // Handles (3 on each side) in Aged Gold
  const handleGeo = new THREE.TorusGeometry(0.09, 0.022, 8, 16, Math.PI);
  handleGeo.rotateX(-Math.PI / 2);
  for (let z of [-1.25, 0, 1.25]) {
    const hL = new THREE.Mesh(handleGeo, Materials.agedChampagneGold);
    hL.position.set(0.92, 0.32, z);
    const hR = new THREE.Mesh(handleGeo, Materials.agedChampagneGold);
    hR.position.set(-0.92, 0.32, z);
    hR.rotation.y = Math.PI;
    group.add(hL, hR);
  }

  // Lid pivot group for authentic opening along side hinge
  const lidPivot = new THREE.Group();
  lidPivot.position.set(-0.8, 0.74, 0); // hinge along left edge

  const lidSettings = { ...extrudeSettings, depth: 0.14, bevelThickness: 0.05 };
  const lidGeo = new THREE.ExtrudeGeometry(baseShape, lidSettings);
  lidGeo.rotateX(Math.PI / 2);
  const lidMesh = new THREE.Mesh(lidGeo, activeMat);
  lidMesh.position.set(0.8, 0, 0);
  lidMesh.castShadow = true;
  lidPivot.add(lidMesh);

  // Emblem on lid
  const emblemGeo = new THREE.BoxGeometry(0.22, 0.035, 0.65);
  const emblemMesh = new THREE.Mesh(emblemGeo, Materials.agedChampagneGold);
  emblemMesh.position.set(0.8, 0.09, 0.2);
  const emblemCross = new THREE.BoxGeometry(0.44, 0.035, 0.16);
  const emblemCrossMesh = new THREE.Mesh(emblemCross, Materials.agedChampagneGold);
  emblemCrossMesh.position.set(0.8, 0.09, 0.33);
  lidPivot.add(emblemMesh, emblemCrossMesh);

  group.add(lidPivot);

  const openLid = (t: number) => {
    lidPivot.rotation.z = -Math.min(Math.PI * 0.55, Math.max(0, t * Math.PI * 0.55));
  };

  const setMaterial = (id: string) => {
    const mat = getMat(id);
    baseMesh.material = mat;
    lidMesh.material = mat;
  };

  return { group, lid: lidPivot, openLid, setMaterial };
}

// Procedural Animated Candle with warm amber flame
export function createCandle(): THREE.Group {
  const group = new THREE.Group();
  // Candle wax cylinder
  const waxGeo = new THREE.CylinderGeometry(0.065, 0.07, 0.65, 12);
  const waxMat = new THREE.MeshStandardMaterial({ color: 0xe8e1d0, roughness: 0.55 });
  const wax = new THREE.Mesh(waxGeo, waxMat);
  wax.position.y = 0.325;
  group.add(wax);

  // Wick
  const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.08, 6);
  const wickMat = new THREE.MeshBasicMaterial({ color: 0x171c1a });
  const wick = new THREE.Mesh(wickGeo, wickMat);
  wick.position.y = 0.68;
  group.add(wick);

  // Candle Amber Flame Mesh
  const flameGeo = new THREE.ConeGeometry(0.04, 0.12, 10);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xe7a65d });
  const flame = new THREE.Mesh(flameGeo, flameMat);
  flame.position.y = 0.75;
  group.add(flame);

  // Warm Amber Point Light (Soft intensity)
  const light = new THREE.PointLight(0xe7a65d, 1.8, 4.5, 1.2);
  light.position.y = 0.78;
  group.add(light);

  group.userData = { flame, light, baseIntensity: 1.8 };
  return group;
}

// Procedural Gravestone with engraved epitaph
export function createGravestoneMesh(title: string, graveId: string): THREE.Group {
  const group = new THREE.Group();

  const stoneGeo = new THREE.BoxGeometry(1.3, 1.9, 0.38);
  const stone = new THREE.Mesh(stoneGeo, Materials.weatheredStone);
  stone.position.y = 0.95;
  stone.castShadow = true;
  stone.receiveShadow = true;
  group.add(stone);

  // Arched top
  const topGeo = new THREE.CylinderGeometry(0.65, 0.65, 0.38, 16, 1, false, 0, Math.PI);
  topGeo.rotateZ(Math.PI / 2);
  topGeo.rotateX(Math.PI / 2);
  const topMesh = new THREE.Mesh(topGeo, Materials.weatheredStone);
  topMesh.position.y = 1.9;
  group.add(topMesh);

  // Canvas engraving for name and grave ID
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#303831'; // Weathered stone base
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#D6B47C';
    ctx.font = 'bold 30px "Cinzel", serif';
    ctx.textAlign = 'center';
    ctx.fillText('IN SACRED MEMORY OF', 256, 110);
    ctx.fillStyle = '#E8E1D0';
    ctx.font = 'bold 36px "Cinzel", serif';
    ctx.fillText(title.slice(0, 20), 256, 180);
    ctx.fillStyle = '#8FA8A3';
    ctx.font = '22px "Inter", sans-serif';
    ctx.fillText('May Its Cache Rest in Repose', 256, 260);
    ctx.fillStyle = '#D6B47C';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(graveId, 256, 370);
  }
  const tex = new THREE.CanvasTexture(canvas);
  const epitaphGeo = new THREE.PlaneGeometry(1.05, 1.25);
  const epitaphMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
  const epitaph = new THREE.Mesh(epitaphGeo, epitaphMat);
  epitaph.position.set(0, 1.05, 0.2);
  group.add(epitaph);

  return group;
}
