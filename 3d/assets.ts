import * as THREE from 'three';

// Shared Materials & Shaders for Gothic Luxury Atmosphere
export const Materials = {
  blackMarble: new THREE.MeshStandardMaterial({
    color: 0x070707,
    roughness: 0.15,
    metalness: 0.65,
  }),
  gothicStone: new THREE.MeshStandardMaterial({
    color: 0x22201d,
    roughness: 0.85,
    metalness: 0.05,
  }),
  antiqueGold: new THREE.MeshStandardMaterial({
    color: 0xc9a66b,
    roughness: 0.28,
    metalness: 0.88,
  }),
  brightGold: new THREE.MeshStandardMaterial({
    color: 0xf3d692,
    roughness: 0.2,
    metalness: 0.95,
  }),
  burgundyVelvet: new THREE.MeshStandardMaterial({
    color: 0x3d0b13,
    roughness: 0.8,
    metalness: 0.1,
  }),
  cardboard: new THREE.MeshStandardMaterial({
    color: 0x8a6441,
    roughness: 0.9,
    metalness: 0.0,
  }),
  mahogany: new THREE.MeshStandardMaterial({
    color: 0x38190d,
    roughness: 0.35,
    metalness: 0.1,
  }),
  carbonFibre: new THREE.MeshStandardMaterial({
    color: 0x141416,
    roughness: 0.25,
    metalness: 0.85,
  }),
  tabGlass: new THREE.MeshPhysicalMaterial({
    color: 0x1f1f22,
    roughness: 0.15,
    metalness: 0.2,
    transmission: 0.6,
    transparent: true,
    opacity: 0.9,
    reflectivity: 0.8,
  }),
};

// Procedural Gothic Archway Geometry
export function createGothicArch(width = 4, height = 7, depth = 0.6): THREE.Group {
  const group = new THREE.Group();
  const pillarGeo = new THREE.BoxGeometry(depth, height, depth);
  const leftPillar = new THREE.Mesh(pillarGeo, Materials.gothicStone);
  leftPillar.position.set(-width / 2, height / 2, 0);
  const rightPillar = leftPillar.clone();
  rightPillar.position.set(width / 2, height / 2, 0);
  group.add(leftPillar, rightPillar);

  // Capital trims
  const capitalGeo = new THREE.BoxGeometry(depth * 1.3, 0.3, depth * 1.3);
  const leftCap = new THREE.Mesh(capitalGeo, Materials.antiqueGold);
  leftCap.position.set(-width / 2, height, 0);
  const rightCap = leftCap.clone();
  rightCap.position.set(width / 2, height, 0);
  group.add(leftCap, rightCap);

  // Pointed arch curves
  const archSegments = 16;
  const archRadius = width * 0.72;
  const leftArchPoints: THREE.Vector3[] = [];
  for (let i = 0; i <= archSegments; i++) {
    const theta = (i / archSegments) * (Math.PI / 3);
    const x = -width / 2 + Math.cos(theta) * (width * 0.5);
    const y = height + Math.sin(theta) * (height * 0.35);
    leftArchPoints.push(new THREE.Vector3(x, y, 0));
  }
  const archShape = new THREE.BoxGeometry(width + depth, 0.4, depth);
  archShape.translate(0, height + 0.6, 0);
  const archSpan = new THREE.Mesh(archShape, Materials.gothicStone);
  group.add(archSpan);

  return group;
}

// Procedural Fluted Pillar
export function createPillar(height = 9, radius = 0.45): THREE.Group {
  const group = new THREE.Group();
  const shaftGeo = new THREE.CylinderGeometry(radius * 0.85, radius, height, 20);
  const shaft = new THREE.Mesh(shaftGeo, Materials.gothicStone);
  shaft.position.y = height / 2;
  group.add(shaft);

  // Base and Capital in Antique Gold trim
  const baseGeo = new THREE.BoxGeometry(radius * 2.8, 0.5, radius * 2.8);
  const base = new THREE.Mesh(baseGeo, Materials.antiqueGold);
  base.position.y = 0.25;
  const cap = base.clone();
  cap.position.y = height - 0.25;
  group.add(base, cap);

  return group;
}

// Procedural 3D Browser Tab with interactive click momentum
export function createBrowserTabMesh(title = 'Deceased Tab'): THREE.Group {
  const tabGroup = new THREE.Group();
  tabGroup.name = 'browserTab';

  // Body
  const bodyGeo = new THREE.BoxGeometry(2.0, 0.55, 0.08);
  const body = new THREE.Mesh(bodyGeo, Materials.tabGlass);
  tabGroup.add(body);

  // Gold accent top stripe
  const stripeGeo = new THREE.BoxGeometry(1.92, 0.04, 0.09);
  const stripe = new THREE.Mesh(stripeGeo, Materials.antiqueGold);
  stripe.position.set(0, 0.24, 0);
  tabGroup.add(stripe);

  // Close cross icon (Cmd + W)
  const crossGroup = new THREE.Group();
  const barGeo = new THREE.BoxGeometry(0.12, 0.025, 0.095);
  const b1 = new THREE.Mesh(barGeo, Materials.brightGold);
  b1.rotation.z = Math.PI / 4;
  const b2 = new THREE.Mesh(barGeo, Materials.brightGold);
  b2.rotation.z = -Math.PI / 4;
  crossGroup.add(b1, b2);
  crossGroup.position.set(0.82, 0.08, 0);
  tabGroup.add(crossGroup);

  // Favicon dot
  const dotGeo = new THREE.SphereGeometry(0.06, 12, 12);
  const dot = new THREE.Mesh(dotGeo, Materials.antiqueGold);
  dot.position.set(-0.8, 0.08, 0.05);
  tabGroup.add(dot);

  // Dynamic Canvas Texture for Tab Title
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = 'rgba(20, 20, 24, 0.95)';
    ctx.fillRect(0, 0, 512, 128);
    ctx.fillStyle = '#C9A66B';
    ctx.font = 'bold 36px "Cinzel", Georgia, serif';
    ctx.fillText(title.slice(0, 24), 70, 75);
    ctx.fillStyle = '#858078';
    ctx.font = '22px "Inter", sans-serif';
    ctx.fillText('tabituary://eternal-cache', 70, 105);
  }
  const texture = new THREE.CanvasTexture(canvas);
  const labelGeo = new THREE.PlaneGeometry(1.5, 0.38);
  const labelMat = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.set(-0.05, 0.02, 0.045);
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
      default: return Materials.antiqueGold;
    }
  };

  let activeMat = getMat(coffinType);

  // Main Casket Base (tapered hex/coffin shape)
  const baseShape = new THREE.Shape();
  baseShape.moveTo(-0.6, -1.8);
  baseShape.lineTo(0.6, -1.8);
  baseShape.lineTo(0.9, -0.2);
  baseShape.lineTo(0.7, 1.8);
  baseShape.lineTo(-0.7, 1.8);
  baseShape.lineTo(-0.9, -0.2);
  baseShape.closePath();

  const extrudeSettings = {
    depth: 0.65,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.06,
    bevelThickness: 0.06,
  };

  const baseGeo = new THREE.ExtrudeGeometry(baseShape, extrudeSettings);
  baseGeo.rotateX(Math.PI / 2);
  const baseMesh = new THREE.Mesh(baseGeo, activeMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // Interior Velvet Lining
  const interiorGeo = new THREE.BoxGeometry(1.1, 0.4, 3.2);
  const interior = new THREE.Mesh(interiorGeo, Materials.burgundyVelvet);
  interior.position.y = 0.3;
  group.add(interior);

  // Handles (3 on each side)
  const handleGeo = new THREE.TorusGeometry(0.08, 0.02, 8, 16, Math.PI);
  handleGeo.rotateX(-Math.PI / 2);
  for (let z of [-1.2, 0, 1.2]) {
    const hL = new THREE.Mesh(handleGeo, Materials.brightGold);
    hL.position.set(0.85, 0.3, z);
    const hR = new THREE.Mesh(handleGeo, Materials.brightGold);
    hR.position.set(-0.85, 0.3, z);
    hR.rotation.y = Math.PI;
    group.add(hL, hR);
  }

  // Lid pivot group for authentic opening along side hinge
  const lidPivot = new THREE.Group();
  lidPivot.position.set(-0.75, 0.68, 0); // hinge along left edge

  const lidSettings = { ...extrudeSettings, depth: 0.12, bevelThickness: 0.04 };
  const lidGeo = new THREE.ExtrudeGeometry(baseShape, lidSettings);
  lidGeo.rotateX(Math.PI / 2);
  const lidMesh = new THREE.Mesh(lidGeo, activeMat);
  lidMesh.position.set(0.75, 0, 0); // relative to pivot
  lidMesh.castShadow = true;
  lidPivot.add(lidMesh);

  // Gold crucifix / tab cross emblem on lid
  const emblemGeo = new THREE.BoxGeometry(0.2, 0.03, 0.6);
  const emblemMesh = new THREE.Mesh(emblemGeo, Materials.brightGold);
  emblemMesh.position.set(0.75, 0.08, 0.2);
  const emblemCross = new THREE.BoxGeometry(0.4, 0.03, 0.15);
  const emblemCrossMesh = new THREE.Mesh(emblemCross, Materials.brightGold);
  emblemCrossMesh.position.set(0.75, 0.08, 0.32);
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

// Procedural Animated Candle with flickering flame
export function createCandle(): THREE.Group {
  const group = new THREE.Group();
  // Candle wax cylinder
  const waxGeo = new THREE.CylinderGeometry(0.06, 0.065, 0.6, 12);
  const waxMat = new THREE.MeshStandardMaterial({ color: 0xeadcc5, roughness: 0.6 });
  const wax = new THREE.Mesh(waxGeo, waxMat);
  wax.position.y = 0.3;
  group.add(wax);

  // Wick
  const wickGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.08, 6);
  const wickMat = new THREE.MeshBasicMaterial({ color: 0x111111 });
  const wick = new THREE.Mesh(wickGeo, wickMat);
  wick.position.y = 0.63;
  group.add(wick);

  // Teardrop Flame Mesh with emissive glow
  const flameGeo = new THREE.ConeGeometry(0.035, 0.1, 10);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffaa22 });
  const flame = new THREE.Mesh(flameGeo, flameMat);
  flame.position.y = 0.7;
  group.add(flame);

  // Pointlight for warm flicker
  const light = new THREE.PointLight(0xff9922, 1.2, 3.5);
  light.position.y = 0.72;
  group.add(light);

  group.userData = { flame, light, baseIntensity: 1.2 };
  return group;
}

// Procedural Gravestone with engraved epitaph
export function createGravestoneMesh(title: string, graveId: string): THREE.Group {
  const group = new THREE.Group();

  const stoneGeo = new THREE.BoxGeometry(1.2, 1.8, 0.35);
  const stone = new THREE.Mesh(stoneGeo, Materials.gothicStone);
  stone.position.y = 0.9;
  stone.castShadow = true;
  stone.receiveShadow = true;
  group.add(stone);

  // Arched top
  const topGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.35, 16, 1, false, 0, Math.PI);
  topGeo.rotateZ(Math.PI / 2);
  topGeo.rotateX(Math.PI / 2);
  const topMesh = new THREE.Mesh(topGeo, Materials.gothicStone);
  topMesh.position.y = 1.8;
  group.add(topMesh);

  // Canvas engraving for name and grave ID
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#22201d';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#C9A66B';
    ctx.font = 'bold 32px "Cinzel", serif';
    ctx.textAlign = 'center';
    ctx.fillText('HERE RESTS', 256, 120);
    ctx.fillStyle = '#F5F0E6';
    ctx.font = 'bold 36px "Cinzel", serif';
    ctx.fillText(title.slice(0, 20), 256, 180);
    ctx.fillStyle = '#858078';
    ctx.font = '22px "Inter", sans-serif';
    ctx.fillText('Closed in Silent Duty', 256, 250);
    ctx.fillStyle = '#C9A66B';
    ctx.font = 'bold 24px monospace';
    ctx.fillText(graveId, 256, 360);
  }
  const tex = new THREE.CanvasTexture(canvas);
  const epitaphGeo = new THREE.PlaneGeometry(1.0, 1.2);
  const epitaphMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 });
  const epitaph = new THREE.Mesh(epitaphGeo, epitaphMat);
  epitaph.position.set(0, 1.0, 0.18);
  group.add(epitaph);

  return group;
}
