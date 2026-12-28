/**
 * Space Tether — Title Screen, Space Background Renderer & Orbital Demo Loop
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
  const btnHudSound = document.getElementById("btn-hud-sound");

  const soundIconOn = document.getElementById("sound-icon-on");
  const soundIconOff = document.getElementById("sound-icon-off");
  const soundLabel = document.getElementById("sound-label");
  const hudSoundLabel = document.getElementById("hud-sound-label");
  const tetherStateLabel = document.getElementById("tether-state-label");

  const sound = new window.SoundManager();

  // Application state: "title" | "playing"
  let mode = "title";
  let lastFocusBeforeModal = null;

  // Viewport sizing
  let width = 1280;
  let height = 720;
  let dpr = 1;

  // Space background layers
  let stars = [];
  let shootingStars = [];
  let nextShootingStarTime = 2.8;

  // Pointer & keyboard input for subtle parallax and game steering
  const pointer = { x: 0, y: 0, normX: 0, normY: 0, active: false };
  const keys = { left: false, right: false, up: false, down: false };

  // Minimal interactive orbital tether state for Play screen
  const orbit = {
    anchorX: 0,
    anchorY: 0,
    shipX: 0,
    shipY: 0,
    vx: 0,
    vy: 0,
    tethered: true,
    tetherLength: 145,
    trail: [],
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    orbit.anchorX = width * 0.5;
    orbit.anchorY = height * 0.5;
    if (!orbit.shipX && !orbit.shipY) {
      resetOrbit();
    }
    generateStars();
  }

  function generateStars() {
    const count = Math.max(120, Math.min(340, Math.floor((width * height) / 4800)));
    stars = [];
    for (let i = 0; i < count; i++) {
      const layer = Math.random();
      const tintPick = Math.random();
      let color = "226, 238, 255";
      if (tintPick > 0.86) color = "186, 230, 253"; // soft cyan star
      else if (tintPick > 0.78) color = "253, 230, 180"; // warm amber star

      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.45 + layer * 1.45,
        speed: 4 + layer * 14,
        alpha: 0.25 + layer * 0.7,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.8 + Math.random() * 2.2,
        color,
        parallax: 6 + layer * 22,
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

  function resetOrbit() {
    orbit.anchorX = width * 0.5;
    orbit.anchorY = height * 0.5;
    orbit.tetherLength = Math.min(165, Math.max(105, Math.min(width, height) * 0.23));
    orbit.shipX = orbit.anchorX + orbit.tetherLength;
    orbit.shipY = orbit.anchorY;
    orbit.vx = 0;
    orbit.vy = 215;
    orbit.tethered = true;
    orbit.trail = [];
    updateTetherLabel();
  }

  function updateTetherLabel() {
    tetherStateLabel.textContent = orbit.tethered ? "Tethered" : "Free Drift";
    tetherStateLabel.style.color = orbit.tethered ? "#f59e0b" : "#38bdf8";
  }

  function syncSoundUI() {
    const enabled = sound.isEnabled();
    btnSound.setAttribute("aria-pressed", String(enabled));
    btnHudSound.setAttribute("aria-pressed", String(enabled));
    soundIconOn.classList.toggle("is-hidden", !enabled);
    soundIconOff.classList.toggle("is-hidden", enabled);
    soundLabel.textContent = enabled ? "Sound: On" : "Sound: Off";
    hudSoundLabel.textContent = enabled ? "Sound: On" : "Sound: Off";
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
    resetOrbit();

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

  function toggleTether() {
    if (mode !== "playing") return;
    orbit.tethered = !orbit.tethered;
    if (orbit.tethered) {
      const dx = orbit.shipX - orbit.anchorX;
      const dy = orbit.shipY - orbit.anchorY;
      const dist = Math.hypot(dx, dy);
      orbit.tetherLength = Math.max(75, Math.min(260, dist));
    }
    sound.playTether(orbit.tethered);
    updateTetherLabel();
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
  btnBack.addEventListener("click", returnToTitle);

  [btnPlay, btnInstructions, btnSound, btnBack, btnHudSound].forEach((btn) => {
    btn.addEventListener("mouseenter", () => sound.playHover());
  });

  document.querySelectorAll("[data-close-instructions]").forEach((el) => {
    el.addEventListener("click", closeInstructions);
  });

  // Unlock ambient audio gently on first interaction anywhere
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

  canvas.addEventListener("pointerdown", () => {
    if (mode === "playing") {
      toggleTether();
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!instructionsModal.hidden) {
        closeInstructions();
      } else if (mode === "playing") {
        returnToTitle();
      }
      return;
    }

    if (mode === "playing") {
      if (event.code === "Space" && !(event.target instanceof HTMLButtonElement)) {
        event.preventDefault();
        toggleTether();
      }
      if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") keys.left = true;
      if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") keys.right = true;
      if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") keys.up = true;
      if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") keys.down = true;
    }
  });

  window.addEventListener("keyup", (event) => {
    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") keys.left = false;
    if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") keys.right = false;
    if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") keys.up = false;
    if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") keys.down = false;
  });

  window.addEventListener("resize", resize);

  // Rendering helpers
  function drawBackground(time) {
    const base = ctx.createLinearGradient(0, 0, width, height);
    base.addColorStop(0, "#020510");
    base.addColorStop(0.5, "#050b1c");
    base.addColorStop(1, "#030714");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);

    // Subtle cosmic nebula glows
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
    amberNebula.addColorStop(0, "rgba(245, 158, 11, 0.09)");
    amberNebula.addColorStop(0.45, "rgba(88, 28, 135, 0.07)");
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
      const s1x = width * 0.16 + Math.cos(orbitAngle) * 26 - ox * 0.8;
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
      s.x -= s.speed * dt * 0.55;
      if (s.x < -20) {
        s.x = width + 20;
        s.y = Math.random() * height;
      }

      const drawX = s.x - pointer.normX * s.parallax;
      const drawY = s.y - pointer.normY * s.parallax;
      const twinkle = 0.65 + 0.35 * Math.sin(time * s.twinkleSpeed + s.twinklePhase);
      const alpha = s.alpha * twinkle;

      ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(drawX, drawY, s.radius, 0, Math.PI * 2);
      ctx.fill();
    }

    // Occasional distant shooting star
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

  function updateAndDrawOrbit(dt) {
    const accel = 420;
    if (keys.left) orbit.vx -= accel * dt;
    if (keys.right) orbit.vx += accel * dt;
    if (keys.up) orbit.vy -= accel * dt;
    if (keys.down) orbit.vy += accel * dt;

    // Gentle attraction to pointer when moving mouse during play
    if (pointer.active && !orbit.tethered) {
      const pdx = pointer.x - orbit.shipX;
      const pdy = pointer.y - orbit.shipY;
      const pdist = Math.hypot(pdx, pdy);
      if (pdist > 20) {
        orbit.vx += (pdx / pdist) * 140 * dt;
        orbit.vy += (pdy / pdist) * 140 * dt;
      }
    }

    // Light space damping
    const damping = Math.pow(orbit.tethered ? 0.992 : 0.985, dt * 60);
    orbit.vx *= damping;
    orbit.vy *= damping;

    orbit.shipX += orbit.vx * dt;
    orbit.shipY += orbit.vy * dt;

    // Enforce taut orbital tether constraint
    if (orbit.tethered) {
      const dx = orbit.shipX - orbit.anchorX;
      const dy = orbit.shipY - orbit.anchorY;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = dx / dist;
      const ny = dy / dist;

      orbit.shipX = orbit.anchorX + nx * orbit.tetherLength;
      orbit.shipY = orbit.anchorY + ny * orbit.tetherLength;

      const radialVel = orbit.vx * nx + orbit.vy * ny;
      orbit.vx -= radialVel * nx;
      orbit.vy -= radialVel * ny;

      // Subtle cruise velocity so the craft stays gracefully orbiting
      const speed = Math.hypot(orbit.vx, orbit.vy);
      if (speed < 130) {
        const tx = -ny;
        const ty = nx;
        const dir = orbit.vx * tx + orbit.vy * ty >= 0 ? 1 : -1;
        orbit.vx += tx * dir * 120 * dt;
        orbit.vy += ty * dir * 120 * dt;
      }
    } else {
      // Soft screen wrap in free drift mode
      if (orbit.shipX < 0) orbit.shipX += width;
      if (orbit.shipX > width) orbit.shipX -= width;
      if (orbit.shipY < 0) orbit.shipY += height;
      if (orbit.shipY > height) orbit.shipY -= height;
    }

    orbit.trail.push({ x: orbit.shipX, y: orbit.shipY });
    if (orbit.trail.length > 36) orbit.trail.shift();

    // Orbit ring guide
    ctx.save();
    ctx.strokeStyle = "rgba(148, 163, 184, 0.14)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 7]);
    ctx.beginPath();
    ctx.arc(orbit.anchorX, orbit.anchorY, orbit.tetherLength, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Motion trail
    for (let i = 1; i < orbit.trail.length; i++) {
      const p0 = orbit.trail[i - 1];
      const p1 = orbit.trail[i];
      if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 100) continue;
      const a = (i / orbit.trail.length) * 0.45;
      ctx.strokeStyle = `rgba(245, 158, 11, ${a.toFixed(3)})`;
      ctx.lineWidth = 1 + (i / orbit.trail.length) * 2;
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.stroke();
    }

    // Active tether line
    if (orbit.tethered) {
      const grad = ctx.createLinearGradient(orbit.anchorX, orbit.anchorY, orbit.shipX, orbit.shipY);
      grad.addColorStop(0, "#38bdf8");
      grad.addColorStop(0.55, "#e0f2fe");
      grad.addColorStop(1, "#f59e0b");

      ctx.strokeStyle = "rgba(56, 189, 248, 0.25)";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(orbit.anchorX, orbit.anchorY);
      ctx.lineTo(orbit.shipX, orbit.shipY);
      ctx.stroke();

      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(orbit.anchorX, orbit.anchorY);
      ctx.lineTo(orbit.shipX, orbit.shipY);
      ctx.stroke();
    }

    // Anchor node
    const anchorGlow = ctx.createRadialGradient(orbit.anchorX, orbit.anchorY, 4, orbit.anchorX, orbit.anchorY, 44);
    anchorGlow.addColorStop(0, "rgba(56, 189, 248, 0.45)");
    anchorGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = anchorGlow;
    ctx.beginPath();
    ctx.arc(orbit.anchorX, orbit.anchorY, 44, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#0b1528";
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(orbit.anchorX, orbit.anchorY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath();
    ctx.arc(orbit.anchorX, orbit.anchorY, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Craft
    const heading = Math.atan2(orbit.vy, orbit.vx);
    ctx.translate(orbit.shipX, orbit.shipY);
    ctx.rotate(heading);
    ctx.fillStyle = "#0b1528";
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(15, 0);
    ctx.lineTo(-10, -9);
    ctx.lineTo(-6, 0);
    ctx.lineTo(-10, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#fef3c7";
    ctx.beginPath();
    ctx.arc(-1, 0, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Main animation loop
  let lastTimestamp = performance.now();
  function frame(timestamp) {
    const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;
    const time = timestamp / 1000;

    drawBackground(time);
    updateAndDrawStars(dt, time);
    if (mode === "playing") {
      updateAndDrawOrbit(dt);
    }

    requestAnimationFrame(frame);
  }

  // Boot
  resize();
  syncSoundUI();
  requestAnimationFrame(frame);
})();
