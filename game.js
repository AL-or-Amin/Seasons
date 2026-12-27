// ==========================================
// 0. LOADER LIBRARY OTOMATIS (ANTI-POTONG & SIAP VERCEL)
// ==========================================
function loadScript(url) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = url;
    s.onload = resolve;
    s.onerror = () => reject(new Error("Gagal memuat: " + url));
    document.head.appendChild(s);
  });
}

let db = null;

async function bootstrapEngine() {
  if (db) return;
  const btn = document.getElementById('btn-enter-game');
  const statusEl = document.getElementById('auth-status');
  btn.disabled = true;

  try {
    const threeUrl = ['https://', 'cdnjs.', 'cloudflare.com', '/ajax/libs/three.js/r128/three.min.js'].join('');
    const fbAppUrl = ['https://', 'www.', 'gstatic.com', '/firebasejs/10.8.0/firebase-app-compat.js'].join('');
    const fbFsUrl  = ['https://', 'www.', 'gstatic.com', '/firebasejs/10.8.0/firebase-firestore-compat.js'].join('');

    await loadScript(threeUrl);
    await loadScript(fbAppUrl);
    await loadScript(fbFsUrl);

    const firebaseConfig = {
      apiKey: "AIzaSyB4nWTklfRsLzZd4FPS1C2Xe-v6sVYs0Eo",
      authDomain: "firebaseapp.com",
      projectId: "seasons-11979",
      storageBucket: "seasons-11979.firebasestorage.app",
      messagingSenderId: "90726719073",
      appId: "1:90726719073:web:60391f4eb10f8608e11420",
      measurementId: "G-L42BGZ4JE7"
    };

    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();

    btn.disabled = false;
    btn.innerText = "AKTIFKAN UNIT & MASUK DUNIA";
    statusEl.style.color = "#4ade80";
    statusEl.innerText = "● Server Pabrik & 3D Engine Siap!";
  } catch (err) {
    statusEl.style.color = "#f87171";
    statusEl.innerText = "Error jaringan: " + err.message;
  }
}

bootstrapEngine();

// ==========================================
// 1. WEB AUDIO SOUND ENGINE (LASER, GACHA, REWARD, SKILL)
// ==========================================
const SoundFX = {
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  playTone(freq, type, duration, vol = 0.15, slideFreq = null) {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      if (slideFreq) osc.frequency.exponentialRampToValueAtTime(slideFreq, this.ctx.currentTime + duration);
      gain.gain.setValueAtTime(vol, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {}
  },
  attack() { this.playTone(720, 'sawtooth', 0.14, 0.12, 160); },
  gachaRoll() {
    [320, 440, 560, 680].forEach((f, i) => setTimeout(() => this.playTone(f, 'triangle', 0.09, 0.12), i * 65));
  },
  gachaWinRare() {
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.playTone(f, 'sine', 0.25, 0.18), i * 110));
  },
  reward() {
    this.playTone(880, 'sine', 0.1, 0.14);
    setTimeout(() => this.playTone(1320, 'sine', 0.22, 0.16), 90);
  },
  skill() { this.playTone(180, 'square', 0.35, 0.2, 40); }
};

window.addEventListener('pointerdown', () => SoundFX.init(), { once: true });

// ==========================================
// 2. KATALOG BOTS, SKINS & STATE PLAYER
// ==========================================
const BOT_CATALOG = [
  { id: 'b1', name: 'Scout MkI', rarity: 'Common', dmg: 15, hp: 100, color: 0x9ca3af, icon: '🤖' },
  { id: 'b2', name: 'Plasma Squirrel', rarity: 'Rare', dmg: 45, hp: 250, color: 0x3b82f6, icon: '🦊' },
  { id: 'b3', name: 'Warthog MkII', rarity: 'Rare', dmg: 70, hp: 320, color: 0x2563eb, icon: '🐗' },
  { id: 'b4', name: 'Cyclone Bear', rarity: 'Epic', dmg: 180, hp: 800, color: 0xa855f7, icon: '🐻' },
  { id: 'b5', name: 'The Annihilator', rarity: 'Epic', dmg: 260, hp: 1100, color: 0x9333ea, icon: '🦾' },
  { id: 'b6', name: 'The Dragon', rarity: 'Legendary', dmg: 750, hp: 3500, color: 0xf59e0b, icon: '🐲' },
  { id: 'b7', name: 'War Machine', rarity: 'Legendary', dmg: 1100, hp: 4800, color: 0xd97706, icon: '🛸' },
  { id: 'b8', name: 'A4M1 Phoenix', rarity: 'Mythic', dmg: 3800, hp: 15000, color: 0x22d3ee, icon: '🦅' },
  { id: 'b9', name: 'A4M2 Hera', rarity: 'Mythic', dmg: 6500, hp: 28000, color: 0x06b6d4, icon: '👑' }
];

const PLAYER_SKINS = [
  { id: 'cyan', name: 'Cyber Cadet', body: 0x00f0ff, head: 0xe0f2fe, visor: 0x0284c7, icon: '🤖' },
  { id: 'crimson', name: 'Crimson Striker', body: 0xef4444, head: 0x1e293b, visor: 0xfacc15, icon: '👹' },
  { id: 'gold', name: 'Solar Paladin', body: 0xf59e0b, head: 0xfef08a, visor: 0xffffff, icon: '👑' },
  { id: 'shadow', name: 'Void Assassin', body: 0x334155, head: 0x0f172a, visor: 0xa855f7, icon: '🥷' },
  { id: 'emerald', name: 'Bio Vanguard', body: 0x10b981, head: 0xd1fae5, visor: 0x047857, icon: '🦖' }
];

let playerData = {
  username: '',
  displayName: '',
  password: '',
  skin: 'cyan',
  coins: 200,
  diamonds: 50,
  zone: 'world1',
  unlockedZones: ['world1'],
  inventory: [{ uid: 'init_1', ...BOT_CATALOG[0], equipped: true }],
  storyStep: 0,
  storyProgress: 0
};

const STORY_QUESTS = [
  { title: "Story 1: Kebangkitan Unit", desc: "Klik & hancurkan 3 musuh di Lost Valley", target: 3, rewardCoins: 300, rewardDiamonds: 15 },
  { title: "Story 2: Ekspansi Pasukan", desc: "Buka 2 Capsule di Vending Machine", target: 2, rewardCoins: 800, rewardDiamonds: 30 },
  { title: "Story 3: Penghancur Boss", desc: "Kalahkan Boss Titan Mech", target: 1, rewardCoins: 3000, rewardDiamonds: 100 }
];

// ==========================================
// 3. LOGIN / REGISTER FIRESTORE
// ==========================================
document.getElementById('btn-enter-game').addEventListener('click', async () => {
  const uname = document.getElementById('auth-username').value.trim();
  const pwd = document.getElementById('auth-password').value.trim();
  const statusEl = document.getElementById('auth-status');
  const btn = document.getElementById('btn-enter-game');

  if (!uname || !pwd) {
    statusEl.style.color = "#f87171";
    statusEl.innerText = "Nama dan Password wajib diisi!";
    return;
  }

  btn.disabled = true;
  btn.innerText = "MENGHUBUNGKAN...";

  try {
    const playerRef = db.collection("players").doc(uname.toLowerCase());
    const snap = await playerRef.get();

    if (snap.exists) {
      const data = snap.data();
      if (data.password !== pwd) {
        btn.disabled = false;
        btn.innerText = "AKTIFKAN UNIT & MASUK DUNIA";
        statusEl.style.color = "#f87171";
        statusEl.innerText = "Password salah! Hubungi Admin jika lupa.";
        return;
      }
      playerData = { ...playerData, ...data };
      if (!playerData.displayName) playerData.displayName = playerData.username;
      if (!playerData.skin) playerData.skin = 'cyan';
    } else {
      playerData.username = uname;
      playerData.displayName = uname;
      playerData.password = pwd;
      playerData.createdAt = new Date().toISOString();
      await playerRef.set(playerData);
    }

    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('hud').style.display = 'block';
    init3DWorld();
    updateHUD();
    startGlobalTradeInviteWatcher();
  } catch (err) {
    btn.disabled = false;
    btn.innerText = "AKTIFKAN UNIT & MASUK DUNIA";
    statusEl.style.color = "#f87171";
    statusEl.innerText = "Error Firestore: " + err.message;
  }
});

async function savePlayerProgress() {
  if (!playerData.username || !db) return;
  try {
    await db.collection("players").doc(playerData.username.toLowerCase()).update({
      displayName: playerData.displayName || playerData.username,
      skin: playerData.skin || 'cyan',
      coins: playerData.coins,
      diamonds: playerData.diamonds,
      zone: playerData.zone,
      unlockedZones: playerData.unlockedZones,
      inventory: playerData.inventory,
      storyStep: playerData.storyStep,
      storyProgress: playerData.storyProgress,
      lastOnline: firebase.firestore.FieldValue.serverTimestamp()
    });
  } catch (e) {}
}

// ==========================================
// 4. MODEL 3D LOW POLY (KARAKTER, HOVERBIKE, BOTS, BOSS)
// ==========================================
function buildHumanoidLowPolyMesh(skinId) {
  const skin = PLAYER_SKINS.find(s => s.id === skinId) || PLAYER_SKINS[0];
  const group = new THREE.Group();

  const matBody = new THREE.MeshStandardMaterial({ color: skin.body, flatShading: true });
  const matHead = new THREE.MeshStandardMaterial({ color: skin.head, flatShading: true });
  const matVisor = new THREE.MeshBasicMaterial({ color: skin.visor });
  const matLimb = new THREE.MeshStandardMaterial({ color: 0x1e293b, flatShading: true });

  const torso = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.05, 0.65), matBody);
  torso.position.y = 0.2;

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.7, 0.75), matHead);
  head.position.y = 1.12;
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.22, 0.15), matVisor);
  visor.position.set(0, 1.15, 0.35);

  const armL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.85, 0.3), matLimb);
  armL.position.set(-0.7, 0.2, 0);
  const armR = armL.clone();
  armR.position.x = 0.7;

  const legL = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.7, 0.35), matLimb);
  legL.position.set(-0.26, -0.65, 0);
  const legR = legL.clone();
  legR.position.x = 0.26;

  group.add(torso, head, visor, armL, armR, legL, legR);
  return group;
}

function buildLowPolyHoverbikeMount() {
  const bike = new THREE.Group();
  const matChassis = new THREE.MeshStandardMaterial({ color: 0xf59e0b, flatShading: true });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x0f172a, flatShading: true });
  const matNeon = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.45, 2.7), matChassis);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.1, 4), matChassis);
  nose.rotation.x = Math.PI / 2;
  nose.position.set(0, 0, 1.7);

  const handle = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.15, 0.2), matDark);
  handle.position.set(0, 0.45, 0.7);

  const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.15, 1.2), matDark);
  wingL.position.set(-0.75, -0.05, -0.2);
  const wingR = wingL.clone();
  wingR.position.x = 0.75;

  const thrusterL = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.5, 6), matNeon);
  thrusterL.rotation.x = Math.PI / 2;
  thrusterL.position.set(-0.3, 0, -1.45);
  const thrusterR = thrusterL.clone();
  thrusterR.position.x = 0.3;

  bike.add(body, nose, handle, wingL, wingR, thrusterL, thrusterR);
  return bike;
}

function buildCustomBot3DModel(bot) {
  const group = new THREE.Group();
  const matMain = new THREE.MeshStandardMaterial({ color: bot.color, flatShading: true });
  const matDark = new THREE.MeshStandardMaterial({ color: 0x1e293b, flatShading: true });
  const matGlow = new THREE.MeshBasicMaterial({ color: 0xffffff });

  switch (bot.id) {
    case 'b1': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 0.9), matMain);
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.2, 0.2), matGlow);
      eye.position.set(0, 0.05, 0.42);
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 5), matDark);
      ant.position.set(0, 0.5, 0);
      group.add(body, eye, ant);
      break;
    }
    case 'b2': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.9), matMain);
      const earL = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 4), matMain); earL.position.set(-0.25, 0.55, 0.2);
      const earR = earL.clone(); earR.position.x = 0.25;
      const tail = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55), new THREE.MeshStandardMaterial({ color: 0x60a5fa, flatShading: true }));
      tail.position.set(0, 0.35, -0.65);
      group.add(body, earL, earR, tail);
      break;
    }
    case 'b3': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 1.3), matMain);
      const tuskL = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 4), matGlow);
      tuskL.rotation.x = Math.PI / 2; tuskL.position.set(-0.35, -0.1, 0.8);
      const tuskR = tuskL.clone(); tuskR.position.x = 0.35;
      group.add(body, tuskL, tuskR);
      break;
    }
    case 'b4': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.1, 1.1), matMain);
      const earL = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.2), matDark); earL.position.set(-0.4, 0.65, 0.2);
      const earR = earL.clone(); earR.position.x = 0.4;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.06, 6, 16), new THREE.MeshBasicMaterial({ color: 0xd8b4fe }));
      ring.rotation.x = Math.PI / 2;
      group.add(body, earL, earR, ring);
      group.userData.spinPart = ring;
      break;
    }
    case 'b5': {
      const body = new THREE.Mesh(new THREE.OctahedronGeometry(0.75), matMain);
      const canL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.2, 6), matDark);
      canL.rotation.x = Math.PI / 2; canL.position.set(-0.65, 0, 0.3);
      const canR = canL.clone(); canR.position.x = 0.65;
      group.add(body, canL, canR);
      break;
    }
    case 'b6': {
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.6, 5), matMain);
      body.rotation.x = Math.PI / 2;
      const wingGeo = new THREE.BoxGeometry(1.4, 0.1, 0.7);
      const wingL = new THREE.Mesh(wingGeo, new THREE.MeshStandardMaterial({ color: 0xfde047, flatShading: true }));
      wingL.position.set(-0.9, 0.2, 0);
      const wingR = wingL.clone(); wingR.position.x = 0.9;
      group.add(body, wingL, wingR);
      group.userData.flapWings = [wingL, wingR];
      break;
    }
    case 'b7': {
      const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.6, 6), matMain);
      const turret = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.9), matDark);
      turret.position.y = 0.45;
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.3, 6), matGlow);
      barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.45, 0.7);
      group.add(hull, turret, barrel);
      break;
    }
    case 'b8': {
      const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.7), matMain);
      const wingGeo = new THREE.ConeGeometry(0.7, 1.8, 4);
      const wL = new THREE.Mesh(wingGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      wL.rotation.z = Math.PI / 2; wL.position.set(-1.1, 0.1, 0);
      const wR = wL.clone(); wR.rotation.z = -Math.PI / 2; wR.position.x = 1.1;
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.07, 6, 16), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      halo.position.y = 0.8;
      group.add(core, wL, wR, halo);
      group.userData.flapWings = [wL, wR];
      group.userData.spinPart = halo;
      break;
    }
    case 'b9': {
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 0), matMain);
      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.6, 5), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
      crown.position.y = 0.95;
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 6, 20), new THREE.MeshBasicMaterial({ color: 0x00f0ff }));
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.05, 6, 20), new THREE.MeshBasicMaterial({ color: 0xf43f5e }));
      ring2.rotation.x = Math.PI / 3;
      group.add(core, crown, ring1, ring2);
      group.userData.spinPart = ring1;
      group.userData.spinPart2 = ring2;
      break;
    }
    default: {
      group.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.65), matMain));
    }
  }
  group.userData.botInfo = bot;
  return group;
}

// ==========================================
// 5. ENGINE 3D UTAMA (WORLDS & SPACE PLAZA)
// ==========================================
let scene, camera, renderer, playerMesh, mountMesh;
let companionMeshes = [];
let enemies = [];
let vendingMachines = [];
let otherPlayersMeshes = {};
let otherPlayerCompanions = {};
let isMounted = false;
let skillCooldown = false;
let unsubPlazaPlayers = null;

let camAngleY = 0;
let camAngleX = 0.45;
let camZoom = 16;
let mouseIsDown = false;
let dragStart = { x: 0, y: 0 };
let lastMouse = { x: 0, y: 0 };

const moveInput = { x: 0, z: 0 };
const keys = {};

let activeCombatTarget = null;
let lastBotAttackTick = 0;
let activeLasers = [];
let combatVfxParticles = [];
let auraParticles = [];
let mountSkillVfxList = [];

function init3DWorld() {
  const canvas = document.getElementById('game-canvas');
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);

  scene.add(new THREE.AmbientLight(0xffffff, 0.78));
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.95);
  dirLight.position.set(30, 50, 30);
  scene.add(dirLight);

  playerMesh = buildHumanoidLowPolyMesh(playerData.skin || 'cyan');
  playerMesh.position.set(0, 0.95, 28);
  scene.add(playerMesh);

  mountMesh = buildLowPolyHoverbikeMount();
  mountMesh.position.set(0, -0.75, 0);
  mountMesh.visible = false;
  playerMesh.add(mountMesh);

  loadZoneEnvironment(playerData.zone);
  spawnEquippedCompanions();
  setupAllControls();
  animate();
}

function rebuildPlayerCharacterMesh(targetGroup, skinId) {
  if (!targetGroup) return;
  const toRemove = [];
  targetGroup.children.forEach(c => { if (c !== mountMesh && c.name !== 'player-nametag') toRemove.push(c); });
  toRemove.forEach(c => targetGroup.remove(c));
  targetGroup.add(buildHumanoidLowPolyMesh(skinId));
}

function loadZoneEnvironment(zone) {
  enemies.forEach(e => scene.remove(e.mesh));
  enemies = [];
  vendingMachines = [];
  activeCombatTarget = null;
  document.getElementById('target-hud').style.display = 'none';

  const oldEnv = scene.getObjectByName('env-group');
  if (oldEnv) scene.remove(oldEnv);

  const envGroup = new THREE.Group();
  envGroup.name = 'env-group';

  if (zone === 'plaza') {
    scene.background = new THREE.Color(0x020308);
    document.getElementById('hud-zone').innerText = "🚀 Space Trading Plaza (Multiplayer)";

    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(60, 1, 60),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, flatShading: true })
    );
    floor.position.y = -0.5;
    envGroup.add(floor);

    const glassWall = new THREE.Mesh(
      new THREE.BoxGeometry(60, 15, 0.4),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 })
    );
    glassWall.position.set(0, 7.5, -30);
    envGroup.add(glassWall);

    const starGeo = new THREE.BufferGeometry();
    const starVerts = [];
    for (let i = 0; i < 600; i++) {
      starVerts.push((Math.random() - 0.5) * 300, (Math.random() - 0.2) * 150, -35 - Math.random() * 150);
    }
    starGeo.setAttribute('position', new THREE.Float32BufferAttribute(starVerts, 3));
    envGroup.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.8 })));

    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(18, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0x6366f1, emissive: 0x1e1b4b })
    );
    planet.position.set(25, 18, -95);
    envGroup.add(planet);

    scene.add(envGroup);
    playerMesh.position.set(0, isMounted ? 1.4 : 0.95, 12);
    startPlazaMultiplayerSync();
    return;
  }

  stopPlazaMultiplayerSync();
  const zoneCfg = {
    world1: {
      name: "Lost Valley (World 1)", bg: 0x38bdf8, ground: 0x4ade80, wall: 0xd97706,
      enemyHp: 120, bossHp: 1800, reward: 45,
      vend1: { name: "Basic Capsule", type: "starter", cost: 100, color: 0x3b82f6 },
      vend2: { name: "Galactic Capsule", type: "galactic", cost: 50, color: 0xec4899 }
    },
    world2: {
      name: "Frozen Cyber (World 2)", bg: 0x0f172a, ground: 0x7dd3fc, wall: 0x1e3a8a,
      enemyHp: 900, bossHp: 9500, reward: 260,
      vend1: { name: "Frost Capsule", type: "starter", cost: 400, color: 0x06b6d4 },
      vend2: { name: "Galactic Capsule", type: "galactic", cost: 50, color: 0xa855f7 }
    },
    world3: {
      name: "Searing Basin (World 3)", bg: 0x450a0a, ground: 0xf87171, wall: 0x7f1d1d,
      enemyHp: 5000, bossHp: 55000, reward: 1500,
      vend1: { name: "Magma Capsule", type: "starter", cost: 2000, color: 0xf97316 },
      vend2: { name: "Galactic Capsule", type: "galactic", cost: 50, color: 0xef4444 }
    }
  }[zone] || {
    name: "Lost Valley (World 1)", bg: 0x38bdf8, ground: 0x4ade80, wall: 0xd97706,
    enemyHp: 120, bossHp: 1800, reward: 45,
    vend1: { name: "Basic Capsule", type: "starter", cost: 100, color: 0x3b82f6 },
    vend2: { name: "Galactic Capsule", type: "galactic", cost: 50, color: 0xec4899 }
  };

  scene.background = new THREE.Color(zoneCfg.bg);
  document.getElementById('hud-zone').innerText = zoneCfg.name;

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(260, 260),
    new THREE.MeshStandardMaterial({ color: zoneCfg.ground, flatShading: true })
  );
  floor.rotation.x = -Math.PI / 2;
  envGroup.add(floor);

  [[0, -125, 260, 25, 10], [0, 125, 260, 25, 10], [-125, 0, 10, 25, 260], [125, 0, 10, 25, 260]].forEach(([x, z, w, h, d]) => {
    const cliff = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: zoneCfg.wall, flatShading: true })
    );
    cliff.position.set(x, h / 2, z);
    envGroup.add(cliff);
  });

  for (let i = 0; i < 28; i++) {
    const tx = (Math.random() - 0.5) * 210;
    const tz = (Math.random() - 0.5) * 210;
    if (Math.hypot(tx, tz - 22) < 28) continue;
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.8, 3, 6), new THREE.MeshStandardMaterial({ color: 0x78350f, flatShading: true }));
    trunk.position.y = 1.5;
    const leaves = new THREE.Mesh(new THREE.ConeGeometry(3.2, 7, 6), new THREE.MeshStandardMaterial({ color: 0x15803d, flatShading: true }));
    leaves.position.y = 5.5;
    tree.add(trunk, leaves);
    tree.position.set(tx, 0, tz);
    envGroup.add(tree);
  }

  const rocket = buildLowPolyRocket();
  rocket.position.set(0, 0, 12);
  envGroup.add(rocket);

  createVendingMachineMesh(envGroup, -9, 18, zoneCfg.vend1);
  createVendingMachineMesh(envGroup, 9, 18, zoneCfg.vend2);

  for (let i = 0; i < 12; i++) {
    const ex = (Math.random() - 0.5) * 140;
    const ez = -15 - Math.random() * 95;
    spawnLowPolyEnemy(false, zoneCfg.enemyHp, zoneCfg.reward, ex, ez);
  }
  spawnLowPolyEnemy(true, zoneCfg.bossHp, zoneCfg.reward * 10, 0, -95);

  scene.add(envGroup);
  playerMesh.position.set(0, isMounted ? 1.4 : 0.95, 28);
}

function buildLowPolyRocket() {
  const g = new THREE.Group();
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(8, 9, 0.8, 12), new THREE.MeshStandardMaterial({ color: 0x334155, flatShading: true }));
  pad.position.y = 0.4;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.2, 11, 8), new THREE.MeshStandardMaterial({ color: 0xf8fafc, flatShading: true }));
  body.position.y = 6.2;
  const nose = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4, 8), new THREE.MeshStandardMaterial({ color: 0x0284c7, flatShading: true }));
  nose.position.y = 13.7;
  const finGeo = new THREE.BoxGeometry(1.2, 4.5, 2.5);
  const finMat = new THREE.MeshStandardMaterial({ color: 0xf97316, flatShading: true });
  const finL = new THREE.Mesh(finGeo, finMat); finL.position.set(-3.2, 3, 0);
  const finR = new THREE.Mesh(finGeo, finMat); finR.position.set(3.2, 3, 0);
  g.add(pad, body, nose, finL, finR);
  return g;
}

function createVendingMachineMesh(parent, x, z, config) {
  const vmGroup = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 5.2, 2.4),
    new THREE.MeshStandardMaterial({ color: config.color, flatShading: true })
  );
  body.position.y = 2.6;
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(2.4, 3, 0.2),
    new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
  );
  screen.position.set(0, 3, 1.25);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(3.4, 4.1, 20),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.08;

  vmGroup.add(body, screen, ring);
  vmGroup.position.set(x, 0, z);
  parent.add(vmGroup);
  vendingMachines.push({ pos: new THREE.Vector3(x, 0, z), config });
}

function spawnLowPolyEnemy(isBoss, maxHp, coinReward, x, z) {
  const enemyGroup = new THREE.Group();

  if (isBoss) {
    const matArmor = new THREE.MeshStandardMaterial({ color: 0x991b1b, flatShading: true });
    const matTrim = new THREE.MeshStandardMaterial({ color: 0xfacc15, flatShading: true });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(3.8, 3.6, 2.8), matArmor);
    torso.position.y = 3.2;
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.4, 1.8), matTrim);
    head.position.y = 5.6;
    const hornL = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.6, 4), new THREE.MeshBasicMaterial({ color: 0xff0000 }));
    hornL.position.set(-1.1, 6.6, 0);
    const hornR = hornL.clone(); hornR.position.x = 1.1;
    const armL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 3.2, 1.1), matTrim); armL.position.set(-2.6, 3.0, 0.5);
    const armR = armL.clone(); armR.position.x = 2.6;
    enemyGroup.add(torso, head, hornL, hornR, armL, armR);
  } else {
    const matBody = new THREE.MeshStandardMaterial({ color: 0x4d7c0f, flatShading: true });
    const hull = new THREE.Mesh(new THREE.DodecahedronGeometry(1.25, 0), matBody);
    hull.position.y = 1.25;
    const visor = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 0.4), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    visor.position.set(0, 1.4, 1.0);
    enemyGroup.add(hull, visor);
  }

  enemyGroup.position.set(x, 0, z);
  scene.add(enemyGroup);

  const enemyObj = {
    mesh: enemyGroup,
    name: isBoss ? "👑 BOSS TITAN MECH" : "Cyber Sentry Drone",
    isBoss,
    hp: maxHp,
    maxHp,
    coinReward,
    baseY: 0
  };
  enemyGroup.userData.enemyRef = enemyObj;
  enemies.push(enemyObj);
}

function spawnEquippedCompanions() {
  companionMeshes.forEach(m => scene.remove(m));
  companionMeshes = [];
  playerData.inventory.filter(b => b.equipped).forEach(bot => {
    const botModel = buildCustomBot3DModel(bot);
    scene.add(botModel);
    companionMeshes.push(botModel);
  });
}

// ==========================================
// 6. KONTROL (KAMERA DRAG, KLIK MUSUH/PLAYER, MOUNT & SKILL)
// ==========================================
function setupAllControls() {
  const canvas = document.getElementById('game-canvas');
  const raycaster = new THREE.Raycaster();
  const mouseNdc = new THREE.Vector2();

  window.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    if (e.code === 'KeyM') toggleMount();
    if (e.code === 'KeyE') triggerMountSkill();
  });
  window.addEventListener('keyup', (e) => keys[e.code] = false);
  window.addEventListener('blur', () => Object.keys(keys).forEach(k => keys[k] = false));

  document.getElementById('btn-toggle-mount').onclick = toggleMount;
  document.getElementById('btn-mount-skill').onclick = triggerMountSkill;

  canvas.addEventListener('mousedown', (e) => {
    mouseIsDown = true;
    dragStart = { x: e.clientX, y: e.clientY };
    lastMouse = { x: e.clientX, y: e.clientY };
  });

  window.addEventListener('mousemove', (e) => {
    if (!mouseIsDown) return;
    const dx = e.clientX - lastMouse.x;
    const dy = e.clientY - lastMouse.y;
    lastMouse = { x: e.clientX, y: e.clientY };

    camAngleY -= dx * 0.008;
    camAngleX = Math.max(0.15, Math.min(1.25, camAngleX + dy * 0.006));
  });

  window.addEventListener('mouseup', (e) => {
    if (!mouseIsDown) return;
    mouseIsDown = false;
    const moved = Math.hypot(e.clientX - dragStart.x, e.clientY - dragStart.y);
    if (e.button === 0 && moved < 6) {
      handleWorldClick(e.clientX, e.clientY, raycaster, mouseNdc);
    }
  });

  canvas.addEventListener('wheel', (e) => {
    camZoom = Math.max(8, Math.min(34, camZoom + e.deltaY * 0.01));
  }, { passive: true });

  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      mouseIsDown = true;
      const t = e.touches[0];
      dragStart = { x: t.clientX, y: t.clientY };
      lastMouse = { x: t.clientX, y: t.clientY };
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!mouseIsDown || e.touches.length !== 1) return;
    const t = e.touches[0];
    const dx = t.clientX - lastMouse.x;
    const dy = t.clientY - lastMouse.y;
    lastMouse = { x: t.clientX, y: t.clientY };

    camAngleY -= dx * 0.008;
    camAngleX = Math.max(0.15, Math.min(1.25, camAngleX + dy * 0.006));
  }, { passive: true });

  canvas.addEventListener('touchend', (e) => {
    mouseIsDown = false;
    if (e.changedTouches.length === 1) {
      const t = e.changedTouches[0];
      const moved = Math.hypot(t.clientX - dragStart.x, t.clientY - dragStart.y);
      if (moved < 10) handleWorldClick(t.clientX, t.clientY, raycaster, mouseNdc);
    }
  });

  const joyZone = document.getElementById('joystick-zone');
  const joyKnob = document.getElementById('joystick-knob');
  let draggingJoy = false;

  const handleJoy = (e) => {
    if (!draggingJoy) return;
    const rect = joyZone.getBoundingClientRect();
    const touch = e.touches[0];
    let dx = touch.clientX - (rect.left + rect.width / 2);
    let dy = touch.clientY - (rect.top + rect.height / 2);
    const dist = Math.min(Math.hypot(dx, dy), 38);
    const angle = Math.atan2(dy, dx);
    joyKnob.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
    moveInput.x = (Math.cos(angle) * dist) / 38;
    moveInput.z = (Math.sin(angle) * dist) / 38;
  };

  joyZone.addEventListener('touchstart', (e) => { draggingJoy = true; handleJoy(e); });
  joyZone.addEventListener('touchmove', handleJoy);
  joyZone.addEventListener('touchend', () => {
    draggingJoy = false;
    joyKnob.style.transform = 'translate(0px, 0px)';
    moveInput.x = 0;
    moveInput.z = 0;
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function handleWorldClick(clientX, clientY, raycaster, mouseNdc) {
  if (!scene || !camera) return;
  mouseNdc.x = (clientX / window.innerWidth) * 2 - 1;
  mouseNdc.y = -(clientY / window.innerHeight) * 2 + 1;
  camera.updateMatrixWorld();
  raycaster.setFromCamera(mouseNdc, camera);

  // JIKA DI SPACE PLAZA -> KLIK PLAYER LAIN UNTUK PROFIL & LIVE TRADE
  if (playerData.zone === 'plaza') {
    const root = pickPlazaPlayer(clientX, clientY, raycaster);
    if (root) {
      const targetInfo = root.userData.plazaPlayer;
      if (playerMesh.position.distanceTo(root.position) > 12) {
        return alert("Dekati pemain tersebut terlebih dahulu untuk melihat profil & trade!");
      }
      showPlazaPlayerProfile({
        ...targetInfo,
        username: targetInfo.rawUsername || targetInfo.username,
        shownName: targetInfo.username
      });
    }
    return;
  }

  // JIKA DI WORLD PERTARUNGAN -> SERANG MUSUH
  const activeMeshes = enemies.filter(en => en.mesh.visible).map(en => en.mesh);
  const hits = raycaster.intersectObjects(activeMeshes, true);
  if (hits.length > 0) {
    let obj = hits[0].object;
    while (obj && !obj.userData.enemyRef) obj = obj.parent;
    const enemy = obj ? obj.userData.enemyRef : null;
    if (enemy) {
      activeCombatTarget = enemy;
      performBotAttackAnimation(enemy);
    }
  }
}

function toggleMount() {
  isMounted = !isMounted;
  mountMesh.visible = isMounted;
  playerMesh.position.y = isMounted ? 1.4 : 0.95;
}

function triggerMountSkill() {
  if (!isMounted) return alert("Naiki Mount [M] terlebih dahulu untuk Skill Overdrive!");
  if (skillCooldown) return;
  skillCooldown = true;

  SoundFX.skill();

  const shockwave = new THREE.Mesh(
    new THREE.RingGeometry(1.5, 3.4, 32),
    new THREE.MeshBasicMaterial({ color: 0x00f0ff, side: THREE.DoubleSide, transparent: true, opacity: 0.95 })
  );
  shockwave.rotation.x = -Math.PI / 2;
  shockwave.position.set(playerMesh.position.x, 0.35, playerMesh.position.z);
  scene.add(shockwave);

  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(3.0, 3.6, 14, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  );
  pillar.position.set(playerMesh.position.x, 7, playerMesh.position.z);
  scene.add(pillar);

  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    spawnAttackVfx(new THREE.Vector3(
      playerMesh.position.x + Math.cos(ang) * 4.5,
      1.2,
      playerMesh.position.z + Math.sin(ang) * 4.5
    ));
  }

  mountSkillVfxList.push({ shockwave, pillar, age: 0 });

  const dmg = getTotalPlayerPower() * 3;
  enemies.forEach(en => {
    if (en.mesh.visible && playerMesh.position.distanceTo(en.mesh.position) < 22) {
      damageEnemy(en, dmg);
      spawnAttackVfx(en.mesh.position);
    }
  });

  const btn = document.getElementById('btn-mount-skill');
  btn.style.opacity = "0.4";
  setTimeout(() => { skillCooldown = false; btn.style.opacity = "1"; }, 3500);
}

// ==========================================
// 7. COMBAT, LASER 3D & AURA PARTIKEL RARITY TINGGI
// ==========================================
function getTotalPlayerPower() {
  return playerData.inventory.filter(b => b.equipped).reduce((sum, b) => sum + b.dmg, 10);
}

function performBotAttackAnimation(enemy) {
  if (!enemy || !enemy.mesh.visible) return;
  SoundFX.attack();
  damageEnemy(enemy, getTotalPlayerPower());
  spawnAttackVfx(enemy.mesh.position);

  enemy.mesh.position.y = enemy.baseY + 0.35;
  setTimeout(() => { if (enemy) enemy.mesh.position.y = enemy.baseY; }, 100);

  companionMeshes.forEach(botMesh => {
    const geo = new THREE.BufferGeometry().setFromPoints([botMesh.position.clone(), enemy.mesh.position.clone()]);
    const laser = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x00f0ff }));
    scene.add(laser);
    activeLasers.push({ mesh: laser, life: 8 });
  });
}

function spawnAttackVfx(pos) {
  for (let i = 0; i < 6; i++) {
    const spark = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.35, 0.35),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfacc15 : 0x38bdf8 })
    );
    spark.position.copy(pos);
    spark.position.y += 0.8;
    scene.add(spark);
    combatVfxParticles.push({
      mesh: spark,
      vel: new THREE.Vector3((Math.random() - 0.5) * 0.4, Math.random() * 0.35, (Math.random() - 0.5) * 0.4),
      life: 16
    });
  }
}

function emitRarityAuraParticle(botGroup) {
  const bot = botGroup.userData.botInfo;
  if (!bot) return;
  if (bot.rarity !== 'Epic' && bot.rarity !== 'Legendary' && bot.rarity !== 'Mythic') return;

  let pColor = 0xc084fc;
  let pSize = 0.22;
  let velY = 0.05;

  if (bot.id === 'b4') pColor = 0xa855f7;
  if (bot.id === 'b5') pColor = 0xf43f5e;
  if (bot.id === 'b6') { pColor = 0xf59e0b; pSize = 0.3; velY = 0.08; }
  if (bot.id === 'b7') { pColor = 0xfacc15; pSize = 0.28; }
  if (bot.id === 'b8') { pColor = 0x38bdf8; pSize = 0.35; velY = 0.1; }
  if (bot.id === 'b9') { pColor = 0x00f0ff; pSize = 0.38; velY = 0.09; }

  const pMesh = new THREE.Mesh(
    new THREE.OctahedronGeometry(pSize, 0),
    new THREE.MeshBasicMaterial({ color: pColor })
  );
  pMesh.position.copy(botGroup.position);
  pMesh.position.x += (Math.random() - 0.5) * 1.1;
  pMesh.position.z += (Math.random() - 0.5) * 1.1;
  scene.add(pMesh);

  auraParticles.push({
    mesh: pMesh,
    vel: new THREE.Vector3((Math.random() - 0.5) * 0.03, velY, (Math.random() - 0.5) * 0.03),
    life: 24
  });
}

function damageEnemy(enemy, dmg) {
  enemy.hp -= dmg;
  document.getElementById('target-hud').style.display = 'block';
  document.getElementById('target-name').innerText = enemy.name;
  document.getElementById('target-hp-fill').style.width = Math.max(0, (enemy.hp / enemy.maxHp) * 100) + '%';
  document.getElementById('target-hp-text').innerText = `${Math.max(0, enemy.hp).toLocaleString()} / ${enemy.maxHp.toLocaleString()}`;

  if (enemy.hp <= 0) {
    SoundFX.reward();
    playerData.coins += enemy.coinReward;
    if (enemy.isBoss) playerData.diamonds += 10;

    if (playerData.storyStep === 0 && !enemy.isBoss) playerData.storyProgress++;
    if (playerData.storyStep === 2 && enemy.isBoss) playerData.storyProgress++;
    checkQuestCompletion();

    activeCombatTarget = null;
    enemy.mesh.visible = false;
    enemy.hp = enemy.maxHp;
    document.getElementById('target-hud').style.display = 'none';
    setTimeout(() => { enemy.mesh.visible = true; }, 3000);

    updateHUD();
    savePlayerProgress();
  }
}

// ==========================================
// 8. VENDING MACHINE BOT SHOP (PROXIMITY)
// ==========================================
let autoGachaInterval = null;
let shopDismissedUntilLeave = false;
let activeVendingConfig = null;
let gachaPityCount = 0;

window.dismissBotShop = () => {
  shopDismissedUntilLeave = true;
  document.getElementById('bot-shop-panel').style.display = 'none';
  stopAutoGacha();
};

window.toggleAutoGacha = () => {
  const btn = document.getElementById('bshop-auto-btn');
  if (autoGachaInterval) {
    stopAutoGacha();
  } else {
    btn.classList.add('active');
    btn.innerText = '✅ AUTO';
    autoGachaInterval = setInterval(() => {
      if (!activeVendingConfig) return stopAutoGacha();
      executeVendingRoll(activeVendingConfig, 1);
    }, 650);
  }
};

function stopAutoGacha() {
  if (autoGachaInterval) { clearInterval(autoGachaInterval); autoGachaInterval = null; }
  const btn = document.getElementById('bshop-auto-btn');
  if (btn) { btn.classList.remove('active'); btn.innerText = '⬜ AUTO'; }
}

function openBotShopForVending(cfg) {
  activeVendingConfig = cfg;
  document.getElementById('bot-shop-panel').style.display = 'block';

  const isCoin = cfg.type === 'starter';
  document.getElementById('bshop-balance').innerText = isCoin
    ? `🪙 ${playerData.coins.toLocaleString()}`
    : `💎 ${playerData.diamonds.toLocaleString()}`;

  const previewBots = isCoin
    ? [
        { rarity: 'Common', rate: '46%', icon: '🤖' },
        { rarity: 'Rare', rate: '35%', icon: '🦊' },
        { rarity: 'Epic', rate: '17%', icon: '🐻' },
        { rarity: 'Legendary', rate: '1.9%', icon: '🐲' },
        { rarity: 'Mythic', rate: '0.1%', icon: '🦅' }
      ]
    : [
        { rarity: 'Epic', rate: '50%', icon: '🦾' },
        { rarity: 'Legendary', rate: '25%', icon: '🐲' },
        { rarity: 'Legendary', rate: '13%', icon: '🛸' },
        { rarity: 'Mythic', rate: '9%', icon: '🦅' },
        { rarity: 'Mythic', rate: '3%', icon: '👑' }
      ];

  document.getElementById('bshop-preview-grid').innerHTML = previewBots.map(b => `
    <div class="bshop-item">
      <div class="bshop-hex bc-hex-${b.rarity}">${b.icon}</div>
      <div class="bshop-rate-tag">${b.rate}</div>
    </div>
  `).join('');

  document.getElementById('bshop-pity-bar').style.width = Math.min(100, (gachaPityCount / 50) * 100) + '%';
  document.getElementById('bshop-pity-label').innerText = `Guaranteed Legendary Bot ${gachaPityCount}/50`;

  const iconCur = isCoin ? '🪙' : '💎';
  const btnX1 = document.getElementById('bshop-roll-x1');
  const btnX10 = document.getElementById('bshop-roll-x10');
  btnX1.innerText = `${iconCur} ${cfg.cost.toLocaleString()} | x1`;
  btnX10.innerText = `${iconCur} ${(cfg.cost * 10).toLocaleString()} | x10`;

  btnX1.onclick = () => executeVendingRoll(cfg, 1);
  btnX10.onclick = () => executeVendingRoll(cfg, 10);
}

function executeVendingRoll(cfg, count) {
  const totalCost = cfg.cost * count;
  const isCoin = cfg.type === 'starter';

  if (isCoin && playerData.coins < totalCost) { stopAutoGacha(); return alert("Coin tidak cukup!"); }
  if (!isCoin && playerData.diamonds < totalCost) { stopAutoGacha(); return alert("Diamond tidak cukup!"); }

  if (isCoin) playerData.coins -= totalCost;
  else playerData.diamonds -= totalCost;

  let bestWon = null;
  let gotHighRarity = false;

  for (let i = 0; i < count; i++) {
    gachaPityCount++;
    const rand = Math.random() * 100;
    let pool = BOT_CATALOG;

    if (gachaPityCount >= 50) {
      gachaPityCount = 0;
      pool = BOT_CATALOG.filter(b => b.rarity === 'Legendary' || b.rarity === 'Mythic');
    } else if (isCoin) {
      if (rand < 46) pool = BOT_CATALOG.filter(b => b.rarity === 'Common');
      else if (rand < 81) pool = BOT_CATALOG.filter(b => b.rarity === 'Rare');
      else if (rand < 98) pool = BOT_CATALOG.filter(b => b.rarity === 'Epic');
      else if (rand < 99.9) pool = BOT_CATALOG.filter(b => b.rarity === 'Legendary');
      else pool = BOT_CATALOG.filter(b => b.rarity === 'Mythic');
    } else {
      if (rand < 50) pool = BOT_CATALOG.filter(b => b.rarity === 'Epic');
      else if (rand < 88) pool = BOT_CATALOG.filter(b => b.rarity === 'Legendary');
      else pool = BOT_CATALOG.filter(b => b.rarity === 'Mythic');
    }

    const won = pool[Math.floor(Math.random() * pool.length)];
    if (won.rarity === 'Legendary' || won.rarity === 'Mythic') gotHighRarity = true;

    playerData.inventory.push({
      uid: 'bot_' + Date.now() + '_' + i + Math.random().toString(36).slice(2, 5),
      ...won,
      equipped: false
    });
    if (!bestWon || won.dmg > bestWon.dmg) bestWon = won;

    if (playerData.storyStep === 1) {
      playerData.storyProgress++;
      checkQuestCompletion();
    }
  }

  if (gotHighRarity) SoundFX.gachaWinRare();
  else SoundFX.gachaRoll();

  document.getElementById('bshop-roll-notif').innerText =
    `🎉 Dapat ${count}x Bot! Terbaik: [${bestWon.rarity}] ${bestWon.name} (⚡${bestWon.dmg})`;

  openBotShopForVending(cfg);
  updateHUD();
  savePlayerProgress();
}

// ==========================================
// 9. INVENTORY HEXAGON BOT CLASH & PROFIL KOMANDAN
// ==========================================
let selectedBotUid = null;

function renderBotClashInventory() {
  const grid = document.getElementById('bc-hex-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const sorted = [...playerData.inventory].sort((a, b) => b.dmg - a.dmg);
  if (!selectedBotUid && sorted.length > 0) selectedBotUid = sorted[0].uid;

  sorted.forEach(bot => {
    const slot = document.createElement('div');
    slot.className = `bc-hex-slot bc-hex-${bot.rarity} ${bot.uid === selectedBotUid ? 'selected' : ''}`;
    slot.innerHTML = `
      ${bot.equipped ? '<div class="bc-equipped-badge">✔</div>' : ''}
      <div style="font-size:24px;">${bot.icon || '🤖'}</div>
      <div style="font-size:10px; font-weight:900; line-height:1.1; margin-top:2px;">${bot.name}</div>
      <div style="font-size:11px; font-weight:bold; margin-top:2px;">⚡${bot.dmg}</div>
    `;
    slot.onclick = () => {
      selectedBotUid = bot.uid;
      renderBotClashInventory();
      };
      grid.appendChild(slot);
      });

      const detail = document.getElementById('bc-detail-panel');
const activeBot = playerData.inventory.find(b => b.uid === selectedBotUid);
if (activeBot && detail) {
const stars = { Common: '⭐', Rare: '⭐⭐', Epic: '⭐⭐⭐', Legendary: '⭐⭐⭐⭐', Mythic: '⭐⭐⭐⭐⭐' }[activeBot.rarity];
detail.innerHTML = `
<div style="font-size:16px; font-weight:900;">${activeBot.name}</div>
<div style="font-size:12px; margin-top:2px;">${stars} ${activeBot.rarity}</div>
<div style="font-size:56px; margin:8px 0;">${activeBot.icon || '🤖'}</div>
<div style="font-size:20px; font-weight:900;">⚡ ${activeBot.dmg.toLocaleString()}</div>
<div style="font-size:12px; margin:4px 0 10px;">AP ${activeBot.dmg} &nbsp;|&nbsp; HP ${activeBot.hp}</div>
<button onclick="toggleEquipSelectedBot('${activeBot.uid}')" style="width:100%; padding:10px; border:none; border-radius:10px; font-weight:900; cursor:pointer; color:#fff; background:${activeBot.equipped ? '#ef4444' : '#22c55e'};">${activeBot.equipped ? 'RECALL (LEPAS)' : 'DEPLOY (PAKAI)'}</button>
`;
}
document.getElementById('bc-inv-count').innerText = `Bots: ${playerData.inventory.length}/200`;
document.getElementById('bc-inv-power').innerText = `Squad Power: ${getTotalPlayerPower().toLocaleString()}`;
}
window.toggleEquipSelectedBot = (uid) => {
const bot = playerData.inventory.find(b => b.uid === uid);
if (!bot) return;
if (bot.equipped) {
bot.equipped = false;
} else {
if (playerData.inventory.filter(b => b.equipped).length >= 3) {
return alert("Maksimal 3 Bot yang bisa di-DEPLOY!");
}
bot.equipped = true;
}
spawnEquippedCompanions();
updateHUD();
renderBotClashInventory();
savePlayerProgress();
};
window.autoEquipBest = () => {
playerData.inventory.forEach(b => b.equipped = false);
const sorted = [...playerData.inventory].sort((a, b) => b.dmg - a.dmg);
sorted.slice(0, 3).forEach(b => b.equipped = true);
spawnEquippedCompanions();
updateHUD();
renderBotClashInventory();
savePlayerProgress();
};
// MODAL PROFIL KOMANDAN (KLIK NAMA POJOK KIRI ATAS)
window.openMyProfileModal = function() {
let modal = document.getElementById('my-profile-modal');
if (!modal) {
modal = document.createElement('div');
modal.id = 'my-profile-modal';
modal.className = 'modal-overlay';
modal.style.zIndex = '220';
modal.innerHTML = `
<div style="background:#0f172a; color:#fff; border:3px solid #38bdf8; border-radius:16px; padding:16px; width:92%; max-width:420px; max-height:90vh; overflow-y:auto; text-align:center;">
<div style="display:flex; justify-content:space-between; align-items:center; font-weight:900;">
<span>🪪 PROFIL KOMANDAN</span>
<button onclick="closeModals()" style="background:#ef4444; color:#fff; border:none; border-radius:8px; padding:4px 10px; cursor:pointer;">X</button>
</div>
<div style="font-size:12px; margin-top:10px;">ID Akun: <b id="prof-account-id">-</b></div>
<div id="prof-stats-summary" style="font-size:12px; margin:4px 0 12px;">Level 1 • Power: 0</div>
<div style="font-size:12px; text-align:left;">Ganti Nama Tampilan (Terlihat di Plaza):</div>
<div style="display:flex; gap:6px; margin:6px 0 12px;">
<input id="prof-input-name" maxlength="20" style="flex:1; min-width:0; padding:8px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff;">
<button onclick="saveNewDisplayName()" style="background:#22c55e; color:#fff; border:none; border-radius:8px; padding:8px 12px; font-weight:900; cursor:pointer;">SIMPAN</button>
</div>
<div style="font-size:12px; text-align:left; margin-bottom:6px;">Pilih Skin Karakter 3D Low Poly:</div>
<div id="prof-skin-grid" style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;"></div>
</div>
`;
document.body.appendChild(modal);
}
modal.style.display = 'flex';
document.getElementById('prof-account-id').innerText = playerData.username;
document.getElementById('prof-input-name').value = playerData.displayName || playerData.username;
const lv = Math.max(1, Math.floor(getTotalPlayerPower() / 50) + (playerData.storyStep * 5));
document.getElementById('prof-stats-summary').innerText =
`Level ${lv} • Squad Power: ${getTotalPlayerPower().toLocaleString()} • Koleksi Bots: ${playerData.inventory.length}`;
const grid = document.getElementById('prof-skin-grid');
grid.innerHTML = PLAYER_SKINS.map(s => `
<button onclick="selectPlayerSkin('${s.id}')" style="padding:8px 4px; border-radius:10px; cursor:pointer; color:#fff; background:#1e293b; border:2px solid ${s.id === playerData.skin ? '#facc15' : '#475569'};">
<div style="font-size:24px;">${s.icon}</div>
<div style="font-size:10px; font-weight:900;">${s.name}</div>
</button>
`).join('');
};
window.saveNewDisplayName = async function() {
const newName = document.getElementById('prof-input-name').value.trim();
if (!newName || newName.length < 2) return alert("Nama minimal 2 karakter!");
playerData.displayName = newName;
document.getElementById('hud-name').innerText = newName;
await savePlayerProgress();
alert("Nama tampilan berhasil diubah menjadi: " + newName);
};
window.selectPlayerSkin = async function(skinId) {
playerData.skin = skinId;
rebuildPlayerCharacterMesh(playerMesh, skinId);
window.openMyProfileModal();
await savePlayerProgress();
};
// ==========================================
// 10. MULTIPLAYER SPACE PLAZA & GROWTOPIA LIVE TRADE
// ==========================================
(function setupGrowtopiaTradeElements() {
const oldTradeSection = document.getElementById('plaza-listings');
if (oldTradeSection && oldTradeSection.parentElement) {
oldTradeSection.parentElement.style.display = 'none';
}
const prof = document.createElement('div');
prof.id = 'plaza-profile-card';
prof.style.cssText = 'display:none; position:fixed; top:90px; left:50%; transform:translateX(-50%); z-index:90; background:rgba(15,23,42,0.95); border:3px solid #38bdf8; border-radius:16px; padding:14px 20px; min-width:270px; text-align:center; box-shadow:0 8px 30px rgba(0,240,255,0.35); pointer-events:auto;';
prof.innerHTML = `
<div style="display:flex; justify-content:space-between; align-items:center; gap:10px; color:#38bdf8; font-weight:900; font-size:12px;">
<span>👤 PLAZA PLAYER PROFILE</span>
<button onclick="document.getElementById('plaza-profile-card').style.display='none'" style="background:#ef4444; color:#fff; border:none; border-radius:8px; padding:3px 9px; cursor:pointer;">X</button>
</div>
<div id="pprof-name" style="color:#fff; font-size:18px; font-weight:900; margin-top:8px;">PlayerName</div>
<div id="pprof-stats" style="color:#cbd5e1; font-size:12px; margin:4px 0 10px;">Lv. 1 • Squad Power: 0</div>
<button id="pprof-trade-btn" style="width:100%; padding:10px; background:#22c55e; color:#fff; border:none; border-radius:10px; font-weight:900; cursor:pointer;">🤝 AJAK TRADE</button>
`;
document.body.appendChild(prof);
const banner = document.createElement('div');
banner.id = 'trade-invite-banner';
banner.style.cssText = 'display:none; position:fixed; top:18px; left:50%; transform:translateX(-50%); z-index:250; background:linear-gradient(135deg,#0f172a,#1e293b); border:3px solid #facc15; border-radius:14px; padding:12px 18px; box-shadow:0 0 25px rgba(250,204,21,0.5); pointer-events:auto; text-align:center;';
banner.innerHTML = `
<div id="tinv-text" style="color:#fff; font-weight:900; margin-bottom:8px;">Player mengajak kamu Trade!</div>
<button id="tinv-accept" style="background:#22c55e; color:#fff; border:none; border-radius:8px; padding:8px 14px; font-weight:900; cursor:pointer; margin-right:6px;">✔ ACCEPT</button>
<button id="tinv-decline" style="background:#ef4444; color:#fff; border:none; border-radius:8px; padding:8px 14px; font-weight:900; cursor:pointer;">✖ TOLAK</button>
`;
document.body.appendChild(banner);
const modal = document.createElement('div');
modal.id = 'gt-trade-modal';
modal.style.cssText = 'display:none; position:fixed; inset:0; z-index:300; background:rgba(0,0,0,0.85); justify-content:center; align-items:center; padding:12px; pointer-events:auto;';
modal.innerHTML = `
<div style="background:#0f172a; color:#fff; border:3px solid #38bdf8; border-radius:16px; padding:14px; width:100%; max-width:640px; max-height:92vh; overflow-y:auto; font-size:12px;">
<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px; font-weight:900;">
<span>🤝 SPACE PLAZA LIVE TRADE</span>
<button onclick="cancelActiveTradeSession()" style="background:#ef4444; color:#fff; border:none; border-radius:8px; padding:6px 10px; font-weight:900; cursor:pointer;">BATALKAN TRADE</button>
</div>
<div style="display:flex; flex-wrap:wrap; gap:10px;">
<div id="gt-my-side" style="flex:1; min-width:240px; border:2px solid #475569; border-radius:12px; padding:10px;">
<div id="gt-my-title" style="font-weight:900;">Tawaran Kamu</div>
<div id="gt-my-lock-badge" style="color:#94a3b8; margin:4px 0;">🔓 BELUM LOCK</div>
<div style="display:flex; gap:6px; margin-bottom:8px;">
<label style="flex:1;">💎 <input id="gt-input-diamonds" type="number" min="0" value="0" onchange="syncMyTradeOffer()" style="width:75%; background:#1e293b; color:#fff; border:1px solid #475569; border-radius:6px; padding:4px;"></label>
<label style="flex:1;">🪙 <input id="gt-input-coins" type="number" min="0" value="0" onchange="syncMyTradeOffer()" style="width:75%; background:#1e293b; color:#fff; border:1px solid #475569; border-radius:6px; padding:4px;"></label>
</div>
<div>Slot Bots Ditawarkan (Klik untuk hapus):</div>
<div id="gt-my-slots" style="display:flex; flex-wrap:wrap; gap:6px; min-height:40px; margin:6px 0;"></div>
<div>• Tambah Bot dari Tas (Unequipped):</div>
<div id="gt-my-bag" style="display:flex; flex-wrap:wrap; gap:6px; max-height:110px; overflow-y:auto; margin:6px 0;"></div>
<button id="gt-btn-lock" onclick="toggleMyTradeLock()" style="width:100%; padding:10px; background:#22c55e; color:#fff; border:none; border-radius:10px; font-weight:900; cursor:pointer;">🔒 LOCK / READY TRADE</button>
</div>
<div id="gt-partner-side" style="flex:1; min-width:240px; border:2px solid #475569; border-radius:12px; padding:10px;">
<div id="gt-partner-title" style="font-weight:900;">Tawaran Lawan</div>
<div id="gt-partner-lock-badge" style="color:#94a3b8; margin:4px 0;">🔓 BELUM LOCK</div>
<div style="margin-bottom:8px;">💎 <span id="gt-partner-diamonds">0</span> &nbsp;|&nbsp; 🪙 <span id="gt-partner-coins">0</span></div>
<div>Bots yang Akan Kamu Terima:</div>
<div id="gt-partner-slots" style="display:flex; flex-wrap:wrap; gap:6px; min-height:40px; margin:6px 0;"></div>
</div>
</div>
<div style="text-align:center; color:#94a3b8; margin-top:10px;">Trade otomatis selesai jika kedua pemain menekan LOCK / READY.</div>
</div>
`;
document.body.appendChild(modal);
})();
// ---------- Pengaturan sinkronisasi ----------
const PLAZA_SEND_MS = 150;       // jeda minimal kirim posisi saat bergerak
const PLAZA_HEARTBEAT_MS = 4000; // tanda "masih online" saat diam
const PLAZA_STALE_MS = 15000;    // tanpa kabar selama ini = dianggap keluar
let lastSentSig = '';
let lastSentAt = 0;
const plazaSeen = {};            // username -> { stamp, at }

// ---------- Pesan error Firestore (dulu gagal diam-diam) ----------
function showNetError(where, err) {
  console.error(where, err);
  let box = document.getElementById('net-error');
  if (!box) {
    box = document.createElement('div');
    box.id = 'net-error';
    box.style.cssText = 'position:fixed; left:50%; bottom:12px; transform:translateX(-50%); z-index:400; background:#7f1d1d; color:#fff; padding:8px 12px; border-radius:8px; font-size:12px; max-width:90%; pointer-events:none;';
    document.body.appendChild(box);
  }
  box.innerText = `⚠️ ${where}: ${err.code || err.message}`;
  box.style.display = 'block';
  clearTimeout(box.hideTimer);
  box.hideTimer = setTimeout(() => { box.style.display = 'none'; }, 6000);
}

// ---------- Nametag 3D ----------
function createPlayerNametagSprite(text, isSelf) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isSelf ? 'rgba(0, 240, 255, 0.25)' : 'rgba(15, 23, 42, 0.82)';
  ctx.strokeStyle = isSelf ? '#00f0ff' : '#a855f7';
  ctx.lineWidth = 6;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(16, 24, 480, 80, 24);
  else ctx.rect(16, 24, 480, 80); // browser lama tidak punya roundRect
  ctx.fill();
  ctx.stroke();

  ctx.font = 'bold 40px "Segoe UI", sans-serif';
  ctx.fillStyle = isSelf ? '#00f0ff' : '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 66, 450); // nama panjang otomatis dipersempit

  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
    map: new THREE.CanvasTexture(canvas), transparent: true, depthTest: false
  }));
  sprite.scale.set(4.2, 1.05, 1);
  sprite.position.set(0, 2.35, 0);
  sprite.name = 'player-nametag';
  sprite.raycast = function() {}; // klik ditangani pickPlazaPlayer()
  return sprite;
}

// Pasang / ganti nametag hanya kalau tulisannya berubah
function setNametag(group, text, isSelf) {
  const old = group.getObjectByName('player-nametag');
  if (old && old.userData.text === text) return;
  if (old) {
    group.remove(old);
    old.material.map.dispose();
    old.material.dispose();
  }
  if (!text) return;
  const tag = createPlayerNametagSprite(text, isSelf);
  tag.userData.text = text;
  group.add(tag);
}

function getPlayerLevel() {
  return Math.max(1, Math.floor(getTotalPlayerPower() / 50) + (playerData.storyStep * 5));
}

function updateMyPlazaNametag() {
  if (!playerMesh) return;
  const text = playerData.zone === 'plaza'
    ? `Lv.${getPlayerLevel()} ${playerData.displayName || playerData.username}`
    : '';
  setNametag(playerMesh, text, true);
}

// ---------- Kirim posisi sendiri ----------
function sendMyPlazaState() {
  if (!db || !playerMesh || playerData.zone !== 'plaza' || !playerData.username) return;
  updateMyPlazaNametag();

  const state = {
    username: playerData.username,
    displayName: playerData.displayName || playerData.username,
    skin: playerData.skin || 'cyan',
    mounted: isMounted,
    equippedBots: playerData.inventory.filter(b => b.equipped).map(b => b.id),
    level: getPlayerLevel(),
    power: getTotalPlayerPower(),
    x: Math.round(playerMesh.position.x * 100) / 100,
    z: Math.round(playerMesh.position.z * 100) / 100,
    rotY: Math.round(playerMesh.rotation.y * 100) / 100
  };
  const sig = JSON.stringify(state);
  const now = Date.now();
  const wait = sig === lastSentSig ? PLAZA_HEARTBEAT_MS : PLAZA_SEND_MS;
  if (now - lastSentAt < wait) return;
  lastSentSig = sig;
  lastSentAt = now;

  db.collection("plaza_online").doc(playerData.username.toLowerCase())
    .set({ ...state, updatedAt: firebase.firestore.FieldValue.serverTimestamp() })
    .catch(err => { lastSentSig = ''; showNetError('Kirim posisi gagal', err); });
}
setInterval(sendMyPlazaState, 50);

// ---------- Terima data pemain lain ----------
function removePlazaPlayer(u) {
  const group = otherPlayersMeshes[u];
  if (group) {
    setNametag(group, '');
    scene.remove(group);
    delete otherPlayersMeshes[u];
  }
  if (otherPlayerCompanions[u]) {
    otherPlayerCompanions[u].meshes.forEach(m => scene.remove(m));
    delete otherPlayerCompanions[u];
  }
}

function applyPlazaPlayer(p) {
  const u = p.username;

  // Catat kapan data terakhir berubah (untuk membuang pemain "hantu")
  const stamp = JSON.stringify([p.updatedAt, p.x, p.z, p.rotY]);
  if (!plazaSeen[u] || plazaSeen[u].stamp !== stamp) plazaSeen[u] = { stamp, at: Date.now() };
  else if (Date.now() - plazaSeen[u].at > PLAZA_STALE_MS) return;

  const skin = p.skin || 'cyan';
  const target = new THREE.Vector3(Number(p.x) || 0, p.mounted ? 1.4 : 0.95, Number(p.z) || 0);
  let group = otherPlayersMeshes[u];

  if (!group || group.userData.appliedSkin !== skin) {
    const oldPos = group ? group.position.clone() : target.clone();
    if (group) { setNametag(group, ''); scene.remove(group); }
    group = buildHumanoidLowPolyMesh(skin);
    const bike = buildLowPolyHoverbikeMount();
    bike.position.set(0, -0.75, 0);
    bike.name = 'other-mount';
    group.add(bike);
    group.userData.appliedSkin = skin;
    group.position.copy(oldPos);
    group.rotation.y = Number(p.rotY) || 0;
    scene.add(group);
    otherPlayersMeshes[u] = group;
  }

  group.userData.targetPos = target;
  group.userData.targetRotY = Number(p.rotY) || 0;
  group.userData.plazaPlayer = { ...p, username: p.displayName || u, rawUsername: u };
  group.getObjectByName('other-mount').visible = !!p.mounted;

  const botIds = p.equippedBots || [];
  const sig = botIds.join(',');
  if (!otherPlayerCompanions[u] || otherPlayerCompanions[u].sig !== sig) {
    if (otherPlayerCompanions[u]) otherPlayerCompanions[u].meshes.forEach(m => scene.remove(m));
    const meshes = botIds.map(id => {
      const m = buildCustomBot3DModel(BOT_CATALOG.find(c => c.id === id) || BOT_CATALOG[0]);
      m.position.copy(group.position);
      scene.add(m);
      return m;
    });
    otherPlayerCompanions[u] = { sig, meshes };
  }

  setNametag(group, `Lv.${p.level || 1} ${p.displayName || u}`, false);
}

function startPlazaMultiplayerSync() {
  if (unsubPlazaPlayers) { unsubPlazaPlayers(); unsubPlazaPlayers = null; }
  lastSentSig = '';
  lastSentAt = 0;
  updateMyPlazaNametag();

  unsubPlazaPlayers = db.collection("plaza_online").onSnapshot(snap => {
    const activeIds = new Set();
    snap.forEach(docSnap => {
      const p = docSnap.data();
      if (!p.username || p.username === playerData.username) return;
      activeIds.add(p.username);
      // satu data rusak tidak boleh membekukan pemain lain
      try { applyPlazaPlayer(p); } catch (err) { showNetError('Data pemain rusak', err); }
    });
    Object.keys(otherPlayersMeshes).forEach(u => { if (!activeIds.has(u)) removePlazaPlayer(u); });
  }, err => showNetError('Sinkron plaza terputus', err));
}

function stopPlazaMultiplayerSync() {
  if (unsubPlazaPlayers) { unsubPlazaPlayers(); unsubPlazaPlayers = null; }
  Object.keys(otherPlayersMeshes).forEach(removePlazaPlayer);
  Object.keys(plazaSeen).forEach(u => delete plazaSeen[u]);
  const card = document.getElementById('plaza-profile-card');
  if (card) card.style.display = 'none';
  updateMyPlazaNametag();
}

// ---------- Gerakan halus pemain lain (dipanggil tiap frame) ----------
let lastPlazaFrame = 0;
function updatePlazaPlayers() {
  const now = Date.now();
  const dt = Math.min(0.1, (now - lastPlazaFrame) / 1000);
  lastPlazaFrame = now;
  if (playerData.zone !== 'plaza') return;
  const k = 1 - Math.exp(-16 * dt); // sama halusnya di 30 maupun 144 FPS

  Object.keys(otherPlayersMeshes).forEach(u => {
    if (plazaSeen[u] && now - plazaSeen[u].at > PLAZA_STALE_MS) return removePlazaPlayer(u);

    const grp = otherPlayersMeshes[u];
    grp.position.lerp(grp.userData.targetPos, k);
    let diff = grp.userData.targetRotY - grp.rotation.y;
    diff = Math.atan2(Math.sin(diff), Math.cos(diff)); // putar lewat arah terdekat
    grp.rotation.y += diff * k;

    const bots = otherPlayerCompanions[u]?.meshes || [];
    bots.forEach((bm, idx) => {
      const angle = grp.rotation.y + Math.PI + (idx - 1) * 0.85;
      bm.position.lerp(new THREE.Vector3(
        grp.position.x + Math.sin(angle) * 2.5,
        1.5,
        grp.position.z + Math.cos(angle) * 2.5
      ), k);
      bm.rotation.y += 0.05;
    });
  });
}

// ---------- Pilih pemain yang diklik / ditap ----------
function pickPlazaPlayer(clientX, clientY, raycaster) {
  const groups = Object.values(otherPlayersMeshes);
  const hits = raycaster.intersectObjects(groups, true);
  for (const hit of hits) {
    let root = hit.object;
    while (root && !root.userData.plazaPlayer) root = root.parent;
    if (root) return root;
  }
  // Toleransi: klik di dekat badan atau di nametag juga dihitung
  let best = null;
  let bestDist = 60; // piksel
  groups.forEach(grp => {
    [0.3, 2.35].forEach(height => {
      const v = grp.position.clone();
      v.y += height;
      v.project(camera);
      if (v.z > 1) return;
      const d = Math.hypot(
        (v.x + 1) / 2 * window.innerWidth - clientX,
        (1 - v.y) / 2 * window.innerHeight - clientY
      );
      if (d < bestDist) { bestDist = d; best = grp; }
    });
  });
  return best;
}

// ---------- Keluar dari plaza ----------
function removeSelfFromPlaza() {
  if (!db || !playerData.username) return;
  db.collection("plaza_online").doc(playerData.username.toLowerCase()).delete().catch(() => {});
}
window.addEventListener('pagehide', () => {
  if (playerData.zone === 'plaza') removeSelfFromPlaza();
});

function showPlazaPlayerProfile(pInfo) {
const card = document.getElementById('plaza-profile-card');
card.style.display = 'block';
document.getElementById('pprof-name').innerText = `🤖 ${pInfo.shownName || pInfo.username}`;
document.getElementById('pprof-stats').innerText = `Level ${pInfo.level || 1} • Squad Power: ${(pInfo.power || 10).toLocaleString()}`;
document.getElementById('pprof-trade-btn').onclick = async () => {
card.style.display = 'none';
try {
const tradeDoc = await db.collection("live_trades").add({
from: playerData.username.toLowerCase(),
fromName: playerData.displayName || playerData.username,
to: pInfo.username.toLowerCase(),
toName: pInfo.shownName || pInfo.username,
status: "pending",
offers: {
[playerData.username.toLowerCase()]: { coins: 0, diamonds: 0, bots: [], locked: false },
[pInfo.username.toLowerCase()]: { coins: 0, diamonds: 0, bots: [], locked: false }
},
createdAt: firebase.firestore.FieldValue.serverTimestamp()
});
openLiveTradeRoom(tradeDoc.id, pInfo.shownName || pInfo.username);
} catch (err) { showNetError('Ajakan trade gagal', err); }
};
}

let globalInviteWatcherStarted = false;
function startGlobalTradeInviteWatcher() {
if (globalInviteWatcherStarted || !db || !playerData || !playerData.username) return;
globalInviteWatcherStarted = true;

const myKey = playerData.username.toLowerCase();
db.collection("live_trades").where("to", "==", myKey).onSnapshot(snap => {
let activeInvite = null;
snap.forEach(docSnap => {
const d = docSnap.data();
if (d.status === "pending") activeInvite = { id: docSnap.id, ...d };
});

const banner = document.getElementById('trade-invite-banner');
if (!banner) return;
if (!activeInvite) { banner.style.display = 'none'; return; }

banner.style.display = 'block';
document.getElementById('tinv-text').innerText = `🤝 ${activeInvite.fromName} mengajak kamu Trade!`;
document.getElementById('tinv-accept').onclick = async () => {
banner.style.display = 'none';
await db.collection("live_trades").doc(activeInvite.id).update({ status: "active" });
openLiveTradeRoom(activeInvite.id, activeInvite.fromName);
};
document.getElementById('tinv-decline').onclick = async () => {
banner.style.display = 'none';
await db.collection("live_trades").doc(activeInvite.id).update({ status: "declined" });
};});
}
let activeTradeSessionId = null;
let unsubTradeSession = null;
let myOfferedBots = [];
let tradeAlreadyFinalized = false;
function openLiveTradeRoom(tradeId, partnerName) {
activeTradeSessionId = tradeId;
myOfferedBots = [];
tradeAlreadyFinalized = false;
document.getElementById('gt-trade-modal').style.display = 'flex';
document.getElementById('gt-my-title').innerText = `Tawaran Kamu (${playerData.displayName || playerData.username})`;
document.getElementById('gt-partner-title').innerText = `Tawaran ${partnerName}`;
document.getElementById('gt-input-diamonds').value = 0;
document.getElementById('gt-input-coins').value = 0;
renderMyTradeBagPicker();
if (unsubTradeSession) unsubTradeSession();
unsubTradeSession = db.collection("live_trades").doc(tradeId).onSnapshot(async (docSnap) => {
if (!docSnap.exists) { closeLiveTradeUI(); return; }
const data = docSnap.data();
if (data.status === "declined" || data.status === "cancelled") {
closeLiveTradeUI();
alert("Sesi Trade dibatalkan / ditolak.");
return;
}
const myKey = playerData.username.toLowerCase();
const partnerKey = data.from === myKey ? data.to : data.from;
const myOffer = data.offers[myKey] || { coins: 0, diamonds: 0, bots: [], locked: false };
const partnerOffer = data.offers[partnerKey] || { coins: 0, diamonds: 0, bots: [], locked: false };
document.getElementById('gt-my-side').style.borderColor = myOffer.locked ? "#22c55e" : "#475569";
document.getElementById('gt-my-lock-badge').innerText = myOffer.locked ? "🔒 LOCKED / READY" : "🔓 BELUM LOCK";
document.getElementById('gt-my-lock-badge').style.color = myOffer.locked ? "#4ade80" : "#94a3b8";
document.getElementById('gt-btn-lock').innerText = myOffer.locked ? "🔓 BATALKAN LOCK" : "🔒 LOCK / READY TRADE";
document.getElementById('gt-partner-side').style.borderColor = partnerOffer.locked ? "#22c55e" : "#475569";
document.getElementById('gt-partner-lock-badge').innerText = partnerOffer.locked ? "🔒 LOCKED / READY" : "🔓 BELUM LOCK";
document.getElementById('gt-partner-lock-badge').style.color = partnerOffer.locked ? "#4ade80" : "#94a3b8";
document.getElementById('gt-partner-diamonds').innerText = (partnerOffer.diamonds || 0).toLocaleString();
document.getElementById('gt-partner-coins').innerText = (partnerOffer.coins || 0).toLocaleString();
document.getElementById('gt-partner-slots').innerHTML = (partnerOffer.bots || []).map(b => `
<div style="background:#1e293b; border-radius:8px; padding:6px; text-align:center;">
<div style="font-size:20px;">${b.icon || '🤖'}</div>
<div style="font-size:10px;">${b.name}</div>
<div style="font-size:10px;">⚡${b.dmg}</div>
</div>
`).join('');
if (myOffer.locked && partnerOffer.locked && data.status === "active" && !tradeAlreadyFinalized) {
tradeAlreadyFinalized = true;
await finalizeGrowtopiaTrade(tradeId, myOffer, partnerOffer);
}});
}
function renderMyTradeBagPicker() {
const slotsDiv = document.getElementById('gt-my-slots');
slotsDiv.innerHTML = myOfferedBots.map((b, idx) => `
<div onclick="removeBotFromTrade(${idx})" style="background:#1e293b; border-radius:8px; padding:6px; text-align:center; cursor:pointer;">
<div style="font-size:20px;">${b.icon || '🤖'}</div>
<div style="font-size:10px;">${b.name}</div>
<div style="font-size:10px;">⚡${b.dmg}</div>
</div>
`).join('');
const offeredUids = new Set(myOfferedBots.map(b => b.uid));
const bagDiv = document.getElementById('gt-my-bag');
const availableBots = playerData.inventory.filter(b => !b.equipped && !offeredUids.has(b.uid));
bagDiv.innerHTML = availableBots.length === 0
? 'Tidak ada bot unequipped di tas.'
: availableBots.map(b => `
<button onclick="addBotToTrade('${b.uid}')" style="background:#1e293b; color:#fff; border:1px solid #475569; border-radius:8px; padding:6px; font-size:11px; cursor:pointer;">${b.icon || '🤖'} ${b.name} (⚡${b.dmg})</button>
`).join('');}
window.addBotToTrade = (uid) => {
if (myOfferedBots.length >= 8) return alert("Maksimal 8 Bot per trade!");
const bot = playerData.inventory.find(b => b.uid === uid);
if (!bot) return;
myOfferedBots.push(bot);
renderMyTradeBagPicker();
syncMyTradeOffer();
};
window.removeBotFromTrade = (idx) => {
myOfferedBots.splice(idx, 1);
renderMyTradeBagPicker();
syncMyTradeOffer();
};
window.syncMyTradeOffer = async () => {
if (!activeTradeSessionId) return;
let d = Math.max(0, parseInt(document.getElementById('gt-input-diamonds').value) || 0);
let c = Math.max(0, parseInt(document.getElementById('gt-input-coins').value) || 0);
if (d > playerData.diamonds) { d = playerData.diamonds; document.getElementById('gt-input-diamonds').value = d; }
if (c > playerData.coins) { c = playerData.coins; document.getElementById('gt-input-coins').value = c; }
const ref = db.collection("live_trades").doc(activeTradeSessionId);
const snap = await ref.get();
if (!snap.exists) return;
const data = snap.data();
const myKey = playerData.username.toLowerCase();
const partnerKey = data.from === myKey ? data.to : data.from;
await ref.update({
[`offers.${myKey}`]: { coins: c, diamonds: d, bots: myOfferedBots, locked: false },
[`offers.${partnerKey}.locked`]: false
});
};

window.toggleMyTradeLock = async () => {
if (!activeTradeSessionId) return;
const ref = db.collection("live_trades").doc(activeTradeSessionId);
const snap = await ref.get();
if (!snap.exists) return;

const myKey = playerData.username.toLowerCase();
const currentLocked = snap.data().offers[myKey]?.locked || false;
await ref.update({ [`offers.${myKey}.locked`]: !currentLocked });
};
async function finalizeGrowtopiaTrade(tradeId, myOffer, partnerOffer) {
SoundFX.reward();
playerData.coins -= (myOffer.coins || 0);
playerData.diamonds -= (myOffer.diamonds || 0);
const givenUids = new Set((myOffer.bots || []).map(b => b.uid));
playerData.inventory = playerData.inventory.filter(b => !givenUids.has(b.uid));
playerData.coins += (partnerOffer.coins || 0);
playerData.diamonds += (partnerOffer.diamonds || 0);
(partnerOffer.bots || []).forEach(b => {
playerData.inventory.push({
...b,
uid: 'trd_' + Date.now() + Math.random().toString(36).slice(2, 6),
equipped: false
});
});
await savePlayerProgress();
updateHUD();
try { await db.collection("live_trades").doc(tradeId).update({ status: "completed" }); } catch (e) {}
closeLiveTradeUI();
alert("🎉 TRADE SUKSES! Item, Coins, dan Diamonds telah ditukar.");
}
window.cancelActiveTradeSession = async () => {
if (activeTradeSessionId) {
try { await db.collection("live_trades").doc(activeTradeSessionId).update({ status: "cancelled" }); } catch (e) {}
}
closeLiveTradeUI();
};
function closeLiveTradeUI() {
if (unsubTradeSession) { unsubTradeSession(); unsubTradeSession = null; }
activeTradeSessionId = null;
document.getElementById('gt-trade-modal').style.display = 'none';
}
// ==========================================
// 11. TRAVEL, QUESTS, HUD & RENDER LOOP
// ==========================================
window.travelTo = (zoneId) => {
if (zoneId === 'world2' && !playerData.unlockedZones.includes('world2')) {
if (playerData.coins < 500) return alert("Butuh 500 Coins!");
playerData.coins -= 500;
playerData.unlockedZones.push('world2');
}
if (zoneId === 'world3' && !playerData.unlockedZones.includes('world3')) {
if (playerData.coins < 2500) return alert("Butuh 2.500 Coins!");
playerData.coins -= 2500;
playerData.unlockedZones.push('world3');
}
if (playerData.zone === 'plaza' && zoneId !== 'plaza') removeSelfFromPlaza();
playerData.zone = zoneId;
loadZoneEnvironment(zoneId);
closeModals();
updateHUD();
savePlayerProgress();
};
function checkQuestCompletion() {
const q = STORY_QUESTS[playerData.storyStep];
if (!q) return;
if (playerData.storyProgress >= q.target) {
SoundFX.reward();
playerData.coins += q.rewardCoins;
playerData.diamonds += q.rewardDiamonds;
alert(`🎉 QUEST SELESAI: ${q.title}!\nHadiah: +${q.rewardCoins} Coins & +${q.rewardDiamonds} Diamonds`);
playerData.storyStep++;
playerData.storyProgress = 0;
}
}
function updateHUD() {
document.getElementById('hud-name').innerText = playerData.displayName || playerData.username;
document.getElementById('hud-coins').innerText = playerData.coins.toLocaleString();
document.getElementById('hud-diamonds').innerText = playerData.diamonds.toLocaleString();
document.getElementById('hud-power').innerText = getTotalPlayerPower().toLocaleString();
document.getElementById('hud-equip-count').innerText = `${playerData.inventory.filter(b => b.equipped).length}/3`;

const q = STORY_QUESTS[playerData.storyStep];
if (q) {
document.getElementById('tracker-title').innerText = q.title;
document.getElementById('tracker-desc').innerText = `${q.desc} (${playerData.storyProgress}/${q.target})`;
} else {
document.getElementById('tracker-title').innerText = "Semua Main Story Selesai!";
document.getElementById('tracker-desc').innerText = "Kumpulkan semua Mythic Bot & kuasai Space Plaza!";
}
}
window.openModal = (id) => {
closeModals();
document.getElementById(id).style.display = 'flex';
if (id === 'modal-bots') renderBotClashInventory();
if (id === 'modal-quests') {
const q = STORY_QUESTS[playerData.storyStep];
document.getElementById('quest-list-container').innerHTML = `
<div style="margin-bottom:10px;">
<div style="font-weight:900;">📖 Main Story Aktif</div>
<div>${q ? `${q.title}: ${q.desc} (${playerData.storyProgress}/${q.target})` : 'Semua Story Selesai!'}</div>
</div>
<div>
<div style="font-weight:900;">📌 Side Quest: Pemburu Komponen</div>
<div>Klik kiri (PC) atau Tap (HP) pada musuh di arena untuk mengirim pasukan Bot menyerang!</div>
</div>
`;}
};
window.closeModals = () => {
document.querySelectorAll('.modal-overlay').forEach(m => m.style.display = 'none');
};
let auraTick = 0;
function animate() {
requestAnimationFrame(animate);
auraTick++;
let inputX = moveInput.x;
let inputZ = moveInput.z;
if (keys['KeyW'] || keys['ArrowUp']) inputZ -= 1;
if (keys['KeyS'] || keys['ArrowDown']) inputZ += 1;
if (keys['KeyA'] || keys['ArrowLeft']) inputX -= 1;
if (keys['KeyD'] || keys['ArrowRight']) inputX += 1;
if (inputX !== 0 || inputZ !== 0) {
const moveAngle = Math.atan2(inputX, inputZ) + camAngleY;
const speed = isMounted ? 0.36 : 0.18;
playerMesh.position.x += Math.sin(moveAngle) * speed;
playerMesh.position.z += Math.cos(moveAngle) * speed;
playerMesh.rotation.y = moveAngle;
}
const camX = playerMesh.position.x + Math.sin(camAngleY) * Math.cos(camAngleX) * camZoom;
const camY = playerMesh.position.y + Math.sin(camAngleX) * camZoom;
const camZ = playerMesh.position.z + Math.cos(camAngleY) * Math.cos(camAngleX) * camZoom;
camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.18);
camera.lookAt(playerMesh.position);
// Proximity Vending Machine
let nearVend = null;
vendingMachines.forEach(vm => {
if (playerMesh.position.distanceTo(vm.pos) < 5.8) nearVend = vm;
});
if (nearVend) {
if (!shopDismissedUntilLeave && document.getElementById('bot-shop-panel').style.display !== 'block') {
openBotShopForVending(nearVend.config);
}
} else {
shopDismissedUntilLeave = false;
if (document.getElementById('bot-shop-panel').style.display === 'block') {
document.getElementById('bot-shop-panel').style.display = 'none';
stopAutoGacha();
}
}
// Animasi Companion Bots & Aura Rarity Tinggi
const time = Date.now() * 0.006;
if (activeCombatTarget && (!activeCombatTarget.mesh.visible || activeCombatTarget.hp <= 0)) {
activeCombatTarget = null;
}
companionMeshes.forEach((botGroup, idx) => {
if (botGroup.userData.spinPart) botGroup.userData.spinPart.rotation.z += 0.12;
if (botGroup.userData.spinPart2) botGroup.userData.spinPart2.rotation.y -= 0.1;
if (botGroup.userData.flapWings) {
const [wL, wR] = botGroup.userData.flapWings;
wL.rotation.y = Math.sin(time * 2) * 0.45;
wR.rotation.y = -Math.sin(time * 2) * 0.45;
}
if (auraTick % 3 === 0) emitRarityAuraParticle(botGroup);
if (activeCombatTarget) {
const angle = (idx * 2.1) + time * 1.8;
const dash = Math.sin(time * 4 + idx) * 1.4;
const tx = activeCombatTarget.mesh.position.x + Math.cos(angle) * (2.2 + dash);
const tz = activeCombatTarget.mesh.position.z + Math.sin(angle) * (2.2 + dash);
botGroup.position.lerp(new THREE.Vector3(tx, (activeCombatTarget.baseY || 1) + 0.8, tz), 0.22);
botGroup.rotation.y += 0.2;
} else {
const offsetAngle = playerMesh.rotation.y + Math.PI + (idx - 1) * 0.8;
const targetX = playerMesh.position.x + Math.sin(offsetAngle) * 2.6;
const targetZ = playerMesh.position.z + Math.cos(offsetAngle) * 2.6;
botGroup.position.lerp(new THREE.Vector3(targetX, 1.5 + Math.sin(time + idx) * 0.25, targetZ), 0.14);
botGroup.rotation.y += 0.04;
}
});
if (activeCombatTarget && Date.now() - lastBotAttackTick > 600) {
lastBotAttackTick = Date.now();
performBotAttackAnimation(activeCombatTarget);
}
// Update Laser, Partikel Serangan, Aura Rarity, dan Gelombang Skill Mount
for (let i = activeLasers.length - 1; i >= 0; i--) {
activeLasers[i].life--;
if (activeLasers[i].life <= 0) { scene.remove(activeLasers[i].mesh); activeLasers.splice(i, 1); }
}
for (let i = combatVfxParticles.length - 1; i >= 0; i--) {
const p = combatVfxParticles[i];
p.mesh.position.add(p.vel);
p.mesh.scale.multiplyScalar(0.92);
p.life--;
if (p.life <= 0) { scene.remove(p.mesh); combatVfxParticles.splice(i, 1); }
}
for (let i = auraParticles.length - 1; i >= 0; i--) {
const ap = auraParticles[i];
ap.mesh.position.add(ap.vel);
ap.mesh.scale.multiplyScalar(0.93);
ap.life--;
if (ap.life <= 0) { scene.remove(ap.mesh); auraParticles.splice(i, 1); }
}
for (let i = mountSkillVfxList.length - 1; i >= 0; i--) {
const vfx = mountSkillVfxList[i];
vfx.age++;
vfx.shockwave.scale.multiplyScalar(1.14);
vfx.shockwave.material.opacity *= 0.88;
vfx.pillar.scale.set(1 + vfx.age * 0.08, 1, 1 + vfx.age * 0.08);
vfx.pillar.material.opacity *= 0.86;
if (vfx.age > 22) {
scene.remove(vfx.shockwave);
scene.remove(vfx.pillar);
mountSkillVfxList.splice(i, 1);
}
}
updatePlazaPlayers();
renderer.render(scene, camera);
}

// =====================================================================
// REALTIME DATABASE: posisi pemain di Space Plaza
// (login, data akun, dan trade tetap di Firestore)
// =====================================================================

// Samakan dengan URL di Firebase Console > Realtime Database > tab Data
const RTDB_URL = "https://seasons-11979-default-rtdb.asia-southeast1.firebasedatabase.app";
const RT_SEND_MS = 100; // jeda kirim posisi saat bergerak

let rtdb = null;
let rtSession = 0;
let rtConnected = false;
let rtLastSig = '';
let rtLastAt = 0;

// matikan pengirim posisi Firestore yang lama
lastSentAt = Number.MAX_SAFE_INTEGER;

// nama akun yang mengandung . # $ [ ] / tidak boleh jadi key
function rtMyRef() {
  const key = playerData.username.toLowerCase().replace(/[.#$\[\]\/]/g, '_');
  return rtdb.ref('plaza_online/' + key);
}

// tunggu Firebase siap, lalu muat SDK Realtime Database
const rtReady = (async () => {
  while (!(window.firebase && firebase.apps.length)) await new Promise(r => setTimeout(r, 100));
  await loadScript('https://www.gstatic.com/firebasejs/10.8.0/firebase-database-compat.js');
  rtdb = firebase.app().database(RTDB_URL);
})();
rtReady.catch(err => showNetError('Realtime Database gagal dimuat', err));

startPlazaMultiplayerSync = async function() {
  if (unsubPlazaPlayers) { unsubPlazaPlayers(); unsubPlazaPlayers = null; }
  const session = ++rtSession;
  updateMyPlazaNametag();

  try { await rtReady; } catch (e) { return; }
  // batal kalau sudah pindah world selagi menunggu
  if (session !== rtSession || playerData.zone !== 'plaza') return;

  const listRef = rtdb.ref('plaza_online');
  const connRef = rtdb.ref('.info/connected');

  const onConnection = async snap => {
    rtConnected = false;
    if (snap.val() !== true) return;
    try {
      // server otomatis menghapus kita kalau tab ditutup / internet putus
      await rtMyRef().onDisconnect().remove();
      if (session !== rtSession) return;
      rtLastSig = '';
      rtConnected = true;
    } catch (err) { showNetError('Koneksi plaza gagal', err); }
  };

  const onPlayers = snap => {
    const activeIds = new Set();
    Object.values(snap.val() || {}).forEach(p => {
      if (!p.username || p.username === playerData.username) return;
      activeIds.add(p.username);
      try { applyPlazaPlayer(p); } catch (err) { showNetError('Data pemain rusak', err); }
    });
    Object.keys(otherPlayersMeshes).forEach(u => { if (!activeIds.has(u)) removePlazaPlayer(u); });
  };

  connRef.on('value', onConnection);
  listRef.on('value', onPlayers, err => showNetError('Sinkron plaza ditolak', err));
  unsubPlazaPlayers = () => {
    connRef.off('value', onConnection);
    listRef.off('value', onPlayers);
    rtConnected = false;
  };
};

function rtSendMyState() {
  if (!rtConnected || !playerMesh || playerData.zone !== 'plaza') return;

  const state = {
    username: playerData.username,
    displayName: playerData.displayName || playerData.username,
    skin: playerData.skin || 'cyan',
    mounted: isMounted,
    equippedBots: playerData.inventory.filter(b => b.equipped).map(b => b.id),
    level: getPlayerLevel(),
    power: getTotalPlayerPower(),
    x: Math.round(playerMesh.position.x * 100) / 100,
    z: Math.round(playerMesh.position.z * 100) / 100,
    rotY: Math.round(playerMesh.rotation.y * 100) / 100
  };
  const sig = JSON.stringify(state);
  const now = Date.now();
  if (now - rtLastAt < (sig === rtLastSig ? PLAZA_HEARTBEAT_MS : RT_SEND_MS)) return;
  rtLastSig = sig;
  rtLastAt = now;

  rtMyRef().set({ ...state, updatedAt: firebase.database.ServerValue.TIMESTAMP })
    .catch(err => { rtLastSig = ''; showNetError('Kirim posisi ditolak', err); });
}
setInterval(rtSendMyState, 50);

removeSelfFromPlaza = function() {
  rtSession++;
  rtConnected = false;
  if (!rtdb || !playerData.username) return;
  rtMyRef().remove().catch(() => {});
};

// =========================================================================
// REALTIME SYNC AKUN PLAYER (AUTO-UPDATE COINS, DIAMONDS & BOTS DARI ADMIN)
// (TEMPEL DI BARIS PALING BAWAH game.js)
// =========================================================================
let playerAccountListenerStarted = false;

function startRealtimeAccountSync() {
  if (playerAccountListenerStarted || !db || !playerData || !playerData.username) return;
  playerAccountListenerStarted = true;

  const myDocId = playerData.username.toLowerCase();
  db.collection("players").doc(myDocId).onSnapshot((docSnap) => {
    if (!docSnap.exists) return;
    const remote = docSnap.data();

    // Cek apakah ada tambahan Coins, Diamonds, atau Bots baru dari Admin
    const prevCoins = playerData.coins;
    const prevDiamonds = playerData.diamonds;
    const prevInvLen = (playerData.inventory || []).length;

    playerData.coins = remote.coins ?? playerData.coins;
    playerData.diamonds = remote.diamonds ?? playerData.diamonds;
    if (Array.isArray(remote.inventory)) {
      playerData.inventory = remote.inventory;
    }
    if (remote.displayName) {
      playerData.displayName = remote.displayName;
    }

    // Perbarui HUD & Model 3D Bots secara langsung
    if (typeof updateHUD === 'function') updateHUD();
    if (typeof spawnEquippedCompanions === 'function' && (playerData.inventory.length !== prevInvLen)) {
      spawnEquippedCompanions();
    }
    if (document.getElementById('modal-bots')?.style.display === 'flex' && typeof renderBotClashInventory === 'function') {
      renderBotClashInventory();
    }

    // Bunyikan efek suara hadiah jika ada kiriman baru dari Admin
    if (playerData.coins > prevCoins || playerData.diamonds > prevDiamonds || playerData.inventory.length > prevInvLen) {
      if (typeof SoundFX !== 'undefined') SoundFX.reward();
    }
  });
}

// Jalankan otomatis begitu player berhasil masuk ke dunia game
setInterval(() => {
  if (db && playerData && playerData.username && !playerAccountListenerStarted) {
    startRealtimeAccountSync();
  }
}, 1000);
