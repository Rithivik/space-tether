/**
 * Space Tether — Title Screen, Space Background Renderer & Astronaut Platforming
 */
(function () {
  const canvas = document.getElementById("space-canvas");
  const ctx = canvas.getContext("2d");

  const titleScreen = document.getElementById("title-screen");
  const gameScreen = document.getElementById("game-screen");
  const instructionsModal = document.getElementById("instructions-modal");

  const btnPlay = document.getElementById("btn-play");
  const btnInstructions = document.getElementById("btn-instructions");
  const btnSound = document.getElementById("btn-sound");
  const btnCloseInstructions = document.getElementById("btn-close-instructions");
  const btnBack = document.getElementById("btn-back");
  const btnPause = document.getElementById("btn-pause");
  const btnReset = document.getElementById("btn-reset");
  const btnResume = document.getElementById("btn-resume");
  const btnPauseRestart = document.getElementById("btn-pause-restart");
  const btnPauseMute = document.getElementById("btn-pause-mute");
  const btnPauseMenu = document.getElementById("btn-pause-menu");
  const pauseModal = document.getElementById("pause-modal");
  const pauseTitle = document.getElementById("pause-title");
  const pauseStats = document.getElementById("pause-stats");
  const pauseSoundLabel = document.getElementById("pause-sound-label");
  const btnReplayLevel = document.getElementById("btn-replay-level");
  const btnNextLevel = document.getElementById("btn-next-level");
  const btnSelectL1 = document.getElementById("btn-select-l1");
  const btnSelectL2 = document.getElementById("btn-select-l2");
  const btnSelectL3 = document.getElementById("btn-select-l3");
  const btnHudL1 = document.getElementById("btn-hud-l1");
  const btnHudL2 = document.getElementById("btn-hud-l2");
  const btnHudL3 = document.getElementById("btn-hud-l3");
  const btnHudSound = document.getElementById("btn-hud-sound");

  const soundIconOn = document.getElementById("sound-icon-on");
  const soundIconOff = document.getElementById("sound-icon-off");
  const hudSoundIconOn = document.getElementById("hud-sound-icon-on");
  const hudSoundIconOff = document.getElementById("hud-sound-icon-off");
  const soundLabel = document.getElementById("sound-label");
  const hudSoundLabel = document.getElementById("hud-sound-label");
  const hudLevelEl = document.getElementById("hud-level");
  const hudObjectiveEl = document.getElementById("hud-objective");
  const hudStatusLabel = document.getElementById("hud-status-label");
  const statusDot = document.getElementById("status-dot");
  const o2Meter = document.getElementById("o2-meter");
  const o2Bar = document.getElementById("o2-bar");
  const o2Value = document.getElementById("o2-value");
  const shieldMeter = document.getElementById("shield-meter");
  const shieldBar = document.getElementById("shield-bar");
  const shieldValue = document.getElementById("shield-value");
  const rescueChip = document.getElementById("rescue-chip");
  const rescueCountEl = document.getElementById("rescue-count");
  const trainingBar = document.getElementById("training-bar");
  const debrisBar = document.getElementById("debris-bar");
  const rescueBar = document.getElementById("rescue-bar");
  const objMoveEl = document.getElementById("obj-move");
  const objFindEl = document.getElementById("obj-find");
  const objAttachEl = document.getElementById("obj-attach");
  const objReelEl = document.getElementById("obj-reel");
  const objSwingEl = document.getElementById("obj-swing");
  const objCellEl = document.getElementById("obj-cell");
  const objDockEl = document.getElementById("obj-dock");
  const l2BeaconEl = document.getElementById("l2-beacon");
  const l2MovingAnchorEl = document.getElementById("l2-moving-anchor");
  const l2AvoidDebrisEl = document.getElementById("l2-avoid-debris");
  const l2ServiceEl = document.getElementById("l2-service");
  const l2RepairItemEl = document.getElementById("l2-repair-item");
  const l2SecondAnchorEl = document.getElementById("l2-second-anchor");
  const l2ShuttleEl = document.getElementById("l2-shuttle");
  const l3AnchorsEl = document.getElementById("l3-anchors");
  const l3SafePathEl = document.getElementById("l3-safe-path");
  const l3CapsulesEl = document.getElementById("l3-capsules");
  const l3CapsulesLabelEl = document.getElementById("l3-capsules-label");
  const l3NarrowEl = document.getElementById("l3-narrow");
  const l3CheckpointEl = document.getElementById("l3-checkpoint");
  const l3FinalSwingEl = document.getElementById("l3-final-swing");
  const l3PilotEl = document.getElementById("l3-pilot");
  const l3RoutePctEl = document.getElementById("l3-route-pct");
  const checkpointLabelEl = document.getElementById("checkpoint-label");
  const respawnNotice = document.getElementById("respawn-notice");
  const respawnNoticeTitle = document.getElementById("respawn-notice-title");
  const respawnNoticeText = document.getElementById("respawn-notice-text");
  const btnDismissNotice = document.getElementById("btn-dismiss-notice");
  const levelBanner = document.getElementById("level-complete-banner");
  const levelBannerBadge = document.getElementById("level-banner-badge");
  const levelBannerTitle = document.getElementById("level-banner-title");
  const levelBannerSub = document.getElementById("level-banner-sub");
  const levelTransition = document.getElementById("level-transition");
  const transitionBadge = document.getElementById("transition-badge");
  const transitionTitle = document.getElementById("transition-title");
  const transitionNext = document.getElementById("transition-next");
  const transitionDesc = document.getElementById("transition-desc");
  const transitionProgressFill = document.getElementById("transition-progress-fill");
  const btnTransitionReplay = document.getElementById("btn-transition-replay");
  const btnTransitionNow = document.getElementById("btn-transition-now");
  const victoryScreen = document.getElementById("victory-screen");
  const vicL1 = document.getElementById("vic-l1");
  const vicL2 = document.getElementById("vic-l2");
  const vicL3 = document.getElementById("vic-l3");
  const vicL1Status = document.getElementById("vic-l1-status");
  const vicL2Status = document.getElementById("vic-l2-status");
  const vicL3Status = document.getElementById("vic-l3-status");
  const vicRescues = document.getElementById("vic-rescues");
  const vicScore = document.getElementById("vic-score");
  const vicTime = document.getElementById("vic-time");
  const btnVictoryMenu = document.getElementById("btn-victory-menu");
  const btnVictoryReplay = document.getElementById("btn-victory-replay");
  const playerStateLabel = document.getElementById("player-state-label");

  const sound = new window.SoundManager();

  // Application state: "title" | "playing"
  let mode = "title";
  let isPaused = false;
  let simTime = 0;
  let lastFocusBeforeModal = null;

  // Viewport sizing & horizontal camera scroll (used on longer routes like Level 3)
  let width = 1280;
  let height = 720;
  let worldWidth = 1280;
  let cameraX = 0;
  let dpr = 1;
  let scale = 1;

  // Space background layers
  let stars = [];
  let shootingStars = [];
  let nextShootingStarTime = 2.8;

  // Visual particles (thruster puffs, landing dust, respawn ring, swing trail, popups)
  let particles = [];
  let rings = [];
  let swingTrail = [];
  let floatingTexts = [];
  let pickupAnims = [];

  // Pointer & keyboard input
  const pointer = { x: 0, y: 0, normX: 0, normY: 0, active: false };
  const keys = {
    left: false,
    right: false,
    up: false,
    down: false,
    jumpHeld: false,
  };

  // Level definitions sharing the same controls, physics, HUD & checkpoints
  const LEVELS = {
    1: {
      name: "Level 1 · Training Orbit",
      anchorRange: 212,
      o2DrainSpace: 1.3,
      o2DrainPad: 0.45,
      refillPads: ["start", "landing"],
      platforms: [
        { id: "start", cx: 0.16, cy: 0.72, w: 0.22, h: 20, label: "LAUNCH" },
        { id: "walkway", cx: 0.43, cy: 0.67, w: 0.17, h: 18, label: "WALKWAY" },
        { id: "landing", cx: 0.82, cy: 0.64, w: 0.22, h: 20, label: "LANDING" },
      ],
      anchors: [
        { id: "t2", cx: 0.30, cy: 0.45, label: "T-02" },
        { id: "t1", cx: 0.62, cy: 0.46, label: "T-01" },
      ],
      rescues: [
        { id: "r1", cx: 0.43, cy: 0.58 },
        { id: "r2", cx: 0.56, cy: 0.64 },
        { id: "r3", cx: 0.79, cy: 0.56 },
      ],
      oxygenCell: { cx: 0.69, cy: 0.52 },
      checkpoints: [
        { id: "start", code: "CP-1", platformLabel: "LAUNCH", order: 0, xRatio: 0.42 },
        { id: "walkway", code: "CP-2", platformLabel: "WALKWAY", order: 1, xRatio: 0.5 },
        { id: "landing", code: "CP-3", platformLabel: "LANDING", order: 2, xRatio: 0.28 },
      ],
      debris: [],
      hasBeacon: true,
      hasShuttle: false,
      repairItem: null,
    },
    2: {
      name: "Level 2 · Debris Field",
      anchorRange: 210,
      o2DrainSpace: 1.75,
      o2DrainPad: 0.6,
      refillPads: ["start"],
      platforms: [
        { id: "start", cx: 0.12, cy: 0.74, w: 0.17, h: 18, label: "AIRLOCK" },
        { id: "service", cx: 0.36, cy: 0.65, w: 0.145, h: 16, label: "SERVICE" },
        { id: "salvage", cx: 0.62, cy: 0.71, w: 0.14, h: 16, label: "SALVAGE" },
        { id: "shuttle", cx: 0.87, cy: 0.56, w: 0.19, h: 20, label: "SHUTTLE" },
      ],
      anchors: [
        { id: "d1", cx: 0.24, cy: 0.44, label: "D-01", isMoving: true, ampX: 0.014, ampY: 0.055, speed: 0.9 },
        { id: "d2", cx: 0.49, cy: 0.39, label: "D-02" },
        { id: "d3", cx: 0.74, cy: 0.35, label: "D-03" },
      ],
      rescues: [
        { id: "r1", cx: 0.36, cy: 0.57 },
        { id: "r2", cx: 0.49, cy: 0.58 },
        { id: "r3", cx: 0.62, cy: 0.49 },
      ],
      oxygenCell: { cx: 0.49, cy: 0.49 },
      checkpoints: [
        { id: "start", code: "CP-1", platformLabel: "AIRLOCK", order: 0, xRatio: 0.32 },
        { id: "service", code: "CP-2", platformLabel: "SERVICE", order: 1, xRatio: 0.5 },
        { id: "salvage", code: "CP-3", platformLabel: "SALVAGE", order: 2, xRatio: 0.5 },
        { id: "shuttle", code: "CP-4", platformLabel: "SHUTTLE", order: 3, xRatio: 0.22 },
      ],
      debris: [
        { id: "deb1", kind: "plate", cx: 0.24, cy: 0.65, ampX: 0, ampY: 0.09, speed: 1.05, phase: 0, r: 16, rotSpeed: 0.75 },
        { id: "deb2", kind: "panel", cx: 0.49, cy: 0.62, ampX: 0, ampY: 0.12, speed: 1.25, phase: 1.8, r: 18, rotSpeed: -0.55 },
        { id: "deb3", kind: "rock", cx: 0.49, cy: 0.26, ampX: 0.14, ampY: 0.015, speed: 0.95, phase: 0.7, r: 15, rotSpeed: 1.1 },
        { id: "deb4", kind: "girder", cx: 0.74, cy: 0.56, ampX: 0, ampY: 0.12, speed: 1.32, phase: 3.1, r: 17, rotSpeed: 0.62 },
      ],
      hasBeacon: false,
      hasRouteBeacon: true,
      hasShuttle: true,
      repairItem: { cx: 0.62, cy: 0.61 },
    },
    3: {
      name: "Level 3 · Final Rescue",
      worldScale: 1.85,
      anchorRange: 224,
      o2DrainSpace: 1.6,
      o2DrainPad: 0.5,
      refillPads: ["start", "mid_hub", "final_dock"],
      platforms: [
        { id: "start", cx: 0.065, cy: 0.72, w: 0.095, h: 20, label: "ESCAPE POD" },
        { id: "relay1", cx: 0.265, cy: 0.64, w: 0.085, h: 16, label: "RELAY ALPHA" },
        { id: "mid_hub", cx: 0.49, cy: 0.56, w: 0.09, h: 18, label: "COMMS HUB" },
        { id: "relay2", cx: 0.71, cy: 0.66, w: 0.085, h: 16, label: "RELAY BETA" },
        { id: "final_dock", cx: 0.925, cy: 0.54, w: 0.11, h: 22, label: "DOCKING BAY" },
      ],
      anchors: [
        { id: "f1", cx: 0.16, cy: 0.47, label: "R-01" },
        { id: "f2", cx: 0.21, cy: 0.35, label: "R-02" },
        { id: "f3", cx: 0.375, cy: 0.45, label: "R-03", isMoving: true, ampX: 0.01, ampY: 0.055, speed: 0.95 },
        { id: "f4", cx: 0.60, cy: 0.42, label: "R-04" },
        { id: "f5", cx: 0.815, cy: 0.44, label: "R-05", isMoving: true, ampX: 0.01, ampY: 0.055, speed: 1.0 },
        { id: "f6", cx: 0.855, cy: 0.31, label: "R-06" },
      ],
      rescues: [
        { id: "r1", cx: 0.16, cy: 0.58 },
        { id: "r2", cx: 0.375, cy: 0.57 },
        { id: "r3", cx: 0.60, cy: 0.54 },
        { id: "r4", cx: 0.815, cy: 0.54 },
      ],
      oxygenCells: [
        { id: "o1", cx: 0.32, cy: 0.49 },
        { id: "o2", cx: 0.655, cy: 0.47 },
      ],
      checkpoints: [
        { id: "start", code: "CP-1", platformLabel: "ESCAPE POD", order: 0, xRatio: 0.42 },
        { id: "relay1", code: "CP-2", platformLabel: "RELAY ALPHA", order: 1, xRatio: 0.5 },
        { id: "mid_hub", code: "CP-3", platformLabel: "COMMS HUB", order: 2, xRatio: 0.5 },
        { id: "relay2", code: "CP-4", platformLabel: "RELAY BETA", order: 3, xRatio: 0.5 },
        { id: "final_dock", code: "CP-5", platformLabel: "DOCKING BAY", order: 4, xRatio: 0.24 },
      ],
      debris: [
        { id: "ld1", kind: "plate", cx: 0.16, cy: 0.66, ampX: 0, ampY: 0.08, speed: 1.05, phase: 0.2, r: 16, rotSpeed: 0.7 },
        { id: "ld2", kind: "panel", cx: 0.375, cy: 0.65, ampX: 0, ampY: 0.10, speed: 1.2, phase: 1.5, r: 18, rotSpeed: -0.6 },
        { id: "ld3", kind: "girder", cx: 0.545, cy: 0.65, ampX: 0, ampY: 0.09, speed: 1.22, phase: 2.9, r: 16, rotSpeed: 0.55 },
        { id: "ld4", kind: "rock", cx: 0.815, cy: 0.62, ampX: 0, ampY: 0.10, speed: 1.15, phase: 0.9, r: 16, rotSpeed: 0.95 },
      ],
      hasBeacon: false,
      hasRouteBeacon: false,
      hasShuttle: false,
      hasFinalDock: true,
      narrowApproach: { cx: 0.60, gapTopRatio: 0.31, gapBottomRatio: 0.65, halfW: 20 },
      repairItem: null,
    },
  };

  const objectives = {
    moved: false,
    foundAnchor: false,
    attached: false,
    reeledIn: false,
    swung: false,
    oxygenCell: false,
    docked: false,
    moveDistance: 0,
    reelInDistance: 0,
    swingTime: 0,
  };

  const l2Objectives = {
    routeBeacon: false,
    movingAnchor: false,
    avoidedDebris: false,
    servicePlatform: false,
    repairKit: false,
    secondAnchor: false,
    dockedShuttle: false,
  };
  let usedAnchorIds = new Set();
  let hitDuringDebrisPass = false;

  const l3Objectives = {
    locateAnchors: false,
    safePath: false,
    twoCapsules: false,
    narrowApproach: false,
    activateCP: false,
    finalSwing: false,
    rescuePilot: false,
  };
  let discoveredAnchorIds = new Set();
  let narrowGate = { x: 0, halfW: 20, gapTop: 0, gapBottom: 0, active: false };
  let strandedPilot = { x: 0, y: 0, active: false };

  let currentLevel = 1;
  let oxygenCells = [];
  let repairKit = { x: 0, y: 0, collected: false, active: false };
  let routeBeacon = { x: 0, y: 0, active: false, lit: false };
  let dockingBeacon = { x: 0, y: 0, active: false };
  let finalDock = { x: 0, y: 0, active: false };
  let shuttle = { x: 0, y: 0, active: false, sparkTimer: 0 };
  let debrisItems = [];
  let hitCooldown = 0;
  let shieldRegenDelay = 0;
  let shield = 100;
  let shakeTimer = 0;
  let oxygen = 100;
  let levelComplete = false;
  let platforms = [];
  let anchors = [];
  let rescueItems = [];
  let checkpoints = [];

  function getLevelConfig() {
    return LEVELS[currentLevel] || LEVELS[1];
  }
  let nearestAnchor = null;
  let attachedAnchor = null;
  let tetherLength = 0;
  let tetherTension = 0;
  let tetherLatchAnim = 1;
  let reelVelocity = 0;
  let reelWheelTarget = 0;
  let reelSoundTimer = 0;
  let swingMomentum = 0;
  let releaseFlashTimer = 0;
  let whooshCooldown = 0;
  let prevVyForWhoosh = 0;
  let dockAnim = 0;
  let shuttleVisualTilt = 0.12;
  let lastLockedAnchorId = null;
  let anchorLockCooldown = 0;
  let checkpointId = "start";
  let checkpointOrder = 0;
  let noticeTimer = null;
  let transitionDelayTimer = null;
  let transitionAutoTimer = null;
  let transitionTargetLevel = null;
  let transitionFromLevel = null;
  let victoryDelayTimer = null;

  const campaign = {
    levelsCompleted: { 1: false, 2: false, 3: false },
    rescuesByLevel: { 1: 0, 2: 0, 3: 0 },
    scoreByLevel: { 1: 0, 2: 0, 3: 0 },
    elapsedTime: 0,
  };
  let levelScore = 0;

  function formatDuration(seconds) {
    const total = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function getTotalCampaignRescues() {
    const cur = countCollectedRescues();
    const saved = {
      1: campaign.rescuesByLevel[1],
      2: campaign.rescuesByLevel[2],
      3: campaign.rescuesByLevel[3],
    };
    saved[currentLevel] = Math.max(saved[currentLevel], cur);
    return saved[1] + saved[2] + saved[3];
  }

  function getTotalCampaignScore() {
    const saved = {
      1: campaign.scoreByLevel[1],
      2: campaign.scoreByLevel[2],
      3: campaign.scoreByLevel[3],
    };
    saved[currentLevel] = Math.max(saved[currentLevel], levelScore);
    return saved[1] + saved[2] + saved[3];
  }

  function resetCampaign() {
    campaign.levelsCompleted[1] = false;
    campaign.levelsCompleted[2] = false;
    campaign.levelsCompleted[3] = false;
    campaign.rescuesByLevel[1] = 0;
    campaign.rescuesByLevel[2] = 0;
    campaign.rescuesByLevel[3] = 0;
    campaign.scoreByLevel[1] = 0;
    campaign.scoreByLevel[2] = 0;
    campaign.scoreByLevel[3] = 0;
    campaign.elapsedTime = 0;
    levelScore = 0;
  }

  function recordLevelClear(lvlNum) {
    const clearBonus = lvlNum === 1 ? 500 : lvlNum === 2 ? 750 : 1000;
    const shieldBonus = Math.round(shield * 2);
    levelScore += clearBonus + shieldBonus;
    campaign.levelsCompleted[lvlNum] = true;
    campaign.rescuesByLevel[lvlNum] = Math.max(campaign.rescuesByLevel[lvlNum], countCollectedRescues());
    campaign.scoreByLevel[lvlNum] = Math.max(campaign.scoreByLevel[lvlNum], levelScore);
  }

  function updateVictoryRow(liEl, statusEl, done) {
    liEl.classList.toggle("is-done", done);
    const checkEl = liEl.querySelector(".victory-level__check");
    if (checkEl) checkEl.textContent = done ? "✓" : "–";
    statusEl.textContent = done ? "Completed" : "Not Played";
  }

  function hideVictoryScreen() {
    if (victoryDelayTimer) {
      window.clearTimeout(victoryDelayTimer);
      victoryDelayTimer = null;
    }
    victoryScreen.hidden = true;
  }

  function showVictoryScreen() {
    hideVictoryScreen();
    victoryDelayTimer = window.setTimeout(() => {
      victoryDelayTimer = null;
      if (mode !== "playing" || !levelComplete) return;

      levelBanner.hidden = true;
      updateVictoryRow(vicL1, vicL1Status, campaign.levelsCompleted[1]);
      updateVictoryRow(vicL2, vicL2Status, campaign.levelsCompleted[2]);
      updateVictoryRow(vicL3, vicL3Status, campaign.levelsCompleted[3]);

      const totalRescues = getTotalCampaignRescues();
      const totalScore = getTotalCampaignScore();
      vicRescues.textContent = `${totalRescues} / 10`;
      vicScore.textContent = totalScore.toLocaleString("en-US");
      vicTime.textContent = formatDuration(campaign.elapsedTime);

      victoryScreen.hidden = false;
      btnVictoryReplay.focus();
    }, 900);
  }

  function getTetherBounds() {
    return {
      min: Math.round(52 * scale),
      max: Math.round(240 * scale),
    };
  }

  function clampSpeed(maxSpeed, softRatio = 0.84) {
    const spd = Math.hypot(player.vx, player.vy);
    if (spd <= 0.001) return;
    const softCap = maxSpeed * softRatio;
    if (spd > softCap) {
      const excess = spd - softCap;
      const damped = softCap + excess * 0.88;
      const clamped = Math.min(maxSpeed, damped);
      const k = clamped / spd;
      player.vx *= k;
      player.vy *= k;
    }
  }

  // Small astronaut player state (x, y represent bottom-center of boots)
  const player = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    w: 20,
    h: 30,
    facing: 1, // 1 right, -1 left
    grounded: false,
    currentPlatformId: "start",
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    launchReady: true,
    launchAnimTimer: 0,
    walkPhase: 0,
    airBlend: 0,
    visualTilt: 0,
    squashX: 1,
    squashY: 1,
    respawnFade: 1,
  };

  function updateWorldWidth() {
    const cfg = getLevelConfig();
    if (cfg.worldScale && cfg.worldScale > 1) {
      worldWidth = Math.round(Math.max(2050, width * cfg.worldScale));
    } else {
      // On narrow browser windows, allow gentle scrolling so platforms never crowd
      worldWidth = Math.max(width, 980);
    }
    if (cameraX > Math.max(0, worldWidth - width)) {
      cameraX = Math.max(0, worldWidth - width);
    }
  }

  function getSafeVerticalBounds() {
    const topSafe = width < 960 ? 156 : height < 680 ? 118 : 132;
    const bottomSafe = width < 760 ? 86 : height < 680 ? 64 : 82;
    return {
      topSafe,
      bottomSafe,
      minPlatY: Math.max(topSafe + 42, Math.round(height * 0.42)),
      maxPlatY: Math.max(topSafe + 120, height - bottomSafe),
    };
  }

  function buildPlatforms() {
    const cfg = getLevelConfig();
    updateWorldWidth();
    const vb = getSafeVerticalBounds();
    platforms = cfg.platforms.map((def) => {
      const pw = Math.max(106, Math.round(worldWidth * def.w));
      const ph = Math.max(14, Math.round(def.h * scale));
      const px = Math.round(Math.max(20, Math.min(worldWidth - pw - 20, worldWidth * def.cx - pw / 2)));
      const py = Math.round(Math.max(vb.minPlatY, Math.min(vb.maxPlatY, height * def.cy)));
      return {
        id: def.id,
        label: def.label,
        x: px,
        y: py,
        w: pw,
        h: ph,
      };
    });
  }

  function buildAnchors() {
    const cfg = getLevelConfig();
    const vb = getSafeVerticalBounds();
    const range = Math.round(cfg.anchorRange * scale);
    const prevById = new Map(anchors.map((a) => [a.id, a]));
    const attachedId = attachedAnchor ? attachedAnchor.id : null;
    anchors = cfg.anchors.map((def, idx) => {
      const prev = prevById.get(def.id);
      const bx = Math.round(Math.max(48, Math.min(worldWidth - 48, worldWidth * def.cx)));
      const by = Math.round(Math.max(vb.topSafe + 16, Math.min(height - vb.bottomSafe - 46, height * def.cy)));
      return {
        id: def.id,
        label: def.label,
        baseX: bx,
        baseY: by,
        x: prev ? prev.x : bx,
        y: prev ? prev.y : by,
        isMoving: Boolean(def.isMoving),
        ampX: def.ampX ? Math.round(worldWidth * def.ampX) : 0,
        ampY: def.ampY ? Math.round(height * def.ampY) : 0,
        speed: def.speed || 0,
        range,
        phase: idx * 1.25,
        inRange: false,
        isNearest: false,
        highlight: prev ? prev.highlight : 0,
        nearGlow: prev ? prev.nearGlow : 0,
        attachGlow: prev ? prev.attachGlow : 0,
        distance: Infinity,
      };
    });
    if (attachedId) {
      attachedAnchor = anchors.find((a) => a.id === attachedId) || null;
      if (attachedAnchor) {
        const bounds = getTetherBounds();
        tetherLength = Math.max(bounds.min, Math.min(bounds.max, tetherLength));
      }
    }
  }

  function buildRescueItems() {
    const cfg = getLevelConfig();
    const vb = getSafeVerticalBounds();
    const prevById = new Map(rescueItems.map((it) => [it.id, it]));
    rescueItems = cfg.rescues.map((def, idx) => {
      const prev = prevById.get(def.id);
      return {
        id: def.id,
        x: Math.round(Math.max(48, Math.min(worldWidth - 48, worldWidth * def.cx))),
        y: Math.round(Math.max(vb.topSafe + 18, Math.min(height - vb.bottomSafe - 36, height * def.cy))),
        collected: prev ? prev.collected : false,
        phase: idx * 1.4,
      };
    });
  }

  function buildOxygenCellAndBeacon() {
    const cfg = getLevelConfig();
    const vb = getSafeVerticalBounds();
    const cellDefs = cfg.oxygenCells || (cfg.oxygenCell ? [{ id: "o1", cx: cfg.oxygenCell.cx, cy: cfg.oxygenCell.cy }] : []);
    const prevById = new Map(oxygenCells.map((c) => [c.id, c]));
    oxygenCells = cellDefs.map((def, idx) => {
      const prev = prevById.get(def.id);
      return {
        id: def.id,
        x: Math.round(Math.max(60, Math.min(worldWidth - 60, worldWidth * def.cx))),
        y: Math.round(Math.max(vb.topSafe + 20, Math.min(height - vb.bottomSafe - 40, height * def.cy))),
        collected: prev ? prev.collected : false,
        phase: idx * 1.7,
      };
    });

    const landPlat = findPlatform("landing");
    if (cfg.hasBeacon && landPlat) {
      dockingBeacon = {
        x: Math.round(landPlat.x + landPlat.w * 0.74),
        y: landPlat.y,
        active: true,
      };
    } else {
      dockingBeacon = { x: 0, y: 0, active: false };
    }

    const startPlat = findPlatform("start");
    if (cfg.hasRouteBeacon && startPlat) {
      routeBeacon = {
        x: Math.round(startPlat.x + startPlat.w * 0.78),
        y: startPlat.y,
        active: true,
        lit: l2Objectives.routeBeacon,
      };
    } else {
      routeBeacon = { x: 0, y: 0, active: false, lit: false };
    }

    const shuttlePlat = findPlatform("shuttle");
    if (cfg.hasShuttle && shuttlePlat) {
      shuttle = {
        x: Math.round(shuttlePlat.x + shuttlePlat.w * 0.62),
        y: shuttlePlat.y,
        active: true,
        sparkTimer: shuttle.sparkTimer || 0,
      };
    } else {
      shuttle = { x: 0, y: 0, active: false, sparkTimer: 0 };
    }

    const finalPlat = findPlatform("final_dock");
    if (cfg.hasFinalDock && finalPlat) {
      finalDock = {
        x: Math.round(finalPlat.x + finalPlat.w * 0.62),
        y: finalPlat.y,
        active: true,
      };
      strandedPilot = {
        x: Math.round(finalPlat.x + finalPlat.w * 0.66),
        y: finalPlat.y,
        active: true,
      };
    } else {
      finalDock = { x: 0, y: 0, active: false };
      strandedPilot = { x: 0, y: 0, active: false };
    }

    if (cfg.narrowApproach) {
      narrowGate = {
        x: Math.round(worldWidth * cfg.narrowApproach.cx),
        halfW: Math.round(cfg.narrowApproach.halfW * scale),
        gapTop: Math.round(height * cfg.narrowApproach.gapTopRatio),
        gapBottom: Math.round(height * cfg.narrowApproach.gapBottomRatio),
        active: true,
      };
    } else {
      narrowGate = { x: 0, halfW: 20, gapTop: 0, gapBottom: 0, active: false };
    }

    if (cfg.repairItem) {
      repairKit = {
        x: Math.round(Math.max(60, Math.min(worldWidth - 60, worldWidth * cfg.repairItem.cx))),
        y: Math.round(Math.max(116, Math.min(height - 135, height * cfg.repairItem.cy))),
        collected: repairKit ? repairKit.collected : false,
        active: true,
      };
    } else {
      repairKit = { x: 0, y: 0, collected: false, active: false };
    }
  }

  function buildDebris() {
    const cfg = getLevelConfig();
    debrisItems = cfg.debris.map((def) => ({
      id: def.id,
      kind: def.kind,
      baseX: worldWidth * def.cx,
      baseY: height * def.cy,
      x: worldWidth * def.cx,
      y: height * def.cy,
      prevX: worldWidth * def.cx,
      prevY: height * def.cy,
      vx: 0,
      vy: 0,
      ampX: worldWidth * def.ampX,
      ampY: height * def.ampY,
      speed: def.speed,
      phase: def.phase,
      r: Math.round(def.r * scale),
      angle: def.phase,
      rotSpeed: def.rotSpeed,
      trail: [],
    }));
  }

  function countCompletedObjectives() {
    return (
      (objectives.moved ? 1 : 0) +
      (objectives.foundAnchor ? 1 : 0) +
      (objectives.attached ? 1 : 0) +
      (objectives.reeledIn ? 1 : 0) +
      (objectives.swung ? 1 : 0) +
      (objectives.oxygenCell ? 1 : 0) +
      (objectives.docked ? 1 : 0)
    );
  }

  function allPriorObjectivesDone() {
    return (
      objectives.moved &&
      objectives.foundAnchor &&
      objectives.attached &&
      objectives.reeledIn &&
      objectives.swung &&
      objectives.oxygenCell
    );
  }

  function allPriorL2ObjectivesDone() {
    return (
      l2Objectives.routeBeacon &&
      l2Objectives.movingAnchor &&
      l2Objectives.avoidedDebris &&
      l2Objectives.servicePlatform &&
      l2Objectives.repairKit &&
      l2Objectives.secondAnchor
    );
  }

  function markL2Objective(key, toastText, playChime = true) {
    if (l2Objectives[key]) return;
    l2Objectives[key] = true;
    levelScore += 100;
    floatingTexts.push({
      x: player.x,
      y: player.y - player.h - 24,
      text: toastText,
      color: "#6ee7b7",
      life: 0,
      maxLife: 1.4,
    });
    if (playChime) {
      sound.playPickup();
    }
  }

  function allPriorL3ObjectivesDone() {
    return (
      l3Objectives.locateAnchors &&
      l3Objectives.safePath &&
      l3Objectives.twoCapsules &&
      l3Objectives.narrowApproach &&
      l3Objectives.activateCP &&
      l3Objectives.finalSwing
    );
  }

  function markL3Objective(key, toastText, playChime = true) {
    if (l3Objectives[key]) return;
    l3Objectives[key] = true;
    levelScore += 100;
    floatingTexts.push({
      x: player.x,
      y: player.y - player.h - 24,
      text: toastText,
      color: "#6ee7b7",
      life: 0,
      maxLife: 1.45,
    });
    if (playChime) {
      sound.playPickup();
    }
  }

  function countCollectedRescues() {
    let total = 0;
    for (let i = 0; i < rescueItems.length; i++) {
      if (rescueItems[i].collected) total++;
    }
    return total;
  }

  function buildCheckpoints() {
    const cfg = getLevelConfig();
    checkpoints = cfg.checkpoints.map((def) => {
      const p = findPlatform(def.id);
      return {
        id: def.id,
        code: def.code,
        platformLabel: def.platformLabel,
        order: def.order,
        x: p ? Math.round(p.x + p.w * def.xRatio) : 0,
        y: p ? p.y : 0,
        reached: def.order <= checkpointOrder,
      };
    });
  }

  function getCheckpoint(id) {
    return checkpoints.find((c) => c.id === id) || checkpoints[0];
  }

  function activateCheckpoint(platformId) {
    const cp = checkpoints.find((c) => c.id === platformId);
    if (!cp || cp.order <= checkpointOrder) return;
    checkpointOrder = cp.order;
    checkpointId = cp.id;
    checkpoints.forEach((c) => {
      c.reached = c.order <= checkpointOrder;
    });

    if (cp.order >= 2 && currentLevel === 3) {
      markL3Objective("activateCP", `✓ CHECKPOINT ${cp.code}`, false);
    }

    spawnBurstParticles(cp.x, cp.y - 22 * scale, 0, -1, 14, "52, 211, 153", 38, 125);
    rings.push({
      x: cp.x,
      y: cp.y - 22 * scale,
      radius: 8,
      maxRadius: 48,
      alpha: 0.92,
      color: "52, 211, 153",
    });
    floatingTexts.push({
      x: cp.x,
      y: cp.y - 46 * scale,
      text: `CHECKPOINT SAVED · ${cp.code}`,
      color: "#6ee7b7",
      life: 0,
      maxLife: 1.5,
    });
    sound.playCheckpoint();
    syncPlayerHUD();
  }

  function showRespawnNotice(title, text, isOxygen = false) {
    if (noticeTimer) {
      window.clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    respawnNoticeTitle.textContent = title;
    respawnNoticeText.textContent = text;
    respawnNotice.classList.toggle("is-oxygen", isOxygen);
    respawnNotice.hidden = false;

    noticeTimer = window.setTimeout(() => {
      respawnNotice.hidden = true;
      noticeTimer = null;
    }, 5600);
  }

  function hideRespawnNotice() {
    if (noticeTimer) {
      window.clearTimeout(noticeTimer);
      noticeTimer = null;
    }
    respawnNotice.hidden = true;
  }

  function cancelLevelTransition() {
    if (transitionDelayTimer) {
      window.clearTimeout(transitionDelayTimer);
      transitionDelayTimer = null;
    }
    if (transitionAutoTimer) {
      window.clearTimeout(transitionAutoTimer);
      transitionAutoTimer = null;
    }
    transitionTargetLevel = null;
    transitionFromLevel = null;
    levelTransition.hidden = true;
    transitionProgressFill.style.transition = "none";
    transitionProgressFill.style.width = "0%";
  }

  function updatePauseSummary() {
    const cfg = getLevelConfig();
    const cp = getCheckpoint(checkpointId);
    const collected = countCollectedRescues();
    const total = rescueItems.length || cfg.rescues.length;
    pauseTitle.textContent = cfg.name;
    pauseStats.textContent = `O₂ ${Math.round(oxygen)}% · SHD ${Math.round(shield)}% · Rescue ${collected}/${total} · ${cp ? cp.code : "CP-1"}`;
  }

  function pauseGame() {
    if (mode !== "playing" || isPaused || !victoryScreen.hidden) return;
    // Cancel any pending auto-transition so the game doesn't swap levels behind the pause menu
    if (transitionDelayTimer || transitionAutoTimer) {
      cancelLevelTransition();
    }
    isPaused = true;
    keys.left = false;
    keys.right = false;
    keys.up = false;
    keys.down = false;
    keys.jumpHeld = false;
    updatePauseSummary();
    btnPause.setAttribute("aria-pressed", "true");
    pauseModal.hidden = false;
    sound.playClick();
    btnResume.focus();
  }

  function resumeGame() {
    if (!isPaused) return;
    isPaused = false;
    btnPause.setAttribute("aria-pressed", "false");
    pauseModal.hidden = true;
    sound.playClick();
  }

  function togglePause() {
    if (mode !== "playing") return;
    if (isPaused) resumeGame();
    else pauseGame();
  }

  function startLevelTransition(fromLevel, toLevel) {
    cancelLevelTransition();
    transitionFromLevel = fromLevel;
    transitionTargetLevel = toLevel;

    const meta =
      toLevel === 2
        ? {
            badge: "Training Complete · 7/7",
            title: "Level 1 Complete",
            next: "Next: Level 2 · Debris Field",
            desc: "Activate the route beacon, swing from a moving anchor, dodge visible debris & repair the damaged shuttle.",
          }
        : {
            badge: "Shuttle Online · 7/7",
            title: "Level 2 Complete",
            next: "Next: Level 3 · Final Rescue",
            desc: "Navigate a longer orbital route, collect rescue capsules, pass the narrow approach & rescue the stranded pilot.",
          };

    // Brief celebratory pause before presenting the transition overlay
    transitionDelayTimer = window.setTimeout(() => {
      transitionDelayTimer = null;
      if (mode !== "playing" || !levelComplete) return;

      levelBanner.hidden = true;
      transitionBadge.textContent = meta.badge;
      transitionTitle.textContent = meta.title;
      transitionNext.textContent = meta.next;
      transitionDesc.textContent = meta.desc;
      btnTransitionReplay.textContent = `Replay L${fromLevel}`;
      btnTransitionNow.textContent = `Enter Level ${toLevel}`;

      transitionProgressFill.style.transition = "none";
      transitionProgressFill.style.width = "0%";
      levelTransition.hidden = false;
      btnTransitionNow.focus();

      // Trigger smooth fill on next paint
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          transitionProgressFill.style.transition = "width 2500ms linear";
          transitionProgressFill.style.width = "100%";
        });
      });

      transitionAutoTimer = window.setTimeout(() => {
        transitionAutoTimer = null;
        if (mode === "playing" && transitionTargetLevel === toLevel) {
          loadLevel(toLevel, true);
        }
      }, 2550);
    }, 850);
  }

  function findPlatform(id) {
    return platforms.find((p) => p.id === id) || platforms[0];
  }

  function placePlayerOnPlatform(platform, playSound = false) {
    if (!platform) return;
    player.x = platform.x + platform.w * 0.5;
    player.y = platform.y;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.currentPlatformId = platform.id;
    player.coyoteTimer = 0.12;
    player.jumpBufferTimer = 0;
    player.launchReady = true;
    player.launchAnimTimer = 0;
    player.squashX = 1.15;
    player.squashY = 0.86;
    player.respawnFade = 0;

    rings.push({
      x: player.x,
      y: player.y - player.h * 0.5,
      radius: 8,
      maxRadius: 46,
      alpha: 0.9,
      color: "56, 189, 248",
    });

    if (playSound) {
      sound.playRespawn();
    }
    syncPlayerHUD();
  }

  function placePlayerOnCheckpoint(cp, playSound = false) {
    if (!cp) return;
    const platform = findPlatform(cp.id);
    if (!platform) return;
    player.x = cp.x;
    player.y = cp.y;
    player.vx = 0;
    player.vy = 0;
    player.grounded = true;
    player.currentPlatformId = platform.id;
    player.coyoteTimer = 0.12;
    player.jumpBufferTimer = 0;
    player.launchReady = true;
    player.launchAnimTimer = 0;
    player.squashX = 1.15;
    player.squashY = 0.86;
    player.respawnFade = 0;

    rings.push({
      x: player.x,
      y: player.y - player.h * 0.5,
      radius: 8,
      maxRadius: 48,
      alpha: 0.92,
      color: "52, 211, 153",
    });

    if (playSound) {
      sound.playRespawn();
    }
    syncPlayerHUD();
  }

  function syncLevelSelectors() {
    btnSelectL1.classList.toggle("is-selected", currentLevel === 1);
    btnSelectL1.setAttribute("aria-pressed", String(currentLevel === 1));
    btnSelectL2.classList.toggle("is-selected", currentLevel === 2);
    btnSelectL2.setAttribute("aria-pressed", String(currentLevel === 2));
    btnSelectL3.classList.toggle("is-selected", currentLevel === 3);
    btnSelectL3.setAttribute("aria-pressed", String(currentLevel === 3));

    btnHudL1.classList.toggle("is-active", currentLevel === 1);
    btnHudL1.setAttribute("aria-pressed", String(currentLevel === 1));
    btnHudL2.classList.toggle("is-active", currentLevel === 2);
    btnHudL2.setAttribute("aria-pressed", String(currentLevel === 2));
    btnHudL3.classList.toggle("is-active", currentLevel === 3);
    btnHudL3.setAttribute("aria-pressed", String(currentLevel === 3));

    trainingBar.hidden = currentLevel !== 1;
    debrisBar.hidden = currentLevel !== 2;
    rescueBar.hidden = currentLevel !== 3;
  }

  function loadLevel(levelNum, playSound = false) {
    cancelLevelTransition();
    currentLevel = LEVELS[levelNum] ? levelNum : 1;
    cameraX = 0;
    syncLevelSelectors();
    buildPlatforms();
    buildAnchors();
    resetToStart(playSound);
  }

  function resetToStart(playSound = false) {
    cancelLevelTransition();
    hideVictoryScreen();
    isPaused = false;
    btnPause.setAttribute("aria-pressed", "false");
    pauseModal.hidden = true;
    levelScore = 0;
    checkpointId = "start";
    checkpointOrder = 0;
    cameraX = 0;
    attachedAnchor = null;
    tetherLength = 0;
    tetherTension = 0;
    reelVelocity = 0;
    reelWheelTarget = 0;
    swingMomentum = 0;
    releaseFlashTimer = 0;
    hitCooldown = 0;
    shieldRegenDelay = 0;
    shield = 100;
    shakeTimer = 0;
    oxygen = 100;
    levelComplete = false;
    objectives.moved = false;
    objectives.foundAnchor = false;
    objectives.attached = false;
    objectives.reeledIn = false;
    objectives.swung = false;
    objectives.oxygenCell = false;
    objectives.docked = false;
    objectives.moveDistance = 0;
    objectives.reelInDistance = 0;
    objectives.swingTime = 0;
    l2Objectives.routeBeacon = false;
    l2Objectives.movingAnchor = false;
    l2Objectives.avoidedDebris = false;
    l2Objectives.servicePlatform = false;
    l2Objectives.repairKit = false;
    l2Objectives.secondAnchor = false;
    l2Objectives.dockedShuttle = false;
    l3Objectives.locateAnchors = false;
    l3Objectives.safePath = false;
    l3Objectives.twoCapsules = false;
    l3Objectives.narrowApproach = false;
    l3Objectives.activateCP = false;
    l3Objectives.finalSwing = false;
    l3Objectives.rescuePilot = false;
    discoveredAnchorIds = new Set();
    usedAnchorIds = new Set();
    hitDuringDebrisPass = false;
    oxygenCells = [];
    repairKit.collected = false;
    buildPlatforms();
    buildAnchors();
    buildOxygenCellAndBeacon();
    buildDebris();
    buildCheckpoints();
    hideRespawnNotice();
    rescueItems = [];
    buildRescueItems();
    levelBanner.hidden = true;
    particles = [];
    rings = [];
    swingTrail = [];
    floatingTexts = [];
    pickupAnims = [];
    tetherLatchAnim = 1;
    dockAnim = 0;
    shuttleVisualTilt = 0.12;
    syncLevelSelectors();
    placePlayerOnCheckpoint(getCheckpoint("start"), playSound);
  }

  function resize() {
    const prevPlatformId = player.currentPlatformId || checkpointId || "start";
    const wasPlaying = mode === "playing";
    const prevWidth = width || window.innerWidth;

    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    scale = Math.max(0.68, Math.min(1.18, Math.min(width / 1180, height / 700)));

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildPlatforms();
    buildAnchors();
    buildRescueItems();
    buildOxygenCellAndBeacon();
    buildDebris();
    buildCheckpoints();
    generateStars();

    if (wasPlaying) {
      if (player.grounded) {
        const p = findPlatform(prevPlatformId);
        if (p) {
          player.x = p.x + p.w * 0.5;
          player.y = p.y;
        }
      } else {
        player.x = Math.max(24, Math.min(width - 24, (player.x / Math.max(1, prevWidth)) * width));
      }
    } else {
      placePlayerOnPlatform(findPlatform("start"), false);
    }
  }

  function generateStars() {
    const count = Math.max(120, Math.min(340, Math.floor((width * height) / 4800)));
    stars = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      const tintPick = Math.random();
      let color = "226, 238, 255";
      if (tintPick > 0.86) color = "186, 230, 253";
      else if (tintPick > 0.78) color = "253, 230, 180";

      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.45 + layer * 1.45,
        speed: 4 + layer * 14,
        alpha: 0.25 + layer * 0.7,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.8 + Math.random() * 2.2,
        color,
        parallax: 5 + layer * 18,
      });
    }
  }

  function spawnShootingStar() {
    const startX = Math.random() * width * 0.85;
    const startY = Math.random() * height * 0.4;
    const angle = (22 + Math.random() * 18) * (Math.PI / 180);
    const speed = 520 + Math.random() * 260;
    shootingStars.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0,
      maxLife: 0.55 + Math.random() * 0.35,
      length: 70 + Math.random() * 65,
    });
  }

  function spawnBurstParticles(x, y, dirX, dirY, count, color, speedMin, speedMax) {
    for (let i = 0; i < count; i++) {
      const spread = (Math.random() - 0.5) * 1.15;
      const baseAngle = Math.atan2(dirY, dirX) + spread;
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      particles.push({
        x,
        y,
        vx: Math.cos(baseAngle) * spd,
        vy: Math.sin(baseAngle) * spd,
        life: 0,
        maxLife: 0.26 + Math.random() * 0.26,
        radius: 1.8 + Math.random() * 2.8,
        color,
      });
    }
  }

  function syncSoundUI() {
    const enabled = sound.isEnabled();
    const labelText = enabled ? "Sound: On" : "Muted";
    const ariaText = enabled ? "Mute sound" : "Unmute sound";

    btnSound.setAttribute("aria-pressed", String(enabled));
    btnSound.setAttribute("aria-label", ariaText);
    btnHudSound.setAttribute("aria-pressed", String(enabled));
    btnHudSound.setAttribute("aria-label", ariaText);
    btnPauseMute.setAttribute("aria-pressed", String(enabled));
    btnPauseMute.setAttribute("aria-label", ariaText);

    soundIconOn.classList.toggle("is-hidden", !enabled);
    soundIconOff.classList.toggle("is-hidden", enabled);
    hudSoundIconOn.classList.toggle("is-hidden", !enabled);
    hudSoundIconOff.classList.toggle("is-hidden", enabled);

    soundLabel.textContent = labelText;
    hudSoundLabel.textContent = labelText;
    pauseSoundLabel.textContent = labelText;
  }

  function markObjective(key, toastText) {
    if (objectives[key]) return;
    objectives[key] = true;
    levelScore += 100;
    floatingTexts.push({
      x: player.x,
      y: player.y - player.h - 24,
      text: toastText,
      color: "#6ee7b7",
      life: 0,
      maxLife: 1.35,
    });
    if (key !== "docked" && key !== "oxygenCell") {
      sound.playPickup();
    }
  }

  function updateStepChip(el, done, active, numLabel) {
    el.classList.toggle("is-done", done);
    el.classList.toggle("is-active", !done && active);
    const badge = el.querySelector(".training-step__check");
    if (badge) {
      badge.textContent = done ? "✓" : numLabel;
    }
  }

  function syncPlayerHUD() {
    const cfg = getLevelConfig();
    const collected = countCollectedRescues();
    const total = rescueItems.length || cfg.rescues.length;
    const allCollected = collected >= total;

    const activeCp = getCheckpoint(checkpointId);
    hudLevelEl.textContent = cfg.name;
    rescueCountEl.textContent = `${collected} / ${total}`;
    rescueChip.classList.toggle("is-complete", allCollected);
    if (activeCp) {
      checkpointLabelEl.textContent = activeCp.code;
    }

    if (currentLevel === 1) {
      // Update all 7 progressive Level 1 objective pills
      const activeMove = !objectives.moved;
      const activeFind = objectives.moved && !objectives.foundAnchor;
      const activeAttach = objectives.foundAnchor && !objectives.attached;
      const activeReel = objectives.attached && !objectives.reeledIn;
      const activeSwing = objectives.reeledIn && !objectives.swung;
      const activeCell = objectives.swung && !objectives.oxygenCell;
      const activeDock = allPriorObjectivesDone() && !objectives.docked;

      updateStepChip(objMoveEl, objectives.moved, activeMove, "1");
      updateStepChip(objFindEl, objectives.foundAnchor, activeFind, "2");
      updateStepChip(objAttachEl, objectives.attached, activeAttach, "3");
      updateStepChip(objReelEl, objectives.reeledIn, activeReel, "4");
      updateStepChip(objSwingEl, objectives.swung, activeSwing, "5");
      updateStepChip(objCellEl, objectives.oxygenCell, activeCell, "6");
      updateStepChip(objDockEl, objectives.docked, activeDock, "7");

      if (levelComplete) {
        hudObjectiveEl.textContent = "All 7 objectives complete!";
        hudObjectiveEl.classList.add("is-ready");
      } else if (!objectives.moved) {
        hudObjectiveEl.textContent = "1/7 · Move across the LAUNCH pad (A/D)";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!objectives.foundAnchor) {
        hudObjectiveEl.textContent = "2/7 · Approach an anchor until it highlights";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!objectives.attached) {
        hudObjectiveEl.textContent = "3/7 · Press E to attach your tether";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!objectives.reeledIn) {
        hudObjectiveEl.textContent = "4/7 · Hold W / ↑ (or wheel up) to reel in";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!objectives.swung) {
        hudObjectiveEl.textContent = "5/7 · Pump A/D while tethered to swing";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!objectives.oxygenCell) {
        hudObjectiveEl.textContent = "6/7 · Collect the glowing O₂ cell";
        hudObjectiveEl.classList.remove("is-ready");
      } else {
        hudObjectiveEl.textContent = "7/7 · Dock safely at the LANDING beacon";
        hudObjectiveEl.classList.add("is-ready");
      }
    } else if (currentLevel === 2) {
      // Level 2: Debris Field — 7 clear progressive objectives
      updateStepChip(l2BeaconEl, l2Objectives.routeBeacon, !l2Objectives.routeBeacon, "1");
      updateStepChip(l2MovingAnchorEl, l2Objectives.movingAnchor, l2Objectives.routeBeacon && !l2Objectives.movingAnchor, "2");
      updateStepChip(l2AvoidDebrisEl, l2Objectives.avoidedDebris, l2Objectives.movingAnchor && !l2Objectives.avoidedDebris, "3");
      updateStepChip(l2ServiceEl, l2Objectives.servicePlatform, l2Objectives.avoidedDebris && !l2Objectives.servicePlatform, "4");
      updateStepChip(l2RepairItemEl, l2Objectives.repairKit, l2Objectives.servicePlatform && !l2Objectives.repairKit, "5");
      updateStepChip(l2SecondAnchorEl, l2Objectives.secondAnchor, l2Objectives.repairKit && !l2Objectives.secondAnchor, "6");
      updateStepChip(l2ShuttleEl, l2Objectives.dockedShuttle, allPriorL2ObjectivesDone() && !l2Objectives.dockedShuttle, "7");

      if (levelComplete) {
        hudObjectiveEl.textContent = "All 7 objectives complete — shuttle online!";
        hudObjectiveEl.classList.add("is-ready");
      } else if (!l2Objectives.routeBeacon) {
        hudObjectiveEl.textContent = "1/7 · Activate the Route Beacon on AIRLOCK";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l2Objectives.movingAnchor) {
        hudObjectiveEl.textContent = "2/7 · Attach to the moving anchor D-01 [E]";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l2Objectives.avoidedDebris) {
        hudObjectiveEl.textContent = "3/7 · Swing or hop past moving debris safely";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l2Objectives.servicePlatform) {
        hudObjectiveEl.textContent = "4/7 · Land on the SERVICE platform";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l2Objectives.repairKit) {
        hudObjectiveEl.textContent = "5/7 · Collect the golden Repair Kit";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l2Objectives.secondAnchor) {
        hudObjectiveEl.textContent = "6/7 · Attach to a second anchor (D-02 or D-03)";
        hudObjectiveEl.classList.remove("is-ready");
      } else {
        hudObjectiveEl.textContent = "7/7 · Dock at the SHUTTLE to repair it!";
        hudObjectiveEl.classList.add("is-ready");
      }
    } else {
      // Level 3: Final Rescue — 7 clear progressive objectives & route progress
      const pct = Math.max(0, Math.min(100, Math.round((player.x / Math.max(1, worldWidth - 110)) * 100)));
      const capDoneCount = Math.min(2, collected);
      l3RoutePctEl.textContent = `Route ${pct}%`;
      l3CapsulesLabelEl.textContent = `Capsules ${capDoneCount}/2`;

      updateStepChip(l3AnchorsEl, l3Objectives.locateAnchors, !l3Objectives.locateAnchors, "1");
      updateStepChip(l3SafePathEl, l3Objectives.safePath, l3Objectives.locateAnchors && !l3Objectives.safePath, "2");
      updateStepChip(l3CapsulesEl, l3Objectives.twoCapsules, l3Objectives.safePath && !l3Objectives.twoCapsules, "3");
      updateStepChip(l3NarrowEl, l3Objectives.narrowApproach, l3Objectives.twoCapsules && !l3Objectives.narrowApproach, "4");
      updateStepChip(l3CheckpointEl, l3Objectives.activateCP, l3Objectives.narrowApproach && !l3Objectives.activateCP, "5");
      updateStepChip(l3FinalSwingEl, l3Objectives.finalSwing, l3Objectives.activateCP && !l3Objectives.finalSwing, "6");
      updateStepChip(l3PilotEl, l3Objectives.rescuePilot, allPriorL3ObjectivesDone() && !l3Objectives.rescuePilot, "7");

      if (levelComplete) {
        hudObjectiveEl.textContent = "All 7 objectives complete — pilot rescued!";
        hudObjectiveEl.classList.add("is-ready");
      } else if (!l3Objectives.locateAnchors) {
        hudObjectiveEl.textContent = `1/7 · Locate route anchors (${discoveredAnchorIds.size}/2)`;
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l3Objectives.safePath) {
        hudObjectiveEl.textContent = "2/7 · Choose safe path (R-02 or RELAY ALPHA)";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l3Objectives.twoCapsules) {
        hudObjectiveEl.textContent = `3/7 · Collect two rescue capsules (${capDoneCount}/2)`;
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l3Objectives.narrowApproach) {
        hudObjectiveEl.textContent = "4/7 · Pass cleanly through the Narrow Approach gate";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l3Objectives.activateCP) {
        hudObjectiveEl.textContent = "5/7 · Activate COMMS HUB or RELAY BETA checkpoint";
        hudObjectiveEl.classList.remove("is-ready");
      } else if (!l3Objectives.finalSwing) {
        hudObjectiveEl.textContent = "6/7 · Make the final swing on R-05 or R-06";
        hudObjectiveEl.classList.remove("is-ready");
      } else {
        hudObjectiveEl.textContent = "7/7 · Rescue the pilot inside DOCKING BAY!";
        hudObjectiveEl.classList.add("is-ready");
      }
    }

    const o2Rounded = Math.max(0, Math.min(100, Math.round(oxygen)));
    o2Bar.style.width = `${o2Rounded}%`;
    o2Value.textContent = `${o2Rounded}%`;
    o2Meter.setAttribute("aria-valuenow", String(o2Rounded));
    o2Bar.classList.toggle("is-critical", o2Rounded <= 20);
    o2Bar.classList.toggle("is-low", o2Rounded > 20 && o2Rounded <= 40);

    const shdRounded = Math.max(0, Math.min(100, Math.round(shield)));
    shieldBar.style.width = `${shdRounded}%`;
    shieldValue.textContent = `${shdRounded}%`;
    shieldMeter.setAttribute("aria-valuenow", String(shdRounded));
    shieldBar.classList.toggle("is-critical", shdRounded <= 25);
    shieldBar.classList.toggle("is-low", shdRounded > 25 && shdRounded <= 50);

    if (attachedAnchor) {
      const bounds = getTetherBounds();
      const lengthPct = Math.round(((tetherLength - bounds.min) / Math.max(1, bounds.max - bounds.min)) * 100);
      const momPct = Math.round(swingMomentum * 100);
      if (reelVelocity < -18 * scale) {
        hudStatusLabel.textContent = `Reeling In · ${lengthPct}%`;
      } else if (reelVelocity > 18 * scale) {
        hudStatusLabel.textContent = `Reeling Out · ${lengthPct}%`;
      } else if (!player.grounded && momPct >= 35) {
        hudStatusLabel.textContent = `Swing · ${momPct}%`;
      } else {
        hudStatusLabel.textContent = `Tethered (${attachedAnchor.label}) · ${lengthPct}%`;
      }
      statusDot.classList.remove("is-recharging", "is-anchor");
      statusDot.classList.add("is-tethered");
    } else if (nearestAnchor) {
      hudStatusLabel.textContent = `Press E · ${nearestAnchor.label}`;
      statusDot.classList.remove("is-recharging", "is-tethered");
      statusDot.classList.add("is-anchor");
    } else if (player.launchReady) {
      hudStatusLabel.textContent = "Thruster Ready";
      statusDot.classList.remove("is-recharging", "is-anchor", "is-tethered");
    } else {
      hudStatusLabel.textContent = "Land to Recharge";
      statusDot.classList.remove("is-anchor", "is-tethered");
      statusDot.classList.add("is-recharging");
    }

    if (attachedAnchor) {
      if (reelVelocity < -18 * scale) {
        playerStateLabel.textContent = "Reeling In";
        playerStateLabel.style.color = "#38bdf8";
      } else if (reelVelocity > 18 * scale) {
        playerStateLabel.textContent = "Reeling Out";
        playerStateLabel.style.color = "#fbbf24";
      } else if (!player.grounded && swingMomentum >= 0.48 && player.vy < 40 * scale) {
        playerStateLabel.textContent = "Release Window!";
        playerStateLabel.style.color = "#fbbf24";
      } else {
        playerStateLabel.textContent = "Swinging";
        playerStateLabel.style.color = "#34d399";
      }
    } else if (releaseFlashTimer > 0) {
      playerStateLabel.textContent = "Swing Release!";
      playerStateLabel.style.color = "#fbbf24";
    } else if (player.grounded) {
      const plat = findPlatform(player.currentPlatformId);
      playerStateLabel.textContent = plat ? `Safe: ${plat.label}` : "On Platform";
      playerStateLabel.style.color = "#7dd3fc";
    } else if (nearestAnchor) {
      playerStateLabel.textContent = "Anchor In Range";
      playerStateLabel.style.color = "#fbbf24";
    } else if (player.launchAnimTimer > 0) {
      playerStateLabel.textContent = "Launching";
      playerStateLabel.style.color = "#f59e0b";
    } else {
      playerStateLabel.textContent = "In Orbit";
      playerStateLabel.style.color = "#cbd5e1";
    }
  }

  function openInstructions() {
    if (!instructionsModal.hidden) return;
    sound.playClick();
    lastFocusBeforeModal = document.activeElement;
    instructionsModal.hidden = false;
    btnCloseInstructions.focus();
  }

  function closeInstructions() {
    if (instructionsModal.hidden) return;
    sound.playClick();
    instructionsModal.hidden = true;
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === "function") {
      lastFocusBeforeModal.focus();
    } else {
      btnInstructions.focus();
    }
  }

  function enterGame() {
    sound.playLaunch();
    mode = "playing";
    instructionsModal.hidden = true;
    resetCampaign();
    keys.left = false;
    keys.right = false;
    keys.up = false;
    keys.down = false;
    keys.jumpHeld = false;
    buildPlatforms();
    buildAnchors();
    lastLockedAnchorId = null;
    nearestAnchor = null;
    attachedAnchor = null;
    tetherLength = 0;
    tetherTension = 0;
    reelVelocity = 0;
    reelWheelTarget = 0;
    swingMomentum = 0;
    releaseFlashTimer = 0;
    swingTrail = [];
    resetToStart(false);

    titleScreen.classList.remove("is-active");
    window.setTimeout(() => {
      if (mode === "playing") {
        titleScreen.hidden = true;
      }
    }, 240);

    gameScreen.hidden = false;
    requestAnimationFrame(() => {
      gameScreen.classList.add("is-active");
    });
  }

  function returnToTitle() {
    sound.playClick();
    mode = "title";
    isPaused = false;
    btnPause.setAttribute("aria-pressed", "false");
    pauseModal.hidden = true;
    cancelLevelTransition();
    hideVictoryScreen();
    hideRespawnNotice();
    attachedAnchor = null;
    tetherLength = 0;
    tetherTension = 0;
    reelVelocity = 0;
    reelWheelTarget = 0;
    swingMomentum = 0;
    releaseFlashTimer = 0;
    swingTrail = [];
    keys.left = false;
    keys.right = false;
    keys.up = false;
    keys.down = false;
    keys.jumpHeld = false;

    gameScreen.classList.remove("is-active");
    window.setTimeout(() => {
      if (mode === "title") {
        gameScreen.hidden = true;
      }
    }, 240);

    titleScreen.hidden = false;
    requestAnimationFrame(() => {
      titleScreen.classList.add("is-active");
      btnPlay.focus();
    });
  }

  // Player actions
  function triggerJump() {
    const jumpSpeed = 468 * scale;
    player.vy = -jumpSpeed;
    player.grounded = false;
    player.currentPlatformId = null;
    player.coyoteTimer = 0;
    player.jumpBufferTimer = 0;
    player.squashX = 0.8;
    player.squashY = 1.24;

    spawnBurstParticles(player.x, player.y, 0, 1, 8, "186, 230, 253", 35, 95);
    sound.playJump();
    syncPlayerHUD();
  }

  function attachTether(anchor) {
    if (!anchor) return;
    attachedAnchor = anchor;
    const bounds = getTetherBounds();
    const dx = player.x - anchor.x;
    const dy = player.y - player.h * 0.52 - anchor.y;
    const dist = Math.hypot(dx, dy);
    tetherLength = Math.max(bounds.min, Math.min(bounds.max, Math.max(66 * scale, dist)));
    tetherTension = 0.25;
    tetherLatchAnim = 0;
    reelVelocity = 0;
    reelWheelTarget = 0;
    reelSoundTimer = 0;

    spawnBurstParticles(anchor.x, anchor.y, dx || 0, dy || 1, 10, "56, 189, 248", 35, 110);
    spawnBurstParticles(player.x - player.facing * 6 * scale, player.y - player.h * 0.56 * scale, -dx || 0, -dy || -1, 6, "251, 191, 36", 25, 80);
    rings.push({
      x: anchor.x,
      y: anchor.y,
      radius: 8,
      maxRadius: 42,
      alpha: 0.9,
      color: "52, 211, 153",
    });

    sound.playTether(true);
    if (currentLevel === 1) {
      markObjective("foundAnchor", "✓ ANCHOR FOUND");
      markObjective("attached", "✓ TETHER ATTACHED");
    } else if (currentLevel === 2) {
      usedAnchorIds.add(anchor.id);
      if (anchor.isMoving) {
        markL2Objective("movingAnchor", "✓ MOVING ANCHOR");
      }
      if (usedAnchorIds.size >= 2) {
        markL2Objective("secondAnchor", "✓ 2ND ANCHOR USED");
      }
    } else {
      discoveredAnchorIds.add(anchor.id);
      if (discoveredAnchorIds.size >= 2) {
        markL3Objective("locateAnchors", "✓ ANCHORS LOCATED");
      }
      if (anchor.id === "f2") {
        markL3Objective("safePath", "✓ SAFE PATH CHOSEN");
      }
    }
    syncPlayerHUD();
  }

  function detachTether(playAudio = true, allowReleaseBoost = true) {
    if (!attachedAnchor) return;
    const a = attachedAnchor;
    const wasAirborne = !player.grounded;
    const releaseSpeed = Math.hypot(player.vx, player.vy);
    const strongSweetSpot =
      allowReleaseBoost &&
      wasAirborne &&
      releaseSpeed > 200 * scale &&
      player.vy < 90 * scale;

    attachedAnchor = null;
    tetherLength = 0;
    tetherTension = 0;
    reelVelocity = 0;
    reelWheelTarget = 0;
    swingMomentum = 0;

    // Give a clean upward lift boost when timing a release during an upswing
    if (strongSweetSpot) {
      const lift = (52 + Math.min(34, (releaseSpeed / scale - 200) * 0.14)) * scale;
      player.vy = Math.min(player.vy - lift, -210 * scale);
      // Slight forward momentum carry so gaps feel crisp and rewarding
      if (Math.abs(player.vx) > 60 * scale) {
        player.vx *= 1.08;
      }
      releaseFlashTimer = 0.65;
      player.squashX = 0.84;
      player.squashY = 1.18;
      spawnBurstParticles(player.x, player.y - player.h * 0.45, -player.vx * 0.01, 0.5, 10, "251, 191, 36", 45, 125);
      rings.push({
        x: player.x,
        y: player.y - player.h * 0.5,
        radius: 6,
        maxRadius: 36,
        alpha: 0.78,
        color: "251, 191, 36",
      });
    }

    // Prevent runaway slingshot release speed on detach
    clampSpeed(530 * scale, 0.88);

    spawnBurstParticles(a.x, a.y, player.x - a.x, player.y - a.y, 7, "148, 163, 184", 25, 80);
    rings.push({
      x: a.x,
      y: a.y,
      radius: 10,
      maxRadius: 34,
      alpha: 0.65,
      color: strongSweetSpot ? "251, 191, 36" : "125, 211, 252",
    });

    if (playAudio) {
      sound.playSwingRelease(strongSweetSpot);
    }
    syncPlayerHUD();
  }

  function toggleTether() {
    if (mode !== "playing") return;
    if (attachedAnchor) {
      detachTether(true);
    } else if (nearestAnchor) {
      attachTether(nearestAnchor);
    }
  }

  function triggerLaunch(targetX = null, targetY = null) {
    if (mode !== "playing" || !player.launchReady) return;
    if (attachedAnchor) {
      detachTether(false, false);
    }

    let dirX = 0;
    let dirY = -1;

    if (targetX !== null && targetY !== null) {
      const dx = targetX - player.x;
      const dy = targetY - (player.y - player.h * 0.5);
      const dist = Math.hypot(dx, dy) || 1;
      dirX = dx / dist;
      dirY = dy / dist;
      // Keep launches feeling buoyant and upward-assisted when clicking near level
      if (dirY > -0.25) {
        dirY = -0.58;
        const norm = Math.hypot(dirX, dirY) || 1;
        dirX /= norm;
        dirY /= norm;
      }
    } else {
      const moveInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      if (moveInput !== 0) {
        dirX = moveInput * 0.68;
        dirY = -0.73;
      } else {
        dirX = player.facing * 0.28;
        dirY = -0.96;
      }
    }

    const launchSpeed = 590 * scale;
    player.vx = dirX * launchSpeed;
    player.vy = dirY * launchSpeed;
    if (Math.abs(dirX) > 0.08) {
      player.facing = dirX >= 0 ? 1 : -1;
    }

    player.grounded = false;
    player.currentPlatformId = null;
    player.coyoteTimer = 0;
    player.launchReady = false;
    player.launchAnimTimer = 0.28;
    player.squashX = 0.76;
    player.squashY = 1.28;

    spawnBurstParticles(
      player.x - player.facing * 8,
      player.y - 10,
      -dirX,
      -dirY,
      16,
      "251, 191, 36",
      70,
      200
    );
    spawnBurstParticles(
      player.x - player.facing * 8,
      player.y - 10,
      -dirX,
      -dirY,
      8,
      "125, 211, 252",
      50,
      140
    );
    rings.push({
      x: player.x,
      y: player.y - player.h * 0.45,
      radius: 6,
      maxRadius: 34,
      alpha: 0.75,
      color: "245, 158, 11",
    });

    sound.playLaunchBurst();
    syncPlayerHUD();
  }

  // Event wiring
  btnPlay.addEventListener("click", enterGame);
  btnInstructions.addEventListener("click", openInstructions);
  btnSound.addEventListener("click", () => {
    sound.toggle();
    syncSoundUI();
  });
  btnHudSound.addEventListener("click", () => {
    sound.toggle();
    syncSoundUI();
  });
  btnReset.addEventListener("click", () => {
    resetToStart(true);
    btnReset.blur();
  });
  btnReplayLevel.addEventListener("click", () => {
    resetToStart(true);
    btnReplayLevel.blur();
  });
  btnNextLevel.addEventListener("click", () => {
    const next = currentLevel < 3 ? currentLevel + 1 : 1;
    loadLevel(next, true);
    btnNextLevel.blur();
  });
  btnTransitionReplay.addEventListener("click", () => {
    const target = transitionFromLevel || currentLevel;
    loadLevel(target, true);
    btnTransitionReplay.blur();
  });
  btnTransitionNow.addEventListener("click", () => {
    const target = transitionTargetLevel || (currentLevel < 3 ? currentLevel + 1 : 1);
    loadLevel(target, true);
    btnTransitionNow.blur();
  });
  btnVictoryMenu.addEventListener("click", () => {
    returnToTitle();
  });
  btnVictoryReplay.addEventListener("click", () => {
    sound.playLaunch();
    resetCampaign();
    loadLevel(1, false);
    btnVictoryReplay.blur();
  });
  btnSelectL1.addEventListener("click", () => {
    sound.playClick();
    currentLevel = 1;
    syncLevelSelectors();
  });
  btnSelectL2.addEventListener("click", () => {
    sound.playClick();
    currentLevel = 2;
    syncLevelSelectors();
  });
  btnSelectL3.addEventListener("click", () => {
    sound.playClick();
    currentLevel = 3;
    syncLevelSelectors();
  });
  btnHudL1.addEventListener("click", () => {
    sound.playClick();
    loadLevel(1, false);
    btnHudL1.blur();
  });
  btnHudL2.addEventListener("click", () => {
    sound.playClick();
    loadLevel(2, false);
    btnHudL2.blur();
  });
  btnHudL3.addEventListener("click", () => {
    sound.playClick();
    loadLevel(3, false);
    btnHudL3.blur();
  });
  btnPause.addEventListener("click", () => {
    togglePause();
    btnPause.blur();
  });
  btnResume.addEventListener("click", resumeGame);
  btnPauseRestart.addEventListener("click", () => {
    resetToStart(true);
    btnPauseRestart.blur();
  });
  btnPauseMute.addEventListener("click", () => {
    sound.toggle();
    syncSoundUI();
  });
  btnPauseMenu.addEventListener("click", () => {
    returnToTitle();
  });
  document.querySelectorAll("[data-resume-game]").forEach((el) => {
    el.addEventListener("click", resumeGame);
  });
  btnBack.addEventListener("click", returnToTitle);
  btnDismissNotice.addEventListener("click", hideRespawnNotice);

  [
    btnPlay,
    btnInstructions,
    btnSound,
    btnSelectL1,
    btnSelectL2,
    btnSelectL3,
    btnBack,
    btnHudL1,
    btnHudL2,
    btnHudL3,
    btnPause,
    btnReset,
    btnResume,
    btnPauseRestart,
    btnPauseMute,
    btnPauseMenu,
    btnReplayLevel,
    btnNextLevel,
    btnTransitionReplay,
    btnTransitionNow,
    btnVictoryMenu,
    btnVictoryReplay,
    btnHudSound,
  ].forEach((btn) => {
    btn.addEventListener("mouseenter", () => sound.playHover());
  });

  document.querySelectorAll("[data-close-instructions]").forEach((el) => {
    el.addEventListener("click", closeInstructions);
  });

  window.addEventListener(
    "pointerdown",
    () => {
      sound.unlock();
    },
    { once: true }
  );

  window.addEventListener("mousemove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.normX = (event.clientX / Math.max(1, width)) * 2 - 1;
    pointer.normY = (event.clientY / Math.max(1, height)) * 2 - 1;
    pointer.active = true;
  });

  canvas.addEventListener("pointerdown", (event) => {
    if (mode === "playing" && !isPaused) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      triggerLaunch(event.clientX + cameraX, event.clientY);
    }
  });

  window.addEventListener(
    "wheel",
    (event) => {
      if (mode !== "playing" || isPaused || !attachedAnchor) return;
      event.preventDefault();
      // Wheel up (negative deltaY) reels IN; wheel down reels OUT
      const step = Math.sign(event.deltaY) * 26 * scale;
      reelWheelTarget = Math.max(-72 * scale, Math.min(72 * scale, reelWheelTarget + step));
    },
    { passive: false }
  );

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!instructionsModal.hidden) {
        closeInstructions();
      } else if (mode === "playing") {
        togglePause();
      }
      return;
    }

    if (event.key === "m" || event.key === "M") {
      if (!event.repeat) {
        sound.toggle();
        syncSoundUI();
      }
      return;
    }

    if (mode === "playing" && (event.key === "p" || event.key === "P")) {
      if (!event.repeat) {
        togglePause();
      }
      return;
    }

    if (mode !== "playing" || isPaused) return;

    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
      keys.left = true;
      event.preventDefault();
    } else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
      keys.right = true;
      event.preventDefault();
    } else if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
      if (event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      keys.up = true;
      // When tethered, W/Up reels in smoothly; when free, it jumps
      if (!attachedAnchor) {
        if (!event.repeat) {
          player.jumpBufferTimer = 0.13;
        }
        keys.jumpHeld = true;
      }
    } else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
      if (event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      keys.down = true;
    } else if (event.code === "Space") {
      if (event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      if (!event.repeat) {
        if (attachedAnchor && !player.grounded) {
          detachTether(true, true);
        } else {
          player.jumpBufferTimer = 0.13;
        }
      }
      keys.jumpHeld = true;
    } else if (event.key === "Shift") {
      if (!event.repeat) {
        triggerLaunch();
      }
    } else if (event.key === "e" || event.key === "E") {
      if (!event.repeat) {
        toggleTether();
      }
    } else if (event.key === "r" || event.key === "R") {
      resetToStart(true);
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
      keys.left = false;
    } else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
      keys.right = false;
    } else if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
      keys.up = false;
      keys.jumpHeld = false;
      if (mode === "playing" && !attachedAnchor && player.vy < -150 * scale && player.launchAnimTimer <= 0) {
        player.vy *= 0.56;
      }
    } else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
      keys.down = false;
    } else if (event.code === "Space") {
      keys.jumpHeld = false;
      // Variable jump height: release early while rising to trim arc cleanly
      if (mode === "playing" && player.vy < -150 * scale && player.launchAnimTimer <= 0) {
        player.vy *= 0.56;
      }
    }
  });

  window.addEventListener("blur", () => {
    keys.left = false;
    keys.right = false;
    keys.up = false;
    keys.down = false;
    keys.jumpHeld = false;
  });

  window.addEventListener("resize", resize);

  // Simulation update for active astronaut platformer
  function updatePlayer(dt) {
    const gravity = 780 * scale;
    const maxRunSpeed = 295 * scale;
    const groundAccel = 1950 * scale;
    const airAccel = 1120 * scale;
    const groundFriction = 1480 * scale;
    const airDrag = 140 * scale;

    const moveInput = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    if (moveInput !== 0) {
      player.facing = moveInput;
      const accel = player.grounded ? groundAccel : airAccel;
      player.vx += moveInput * accel * dt;
      // Allow launch bursts to exceed run speed temporarily before gently damping down
      if (player.grounded || Math.abs(player.vx) <= maxRunSpeed) {
        player.vx = Math.max(-maxRunSpeed, Math.min(maxRunSpeed, player.vx));
      } else {
        player.vx *= Math.pow(0.96, dt * 60);
      }
    } else {
      const drag = player.grounded ? groundFriction : airDrag;
      if (Math.abs(player.vx) <= drag * dt) {
        player.vx = 0;
      } else {
        player.vx -= Math.sign(player.vx) * drag * dt;
      }
    }

    // Coyote time & jump buffer
    if (player.grounded) {
      player.coyoteTimer = 0.12;
    } else {
      player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
    }

    if (player.jumpBufferTimer > 0) {
      player.jumpBufferTimer = Math.max(0, player.jumpBufferTimer - dt);
      if (player.coyoteTimer > 0) {
        triggerJump();
      }
    }

    if (player.launchAnimTimer > 0) {
      player.launchAnimTimer = Math.max(0, player.launchAnimTimer - dt);
      if (Math.random() < 0.7) {
        spawnBurstParticles(
          player.x - player.facing * 8,
          player.y - 8,
          -player.vx * 0.01,
          -player.vy * 0.01 + 0.5,
          1,
          Math.random() < 0.65 ? "245, 158, 11" : "125, 211, 252",
          20,
          65
        );
      }
    }

    const prevY = player.y;
    const prevGrounded = player.grounded;
    const bodyOffsetY = player.h * 0.52;

    player.vy = Math.min(620 * scale, player.vy + gravity * dt);

    // Smooth cable reeling & controlled pendulum swing when tethered
    if (attachedAnchor) {
      const bounds = getTetherBounds();
      const maxReelSpeed = 165 * scale;
      const keyReelDir = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);

      let targetReelVel = keyReelDir * maxReelSpeed;
      if (Math.abs(reelWheelTarget) > 0.5) {
        const wheelStep = Math.sign(reelWheelTarget) * Math.min(Math.abs(reelWheelTarget), 240 * scale * dt);
        reelWheelTarget -= wheelStep;
        if (dt > 0.0001) {
          targetReelVel += Math.max(-maxReelSpeed, Math.min(maxReelSpeed, (wheelStep / dt) * 0.55));
        }
      }
      targetReelVel = Math.max(-maxReelSpeed, Math.min(maxReelSpeed, targetReelVel));

      // Smoothly ease reel speed in/out to avoid jerky pulls
      reelVelocity += (targetReelVel - reelVelocity) * Math.min(1, dt * 11);
      if (Math.abs(reelVelocity) < 2 && keyReelDir === 0 && Math.abs(reelWheelTarget) < 0.5) {
        reelVelocity = 0;
      }

      const prevLength = tetherLength;
      tetherLength = Math.max(bounds.min, Math.min(bounds.max, tetherLength + reelVelocity * dt));

      // Objective 4: Reel In (specifically shortening the cable)
      if (tetherLength < prevLength - 0.15) {
        objectives.reelInDistance += prevLength - tetherLength;
        if (!objectives.reeledIn && objectives.reelInDistance >= 12 * scale) {
          markObjective("reeledIn", "✓ REELED IN");
        }
      }

      // Zero reelVelocity cleanly when hitting cable min/max stop
      if (tetherLength === bounds.min && reelVelocity < 0) reelVelocity = 0;
      if (tetherLength === bounds.max && reelVelocity > 0) reelVelocity = 0;

      // Subtle throttled winch audio tick while actually changing cable length
      reelSoundTimer = Math.max(0, reelSoundTimer - dt);
      if (Math.abs(tetherLength - prevLength) > 0.45 && reelSoundTimer <= 0) {
        sound.playReelTick(tetherLength < prevLength);
        reelSoundTimer = 0.16;
      }

      // Tangential swing pump (strongest near bottom arc so swings build smoothly)
      if (!player.grounded && moveInput !== 0) {
        const rx = player.x - attachedAnchor.x;
        const ry = player.y - bodyOffsetY - attachedAnchor.y;
        const rdist = Math.hypot(rx, ry) || 1;
        const radiusFactor = Math.max(0.45, Math.min(1, rdist / (105 * scale)));
        const tx = -ry / rdist;
        const ty = rx / rdist;
        const swingDir = tx >= 0 ? moveInput : -moveInput;
        // Bottom-arc sweet spot multiplier rewards rhythmic pumping
        const arcAlignment = Math.abs(tx);
        const pumpMultiplier = 0.72 + arcAlignment * 0.55;
        const thrust = 310 * scale * radiusFactor * pumpMultiplier * dt;
        player.vx += tx * swingDir * thrust;
        player.vy += ty * swingDir * thrust;
      }
    } else {
      reelVelocity = 0;
      reelWheelTarget = 0;
    }

    // Soft speed damping & hard ceiling prevent uncontrollable speeds
    if (attachedAnchor) {
      clampSpeed(520 * scale, 0.86);
    } else {
      clampSpeed(610 * scale, 0.9);
    }

    player.x += player.vx * dt;
    player.y += player.vy * dt;

    if (!objectives.moved && Math.abs(player.vx) > 20) {
      objectives.moveDistance += Math.abs(player.vx) * dt;
      if (objectives.moveDistance >= 34 * scale) {
        markObjective("moved", "✓ MOVED");
      }
    }

    // Enforce taut tether cable constraint (pendulum swing + smooth reeling)
    if (attachedAnchor) {
      const dx = player.x - attachedAnchor.x;
      const dy = player.y - bodyOffsetY - attachedAnchor.y;
      const dist = Math.hypot(dx, dy) || 1;

      if (dist >= tetherLength) {
        const nx = dx / dist;
        const ny = dy / dist;
        player.x = attachedAnchor.x + nx * tetherLength;
        player.y = attachedAnchor.y + ny * tetherLength + bodyOffsetY;

        const radialVel = player.vx * nx + player.vy * ny;
        // Clamp outward radial velocity cleanly; cap inward reel pull speed
        if (radialVel > 0) {
          player.vx -= radialVel * nx;
          player.vy -= radialVel * ny;
          const load = Math.min(1, radialVel / (250 * scale));
          tetherTension += (Math.max(0.35, load) - tetherTension) * Math.min(1, dt * 14);
        } else {
          const maxInward = 200 * scale;
          if (radialVel < -maxInward) {
            const excess = radialVel + maxInward;
            player.vx -= excess * nx;
            player.vy -= excess * ny;
          }
          tetherTension += ((reelVelocity < -10 ? 0.52 : 0.28) - tetherTension) * Math.min(1, dt * 8);
        }

        // Smooth pull assist while actively reeling in against gravity
        if (reelVelocity < -10 * scale) {
          const desiredInward = Math.max(-200 * scale, reelVelocity * 0.92);
          const curRadial = player.vx * nx + player.vy * ny;
          if (curRadial > desiredInward) {
            const delta = (desiredInward - curRadial) * Math.min(1, dt * 9);
            player.vx += nx * delta;
            player.vy += ny * delta;
          }
        }

        // Light pendulum damping preserves satisfying momentum through each swing arc
        player.vx *= Math.pow(0.9965, dt * 60);
        player.vy *= Math.pow(0.9965, dt * 60);
      } else if (reelVelocity < -10 * scale && dist > tetherLength * 0.92) {
        const nx = dx / dist;
        const ny = dy / dist;
        const curRadial = player.vx * nx + player.vy * ny;
        if (curRadial > reelVelocity * 0.6) {
          const delta = (reelVelocity * 0.6 - curRadial) * Math.min(1, dt * 6);
          player.vx += nx * delta;
          player.vy += ny * delta;
        }
        tetherTension += (0.25 - tetherTension) * Math.min(1, dt * 8);
      } else {
        tetherTension += (0 - tetherTension) * Math.min(1, dt * 10);
      }

      // Final post-constraint safety clamp so swing + reel never spikes velocity
      clampSpeed(520 * scale, 0.88);
    } else {
      tetherTension = 0;
    }

    // Track swing momentum & trigger subtle whoosh passing bottom arc at speed
    whooshCooldown = Math.max(0, whooshCooldown - dt);
    releaseFlashTimer = Math.max(0, releaseFlashTimer - dt);
    const curSpeed = Math.hypot(player.vx, player.vy);
    if (attachedAnchor && !player.grounded) {
      const targetMom = Math.max(0, Math.min(1, (curSpeed - 105 * scale) / (300 * scale)));
      swingMomentum += (targetMom - swingMomentum) * Math.min(1, dt * 9);

      // Objective 5: Build swinging momentum while tethered & airborne
      if (currentLevel === 1 && !objectives.swung && curSpeed >= 180 * scale) {
        objectives.swingTime += dt;
        if (objectives.swingTime >= 0.22 || swingMomentum >= 0.45) {
          markObjective("swung", "✓ SWING COMPLETE");
        }
      }

      // Level 3 Objective 6: Make the final swing on R-05 or R-06
      if (
        currentLevel === 3 &&
        !l3Objectives.finalSwing &&
        (attachedAnchor.id === "f5" || attachedAnchor.id === "f6") &&
        curSpeed >= 165 * scale
      ) {
        markL3Objective("finalSwing", "✓ FINAL SWING!");
      }

      if (prevVyForWhoosh > 25 * scale && player.vy <= 25 * scale && curSpeed > 250 * scale && whooshCooldown <= 0) {
        sound.playSwingWhoosh();
        whooshCooldown = 0.65;
      }
    } else {
      swingMomentum *= Math.max(0, 1 - dt * 6);
    }
    prevVyForWhoosh = player.vy;

    // Record sleek motion trail while swinging fast or flying after a momentum release
    if (!player.grounded && curSpeed > 185 * scale) {
      swingTrail.push({
        x: player.x,
        y: player.y - bodyOffsetY,
        life: 0,
        maxLife: attachedAnchor ? 0.28 : 0.34,
        hot: Boolean(releaseFlashTimer > 0 || (attachedAnchor && swingMomentum > 0.5 && player.vy < 45 * scale)),
      });
      if (swingTrail.length > 26) {
        swingTrail.shift();
      }
    }

    // Gentle side boundaries across the full level worldWidth
    const margin = 18;
    if (player.x < margin) {
      player.x = margin;
      player.vx = Math.max(0, -player.vx * 0.25);
    } else if (player.x > worldWidth - margin) {
      player.x = worldWidth - margin;
      player.vx = Math.min(0, -player.vx * 0.25);
    }

    // One-way safe platform collision (land cleanly on top, pass cleanly upward through underside)
    let landedPlatform = null;
    const footHalfW = player.w * 0.46;

    if (player.vy >= 0) {
      for (let i = 0; i < platforms.length; i++) {
        const p = platforms[i];
        const withinX = player.x + footHalfW >= p.x + 2 && player.x - footHalfW <= p.x + p.w - 2;
        const crossedTop = prevY <= p.y + 8 && player.y >= p.y;
        if (withinX && crossedTop) {
          landedPlatform = p;
          break;
        }
      }
    }

    if (landedPlatform) {
      const impactVy = player.vy;
      player.y = landedPlatform.y;
      player.vy = 0;
      player.grounded = true;
      player.currentPlatformId = landedPlatform.id;
      player.launchReady = true;
      activateCheckpoint(landedPlatform.id);

      if (!prevGrounded && impactVy > 95 * scale) {
        player.squashX = 1.24;
        player.squashY = 0.78;
        spawnBurstParticles(player.x, player.y, 0, -0.3, 6, "148, 163, 184", 24, 70);
        sound.playLand();
      }
    } else {
      player.grounded = false;
      player.currentPlatformId = null;
    }

    // Return to latest checkpoint if the astronaut falls below the safe platforms
    if (player.y > height + 95) {
      const cp = getCheckpoint(checkpointId);
      const wasTethered = Boolean(attachedAnchor);
      attachedAnchor = null;
      tetherLength = 0;
      tetherTension = 0;
      reelVelocity = 0;
      reelWheelTarget = 0;
      swingMomentum = 0;
      if (cp.id === "start") {
        hitDuringDebrisPass = false;
      }
      const o2Before = oxygen;
      oxygen = Math.max(35, oxygen - 15);
      const o2Lost = Math.round(o2Before - oxygen);
      placePlayerOnCheckpoint(cp, true);

      const tetherNote = wasTethered ? " Your tether detached." : "";
      const o2Note = o2Lost > 0 ? ` Oxygen dropped by ${o2Lost}%.` : "";
      showRespawnNotice(
        `Returned to ${cp.code} · ${cp.platformLabel}`,
        `You fell below the safe orbital platforms.${tetherNote} Your suit returned you to your latest checkpoint (${cp.platformLabel}).${o2Note}`,
        false
      );
    }

    // Level 1: Objective 7 — Dock safely at the beacon on LANDING
    if (
      currentLevel === 1 &&
      !levelComplete &&
      player.grounded &&
      player.currentPlatformId === "landing" &&
      allPriorObjectivesDone()
    ) {
      const distToBeacon = Math.hypot(player.x - dockingBeacon.x, player.y - dockingBeacon.y);
      if (distToBeacon <= 155 * scale) {
        markObjective("docked", "✓ DOCKED AT BEACON");
        levelComplete = true;
        recordLevelClear(1);
        oxygen = 100;
        levelBannerBadge.textContent = "Mission Complete · 7/7 Objectives";
        levelBannerTitle.textContent = "Level 1: Training Orbit Cleared";
        levelBannerSub.textContent = "Moved, anchored, reeled in, swung, grabbed O₂ cell & docked at the beacon.";
        btnNextLevel.textContent = "Next Level: L2";
        btnNextLevel.hidden = false;
        levelBanner.hidden = false;
        rings.push({
          x: dockingBeacon.x,
          y: dockingBeacon.y - 26 * scale,
          radius: 12,
          maxRadius: 96,
          alpha: 0.95,
          color: "52, 211, 153",
        });
        spawnBurstParticles(dockingBeacon.x, dockingBeacon.y - 26 * scale, 0, -1, 24, "52, 211, 153", 55, 190);
        spawnBurstParticles(player.x, player.y - player.h * 0.5, 0, -1, 16, "251, 191, 36", 45, 160);
        sound.playLevelClear();
        startLevelTransition(1, 2);
      }
    }

    // Reset debris-pass flag whenever safely starting a new attempt from AIRLOCK
    if (currentLevel === 2 && player.grounded && player.currentPlatformId === "start" && hitCooldown <= 0) {
      hitDuringDebrisPass = false;
    }

    // Level 2: 7-Objective Debris Field progression & Shuttle docking completion
    if (currentLevel === 2 && !levelComplete) {
      // Objective 1: Activate Route Beacon on AIRLOCK
      if (routeBeacon.active && !routeBeacon.lit) {
        const rbDist = Math.hypot(player.x - routeBeacon.x, player.y - routeBeacon.y);
        if (rbDist <= 46 * scale) {
          routeBeacon.lit = true;
          markL2Objective("routeBeacon", "✓ ROUTE BEACON ONLINE");
          rings.push({
            x: routeBeacon.x,
            y: routeBeacon.y - 32 * scale,
            radius: 8,
            maxRadius: 56,
            alpha: 0.92,
            color: "52, 211, 153",
          });
        }
      }

    // Objective 3: Pass cleanly past first debris hazard without getting hit on this attempt
      if (!l2Objectives.avoidedDebris && !hitDuringDebrisPass && debrisItems.length > 0) {
        const firstDebris = debrisItems[0];
        if (player.x > firstDebris.baseX + 46 * scale) {
          markL2Objective("avoidedDebris", "✓ DEBRIS AVOIDED");
        }
      }

      // Objective 4: Land safely on the SERVICE platform
      if (player.grounded && player.currentPlatformId === "service") {
        markL2Objective("servicePlatform", "✓ SERVICE PLATFORM");
      }

      // Objective 7: Dock at the damaged shuttle once prior 6 objectives are complete
      if (player.grounded && player.currentPlatformId === "shuttle" && allPriorL2ObjectivesDone()) {
        markL2Objective("dockedShuttle", "✓ SHUTTLE REPAIRED", false);
        levelComplete = true;
        recordLevelClear(2);
        oxygen = 100;
        levelBannerBadge.textContent = "Mission Complete · 7/7 Objectives";
        levelBannerTitle.textContent = "Level 2: Debris Field Cleared";
        levelBannerSub.textContent = "Beacon active, moving & 2nd anchors used, debris avoided, repair kit installed & docked.";
        btnNextLevel.textContent = "Next Level: L3";
        btnNextLevel.hidden = false;
        levelBanner.hidden = false;

        rings.push({
          x: shuttle.x,
          y: shuttle.y - 22 * scale,
          radius: 14,
          maxRadius: 112,
          alpha: 0.96,
          color: "52, 211, 153",
        });
        spawnBurstParticles(shuttle.x, shuttle.y - 18 * scale, 0, -1, 28, "56, 189, 248", 55, 200);
        spawnBurstParticles(shuttle.x, shuttle.y - 18 * scale, 0, -1, 20, "52, 211, 153", 50, 180);
        sound.playRepair();
        sound.playLevelClear();
        startLevelTransition(2, 3);
      }
    }

    // Level 3: Final Rescue 7-objective tracking & Pilot Rescue completion
    if (currentLevel === 3 && !levelComplete) {
      // Gentle bumper bounce off Narrow Approach bulkheads (uses scaled hitbox)
      if (narrowGate.active) {
        const leftWall = narrowGate.x - narrowGate.halfW;
        const rightWall = narrowGate.x + narrowGate.halfW;
        const halfBodyW = player.w * 0.48 * scale;
        const bodyTop = player.y - player.h * scale;
        const bodyBottom = player.y;
        const insideX = player.x + halfBodyW > leftWall && player.x - halfBodyW < rightWall;
        if (insideX && (bodyTop < narrowGate.gapTop || bodyBottom > narrowGate.gapBottom)) {
          if (player.x < narrowGate.x) {
            player.x = leftWall - halfBodyW;
            player.vx = -Math.max(85 * scale, Math.abs(player.vx) * 0.42);
          } else {
            player.x = rightWall + halfBodyW;
            player.vx = Math.max(85 * scale, Math.abs(player.vx) * 0.42);
          }
          sound.playLand();
        }
        // Objective 4: Pass cleanly through the Narrow Approach gap
        if (
          !l3Objectives.narrowApproach &&
          player.x > rightWall + 18 * scale &&
          bodyBottom > narrowGate.gapTop - 20 &&
          bodyTop < narrowGate.gapBottom + 20
        ) {
          markL3Objective("narrowApproach", "✓ NARROW PASS CLEARED");
        }
      }

      // Objective 2: Safe path achieved via R-02 or reaching RELAY ALPHA with shield intact (>=75%)
      if (player.grounded && (player.currentPlatformId === "relay1" || player.currentPlatformId === "mid_hub") && shield >= 75) {
        markL3Objective("safePath", "✓ SAFE PATH CHOSEN");
      }

      // Objective 7: Rescue the pilot inside DOCKING BAY once prior 6 objectives are done
      if (player.grounded && player.currentPlatformId === "final_dock" && allPriorL3ObjectivesDone()) {
        const pDist = Math.hypot(player.x - strandedPilot.x, player.y - strandedPilot.y);
        if (pDist <= 145 * scale) {
          markL3Objective("rescuePilot", "✓ PILOT RESCUED!", false);
          levelComplete = true;
          recordLevelClear(3);
          oxygen = 100;
          shield = 100;
          levelBannerBadge.textContent = "Mission Accomplished · 7/7 Objectives";
          levelBannerTitle.textContent = "Level 3: Final Rescue Cleared!";
          levelBannerSub.textContent = "Anchors located, safe path taken, capsules saved, narrow pass cleared & pilot rescued!";
          btnNextLevel.textContent = "Play Level 1";
          btnNextLevel.hidden = false;
          levelBanner.hidden = false;

          rings.push({
            x: strandedPilot.x,
            y: strandedPilot.y - 24 * scale,
            radius: 16,
            maxRadius: 132,
            alpha: 0.98,
            color: "52, 211, 153",
          });
          spawnBurstParticles(strandedPilot.x, strandedPilot.y - 24 * scale, 0, -1, 32, "52, 211, 153", 60, 215);
          spawnBurstParticles(strandedPilot.x, strandedPilot.y - 24 * scale, 0, -1, 22, "251, 191, 36", 55, 190);
          sound.playRepair();
          sound.playLevelClear();
          showVictoryScreen();
        }
      }
    }

    // Smooth walk cycle, air-pose blend & squash/stretch recovery
    if (player.grounded && Math.abs(player.vx) > 12) {
      player.walkPhase += Math.abs(player.vx) * dt * 0.065;
    } else {
      player.walkPhase *= Math.pow(0.82, dt * 60);
    }

    const targetAir = player.grounded ? 0 : 1;
    player.airBlend += (targetAir - player.airBlend) * Math.min(1, dt * 10);

    let targetTilt = Math.max(-0.2, Math.min(0.2, player.vx * 0.00052));
    if (attachedAnchor && !player.grounded) {
      const dx = player.x - attachedAnchor.x;
      const dy = player.y - player.h * 0.52 - attachedAnchor.y;
      if (dy > 12) {
        targetTilt = Math.max(-0.48, Math.min(0.48, Math.atan2(-dx, dy) * 0.52));
      }
    }
    player.visualTilt += (targetTilt - player.visualTilt) * Math.min(1, dt * 11);

    player.squashX += (1 - player.squashX) * Math.min(1, dt * 12);
    player.squashY += (1 - player.squashY) * Math.min(1, dt * 12);
    player.respawnFade = Math.min(1, player.respawnFade + dt * 4);

    syncPlayerHUD();
  }

  function updateAnchorPositions(time) {
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      if (a.isMoving) {
        a.x = a.baseX + Math.sin(time * a.speed + a.phase) * a.ampX;
        a.y = a.baseY + Math.cos(time * a.speed + a.phase) * a.ampY;
      } else {
        a.x = a.baseX;
        a.y = a.baseY;
      }
    }
  }

  function updateAnchors(dt) {
    anchorLockCooldown = Math.max(0, anchorLockCooldown - dt);
    const px = player.x;
    const py = player.y - player.h * 0.52;

    let closest = null;
    let closestDist = Infinity;

    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const dist = Math.hypot(a.x - px, a.y - py);
      a.distance = dist;
      a.inRange = dist <= a.range;
      a.isNearest = false;
      if (a.inRange && dist < closestDist) {
        closestDist = dist;
        closest = a;
      }
    }

    if (closest) {
      closest.isNearest = true;
    }

    nearestAnchor = attachedAnchor ? null : closest;

    if (!attachedAnchor && closest && closest.id !== lastLockedAnchorId && anchorLockCooldown <= 0) {
      sound.playAnchorLock();
      anchorLockCooldown = 0.22;
    }
    if (closest) {
      if (currentLevel === 1) {
        markObjective("foundAnchor", "✓ ANCHOR FOUND");
      }
    }
    if (currentLevel === 3) {
      for (let i = 0; i < anchors.length; i++) {
        if (anchors[i].inRange) {
          discoveredAnchorIds.add(anchors[i].id);
        }
      }
      if (discoveredAnchorIds.size >= 2) {
        markL3Objective("locateAnchors", "✓ ANCHORS LOCATED");
      }
    }
    lastLockedAnchorId = !attachedAnchor && closest ? closest.id : null;

    const lerpRate = Math.min(1, dt * 11);
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const isAttached = attachedAnchor && attachedAnchor.id === a.id;
      const targetHighlight = isAttached || (!attachedAnchor && a.isNearest) ? 1 : 0;
      const targetNear = !attachedAnchor && a.inRange ? 1 : 0;
      const targetAttach = isAttached ? 1 : 0;
      a.highlight += (targetHighlight - a.highlight) * lerpRate;
      a.nearGlow += (targetNear - a.nearGlow) * lerpRate;
      a.attachGlow += (targetAttach - a.attachGlow) * lerpRate;
    }
  }

  function updateOxygen(dt) {
    if (levelComplete) return;
    const cfg = getLevelConfig();
    if (player.grounded && cfg.refillPads.includes(player.currentPlatformId)) {
      oxygen = Math.min(100, oxygen + 26 * dt);
    } else if (player.grounded) {
      oxygen = Math.max(0, oxygen - cfg.o2DrainPad * dt);
    } else {
      oxygen = Math.max(0, oxygen - cfg.o2DrainSpace * dt);
    }

    if (oxygen <= 0) {
      const cp = getCheckpoint(checkpointId);
      attachedAnchor = null;
      tetherLength = 0;
      tetherTension = 0;
      reelVelocity = 0;
      reelWheelTarget = 0;
      swingMomentum = 0;
      oxygen = 100;
      placePlayerOnCheckpoint(cp, true);
      showRespawnNotice(
        `O₂ Depleted · Returned to ${cp.code}`,
        `Your oxygen tank reached 0%. Emergency suit recovery returned you to your latest checkpoint (${cp.platformLabel}) with 100% O₂.`,
        true
      );
    }
  }

  function updateRescueItems(dt) {
    const px = player.x;
    const py = player.y - player.h * 0.5;
    const pickupRadius = 30 * scale;

    for (let i = 0; i < rescueItems.length; i++) {
      const it = rescueItems[i];
      if (it.collected) continue;
      const dist = Math.hypot(it.x - px, it.y - py);
      if (dist <= pickupRadius) {
        it.collected = true;
        levelScore += 150;
        oxygen = Math.min(100, oxygen + 20);
        pickupAnims.push({
          x: it.x,
          y: it.y,
          color: currentLevel === 3 ? "#34d399" : "#fbbf24",
          life: 0,
          maxLife: 0.28,
        });

        spawnBurstParticles(it.x, it.y, 0, -0.5, 14, "251, 191, 36", 40, 145);
        spawnBurstParticles(it.x, it.y, 0, -0.5, 8, "52, 211, 153", 30, 110);
        rings.push({
          x: it.x,
          y: it.y,
          radius: 8,
          maxRadius: 46,
          alpha: 0.9,
          color: "251, 191, 36",
        });
        floatingTexts.push({
          x: it.x,
          y: it.y - 14,
          text: "+1 RESCUE · +20% O₂",
          color: "#fef08a",
          life: 0,
          maxLife: 1.25,
        });
        sound.playPickup();
        if (currentLevel === 3 && countCollectedRescues() >= 2) {
          markL3Objective("twoCapsules", "✓ 2 CAPSULES COLLECTED", false);
        }
      }
    }

    // Collect Oxygen Cells (1 on L1/L2, 2 on L3)
    for (let i = 0; i < oxygenCells.length; i++) {
      const cell = oxygenCells[i];
      if (cell.collected) continue;
      const cellDist = Math.hypot(cell.x - px, cell.y - py);
      if (cellDist <= 32 * scale) {
        cell.collected = true;
        levelScore += 75;
        oxygen = Math.min(100, oxygen + 35);
        pickupAnims.push({
          x: cell.x,
          y: cell.y,
          color: "#38bdf8",
          life: 0,
          maxLife: 0.28,
        });
        if (currentLevel === 1) {
          markObjective("oxygenCell", "✓ O₂ CELL (+35%)");
        } else {
          floatingTexts.push({
            x: cell.x,
            y: cell.y - 16,
            text: "+35% O₂ CELL",
            color: "#bae6fd",
            life: 0,
            maxLife: 1.3,
          });
        }

        spawnBurstParticles(cell.x, cell.y, 0, -0.5, 18, "56, 189, 248", 45, 155);
        spawnBurstParticles(cell.x, cell.y, 0, -0.5, 10, "224, 242, 254", 35, 120);
        rings.push({
          x: cell.x,
          y: cell.y,
          radius: 8,
          maxRadius: 54,
          alpha: 0.95,
          color: "56, 189, 248",
        });
        sound.playPickup();
        if (currentLevel === 3 && countCollectedRescues() >= 2) {
          markL3Objective("twoCapsules", "✓ 2 CAPSULES COLLECTED", false);
        }
      }
    }

    // Level 2: Collect Repair Kit item
    if (repairKit.active && !repairKit.collected) {
      const rDist = Math.hypot(repairKit.x - px, repairKit.y - py);
      if (rDist <= 34 * scale) {
        repairKit.collected = true;
        levelScore += 200;
        pickupAnims.push({
          x: repairKit.x,
          y: repairKit.y,
          color: "#fbbf24",
          life: 0,
          maxLife: 0.3,
        });
        markL2Objective("repairKit", "✓ REPAIR KIT ACQUIRED", false);
        spawnBurstParticles(repairKit.x, repairKit.y, 0, -0.6, 20, "251, 191, 36", 45, 165);
        spawnBurstParticles(repairKit.x, repairKit.y, 0, -0.6, 10, "56, 189, 248", 35, 120);
        rings.push({
          x: repairKit.x,
          y: repairKit.y,
          radius: 8,
          maxRadius: 58,
          alpha: 0.95,
          color: "251, 191, 36",
        });
        sound.playRepair();
      }
    }
  }

  function updateDebris(dt, time) {
    hitCooldown = Math.max(0, hitCooldown - dt);
    shieldRegenDelay = Math.max(0, shieldRegenDelay - dt);
    shakeTimer = Math.max(0, shakeTimer - dt);

    // Gentle shield recovery while safely on platforms
    if (!levelComplete && shield < 100 && player.grounded) {
      const cfg = getLevelConfig();
      if (cfg.refillPads.includes(player.currentPlatformId)) {
        shield = Math.min(100, shield + 18 * dt);
      } else if (shieldRegenDelay <= 0) {
        shield = Math.min(100, shield + 7.5 * dt);
      }
    }

    if (shuttle.active && !l2Objectives.dockedShuttle) {
      shuttle.sparkTimer -= dt;
      if (shuttle.sparkTimer <= 0) {
        shuttle.sparkTimer = 0.28 + Math.random() * 0.45;
        spawnBurstParticles(
          shuttle.x - 16 * scale,
          shuttle.y - 22 * scale,
          -0.4,
          -1,
          3,
          Math.random() < 0.6 ? "251, 191, 36" : "248, 113, 113",
          25,
          80
        );
      }
    }

    if (debrisItems.length === 0) return;

    const px = player.x;
    const py = player.y - player.h * 0.5;
    const playerRadius = 10.5 * scale;

    for (let i = 0; i < debrisItems.length; i++) {
      const d = debrisItems[i];
      d.prevX = d.x;
      d.prevY = d.y;
      d.x = d.baseX + Math.sin(time * d.speed + d.phase) * d.ampX;
      d.y = d.baseY + Math.cos(time * d.speed + d.phase) * d.ampY;
      // Exact analytic velocity for accurate direction arrows
      d.vx = Math.cos(time * d.speed + d.phase) * d.ampX * d.speed;
      d.vy = -Math.sin(time * d.speed + d.phase) * d.ampY * d.speed;
      d.angle += d.rotSpeed * dt;

      // Record short motion trail behind moving debris for clear trajectory readability
      d.trail.push({ x: d.x, y: d.y });
      if (d.trail.length > 10) {
        d.trail.shift();
      }

      if (!levelComplete && hitCooldown <= 0) {
        const dist = Math.hypot(px - d.x, py - d.y);
        if (dist < playerRadius + d.r * 0.78) {
          hitCooldown = 1.25;
          shieldRegenDelay = 2.6;
          hitDuringDebrisPass = true;
          shakeTimer = 0.24;

          const dmg = 25;
          shield = Math.max(0, shield - dmg);

          // Push astronaut gently away instead of unfair instant reset
          const nx = (px - d.x) / (dist || 1);
          const ny = (py - d.y) / (dist || 1);
          player.vx = nx * 210 * scale;
          player.vy = Math.min(-95 * scale, ny * 170 * scale);
          clampSpeed(420 * scale, 0.88);

          spawnBurstParticles(px, py, nx, ny, 14, "129, 140, 248", 45, 145);
          spawnBurstParticles(d.x, d.y, -nx, -ny, 10, "251, 191, 36", 35, 115);
          rings.push({
            x: px,
            y: py,
            radius: 10,
            maxRadius: 48,
            alpha: 0.92,
            color: shield > 0 ? "129, 140, 248" : "248, 113, 113",
          });
          sound.playHit();

          if (shield > 0) {
            floatingTexts.push({
              x: px,
              y: py - 24 * scale,
              text: `-${dmg}% SHIELD (${Math.round(shield)}%)`,
              color: "#c4b5fd",
              life: 0,
              maxLife: 1.35,
            });
            showRespawnNotice(
              `Shield Absorbed Impact · ${Math.round(shield)}% Remaining`,
              "Moving debris hit your suit shield (-25%). You were nudged clear — rest on a safe platform to recharge shield energy.",
              false
            );
          } else {
            // Only return to checkpoint once shield is fully depleted (after 4 unrecovered hits)
            const cp = getCheckpoint(checkpointId);
            const wasTethered = Boolean(attachedAnchor);
            attachedAnchor = null;
            tetherLength = 0;
            tetherTension = 0;
            reelVelocity = 0;
            reelWheelTarget = 0;
            swingMomentum = 0;
            shield = 100;
            placePlayerOnCheckpoint(cp, true);
            hitDuringDebrisPass = false;
            const tetherNote = wasTethered ? " Your tether detached." : "";
            showRespawnNotice(
              `Shield Depleted · Returned to ${cp.code}`,
              `Your shield reached 0% after repeated debris impacts.${tetherNote} Emergency suit recovery returned you to your latest checkpoint (${cp.platformLabel}) with 100% shield.`,
              true
            );
          }
          break;
        }
      }
    }
  }

  function updateEffects(dt) {
    // Smoothly advance tether latch shoot-out animation
    if (attachedAnchor && tetherLatchAnim < 1) {
      tetherLatchAnim = Math.min(1, tetherLatchAnim + dt * 7.2);
    }

    // Smoothly advance docking lock & shuttle upright animations
    if (levelComplete) {
      dockAnim = Math.min(1, dockAnim + dt * 2.2);
    } else {
      dockAnim = Math.max(0, dockAnim - dt * 3);
    }
    const targetShuttleTilt = l2Objectives.dockedShuttle ? 0 : 0.12;
    shuttleVisualTilt += (targetShuttleTilt - shuttleVisualTilt) * Math.min(1, dt * 4.5);

    for (let i = pickupAnims.length - 1; i >= 0; i--) {
      const pa = pickupAnims[i];
      pa.life += dt;
      // Gently glide absorbed collectible toward the astronaut
      pa.x += (player.x - pa.x) * Math.min(1, dt * 10);
      pa.y += (player.y - player.h * 0.5 - pa.y) * Math.min(1, dt * 10);
      if (pa.life >= pa.maxLife) {
        pickupAnims.splice(i, 1);
      }
    }
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= Math.pow(0.92, dt * 60);
      pt.vy *= Math.pow(0.92, dt * 60);
    }

    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i];
      r.radius += (r.maxRadius - r.radius) * Math.min(1, dt * 8);
      r.alpha -= dt * 2.1;
      if (r.alpha <= 0.02) {
        rings.splice(i, 1);
      }
    }

    for (let i = swingTrail.length - 1; i >= 0; i--) {
      swingTrail[i].life += dt;
      if (swingTrail[i].life >= swingTrail[i].maxLife) {
        swingTrail.splice(i, 1);
      }
    }

    for (let i = floatingTexts.length - 1; i >= 0; i--) {
      const ft = floatingTexts[i];
      ft.life += dt;
      ft.y -= 26 * dt;
      if (ft.life >= ft.maxLife) {
        floatingTexts.splice(i, 1);
      }
    }
  }

  // Rendering helpers
  function drawBackground(time) {
    const base = ctx.createLinearGradient(0, 0, width, height);
    base.addColorStop(0, "#020510");
    base.addColorStop(0.5, "#050b1c");
    base.addColorStop(1, "#030714");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);

    const ox = pointer.normX * 14;
    const oy = pointer.normY * 10;

    const cyanNebula = ctx.createRadialGradient(
      width * 0.24 - ox,
      height * 0.28 - oy,
      10,
      width * 0.24 - ox,
      height * 0.28 - oy,
      Math.max(width, height) * 0.48
    );
    cyanNebula.addColorStop(0, "rgba(14, 165, 233, 0.14)");
    cyanNebula.addColorStop(0.5, "rgba(30, 64, 175, 0.06)");
    cyanNebula.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = cyanNebula;
    ctx.fillRect(0, 0, width, height);

    const amberNebula = ctx.createRadialGradient(
      width * 0.8 + ox,
      height * 0.72 + oy,
      10,
      width * 0.8 + ox,
      height * 0.72 + oy,
      Math.max(width, height) * 0.42
    );
    amberNebula.addColorStop(0, "rgba(245, 158, 11, 0.08)");
    amberNebula.addColorStop(0.45, "rgba(88, 28, 135, 0.06)");
    amberNebula.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = amberNebula;
    ctx.fillRect(0, 0, width, height);

    // Subtle curved planet limb in the bottom-right corner on title screen
    if (mode === "title") {
      const planetR = Math.max(width, height) * 0.46;
      const px = width * 0.92 - ox * 0.6;
      const py = height * 1.16 - oy * 0.6;

      ctx.save();
      const atm = ctx.createRadialGradient(px, py, planetR * 0.94, px, py, planetR * 1.1);
      atm.addColorStop(0, "rgba(56, 189, 248, 0.22)");
      atm.addColorStop(0.4, "rgba(56, 189, 248, 0.06)");
      atm.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = atm;
      ctx.beginPath();
      ctx.arc(px, py, planetR * 1.1, 0, Math.PI * 2);
      ctx.fill();

      const body = ctx.createRadialGradient(
        px - planetR * 0.35,
        py - planetR * 0.5,
        planetR * 0.1,
        px,
        py,
        planetR
      );
      body.addColorStop(0, "#0b1a36");
      body.addColorStop(0.65, "#050c1e");
      body.addColorStop(1, "#02050d");
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(px, py, planetR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(125, 211, 252, 0.3)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, planetR, Math.PI * 0.98, Math.PI * 1.52);
      ctx.stroke();

      // Delicate ambient background tether satellites drifting slowly
      const orbitAngle = time * 0.14;
      const s1x = width * 0.14 + Math.cos(orbitAngle) * 26 - ox * 0.8;
      const s1y = height * 0.72 + Math.sin(orbitAngle) * 18 - oy * 0.8;
      const s2x = s1x + Math.cos(orbitAngle * 1.6 + 1.1) * 74;
      const s2y = s1y + Math.sin(orbitAngle * 1.6 + 1.1) * 44;

      ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.moveTo(s1x, s1y);
      ctx.lineTo(s2x, s2y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(125, 211, 252, 0.75)";
      ctx.beginPath();
      ctx.arc(s1x, s1y, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "rgba(245, 158, 11, 0.8)";
      ctx.beginPath();
      ctx.arc(s2x, s2y, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function updateAndDrawStars(dt, time) {
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.x -= s.speed * dt * (mode === "title" ? 0.55 : 0.25);
      if (s.x < -20) {
        s.x = width + 20;
        s.y = Math.random() * height;
      }

      const camShift = cameraX * (s.parallax / 110);
      const drawX = (((s.x - pointer.normX * s.parallax - camShift) % (width + 40)) + (width + 40)) % (width + 40) - 20;
      const drawY = s.y - pointer.normY * s.parallax;
      const twinkle = 0.65 + 0.35 * Math.sin(time * s.twinkleSpeed + s.twinklePhase);
      const alpha = s.alpha * twinkle;

      ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    nextShootingStarTime -= dt;
    if (nextShootingStarTime <= 0) {
      spawnShootingStar();
      nextShootingStarTime = 4 + Math.random() * 5.5;
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      st.life += dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;

      if (st.life >= st.maxLife) {
        shootingStars.splice(i, 1);
        continue;
      }

      const progress = st.life / st.maxLife;
      const fade = Math.sin(progress * Math.PI);
      const mag = Math.hypot(st.vx, st.vy);
      const tailX = st.x - (st.vx / mag) * st.length;
      const tailY = st.y - (st.vy / mag) * st.length;

      const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY);
      grad.addColorStop(0, `rgba(224, 242, 254, ${(0.85 * fade).toFixed(3)})`);
      grad.addColorStop(1, "rgba(56, 189, 248, 0)");

      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
  }

  function drawTrainingGuides(time) {
    if (currentLevel === 3) {
      const bob = Math.sin(time * 2.8) * 3.5;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const drawPill = (x, y, text, borderColor, textColor) => {
        ctx.font = "700 10.5px \"Cascadia Code\", Consolas, ui-monospace, monospace";
        const tw = ctx.measureText(text).width;
        ctx.fillStyle = "rgba(6, 14, 30, 0.84)";
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(x - (tw + 18) / 2, y - 11, tw + 18, 22, 999);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = textColor;
        ctx.fillText(text, x, y + 0.5);
      };

      const startPlat = findPlatform("start");
      if (startPlat && !l3Objectives.locateAnchors) {
        drawPill(startPlat.x + startPlat.w * 0.5, startPlat.y - 68 * scale + bob, "LOCATE ROUTE ANCHORS →", "rgba(56, 189, 248, 0.8)", "#bae6fd");
      }
      const f2 = anchors.find((a) => a.id === "f2");
      if (f2 && l3Objectives.locateAnchors && !l3Objectives.safePath) {
        drawPill(f2.x, f2.y - 54 * scale + bob, "SAFE HIGH PATH", "rgba(52, 211, 153, 0.85)", "#a7f3d0");
      }
      if (narrowGate.active && !l3Objectives.narrowApproach) {
        drawPill(
          narrowGate.x,
          narrowGate.gapTop - 22 * scale + bob * 0.5,
          "NARROW APPROACH",
          "rgba(251, 191, 36, 0.85)",
          "#fef3c7"
        );
      }
      const f5 = anchors.find((a) => a.id === "f5");
      if (f5 && l3Objectives.activateCP && !l3Objectives.finalSwing) {
        drawPill(f5.x, f5.y - 62 * scale + bob, "FINAL SWING · [E]", "rgba(56, 189, 248, 0.88)", "#bae6fd");
      }
      if (strandedPilot.active) {
        const ready = allPriorL3ObjectivesDone();
        drawPill(
          strandedPilot.x,
          strandedPilot.y - 64 * scale + bob,
          l3Objectives.rescuePilot ? "PILOT RESCUED! ✓" : ready ? "RESCUE PILOT!" : "SOS · PILOT",
          ready || l3Objectives.rescuePilot ? "rgba(52, 211, 153, 0.92)" : "rgba(251, 191, 36, 0.85)",
          ready || l3Objectives.rescuePilot ? "#a7f3d0" : "#fef3c7"
        );
      }
      ctx.restore();
      return;
    }

    if (currentLevel === 2) {
      const bob = Math.sin(time * 2.8) * 3.5;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const drawPill = (x, y, text, borderColor, textColor) => {
        ctx.font = "700 10.5px \"Cascadia Code\", Consolas, ui-monospace, monospace";
        const tw = ctx.measureText(text).width;
        ctx.fillStyle = "rgba(6, 14, 30, 0.84)";
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.roundRect(x - (tw + 18) / 2, y - 11, tw + 18, 22, 999);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = textColor;
        ctx.fillText(text, x, y + 0.5);
      };

      if (routeBeacon.active && !routeBeacon.lit) {
        drawPill(routeBeacon.x, routeBeacon.y - 68 * scale + bob, "ACTIVATE BEACON →", "rgba(251, 191, 36, 0.85)", "#fef3c7");
      }
      const d1 = anchors.find((a) => a.id === "d1");
      if (d1 && l2Objectives.routeBeacon && !l2Objectives.movingAnchor) {
        drawPill(d1.x, d1.y - 62 * scale + bob, "MOVING ANCHOR · [E]", "rgba(56, 189, 248, 0.86)", "#bae6fd");
      }
      if (repairKit.active && !repairKit.collected && l2Objectives.servicePlatform) {
        drawPill(repairKit.x, repairKit.y - 36 * scale + bob, "REPAIR KIT", "rgba(251, 191, 36, 0.85)", "#fef3c7");
      }
      const d2 = anchors.find((a) => a.id === "d2");
      if (d2 && l2Objectives.repairKit && !l2Objectives.secondAnchor) {
        drawPill(d2.x, d2.y - 62 * scale + bob, "USE 2ND ANCHOR · [E]", "rgba(56, 189, 248, 0.86)", "#bae6fd");
      }
      if (shuttle.active && !l2Objectives.dockedShuttle) {
        const ready = allPriorL2ObjectivesDone();
        drawPill(
          shuttle.x,
          shuttle.y - 68 * scale + bob,
          ready ? "DOCK & REPAIR!" : "DAMAGED SHUTTLE",
          ready ? "rgba(52, 211, 153, 0.9)" : "rgba(248, 113, 113, 0.82)",
          ready ? "#a7f3d0" : "#fecaca"
        );
      }
      if (shuttle.active && l2Objectives.dockedShuttle) {
        drawPill(shuttle.x, shuttle.y - 68 * scale + bob, "SHUTTLE ONLINE ✓", "rgba(52, 211, 153, 0.92)", "#a7f3d0");
      }
      ctx.restore();
      return;
    }

    const startPlat = findPlatform("start");
    const walkPlat = findPlatform("walkway");
    const landPlat = findPlatform("landing");
    const mainAnchor = anchors.find((a) => a.id === "t1");
    const bob = Math.sin(time * 2.8) * 3.5;

    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    function drawGuidePill(x, y, text, borderColor, textColor) {
      ctx.font = "700 10.5px \"Cascadia Code\", Consolas, ui-monospace, monospace";
      const tw = ctx.measureText(text).width;
      const boxW = tw + 18;
      const boxH = 22;
      ctx.fillStyle = "rgba(6, 14, 30, 0.82)";
      ctx.strokeStyle = borderColor;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.roundRect(x - boxW / 2, y - boxH / 2, boxW, boxH, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = textColor;
      ctx.fillText(text, x, y + 0.5);
    }

    // 1. Movement cue above LAUNCH
    if (startPlat && !objectives.moved) {
      drawGuidePill(
        startPlat.x + startPlat.w * 0.5,
        startPlat.y - 68 * scale + bob,
        "A / D  OR  ← / →  TO MOVE",
        "rgba(56, 189, 248, 0.72)",
        "#bae6fd"
      );
    }

    // Gentle jump cue between LAUNCH and WALKWAY once moved, before finding anchor
    if (startPlat && walkPlat && objectives.moved && !objectives.foundAnchor && player.currentPlatformId === "start") {
      const gx = (startPlat.x + startPlat.w + walkPlat.x) * 0.5;
      const gy = Math.min(startPlat.y, walkPlat.y) - 36 * scale + bob;
      drawGuidePill(gx, gy, "HOP TO FIND ANCHOR  →", "rgba(125, 211, 252, 0.62)", "#e0f2fe");
    }

    // 2/3. Attach cue near main anchor T-01 once moved, before attaching
    if (mainAnchor && objectives.moved && !objectives.attached && !attachedAnchor) {
      drawGuidePill(
        mainAnchor.x,
        mainAnchor.y - 68 * scale + bob,
        objectives.foundAnchor ? "PRESS [E] TO ATTACH" : "FIND THIS ANCHOR →",
        "rgba(251, 191, 36, 0.78)",
        "#fef3c7"
      );
    }

    // 4. Reel In cue while tethered and before completing reel-in objective
    if (attachedAnchor && !objectives.reeledIn) {
      drawGuidePill(
        attachedAnchor.x,
        attachedAnchor.y - 68 * scale + bob,
        "HOLD [W / ↑] OR WHEEL UP TO REEL IN",
        "rgba(52, 211, 153, 0.85)",
        "#a7f3d0"
      );
    }

    // 5. Swing cue while tethered after reeling in
    if (attachedAnchor && objectives.reeledIn && !objectives.swung) {
      drawGuidePill(
        attachedAnchor.x,
        attachedAnchor.y - 68 * scale + bob,
        "HOLD [A / D] TO SWING!",
        "rgba(251, 191, 36, 0.85)",
        "#fef3c7"
      );
    }

    // 6. Oxygen Cell cue
    const firstCell = oxygenCells[0];
    if (firstCell && !firstCell.collected && objectives.swung) {
      drawGuidePill(
        firstCell.x,
        firstCell.y - 38 * scale + bob * 0.6,
        "COLLECT O₂ CELL",
        "rgba(56, 189, 248, 0.88)",
        "#e0f2fe"
      );
    }

    // 7. Docking Beacon cue above LANDING
    if (landPlat && !levelComplete && allPriorObjectivesDone()) {
      drawGuidePill(
        dockingBeacon.x,
        dockingBeacon.y - 84 * scale + bob,
        "DOCK AT BEACON",
        "rgba(52, 211, 153, 0.9)",
        "#a7f3d0"
      );
    }

    ctx.restore();
  }

  function drawCheckpoints(time) {
    ctx.save();
    for (let i = 0; i < checkpoints.length; i++) {
      const cp = checkpoints[i];
      const isLatest = cp.id === checkpointId;
      const reached = cp.reached;
      const cx = cp.x;
      const cy = cp.y;
      const poleTop = cy - 30 * scale;
      const pulse = 0.65 + 0.35 * Math.sin(time * 3.6 + i);

      // Subtle glowing halo on active latest checkpoint
      if (isLatest) {
        const halo = ctx.createRadialGradient(cx, poleTop, 2, cx, poleTop, 28 * scale);
        halo.addColorStop(0, `rgba(52, 211, 153, ${(0.42 * pulse).toFixed(3)})`);
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, poleTop, 28 * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Base mounting plate
      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = isLatest ? "#34d399" : reached ? "#38bdf8" : "#64748b";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(cx - 8 * scale, cy - 4.5 * scale, 16 * scale, 4.5 * scale, 2);
      ctx.fill();
      ctx.stroke();

      // Vertical pylon mast
      ctx.strokeStyle = isLatest ? "#a7f3d0" : reached ? "#bae6fd" : "#64748b";
      ctx.lineWidth = 2.2 * scale;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 4.5 * scale);
      ctx.lineTo(cx, poleTop);
      ctx.stroke();

      // Checkpoint pennant flag
      ctx.fillStyle = isLatest ? "#34d399" : reached ? "#38bdf8" : "rgba(100, 116, 139, 0.55)";
      ctx.beginPath();
      ctx.moveTo(cx, poleTop);
      ctx.lineTo(cx + 15 * scale, poleTop + 5 * scale);
      ctx.lineTo(cx, poleTop + 10 * scale);
      ctx.closePath();
      ctx.fill();

      // Top beacon dot
      ctx.fillStyle = isLatest ? "#ecfdf5" : reached ? "#e0f2fe" : "#94a3b8";
      ctx.beginPath();
      ctx.arc(cx, poleTop, 2.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Compact label above pylon
      ctx.font = "700 9px \"Cascadia Code\", Consolas, ui-monospace, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = isLatest ? "#6ee7b7" : reached ? "#7dd3fc" : "rgba(148, 163, 184, 0.65)";
      ctx.fillText(isLatest ? `${cp.code} · SAVED` : cp.code, cx, poleTop - 10 * scale);
    }
    ctx.restore();
  }

  function drawDockingBeacon(time) {
    if (!dockingBeacon.active) return;
    const bx = dockingBeacon.x;
    const by = dockingBeacon.y;
    const ready = allPriorObjectivesDone() && !levelComplete;
    const done = levelComplete;
    const pulse = (time * (ready ? 1.4 : 0.7)) % 1;
    const headY = by - 44 * scale;

    ctx.save();

    // Expanding radar signal ring from beacon head
    const ringR = (10 + pulse * (ready ? 48 : 26)) * scale;
    ctx.strokeStyle = done || ready
      ? `rgba(52, 211, 153, ${((1 - pulse) * (ready ? 0.78 : 0.45)).toFixed(3)})`
      : `rgba(56, 189, 248, ${((1 - pulse) * 0.42).toFixed(3)})`;
    ctx.lineWidth = ready ? 2.2 : 1.4;
    ctx.beginPath();
    ctx.arc(bx, headY, ringR, 0, Math.PI * 2);
    ctx.stroke();

    // Subtle docking beam linking player to beacon once complete (smoothly extends)
    if (done && dockAnim > 0.02) {
      const beamEase = 1 - Math.pow(1 - dockAnim, 3);
      const ex = player.x + (bx - player.x) * beamEase;
      const ey = player.y - player.h * 0.5 + (headY - (player.y - player.h * 0.5)) * beamEase;
      ctx.strokeStyle = `rgba(52, 211, 153, ${(0.6 * beamEase).toFixed(3)})`;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([5, 5]);
      ctx.lineDashOffset = -time * 18;
      ctx.beginPath();
      ctx.moveTo(player.x, player.y - player.h * 0.5);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    }

    // Beacon base & mast
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = ready || done ? "#34d399" : "#64748b";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(bx - 12 * scale, by - 7 * scale, 24 * scale, 7 * scale, 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(bx, by - 7 * scale);
    ctx.lineTo(bx, headY + 6 * scale);
    ctx.stroke();

    // Cross dish struts
    ctx.strokeStyle = ready || done ? "rgba(52, 211, 153, 0.85)" : "rgba(148, 163, 184, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(bx - 9 * scale, headY + 14 * scale);
    ctx.lineTo(bx + 9 * scale, headY + 14 * scale);
    ctx.stroke();

    // Beacon core lamp
    const glow = ctx.createRadialGradient(bx, headY, 2, bx, headY, 26 * scale);
    glow.addColorStop(0, ready || done ? "rgba(52, 211, 153, 0.7)" : "rgba(56, 189, 248, 0.42)");
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(bx, headY, 26 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = ready || done ? "#6ee7b7" : "#7dd3fc";
    ctx.strokeStyle = "#0b1528";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, headY, 6.8 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawDebris(time) {
    if (debrisItems.length === 0) return;
    const px = player.x;
    const py = player.y - player.h * 0.5;
    ctx.save();
    for (let i = 0; i < debrisItems.length; i++) {
      const d = debrisItems[i];
      const nearPlayer = Math.hypot(px - d.x, py - d.y) < d.r + 74 * scale;

      // 1. High-visibility predictable lane track rail
      const x1 = d.baseX - d.ampX;
      const y1 = d.baseY - d.ampY;
      const x2 = d.baseX + d.ampX;
      const y2 = d.baseY + d.ampY;
      ctx.strokeStyle = nearPlayer
        ? "rgba(251, 146, 60, 0.52)"
        : "rgba(248, 113, 113, 0.3)";
      ctx.lineWidth = nearPlayer ? 1.8 : 1.3;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);

      // End-cap turnaround markers so reversal points are crystal clear
      ctx.fillStyle = "rgba(251, 146, 60, 0.65)";
      ctx.beginPath();
      ctx.arc(x1, y1, 3.2 * scale, 0, Math.PI * 2);
      ctx.arc(x2, y2, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();

      // 2. Fading motion trail behind moving debris
      for (let t = 1; t < d.trail.length; t++) {
        const pt = d.trail[t];
        const a = (t / d.trail.length) * 0.24;
        ctx.fillStyle = `rgba(251, 146, 60, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, d.r * 0.32 * (t / d.trail.length), 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Directional chevron showing exact travel direction right now
      const spd = Math.hypot(d.vx, d.vy);
      if (spd > 8) {
        const ux = d.vx / spd;
        const uy = d.vy / spd;
        const tipX = d.x + ux * (d.r + 14 * scale);
        const tipY = d.y + uy * (d.r + 14 * scale);
        const perpX = -uy;
        const perpY = ux;
        ctx.strokeStyle = "rgba(253, 186, 116, 0.85)";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(tipX - ux * 6 * scale + perpX * 5 * scale, tipY - uy * 6 * scale + perpY * 5 * scale);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(tipX - ux * 6 * scale - perpX * 5 * scale, tipY - uy * 6 * scale - perpY * 5 * scale);
        ctx.stroke();
      }

      // 4. Soft warning halo (brightens as player approaches)
      const haloR = d.r * (nearPlayer ? 1.9 : 1.6);
      const halo = ctx.createRadialGradient(d.x, d.y, 4, d.x, d.y, haloR);
      halo.addColorStop(0, nearPlayer ? "rgba(251, 146, 60, 0.38)" : "rgba(248, 113, 113, 0.24)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(d.x, d.y, haloR, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(d.x, d.y);
      ctx.rotate(d.angle);

      if (d.kind === "panel") {
        // Broken solar wing panel
        ctx.fillStyle = "#172554";
        ctx.strokeStyle = "#f97316";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-d.r * 1.1, -d.r * 0.56, d.r * 2.2, d.r * 1.12, 2);
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(125, 211, 252, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-d.r * 0.35, -d.r * 0.56);
        ctx.lineTo(-d.r * 0.35, d.r * 0.56);
        ctx.moveTo(d.r * 0.35, -d.r * 0.56);
        ctx.lineTo(d.r * 0.35, d.r * 0.56);
        ctx.moveTo(-d.r * 1.1, 0);
        ctx.lineTo(d.r * 1.1, 0);
        ctx.stroke();
      } else if (d.kind === "girder") {
        // Tumbling metal station truss girder
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#f87171";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(-d.r * 1.15, -d.r * 0.42, d.r * 2.3, d.r * 0.84, 3);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fb923c";
        ctx.fillRect(-d.r * 0.75, -d.r * 0.14, d.r * 0.45, d.r * 0.28);
        ctx.fillRect(d.r * 0.3, -d.r * 0.14, d.r * 0.45, d.r * 0.28);
      } else if (d.kind === "rock") {
        // Jagged tumbling asteroid scrap
        ctx.fillStyle = "#475569";
        ctx.strokeStyle = "#fb7185";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(d.r * 0.95, 0);
        ctx.lineTo(d.r * 0.45, d.r * 0.82);
        ctx.lineTo(-d.r * 0.52, d.r * 0.88);
        ctx.lineTo(-d.r * 0.98, d.r * 0.22);
        ctx.lineTo(-d.r * 0.65, -d.r * 0.72);
        ctx.lineTo(d.r * 0.3, -d.r * 0.9);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Jagged hull plate fragment
        ctx.fillStyle = "#334155";
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-d.r * 0.95, -d.r * 0.55);
        ctx.lineTo(d.r * 0.88, -d.r * 0.75);
        ctx.lineTo(d.r * 1.0, d.r * 0.45);
        ctx.lineTo(-d.r * 0.2, d.r * 0.85);
        ctx.lineTo(-d.r * 0.92, d.r * 0.3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Hazard stripe
        ctx.fillStyle = "#f87171";
        ctx.beginPath();
        ctx.arc(0, 0, d.r * 0.22, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // Blinking warning corner pulse
      const blink = 0.5 + 0.5 * Math.sin(time * 7 + d.phase);
      ctx.fillStyle = `rgba(248, 113, 113, ${(0.45 + 0.45 * blink).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 2.2 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRepairKit(time) {
    if (!repairKit.active || repairKit.collected) return;
    const bob = Math.sin(time * 2.9) * 4.5;
    const x = repairKit.x;
    const y = repairKit.y + bob;
    const pulse = 0.7 + 0.3 * Math.sin(time * 4.6);

    ctx.save();
    const halo = ctx.createRadialGradient(x, y, 2, x, y, 36 * scale);
    halo.addColorStop(0, `rgba(251, 191, 36, ${(0.5 * pulse).toFixed(3)})`);
    halo.addColorStop(0.55, `rgba(245, 158, 11, ${(0.18 * pulse).toFixed(3)})`);
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x, y, 36 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Rotating amber targeting brackets
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-time * 0.95);
    ctx.strokeStyle = `rgba(253, 224, 71, ${(0.82 * pulse).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    for (let s = 0; s < 4; s++) {
      ctx.beginPath();
      ctx.arc(0, 0, 21 * scale, s * (Math.PI / 2) + 0.32, (s + 1) * (Math.PI / 2) - 0.32);
      ctx.stroke();
    }
    ctx.restore();

    // Golden hexagonal repair core
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    const hr = 14 * scale;
    for (let s = 0; s < 6; s++) {
      const a = (s * Math.PI) / 3 - Math.PI / 6;
      const vx = x + Math.cos(a) * hr;
      const vy = y + Math.sin(a) * hr;
      if (s === 0) ctx.moveTo(vx, vy);
      else ctx.lineTo(vx, vy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Clean wrench silhouette inside
    ctx.strokeStyle = "#fef3c7";
    ctx.lineWidth = 2.4 * scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x - 5 * scale, y + 5 * scale);
    ctx.lineTo(x + 4.5 * scale, y - 4.5 * scale);
    ctx.stroke();
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(x + 5 * scale, y - 5 * scale, 2.8 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawRouteBeacon(time) {
    if (!routeBeacon.active) return;
    const bx = routeBeacon.x;
    const by = routeBeacon.y;
    const lit = routeBeacon.lit;
    const headY = by - 36 * scale;
    const pulse = (time * (lit ? 1.15 : 1.6)) % 1;

    ctx.save();
    // Radar signal pulse ring
    ctx.strokeStyle = lit
      ? `rgba(52, 211, 153, ${((1 - pulse) * 0.65).toFixed(3)})`
      : `rgba(251, 191, 36, ${((1 - pulse) * 0.72).toFixed(3)})`;
    ctx.lineWidth = lit ? 1.8 : 2;
    ctx.beginPath();
    ctx.arc(bx, headY, (8 + pulse * 30) * scale, 0, Math.PI * 2);
    ctx.stroke();

    // Base & mast
    ctx.fillStyle = "#1e293b";
    ctx.strokeStyle = lit ? "#34d399" : "#f59e0b";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx - 10 * scale, by - 6 * scale, 20 * scale, 6 * scale, 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = lit ? "#a7f3d0" : "#fde68a";
    ctx.lineWidth = 2.6 * scale;
    ctx.beginPath();
    ctx.moveTo(bx, by - 6 * scale);
    ctx.lineTo(bx, headY + 5 * scale);
    ctx.stroke();

    // Glowing orb head
    ctx.fillStyle = lit ? "#34d399" : "#fbbf24";
    ctx.strokeStyle = "#0b1528";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(bx, headY, 5.8 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawDamagedShuttle(time) {
    if (!shuttle.active) return;
    const sx = shuttle.x;
    const sy = shuttle.y;
    const repaired = l2Objectives.dockedShuttle;
    const tilt = shuttleVisualTilt;
    const blink = 0.5 + 0.5 * Math.sin(time * (repaired ? 2.4 : 7));

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(tilt);

    // Grounded landing shadow
    ctx.fillStyle = "rgba(2, 6, 23, 0.5)";
    ctx.beginPath();
    ctx.ellipse(0, 1, 46 * scale, 5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ambient halo behind shuttle
    const halo = ctx.createRadialGradient(0, -22 * scale, 8, 0, -22 * scale, 68 * scale);
    halo.addColorStop(0, repaired ? "rgba(52, 211, 153, 0.34)" : "rgba(248, 113, 113, 0.24)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, -22 * scale, 68 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Landing skids
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 2.6 * scale;
    ctx.beginPath();
    ctx.moveTo(-22 * scale, -10 * scale);
    ctx.lineTo(-26 * scale, 0);
    ctx.moveTo(16 * scale, -10 * scale);
    ctx.lineTo(20 * scale, 0);
    ctx.stroke();

    // Rear thruster glow (bright cyan once repaired!)
    if (repaired) {
      const fl = 14 + Math.sin(time * 24) * 4;
      ctx.fillStyle = "rgba(56, 189, 248, 0.85)";
      ctx.beginPath();
      ctx.moveTo(-40 * scale, -22 * scale);
      ctx.lineTo((-40 - fl) * scale, -17 * scale);
      ctx.lineTo(-40 * scale, -12 * scale);
      ctx.closePath();
      ctx.fill();
    }

    // Main shuttle fuselage
    ctx.fillStyle = repaired ? "#f1f5f9" : "#cbd5e1";
    ctx.strokeStyle = repaired ? "#34d399" : "#475569";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-36 * scale, -10 * scale);
    ctx.lineTo(26 * scale, -10 * scale);
    ctx.quadraticCurveTo(46 * scale, -12 * scale, 46 * scale, -20 * scale);
    ctx.quadraticCurveTo(42 * scale, -30 * scale, 18 * scale, -31 * scale);
    ctx.lineTo(-30 * scale, -31 * scale);
    ctx.lineTo(-40 * scale, -23 * scale);
    ctx.lineTo(-40 * scale, -11 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Swept vertical tail fin
    ctx.fillStyle = repaired ? "#0ea5e9" : "#991b1b";
    ctx.beginPath();
    ctx.moveTo(-26 * scale, -31 * scale);
    ctx.lineTo(-38 * scale, -50 * scale);
    ctx.lineTo(-14 * scale, -31 * scale);
    ctx.closePath();
    ctx.fill();

    // Cockpit window
    ctx.fillStyle = repaired ? "#38bdf8" : "#1e293b";
    ctx.beginPath();
    ctx.roundRect(14 * scale, -27 * scale, 16 * scale, 9 * scale, 3 * scale);
    ctx.fill();

    // Accent racing stripe
    ctx.fillStyle = repaired ? "#34d399" : "#f59e0b";
    ctx.fillRect(-30 * scale, -16 * scale, 52 * scale, 3.2 * scale);

    // Scorch / hull damage crack when damaged
    if (!repaired) {
      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-16 * scale, -24 * scale, 10 * scale, 6 * scale, -0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-21 * scale, -28 * scale);
      ctx.lineTo(-16 * scale, -22 * scale);
      ctx.lineTo(-11 * scale, -26 * scale);
      ctx.stroke();
    }

    // Top status beacon lamp
    ctx.fillStyle = repaired
      ? `rgba(52, 211, 153, ${(0.7 + 0.3 * blink).toFixed(2)})`
      : `rgba(248, 113, 113, ${(0.45 + 0.55 * blink).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(0, -34 * scale, 3.2 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawNarrowApproach(time) {
    if (!narrowGate.active) return;
    const x = narrowGate.x - narrowGate.halfW;
    const w = narrowGate.halfW * 2;
    const cleared = l3Objectives.narrowApproach;
    const edgeColor = cleared ? "#34d399" : "#f59e0b";
    const pulse = 0.65 + 0.35 * Math.sin(time * 4);

    ctx.save();

    // Soft glowing pass corridor field
    ctx.fillStyle = cleared
      ? `rgba(52, 211, 153, ${(0.06 + 0.04 * pulse).toFixed(3)})`
      : `rgba(56, 189, 248, ${(0.06 + 0.04 * pulse).toFixed(3)})`;
    ctx.fillRect(x, narrowGate.gapTop, w, narrowGate.gapBottom - narrowGate.gapTop);

    // Upper station bulkhead wall
    const topGrad = ctx.createLinearGradient(x, 0, x + w, 0);
    topGrad.addColorStop(0, "#0f172a");
    topGrad.addColorStop(0.5, "#1e293b");
    topGrad.addColorStop(1, "#0f172a");
    ctx.fillStyle = topGrad;
    ctx.strokeStyle = edgeColor;
    ctx.lineWidth = 1.6;
    ctx.fillRect(x, 0, w, narrowGate.gapTop);
    ctx.strokeRect(x, -2, w, narrowGate.gapTop + 2);

    // Lower station bulkhead wall
    ctx.fillRect(x, narrowGate.gapBottom, w, height - narrowGate.gapBottom + 4);
    ctx.strokeRect(x, narrowGate.gapBottom, w, height - narrowGate.gapBottom + 4);

    // Bright hazard framing strips at the narrow corridor lips
    ctx.fillStyle = edgeColor;
    ctx.fillRect(x + 2, narrowGate.gapTop - 4, w - 4, 4);
    ctx.fillRect(x + 2, narrowGate.gapBottom, w - 4, 4);

    ctx.restore();
  }

  function drawStrandedPilot(time) {
    if (!strandedPilot.active) return;
    const px = strandedPilot.x;
    const py = strandedPilot.y;
    const saved = l3Objectives.rescuePilot;
    const wave = Math.sin(time * (saved ? 9 : 5.2));
    const blink = 0.5 + 0.5 * Math.sin(time * (saved ? 2.5 : 8));

    ctx.save();
    ctx.translate(px, py);

    // Shadow
    ctx.fillStyle = "rgba(2, 6, 23, 0.5)";
    ctx.beginPath();
    ctx.ellipse(0, 1, 10 * scale, 3 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Boots & legs
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4.2 * scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-2.5 * scale, -9 * scale);
    ctx.lineTo(-3 * scale, -2 * scale);
    ctx.moveTo(2.5 * scale, -9 * scale);
    ctx.lineTo(3 * scale, -2 * scale);
    ctx.stroke();

    // Amber flight-suit torso (clearly distinct from player's white suit)
    ctx.fillStyle = saved ? "#34d399" : "#f59e0b";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-6 * scale, -20 * scale, 12 * scale, 12 * scale, 4 * scale);
    ctx.fill();
    ctx.stroke();

    // Waving right arm signaling for rescue (both arms cheer when rescued!)
    ctx.strokeStyle = saved ? "#a7f3d0" : "#fde68a";
    ctx.lineWidth = 3.2 * scale;
    ctx.beginPath();
    ctx.moveTo(4 * scale, -17 * scale);
    ctx.lineTo((10 + wave * 2.5) * scale, (-25 + Math.abs(wave) * 3) * scale);
    if (saved) {
      ctx.moveTo(-4 * scale, -17 * scale);
      ctx.lineTo((-10 - wave * 2.5) * scale, (-25 + Math.abs(wave) * 3) * scale);
    }
    ctx.stroke();

    // Helmet & visor
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#334155";
    ctx.beginPath();
    ctx.arc(0, -25.5 * scale, 7.6 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#0ea5e9";
    ctx.beginPath();
    ctx.roundRect(-5.8 * scale, -28.8 * scale, 8.2 * scale, 6.2 * scale, 3 * scale);
    ctx.fill();

    // Helmet SOS strobe
    ctx.fillStyle = saved
      ? `rgba(52, 211, 153, ${(0.7 + 0.3 * blink).toFixed(2)})`
      : `rgba(248, 113, 113, ${(0.35 + 0.65 * blink).toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(0, -35 * scale, 2.2 * scale, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawFinalDock(time) {
    if (!finalDock.active) return;
    const fx = finalDock.x;
    const fy = finalDock.y;
    const ready = allPriorL3ObjectivesDone();
    const done = l3Objectives.rescuePilot;
    const pulse = 0.65 + 0.35 * Math.sin(time * 3.8);
    const gateW = 68 * scale;
    const gateH = 66 * scale;

    ctx.save();

    // Soft docking bay halo
    const halo = ctx.createRadialGradient(fx, fy - gateH * 0.45, 8, fx, fy - gateH * 0.45, 86 * scale);
    halo.addColorStop(0, done || ready ? "rgba(52, 211, 153, 0.32)" : "rgba(56, 189, 248, 0.2)");
    halo.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(fx, fy - gateH * 0.45, 86 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Translucent holographic docking bay energy curtain
    ctx.fillStyle = done || ready
      ? `rgba(52, 211, 153, ${(0.08 + 0.08 * pulse).toFixed(3)})`
      : `rgba(56, 189, 248, ${(0.05 + 0.05 * pulse).toFixed(3)})`;
    ctx.fillRect(fx - gateW / 2, fy - gateH, gateW, gateH);

    // Dual gantry arch pylons
    ctx.strokeStyle = done || ready ? "#34d399" : "#38bdf8";
    ctx.lineWidth = 3.2 * scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(fx - gateW / 2, fy);
    ctx.lineTo(fx - gateW / 2, fy - gateH + 10 * scale);
    ctx.lineTo(fx - gateW / 2 + 12 * scale, fy - gateH);
    ctx.lineTo(fx + gateW / 2 - 12 * scale, fy - gateH);
    ctx.lineTo(fx + gateW / 2, fy - gateH + 10 * scale);
    ctx.lineTo(fx + gateW / 2, fy);
    ctx.stroke();

    // Top pulsing beacon lights
    const lampColor = done || ready ? "#6ee7b7" : "#7dd3fc";
    ctx.fillStyle = lampColor;
    ctx.beginPath();
    ctx.arc(fx - gateW / 2 + 10 * scale, fy - gateH, 3.2 * scale, 0, Math.PI * 2);
    ctx.arc(fx + gateW / 2 - 10 * scale, fy - gateH, 3.2 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Center downward chevron inside gate
    const cy = fy - gateH * 0.5 + Math.sin(time * 3.2) * 5;
    ctx.strokeStyle = done || ready ? "rgba(167, 243, 208, 0.9)" : "rgba(186, 230, 253, 0.6)";
    ctx.lineWidth = 2.4;
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(fx - 10 * scale, cy - 5 * scale);
    ctx.lineTo(fx, cy + 5 * scale);
    ctx.lineTo(fx + 10 * scale, cy - 5 * scale);
    ctx.stroke();

    ctx.restore();
  }

  function drawOxygenCell(time) {
    for (let i = 0; i < oxygenCells.length; i++) {
      const cell = oxygenCells[i];
      if (cell.collected) continue;
      const bob = Math.sin(time * 3.1 + cell.phase) * 5;
      const x = cell.x;
      const y = cell.y + bob;
      const pulse = 0.72 + 0.28 * Math.sin(time * 4.8 + cell.phase);

      ctx.save();

      // Vibrant cyan energy halo
      const halo = ctx.createRadialGradient(x, y, 2, x, y, 36 * scale);
      halo.addColorStop(0, `rgba(56, 189, 248, ${(0.52 * pulse).toFixed(3)})`);
      halo.addColorStop(0.5, `rgba(14, 165, 233, ${(0.22 * pulse).toFixed(3)})`);
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, 36 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Rotating dashed orbital ring
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(time * 0.9 + cell.phase);
      ctx.strokeStyle = `rgba(186, 230, 253, ${(0.72 * pulse).toFixed(3)})`;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      ctx.arc(0, 0, 21 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Pressurized O2 capsule cylinder
      const cw = 18 * scale;
      const ch = 26 * scale;
      const capGrad = ctx.createLinearGradient(x - cw / 2, y - ch / 2, x + cw / 2, y + ch / 2);
      capGrad.addColorStop(0, "#0284c7");
      capGrad.addColorStop(0.5, "#38bdf8");
      capGrad.addColorStop(1, "#0369a1");
      ctx.fillStyle = capGrad;
      ctx.strokeStyle = "#e0f2fe";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(x - cw / 2, y - ch / 2, cw, ch, 8 * scale);
      ctx.fill();
      ctx.stroke();

      // End caps
      ctx.fillStyle = "#e2e8f0";
      ctx.fillRect(x - cw * 0.34, y - ch / 2 - 2 * scale, cw * 0.68, 3.2 * scale);
      ctx.fillRect(x - cw * 0.34, y + ch / 2 - 1.2 * scale, cw * 0.68, 3.2 * scale);

      // Crisp O2 emblem
      ctx.font = "800 9.5px \"Cascadia Code\", Consolas, ui-monospace, monospace";
      ctx.fillStyle = "#041628";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("O₂", x, y + 0.5);

      ctx.restore();
    }
  }

  function drawPlatforms(time) {
    const landReady = !levelComplete && allPriorObjectivesDone();
    ctx.save();
    for (let i = 0; i < platforms.length; i++) {
      const p = platforms[i];
      const isActive = player.currentPlatformId === p.id;
      const isCheckpoint = checkpointId === p.id;
      const isExitReady = p.id === "landing" && landReady;
      const accent = isExitReady ? "#34d399" : isActive ? "#34d399" : isCheckpoint ? "#38bdf8" : "#60a5fa";
      const bevel = 6;

      // Subtle under-glow halo
      const glow = ctx.createRadialGradient(
        p.x + p.w / 2,
        p.y + p.h * 0.5,
        8,
        p.x + p.w / 2,
        p.y + p.h * 0.5,
        p.w * 0.62
      );
      glow.addColorStop(0, isActive ? "rgba(52, 211, 153, 0.2)" : "rgba(56, 189, 248, 0.12)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(p.x - 24, p.y - 18, p.w + 48, p.h + 40);

      // Station hull body (chamfered bottom corners)
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.w, p.y);
      ctx.lineTo(p.x + p.w, p.y + p.h - bevel);
      ctx.lineTo(p.x + p.w - bevel, p.y + p.h);
      ctx.lineTo(p.x + bevel, p.y + p.h);
      ctx.lineTo(p.x, p.y + p.h - bevel);
      ctx.closePath();

      const bodyGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
      bodyGrad.addColorStop(0, "#1e2f4f");
      bodyGrad.addColorStop(1, "#0b1428");
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.strokeStyle = isActive ? "rgba(52, 211, 153, 0.65)" : "rgba(125, 211, 252, 0.34)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Safe top landing strip
      ctx.fillStyle = accent;
      ctx.fillRect(p.x + 2, p.y, p.w - 4, 3);

      // Subtle panel divider ticks & running beacon lights
      const pulse = 0.55 + 0.45 * Math.sin(time * 3 + i * 0.9);
      ctx.fillStyle = isActive
        ? `rgba(52, 211, 153, ${pulse.toFixed(2)})`
        : `rgba(125, 211, 252, ${(pulse * 0.8).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(p.x + 12, p.y + p.h * 0.58, 2, 0, Math.PI * 2);
      ctx.arc(p.x + p.w - 12, p.y + p.h * 0.58, 2, 0, Math.PI * 2);
      ctx.fill();

      // Platform ID label
      ctx.font = "600 10px \"Cascadia Code\", Consolas, ui-monospace, monospace";
      ctx.fillStyle = isExitReady
        ? "rgba(167, 243, 208, 0.96)"
        : isActive
          ? "rgba(167, 243, 208, 0.85)"
          : "rgba(148, 163, 184, 0.65)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(isExitReady ? "SAFE LAND" : p.label, p.x + p.w / 2, p.y + p.h * 0.6);

      // Glowing beacon arrow above LANDING once reel training step is done
      if (isExitReady) {
        const bx = p.x + p.w / 2;
        const by = p.y - 24 - Math.sin(time * 4) * 5;
        ctx.strokeStyle = "rgba(52, 211, 153, 0.92)";
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(bx - 8, by - 4);
        ctx.lineTo(bx, by + 5);
        ctx.lineTo(bx + 8, by - 4);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawRescueItems(time) {
    ctx.save();
    for (let i = 0; i < rescueItems.length; i++) {
      const it = rescueItems[i];
      if (it.collected) continue;
      const bob = Math.sin(time * 2.8 + it.phase) * 4.5;
      const x = it.x;
      const y = it.y + bob;
      const pulse = 0.72 + 0.28 * Math.sin(time * 4.2 + it.phase);

      // Soft warm beacon halo
      const halo = ctx.createRadialGradient(x, y, 2, x, y, 28 * scale);
      halo.addColorStop(0, `rgba(251, 191, 36, ${(0.38 * pulse).toFixed(3)})`);
      halo.addColorStop(0.5, `rgba(52, 211, 153, ${(0.16 * pulse).toFixed(3)})`);
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, 28 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Subtle orbiting ring
      ctx.strokeStyle = `rgba(253, 224, 71, ${(0.55 * pulse).toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(x, y, (14 + 2 * pulse) * scale, 0, Math.PI * 2);
      ctx.stroke();

      // Render distinct Rescue Capsules in Level 3, classic pods in Levels 1-2
      if (currentLevel === 3) {
        const cw = 19 * scale;
        const ch = 23 * scale;
        ctx.fillStyle = "#ecfdf5";
        ctx.strokeStyle = "#10b981";
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        ctx.roundRect(x - cw / 2, y - ch / 2, cw, ch, 9 * scale);
        ctx.fill();
        ctx.stroke();

        // Dome viewport
        ctx.fillStyle = "#0ea5e9";
        ctx.beginPath();
        ctx.arc(x, y - 3 * scale, 4.4 * scale, 0, Math.PI * 2);
        ctx.fill();

        // Gold stripe & SOS dot
        ctx.fillStyle = "#f59e0b";
        ctx.fillRect(x - cw * 0.36, y + 4 * scale, cw * 0.72, 2.8 * scale);
      } else {
        // Rescue supply pod (white rounded case with glowing cross)
        const s = 17 * scale;
        ctx.fillStyle = "#f8fafc";
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.roundRect(x - s / 2, y - s * 0.44, s, s * 0.88, 4 * scale);
        ctx.fill();
        ctx.stroke();

        // Cross icon inside pod
        ctx.strokeStyle = "#0ea5e9";
        ctx.lineWidth = 2.4 * scale;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x - 3.6 * scale, y);
        ctx.lineTo(x + 3.6 * scale, y);
        ctx.moveTo(x, y - 3.6 * scale);
        ctx.lineTo(x, y + 3.6 * scale);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawAnchors(time) {
    const playerBackX = player.x - player.facing * 5 * scale;
    const playerBackY = player.y - player.h * 0.56 * scale;

    ctx.save();

    // First draw the soft tether link guide line when near an unattached anchor
    if (!attachedAnchor && nearestAnchor && nearestAnchor.highlight > 0.05) {
      const a = nearestAnchor;
      const h = a.highlight;
      const pulse = 0.65 + 0.35 * Math.sin(time * 5.2);

      // Subtle dashed interaction radius ring around the usable anchor
      ctx.save();
      ctx.strokeStyle = `rgba(56, 189, 248, ${(0.14 * h).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([6, 8]);
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.range, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Animated dashed tether preview line between astronaut and highlighted anchor
      const lineGrad = ctx.createLinearGradient(playerBackX, playerBackY, a.x, a.y);
      lineGrad.addColorStop(0, `rgba(245, 158, 11, ${(0.72 * h).toFixed(3)})`);
      lineGrad.addColorStop(0.5, `rgba(224, 242, 254, ${(0.55 * h * pulse).toFixed(3)})`);
      lineGrad.addColorStop(1, `rgba(56, 189, 248, ${(0.88 * h).toFixed(3)})`);

      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([6, 7]);
      ctx.lineDashOffset = -time * 28;
      ctx.beginPath();
      ctx.moveTo(playerBackX, playerBackY);
      ctx.lineTo(a.x, a.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.lineDashOffset = 0;
    }

    // Draw each anchor node
    for (let i = 0; i < anchors.length; i++) {
      const a = anchors[i];
      const h = a.highlight;
      const n = a.nearGlow;
      const bob = Math.sin(time * 1.8 + a.phase) * 2.2;
      const ax = a.x;
      const ay = a.y + bob;
      const pulse = 0.68 + 0.32 * Math.sin(time * 4.5 + a.phase);

      // Subtle dashed track rail for moving anchors
      if (a.isMoving) {
        ctx.strokeStyle = "rgba(56, 189, 248, 0.24)";
        ctx.lineWidth = 1.3;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(a.baseX - a.ampX, a.baseY - a.ampY);
        ctx.lineTo(a.baseX + a.ampX, a.baseY + a.ampY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Ambient halo (subtle when idle, warm & bright when highlighted)
      const haloRadius = (26 + h * 30 + n * 8) * scale;
      const halo = ctx.createRadialGradient(ax, ay, 2, ax, ay, haloRadius);
      if (h > 0.05) {
        halo.addColorStop(0, `rgba(56, 189, 248, ${(0.42 * h + 0.12).toFixed(3)})`);
        halo.addColorStop(0.45, `rgba(245, 158, 11, ${(0.18 * h).toFixed(3)})`);
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        halo.addColorStop(0, `rgba(125, 211, 252, ${(0.12 + n * 0.18).toFixed(3)})`);
        halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(ax, ay, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      // Secondary gentle ring for other anchors within range
      if (n > 0.05 && h < 0.5) {
        ctx.strokeStyle = `rgba(125, 211, 252, ${(0.38 * n).toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(ax, ay, (18 + 3 * pulse) * scale, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Rotating segmented targeting reticle when highlighted or attached
      if (h > 0.04) {
        ctx.save();
        ctx.translate(ax, ay);
        ctx.rotate(time * (a.attachGlow > 0.4 ? -0.85 : 1.15));
        const reticleR = (21 + (1 - h) * 8 + 2.5 * pulse) * scale;
        ctx.strokeStyle =
          a.attachGlow > 0.4
            ? `rgba(52, 211, 153, ${(0.92 * h).toFixed(3)})`
            : `rgba(251, 191, 36, ${(0.9 * h).toFixed(3)})`;
        ctx.lineWidth = 2.1;
        ctx.lineCap = "round";
        for (let seg = 0; seg < 4; seg++) {
          const start = seg * (Math.PI / 2) + 0.28;
          const end = (seg + 1) * (Math.PI / 2) - 0.28;
          ctx.beginPath();
          ctx.arc(0, 0, reticleR, start, end);
          ctx.stroke();
        }
        ctx.restore();

        // Inner crisp cyan highlight ring
        ctx.strokeStyle =
          a.attachGlow > 0.4
            ? `rgba(167, 243, 208, ${(0.85 * h).toFixed(3)})`
            : `rgba(186, 230, 253, ${(0.75 * h).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(ax, ay, 15.5 * scale, 0, Math.PI * 2);
        ctx.stroke();

        // Swing momentum arc gauge below the attached anchor
        if (a.attachGlow > 0.5 && swingMomentum > 0.06) {
          const gaugeR = 28 * scale;
          const span = Math.PI * 0.72 * swingMomentum;
          const start = Math.PI / 2 - span / 2;
          const end = Math.PI / 2 + span / 2;
          ctx.strokeStyle = swingMomentum > 0.5 && player.vy < 60 * scale
            ? "rgba(251, 191, 36, 0.92)"
            : "rgba(56, 189, 248, 0.78)";
          ctx.lineWidth = 2.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.arc(ax, ay, gaugeR, start, end);
          ctx.stroke();
        }
      }

      // Anchor outer octagonal housing
      const outerR = (10.5 + h * 1.8) * scale;
      ctx.fillStyle = h > 0.2 ? "#0e223d" : "#0b1426";
      ctx.strokeStyle =
        h > 0.05
          ? `rgba(125, 211, 252, ${(0.62 + 0.38 * h).toFixed(3)})`
          : `rgba(148, 163, 184, ${(0.48 + 0.3 * n).toFixed(3)})`;
      ctx.lineWidth = h > 0.2 ? 2.1 : 1.5;
      ctx.beginPath();
      for (let s = 0; s < 6; s++) {
        const ang = (s * Math.PI) / 3 - Math.PI / 6;
        const vx = ax + Math.cos(ang) * outerR;
        const vy = ay + Math.sin(ang) * outerR;
        if (s === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Anchor docking arms (4 crisp diagonal prongs)
      const prongIn = (outerR + 0.5);
      const prongOut = (outerR + 4.5 * scale);
      ctx.strokeStyle = h > 0.2 ? "rgba(251, 191, 36, 0.9)" : "rgba(148, 163, 184, 0.38)";
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      for (let p = 0; p < 4; p++) {
        const ang = p * (Math.PI / 2) + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(ax + Math.cos(ang) * prongIn, ay + Math.sin(ang) * prongIn);
        ctx.lineTo(ax + Math.cos(ang) * prongOut, ay + Math.sin(ang) * prongOut);
        ctx.stroke();
      }

      // Luminous inner core
      const coreR = (3.8 + h * 1.4 * pulse) * scale;
      ctx.fillStyle = h > 0.2 ? "#e0f2fe" : n > 0.2 ? "#7dd3fc" : "#475569";
      ctx.beginPath();
      ctx.arc(ax, ay, coreR, 0, Math.PI * 2);
      ctx.fill();

      if (h > 0.2) {
        ctx.fillStyle = `rgba(56, 189, 248, ${(0.9 * h).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ax, ay, coreR * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      // Floating cue pill above highlighted or attached anchor
      if (h > 0.12) {
        const isAttached = a.attachGlow > 0.4;
        const tagY = ay - (34 + h * 4) * scale;
        let text = "[E] ATTACH";
        if (isAttached) {
          if (reelVelocity < -18 * scale) text = "REELING IN · [E] DETACH";
          else if (reelVelocity > 18 * scale) text = "REELING OUT · [E] DETACH";
          else if (!player.grounded && swingMomentum >= 0.48 && player.vy < 60 * scale) text = "[E / SPACE] RELEASE";
          else text = "[W/S] REEL · [E] DETACH";
        }
        ctx.font = "700 10px \"Cascadia Code\", Consolas, ui-monospace, monospace";
        const tw = ctx.measureText(text).width;
        const padX = 8;
        const boxW = tw + padX * 2;
        const boxH = 19;

        ctx.globalAlpha = h;
        ctx.fillStyle = "rgba(7, 16, 33, 0.9)";
        ctx.strokeStyle = isAttached
          ? "rgba(52, 211, 153, 0.85)"
          : "rgba(251, 191, 36, 0.78)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(ax - boxW / 2, tagY - boxH / 2, boxW, boxH, 999);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isAttached ? "#a7f3d0" : "#fef3c7";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, ax, tagY + 0.5);
        ctx.globalAlpha = 1;
      }
    }

    ctx.restore();
  }

  function drawTetherCable(time) {
    if (!attachedAnchor) return;

    const a = attachedAnchor;
    const fullAx = a.x;
    const fullAy = a.y + Math.sin(time * 1.8 + a.phase) * 2.2;
    const bx = player.x - player.facing * 7 * scale;
    const by = player.y - player.h * 0.56 * scale;

    // Ease cable smoothly from backpack clasp out to anchor on initial latch
    const latchEase = 1 - Math.pow(1 - tetherLatchAnim, 3);
    const ax = bx + (fullAx - bx) * latchEase;
    const ay = by + (fullAy - by) * latchEase;

    const dist = Math.hypot(bx - ax, by - ay);
    const slack = Math.max(0, tetherLength - dist);
    const sag = Math.min(34 * scale, slack * 0.45 * (1 - tetherTension * 0.85));
    const swayWave = Math.sin(time * 6.5) * 2.6 * scale * (1 - tetherTension);

    const ctrlX = (ax + bx) * 0.5 + swayWave * 0.4;
    const ctrlY = (ay + by) * 0.5 + sag + swayWave;

    ctx.save();

    // Soft outer glowing cable sheath
    ctx.strokeStyle =
      tetherTension > 0.45
        ? `rgba(245, 158, 11, ${(0.22 + tetherTension * 0.16).toFixed(3)})`
        : "rgba(56, 189, 248, 0.24)";
    ctx.lineWidth = 7.5 + tetherTension * 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(ctrlX, ctrlY, bx, by);
    ctx.stroke();

    // Solid braided tether cable body
    const cableGrad = ctx.createLinearGradient(ax, ay, bx, by);
    cableGrad.addColorStop(0, "#34d399");
    cableGrad.addColorStop(0.35, "#38bdf8");
    cableGrad.addColorStop(0.7, "#e0f2fe");
    cableGrad.addColorStop(1, tetherTension > 0.4 ? "#fbbf24" : "#f59e0b");

    ctx.strokeStyle = cableGrad;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.quadraticCurveTo(ctrlX, ctrlY, bx, by);
    ctx.stroke();

    // Moving energy pulse beads reverse direction and speed up while reeling
    const beadCount = 3;
    const isReelingIn = reelVelocity < -18 * scale;
    const isReelingOut = reelVelocity > 18 * scale;
    const beadSpeed = isReelingIn ? -1.45 : isReelingOut ? 1.45 : 0.72;
    const beadColor = isReelingIn
      ? "rgba(125, 211, 252, 0.95)"
      : isReelingOut
        ? "rgba(253, 224, 71, 0.95)"
        : "rgba(255, 255, 255, 0.85)";
    for (let i = 0; i < beadCount; i++) {
      let t = (time * beadSpeed + i / beadCount) % 1;
      if (t < 0) t += 1;
      const inv = 1 - t;
      const px = inv * inv * ax + 2 * inv * t * ctrlX + t * t * bx;
      const py = inv * inv * ay + 2 * inv * t * ctrlY + t * t * by;

      ctx.fillStyle = beadColor;
      ctx.beginPath();
      ctx.arc(px, py, isReelingIn || isReelingOut ? 2.4 : 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp metal clasp rings at anchor and astronaut backpack
    ctx.fillStyle = "#0b1528";
    ctx.strokeStyle = "#34d399";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(ax, ay, 4.4 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(bx, by, 3.6 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawSwingTrail() {
    if (swingTrail.length < 2) return;
    ctx.save();
    ctx.lineCap = "round";
    for (let i = 1; i < swingTrail.length; i++) {
      const p0 = swingTrail[i - 1];
      const p1 = swingTrail[i];
      if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 95 * scale) continue;
      const a = Math.max(0, 1 - p1.life / p1.maxLife) * 0.55;
      ctx.strokeStyle = p1.hot
        ? `rgba(251, 191, 36, ${a.toFixed(3)})`
        : `rgba(56, 189, 248, ${(a * 0.85).toFixed(3)})`;
      ctx.lineWidth = (1.5 + (i / swingTrail.length) * 3.2) * scale;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawReleaseTrajectory() {
    if (!attachedAnchor || player.grounded) return;
    const speed = Math.hypot(player.vx, player.vy);
    if (speed < 175 * scale) return;

    const gravity = 780 * scale;
    const strongSweetSpot = speed > 200 * scale && player.vy < 90 * scale;
    let simVx = player.vx;
    let simVy = player.vy;
    if (strongSweetSpot) {
      const lift = (52 + Math.min(34, (speed / scale - 200) * 0.14)) * scale;
      simVy = Math.min(simVy - lift, -210 * scale);
      if (Math.abs(simVx) > 60 * scale) simVx *= 1.08;
    }

    const startX = player.x;
    const startY = player.y - player.h * 0.52;

    ctx.save();
    for (let step = 1; step <= 7; step++) {
      const t = step * 0.085;
      const px = startX + simVx * t;
      const py = startY + simVy * t + 0.5 * gravity * t * t;
      const alpha = (1 - step / 8) * (strongSweetSpot ? 0.82 : 0.45);
      const r = (3.4 - step * 0.28) * scale;

      ctx.fillStyle = strongSweetSpot
        ? `rgba(251, 191, 36, ${alpha.toFixed(3)})`
        : `rgba(125, 211, 252, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, Math.max(1.2, r), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawLaunchPreview() {
    if (attachedAnchor || !pointer.active || !player.launchReady) return;

    const ox = player.x;
    const oy = player.y - player.h * 0.5;
    const dx = pointer.x + cameraX - ox;
    const dy = pointer.y - oy;
    const dist = Math.hypot(dx, dy);
    if (dist < 42) return;

    let nx = dx / dist;
    let ny = dy / dist;
    if (ny > -0.25) {
      ny = -0.58;
      const n = Math.hypot(nx, ny) || 1;
      nx /= n;
      ny /= n;
    }

    const previewLen = Math.min(82, dist * 0.45);
    ctx.save();
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.42)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox + nx * previewLen, oy + ny * previewLen);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "rgba(251, 191, 36, 0.72)";
    ctx.beginPath();
    ctx.arc(ox + nx * previewLen, oy + ny * previewLen, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawEffects() {
    ctx.save();
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i];
      ctx.strokeStyle = `rgba(${r.color}, ${Math.max(0, r.alpha).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (let i = 0; i < particles.length; i++) {
      const pt = particles[i];
      const alpha = 1 - pt.life / pt.maxLife;
      ctx.fillStyle = `rgba(${pt.color}, ${(alpha * 0.9).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.radius * (0.4 + alpha * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < pickupAnims.length; i++) {
      const pa = pickupAnims[i];
      const t = pa.life / pa.maxLife;
      const ease = 1 - t;
      const r = (9 + t * 14) * scale;
      ctx.globalAlpha = ease * 0.9;
      ctx.strokeStyle = pa.color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(pa.x, pa.y, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(pa.x, pa.y, Math.max(1.2, 5 * ease * scale), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    for (let i = 0; i < floatingTexts.length; i++) {
      const ft = floatingTexts[i];
      const alpha = Math.max(0, 1 - ft.life / ft.maxLife);
      ctx.globalAlpha = alpha;
      ctx.font = "700 11px \"Cascadia Code\", Consolas, ui-monospace, monospace";
      ctx.fillStyle = ft.color;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawAstronaut(time) {
    ctx.save();
    ctx.globalAlpha = 0.2 + 0.8 * player.respawnFade;

    // Ground contact shadow when close to a platform surface
    if (player.grounded) {
      ctx.fillStyle = "rgba(2, 6, 23, 0.55)";
      ctx.beginPath();
      ctx.ellipse(player.x, player.y + 1, 11 * scale, 3.2 * scale, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.translate(player.x, player.y);

    // Smoothly eased body tilt (ground lean / airborne swing angle)
    ctx.rotate(player.visualTilt);
    ctx.scale(player.facing * player.squashX * scale, player.squashY * scale);

    const idleBreath = player.grounded && Math.abs(player.vx) <= 12 ? Math.sin(time * 2.4) * 0.85 : 0;
    const stride = player.grounded && Math.abs(player.vx) > 12 ? Math.sin(player.walkPhase) : 0;
    const airTuck = -2.2 * player.airBlend;
    ctx.translate(0, idleBreath);

    // Subtle thruster flame on backpack during launch boost
    if (player.launchAnimTimer > 0) {
      const flicker = 8 + Math.random() * 8;
      ctx.fillStyle = "rgba(245, 158, 11, 0.9)";
      ctx.beginPath();
      ctx.moveTo(-11, -10);
      ctx.lineTo(-14 - flicker * 0.5, -2 + flicker);
      ctx.lineTo(-5, -9);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(224, 242, 254, 0.95)";
      ctx.beginPath();
      ctx.moveTo(-10, -10);
      ctx.lineTo(-11 - flicker * 0.25, -4 + flicker * 0.55);
      ctx.lineTo(-6.5, -9.5);
      ctx.closePath();
      ctx.fill();
    }

    // Back leg
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 4.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-2, -10);
    ctx.lineTo(-3 - stride * 4.5, -2 + airTuck);
    ctx.stroke();

    // Life-support backpack (jetpack)
    ctx.fillStyle = "#475569";
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-12, -22, 7.5, 13, 2.5);
    ctx.fill();
    ctx.stroke();

    // Tether/launch status LED on backpack
    const ledColor = player.launchReady ? "#38bdf8" : "#f59e0b";
    ctx.fillStyle = ledColor;
    ctx.beginPath();
    ctx.arc(-8.2, -19, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Torso spacesuit
    ctx.fillStyle = "#e2e8f0";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-6.5, -21, 13, 13, 4.5);
    ctx.fill();
    ctx.stroke();

    // Chest control stripe
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(-2.5, -17.5, 6.5, 2.6);

    // Front leg
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(2.2, -10);
    ctx.lineTo(2.5 + stride * 4.5, -2 + airTuck * 0.5);
    ctx.stroke();

    // Boots
    ctx.fillStyle = "#334155";
    ctx.beginPath();
    ctx.roundRect(-5.6 - stride * 4.5, -3.5 + airTuck, 5.5, 3.5, 1.5);
    ctx.roundRect(0.2 + stride * 4.5, -3.5 + airTuck * 0.5, 5.6, 3.5, 1.5);
    ctx.fill();

    // Front arm swinging subtly
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(2, -18);
    ctx.lineTo(6 - stride * 3.2, -12 + (player.grounded ? 0 : -2.5));
    ctx.stroke();

    // Helmet antenna
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-2, -31);
    ctx.lineTo(-4.5, -36);
    ctx.stroke();

    const tipGlow = 0.7 + 0.3 * Math.sin(time * 5);
    ctx.fillStyle = player.launchReady
      ? `rgba(56, 189, 248, ${tipGlow.toFixed(2)})`
      : `rgba(245, 158, 11, ${tipGlow.toFixed(2)})`;
    ctx.beginPath();
    ctx.arc(-4.8, -36.5, 1.8, 0, Math.PI * 2);
    ctx.fill();

    // Helmet outer shell
    ctx.fillStyle = "#f8fafc";
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0.5, -26.5, 8.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Reflective cyan-tinted visor
    const visorGrad = ctx.createLinearGradient(-2, -31, 8, -22);
    visorGrad.addColorStop(0, "#0284c7");
    visorGrad.addColorStop(0.55, "#0f172a");
    visorGrad.addColorStop(1, "#082f49");
    ctx.fillStyle = visorGrad;
    ctx.beginPath();
    ctx.roundRect(-1.5, -30.5, 9.2, 7.6, 3.6);
    ctx.fill();

    // Crisp visor highlight glint
    ctx.fillStyle = "rgba(224, 242, 254, 0.8)";
    ctx.beginPath();
    ctx.ellipse(2.2, -28.4, 2.2, 1.0, -0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Translucent pulsing shield bubble during post-hit protection window
    if (hitCooldown > 0) {
      ctx.save();
      const pulse = 0.5 + 0.5 * Math.sin(time * 24);
      const bx = player.x;
      const by = player.y - player.h * 0.56 * scale;
      ctx.strokeStyle = `rgba(129, 140, 248, ${(0.45 + 0.45 * pulse).toFixed(2)})`;
      ctx.fillStyle = `rgba(129, 140, 248, ${(0.1 + 0.08 * pulse).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(bx, by, 22 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function updateCamera(dt) {
    if (worldWidth <= width) {
      cameraX = 0;
      return;
    }
    const maxCam = worldWidth - width;
    const targetCam = Math.max(0, Math.min(maxCam, player.x - width * 0.42));
    cameraX += (targetCam - cameraX) * Math.min(1, dt * 6.5);
  }

  // Main animation loop
  let lastTimestamp = performance.now();
  function frame(timestamp) {
    const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;
    if (!isPaused) {
      simTime += dt;
    }
    const time = simTime;

    drawBackground(time);
    updateAndDrawStars(isPaused ? 0 : dt, time);

    if (mode === "playing") {
      if (!isPaused) {
        if (!levelComplete) {
          campaign.elapsedTime += dt;
        }
        updateAnchorPositions(time);
        updatePlayer(dt);
        updateCamera(dt);
        updateAnchors(dt);
        updateRescueItems(dt);
        updateDebris(dt, time);
        updateOxygen(dt);
        syncPlayerHUD();
        updateEffects(dt);
      }

      ctx.save();
      if (shakeTimer > 0 && !isPaused) {
        const mag = (shakeTimer / 0.3) * 6 * scale;
        ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      }
      ctx.translate(-cameraX, 0);
      drawLaunchPreview();
      drawReleaseTrajectory();
      drawAnchors(time);
      drawPlatforms(time);
      drawNarrowApproach(time);
      drawCheckpoints(time);
      drawRouteBeacon(time);
      drawDockingBeacon(time);
      drawFinalDock(time);
      drawStrandedPilot(time);
      drawDamagedShuttle(time);
      drawDebris(time);
      drawRescueItems(time);
      drawRepairKit(time);
      drawOxygenCell(time);
      drawTrainingGuides(time);
      drawSwingTrail();
      drawTetherCable(time);
      drawEffects();
      drawAstronaut(time);
      ctx.restore();
    }

    requestAnimationFrame(frame);
  }

  // Boot
  resize();
  syncSoundUI();
  syncPlayerHUD();
  requestAnimationFrame(frame);
})();
