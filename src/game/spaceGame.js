import shipSrc from "../assets/game/Ship_S.png";
import alienSrc from "../assets/game/Alien_Ship.png";
import alien2Src from "../assets/game/Alien_Ship2.png";
import explosionSrc from "../assets/game/Explosion.png";
import shootSoundSrc from "../assets/game/shoot.mp3";
import dieSoundSrc from "../assets/game/die.mp3";

export const LAYOUTS = {
  landscape: { width: 1200, height: 700, speedScale: 1 },
  portrait: { width: 600, height: 900, speedScale: 0.8 },
};

const HIGH_SCORE_KEY = "highScore";

// The simulation runs at a fixed 60 steps per second so the game plays the
// same on 60Hz, 120Hz, and 144Hz displays.
const STEP_MS = 1000 / 60;
const MAX_STEPS_PER_FRAME = 5;

const SPRITE_SIZE = 80;
const ALIEN_SPACING = 100;
const HITBOX_INSET = 12;
const SHIP_SPEED = 9;
const TOUCH_SPEED = SHIP_SPEED * 1.5;
const PROJECTILE_SPEED = 18;
const PROJECTILE_RADIUS = 3;
const ALIEN_PROJECTILE_RADIUS = 5;
const FIRE_COOLDOWN = 15;
const POWERUP_FIRE_COOLDOWN = 5;
const POWERUP_TICKS = 300;
const ALIEN_DROP = 40;
const ALIEN_FIRE_COOLDOWN = 360;
const ALIEN2_SPAWN_TICKS = 1200;
const MAX_ALIEN2 = 2;
const LEVEL_TICKS = 900;
const EXPLOSION_TICKS = 60;

export function getHighScore() {
  const stored = parseInt(localStorage.getItem(HIGH_SCORE_KEY), 10);
  return Number.isNaN(stored) ? 0 : stored;
}

function saveHighScore(score) {
  if (score > getHighScore()) {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  }
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

function randomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

// Difficulty ramps up gradually: bigger and faster waves, more frequent waves,
// and more frequent, faster alien fire.
function difficultyFor(level) {
  return {
    spawnTicks: Math.max(150, 480 - (level - 1) * 30),
    gridSpeed: Math.min(8, 3.5 + level * 0.5),
    maxRows: Math.min(4, 1 + Math.ceil(level / 2)),
    maxColumns: Math.min(7, 3 + level),
    fireChance: Math.min(0.002, 0.0005 + level * 0.00015),
    alienShotSpeed: Math.min(5, 2.5 + level * 0.25),
  };
}

function hitbox(x, y) {
  return {
    left: x + HITBOX_INSET,
    top: y + HITBOX_INSET,
    right: x + SPRITE_SIZE - HITBOX_INSET,
    bottom: y + SPRITE_SIZE - HITBOX_INSET,
  };
}

function boxesOverlap(a, b) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
}

function circleTouchesBox(x, y, radius, box) {
  return (
    x + radius > box.left && x - radius < box.right && y + radius > box.top && y - radius < box.bottom
  );
}

// Player shots move fast, so the vertical span covered this step is tested rather than one point.
function projectileHits(projectile, box) {
  const r = projectile.radius;
  return (
    projectile.x + r > box.left &&
    projectile.x - r < box.right &&
    projectile.y + r > box.top &&
    projectile.prevY - r < box.bottom
  );
}

const MOVE_KEYS = {
  a: "left",
  arrowleft: "left",
  d: "right",
  arrowright: "right",
  w: "up",
  arrowup: "up",
  s: "down",
  arrowdown: "down",
};

// Starts a game on the canvas and returns a function that fully tears it down.
export function startGame(canvas, { layout = LAYOUTS.landscape, onStats, onGameOver }) {
  const { width: GAME_WIDTH, height: GAME_HEIGHT, speedScale } = layout;
  // Leaves room for waves to travel sideways, otherwise they would drop every few frames.
  const maxGridColumns = Math.floor(GAME_WIDTH / ALIEN_SPACING) - 2;
  const c = canvas.getContext("2d");
  canvas.width = GAME_WIDTH;
  canvas.height = GAME_HEIGHT;

  const shootSound = new Audio(shootSoundSrc);
  shootSound.volume = 0.5;
  const dieSound = new Audio(dieSoundSrc);

  let destroyed = false;
  let animationId = 0;
  let lastTime = 0;
  let accumulator = 0;
  let images = null;

  let tick = 0;
  let score = 0;
  let level = 1;
  let nextGridTick = 0;
  let nextAlien2Tick = ALIEN2_SPAWN_TICKS;
  let fireCooldown = 0;
  let powerupTicks = 0;
  let explosion = null;

  const keys = { left: false, right: false, up: false, down: false, fire: false };
  let touchTarget = null;
  const ship = { x: 0, y: 0, alive: true };
  let projectiles = [];
  let alienProjectiles = [];
  let grids = [];
  let alien2s = [];

  function reportStats() {
    onStats(score, level);
  }

  function addScore(points) {
    score += points;
    reportStats();
  }

  function playSound(sound) {
    const instance = sound.cloneNode();
    instance.volume = sound.volume;
    instance.play().catch(() => {});
  }

  function spawnGrid() {
    const difficulty = difficultyFor(level);
    const side = Math.random() > 0.5 ? "left" : "right";
    const rows = randomInt(1, difficulty.maxRows);
    const columns = randomInt(3, Math.min(difficulty.maxColumns, maxGridColumns));
    const aliens = [];

    for (let i = 0; i < columns; i++) {
      for (let j = 0; j < rows; j++) {
        aliens.push({
          x: side === "left" ? i * ALIEN_SPACING : GAME_WIDTH - SPRITE_SIZE - i * ALIEN_SPACING,
          y: j * ALIEN_SPACING,
          lastFireTick: tick,
        });
      }
    }

    grids.push({
      direction: side === "left" ? 1 : -1,
      speed: difficulty.gridSpeed * speedScale,
      shotSpeed: difficulty.alienShotSpeed,
      fireChance: difficulty.fireChance,
      aliens,
    });
  }

  function updateGrid(grid) {
    const minX = Math.min(...grid.aliens.map((alien) => alien.x));
    const maxX = Math.max(...grid.aliens.map((alien) => alien.x + SPRITE_SIZE));
    let drop = 0;

    if ((grid.direction > 0 && maxX >= GAME_WIDTH) || (grid.direction < 0 && minX <= 0)) {
      grid.direction = -grid.direction;
      drop = ALIEN_DROP;
    }

    grid.aliens.forEach((alien) => {
      alien.x += grid.direction * grid.speed;
      alien.y += drop;

      if (tick - alien.lastFireTick >= ALIEN_FIRE_COOLDOWN && Math.random() < grid.fireChance) {
        alien.lastFireTick = tick;
        alienProjectiles.push({
          x: alien.x + SPRITE_SIZE / 2,
          y: alien.y + SPRITE_SIZE,
          speed: grid.shotSpeed,
          radius: ALIEN_PROJECTILE_RADIUS,
        });
      }
    });

    // Each player projectile destroys at most one alien.
    projectiles.forEach((projectile) => {
      if (projectile.used) return;
      const hit = grid.aliens.find(
        (alien) => !alien.dead && projectileHits(projectile, hitbox(alien.x, alien.y))
      );
      if (hit) {
        hit.dead = true;
        projectile.used = true;
        addScore(50);
      }
    });

    // Aliens that fly past the bottom of the screen are gone.
    grid.aliens = grid.aliens.filter((alien) => !alien.dead && alien.y < GAME_HEIGHT);
  }

  function updateShip() {
    let dx = ((keys.right ? 1 : 0) - (keys.left ? 1 : 0)) * SHIP_SPEED;
    let dy = ((keys.down ? 1 : 0) - (keys.up ? 1 : 0)) * SHIP_SPEED;

    if (touchTarget) {
      // Hold the ship above the finger so it stays visible.
      dx = clamp(touchTarget.x - SPRITE_SIZE / 2 - ship.x, -TOUCH_SPEED, TOUCH_SPEED);
      dy = clamp(touchTarget.y - SPRITE_SIZE * 1.5 - ship.y, -TOUCH_SPEED, TOUCH_SPEED);
    }

    ship.x = clamp(ship.x + dx, 0, GAME_WIDTH - SPRITE_SIZE);
    ship.y = clamp(ship.y + dy, 0, GAME_HEIGHT - SPRITE_SIZE);

    if (fireCooldown > 0) fireCooldown--;
    if ((keys.fire || touchTarget) && fireCooldown === 0) {
      projectiles.push({
        x: ship.x + SPRITE_SIZE / 2,
        y: ship.y,
        prevY: ship.y,
        radius: PROJECTILE_RADIUS,
      });
      playSound(shootSound);
      fireCooldown = powerupTicks > 0 ? POWERUP_FIRE_COOLDOWN : FIRE_COOLDOWN;
    }

    if (powerupTicks > 0) powerupTicks--;
  }

  function endGame() {
    ship.alive = false;
    keys.fire = false;
    touchTarget = null;
    explosion = { x: ship.x, y: ship.y, ticks: 0 };
    playSound(dieSound);
    saveHighScore(score);
    onGameOver(score);
  }

  function checkShipCollisions() {
    const shipBox = hitbox(ship.x, ship.y);
    const hitByAlien = grids.some((grid) =>
      grid.aliens.some((alien) => boxesOverlap(shipBox, hitbox(alien.x, alien.y)))
    );
    const hitByShot = alienProjectiles.some((p) => circleTouchesBox(p.x, p.y, p.radius, shipBox));

    if (hitByAlien || hitByShot) endGame();
  }

  function updateProjectiles() {
    projectiles.forEach((projectile) => {
      projectile.prevY = projectile.y;
      projectile.y -= PROJECTILE_SPEED;
    });

    alien2s.forEach((alien) => {
      projectiles.forEach((projectile) => {
        if (projectile.used || alien.dead) return;
        if (projectileHits(projectile, hitbox(alien.x, alien.y))) {
          alien.dead = true;
          projectile.used = true;
          addScore(100);
          powerupTicks = POWERUP_TICKS;
        }
      });
    });
    alien2s = alien2s.filter((alien) => !alien.dead);

    alienProjectiles.forEach((projectile) => {
      projectile.y += projectile.speed;
    });
    alienProjectiles = alienProjectiles.filter(
      (projectile) => projectile.y - projectile.radius < GAME_HEIGHT
    );
  }

  function updateAlien2s() {
    alien2s.forEach((alien) => {
      alien.x += alien.velocity;
      if (alien.x + SPRITE_SIZE >= GAME_WIDTH || alien.x <= 0) {
        alien.velocity = -alien.velocity;
        alien.x = clamp(alien.x, 0, GAME_WIDTH - SPRITE_SIZE);
      }
    });
  }

  function update() {
    const currentLevel = 1 + Math.floor(tick / LEVEL_TICKS);
    if (currentLevel !== level) {
      level = currentLevel;
      reportStats();
    }

    if (ship.alive) updateShip();

    updateProjectiles();
    grids.forEach(updateGrid);
    grids = grids.filter((grid) => grid.aliens.length > 0);
    projectiles = projectiles.filter((p) => !p.used && p.y + p.radius > 0);
    updateAlien2s();

    if (ship.alive) checkShipCollisions();
    if (explosion && ++explosion.ticks > EXPLOSION_TICKS) explosion = null;

    if (tick >= nextGridTick) {
      spawnGrid();
      nextGridTick = tick + difficultyFor(level).spawnTicks;
    }
    if (tick >= nextAlien2Tick) {
      if (alien2s.length < MAX_ALIEN2) {
        alien2s.push({ x: 0, y: 0, velocity: 6 });
      }
      nextAlien2Tick = tick + ALIEN2_SPAWN_TICKS;
    }

    tick++;
  }

  function drawCircle(x, y, radius, color) {
    c.beginPath();
    c.arc(x, y, radius, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function render() {
    c.fillStyle = "black";
    c.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    if (ship.alive) c.drawImage(images.ship, ship.x, ship.y, SPRITE_SIZE, SPRITE_SIZE);
    if (explosion) c.drawImage(images.explosion, explosion.x, explosion.y, SPRITE_SIZE, SPRITE_SIZE);

    projectiles.forEach((p) => drawCircle(p.x, p.y, p.radius, "orange"));
    alienProjectiles.forEach((p) => drawCircle(p.x, p.y, p.radius, "white"));
    grids.forEach((grid) =>
      grid.aliens.forEach((alien) =>
        c.drawImage(images.alien, alien.x, alien.y, SPRITE_SIZE, SPRITE_SIZE)
      )
    );
    alien2s.forEach((alien) =>
      c.drawImage(images.alien2, alien.x, alien.y, SPRITE_SIZE, SPRITE_SIZE)
    );
  }

  function frame(time) {
    if (destroyed) return;
    animationId = requestAnimationFrame(frame);

    // Clamp long gaps (e.g. returning to a background tab) so the game never fast-forwards.
    accumulator += Math.min(time - lastTime, STEP_MS * MAX_STEPS_PER_FRAME);
    lastTime = time;

    while (accumulator >= STEP_MS) {
      update();
      accumulator -= STEP_MS;
    }
    render();
  }

  function onKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const key = event.key.toLowerCase();
    if (MOVE_KEYS[key]) {
      keys[MOVE_KEYS[key]] = true;
      event.preventDefault();
    } else if (key === " ") {
      keys.fire = ship.alive;
      event.preventDefault();
    }
  }

  function onKeyUp(event) {
    const key = event.key.toLowerCase();
    if (MOVE_KEYS[key]) {
      keys[MOVE_KEYS[key]] = false;
    } else if (key === " ") {
      keys.fire = false;
      // Stops a focused button from being activated when space is released.
      event.preventDefault();
    }
  }

  function releaseInputs() {
    Object.keys(keys).forEach((key) => {
      keys[key] = false;
    });
    touchTarget = null;
  }

  function updateTouchTarget(event) {
    const rect = canvas.getBoundingClientRect();
    touchTarget = {
      x: ((event.clientX - rect.left) * GAME_WIDTH) / rect.width,
      y: ((event.clientY - rect.top) * GAME_HEIGHT) / rect.height,
    };
  }

  function onPointerDown(event) {
    if (event.pointerType === "mouse" || !ship.alive) return;
    event.preventDefault();
    updateTouchTarget(event);
  }

  function onPointerMove(event) {
    if (touchTarget && ship.alive) updateTouchTarget(event);
  }

  function onPointerUp() {
    touchTarget = null;
  }

  Promise.all([loadImage(shipSrc), loadImage(alienSrc), loadImage(alien2Src), loadImage(explosionSrc)])
    .then(([shipImage, alienImage, alien2Image, explosionImage]) => {
      if (destroyed) return;
      images = {
        ship: shipImage,
        alien: alienImage,
        alien2: alien2Image,
        explosion: explosionImage,
      };
      ship.x = GAME_WIDTH / 2 - SPRITE_SIZE / 2;
      ship.y = GAME_HEIGHT - SPRITE_SIZE - 20;

      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("keyup", onKeyUp);
      window.addEventListener("blur", releaseInputs);
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerUp);
      canvas.addEventListener("pointerdown", onPointerDown);
      canvas.addEventListener("pointermove", onPointerMove);

      reportStats();
      lastTime = performance.now();
      animationId = requestAnimationFrame(frame);
    })
    .catch(() => {});

  return function destroy() {
    destroyed = true;
    cancelAnimationFrame(animationId);
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);
    window.removeEventListener("blur", releaseInputs);
    window.removeEventListener("pointerup", onPointerUp);
    window.removeEventListener("pointercancel", onPointerUp);
    canvas.removeEventListener("pointerdown", onPointerDown);
    canvas.removeEventListener("pointermove", onPointerMove);
    shootSound.pause();
    dieSound.pause();
  };
}
