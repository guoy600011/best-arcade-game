// Ember Orbit — every tuning number and colour in one place.
// The playfield is a fixed 1280x800 logical area; the renderer scales it to
// the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 800, cx: 640, cy: 400 };

/** The simulation's fixed step, in seconds: 60 updates a second. */
export const STEP = 1 / 60;

export const STAR = { radius: 46, glow: 150 };

/** The ember ship flies a circle round the star. */
export const SHIP = {
  radius: 12,
  baseSpin: 0.85, // radians per second it drifts round the star with no input
  minSpin: 0.25,
  maxSpin: 2.3,
  spinAccel: 2.4, // left / right keys
  radialAccel: 300, // up / down keys
  maxRadial: 230,
  minOrbit: 98, // closest the ship may fly to the star's edge
  maxOrbit: 330, // farthest the ship may fly
  invulnerable: 1.6, // seconds of grace after a comet hit
};

export const LIVES = 3;

/** Sparks the ship eats. The hot ring hugs the star and pays double. */
export const SPARK = {
  radius: 10,
  collect: 30, // ship centre to spark centre
  interval: 1.05,
  max: 6,
  drift: 0.06, // radians per second they wander round the star
  hotRadius: 165, // inside this radius a spark pays double
  points: 10,
  comboPer: 2, // extra points per step of the combo
};

/** Comets cross the field on straight chords and end a life on contact. */
export const COMET = {
  radius: 13,
  interval: 1.7, // seconds between spawns on wave 1
  intervalScale: 0.9, // per wave
  minInterval: 0.55,
  speed: 150, // pixels per second on wave 1
  speedPerWave: 22,
  maxSpeed: 340,
  nearMiss: 44, // inside this, a comet that misses still pays
  nearMissPoints: 5,
};

/** Seconds of play per wave; speeds and spawn rates stop growing at max. */
export const WAVE = { seconds: 20, max: 12, clearBonus: 25 };

/** How many sparks and comets can exist at once; pools allocated at boot. */
export const POOL = { sparks: 8, comets: 24 };

export const PALETTE = {
  backdrop: '#070b16',
  spaceA: '#0b1024',
  ring: '#1c2440',
  ringHot: '#3a2a18',
  starCore: '#ffd76a',
  starMid: '#ff9a3c',
  starEdge: '#ff5a2a',
  ship: '#ffcf5c',
  shipTrail: '#ff8a3c',
  spark: '#ffd23f',
  sparkHot: '#ff7a3c',
  comet: '#ff5a4e',
  cometTail: '#ff8a5a',
  text: '#f4f6fb',
  muted: '#8b93a3',
  danger: '#ff5a4e',
  gold: '#f2c94c',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'ember-orbit.best';
