import * as THREE from 'three';

/**
 * Crisp, Atmospheric 24h Solar Cycle + Live Open-Meteo Weather Engine
 * Restored rich contrast & luminous night/sunset/day color clarity (zero muddy grey washout!)
 */

const TIME_KEYS = [
  {
    h: 0.0, // Deep Crisp Indigo Night (high figure-ground contrast for glowing lanterns/windows)
    top: 0x050914, mid: 0x0b1224, bottom: 0x121d36,
    fog: 0x0b1224, fogD: 0.0075,
    amb: 0x263861, ambI: 0.44,
    hemiSky: 0x4567ab, hemiGnd: 0x0d111c, hemiI: 0.46,
    sunCol: 0x7ea8eb, sunI: 1.08, rimCol: 0x5482db, rimI: 0.56,
    sunGlow: 0.12, sunGlowCol: 0xcfe2ff,
    nightFactor: 1.0, bloom: 0.14, bloomThr: 0.90,
  },
  {
    h: 5.8, // Crisp Pastel Dawn
    top: 0x22325c, mid: 0x6b5a85, bottom: 0xe69c8e,
    fog: 0x7a627d, fogD: 0.0062,
    amb: 0x786a8c, ambI: 0.56,
    hemiSky: 0xf2aeae, hemiGnd: 0x262336, hemiI: 0.60,
    sunCol: 0xffb382, sunI: 1.65, rimCol: 0x8ea4eb, rimI: 0.54,
    sunGlow: 0.65, sunGlowCol: 0xffd2b8,
    nightFactor: 0.56, bloom: 0.11, bloomThr: 0.92,
  },
  {
    h: 8.5, // Clear Crisp Morning
    top: 0x307ad1, mid: 0x73b6f0, bottom: 0xd9eefc,
    fog: 0x9ecdf2, fogD: 0.0042,
    amb: 0x99bcdb, ambI: 0.62,
    hemiSky: 0xcce8ff, hemiGnd: 0x43574a, hemiI: 0.72,
    sunCol: 0xfff0cc, sunI: 2.35, rimCol: 0x94c8ff, rimI: 0.5,
    sunGlow: 0.35, sunGlowCol: 0xfff5d6,
    nightFactor: 0.10, bloom: 0.08, bloomThr: 0.95,
  },
  {
    h: 13.0, // Crisp Clear Daylight (sculpted voxel shadows)
    top: 0x2670cc, mid: 0x63aceb, bottom: 0xc4e5fa,
    fog: 0x96c7f0, fogD: 0.0038,
    amb: 0xa8c7e6, ambI: 0.64,
    hemiSky: 0xd4ecff, hemiGnd: 0x49614f, hemiI: 0.74,
    sunCol: 0xfff6e0, sunI: 2.5, rimCol: 0x9ed0ff, rimI: 0.5,
    sunGlow: 0.28, sunGlowCol: 0xfffbe6,
    nightFactor: 0.0, bloom: 0.07, bloomThr: 0.96,
  },
  {
    h: 17.6, // Blazing Makoto Shinkai Golden Sunset
    top: 0x262859, mid: 0xcf5d51, bottom: 0xffb45c,
    fog: 0xb86251, fogD: 0.0055,
    amb: 0x9e5e65, ambI: 0.56,
    hemiSky: 0xffaa63, hemiGnd: 0x2b1e2e, hemiI: 0.64,
    sunCol: 0xff9142, sunI: 2.55, rimCol: 0xffc478, rimI: 0.74,
    sunGlow: 0.98, sunGlowCol: 0xffde94,
    nightFactor: 0.72, bloom: 0.13, bloomThr: 0.91,
  },
  {
    h: 19.2, // Moody Twilight Blue Hour
    top: 0x0d152b, mid: 0x1b2b4f, bottom: 0x453b61,
    fog: 0x15203b, fogD: 0.0068,
    amb: 0x3d5587, ambI: 0.50,
    hemiSky: 0x6085c7, hemiGnd: 0x161929, hemiI: 0.54,
    sunCol: 0x8bb2f0, sunI: 1.35, rimCol: 0x66a3eb, rimI: 0.62,
    sunGlow: 0.22, sunGlowCol: 0xffb38a,
    nightFactor: 0.92, bloom: 0.14, bloomThr: 0.90,
  },
  {
    h: 21.5, // Deep Crisp Indigo Night
    top: 0x050914, mid: 0x0b1224, bottom: 0x121d36,
    fog: 0x0b1224, fogD: 0.0075,
    amb: 0x263861, ambI: 0.44,
    hemiSky: 0x4567ab, hemiGnd: 0x0d111c, hemiI: 0.46,
    sunCol: 0x7ea8eb, sunI: 1.08, rimCol: 0x5482db, rimI: 0.56,
    sunGlow: 0.12, sunGlowCol: 0xcfe2ff,
    nightFactor: 1.0, bloom: 0.14, bloomThr: 0.90,
  },
];

export const WEATHER_MODES = ['auto', 'clear', 'cloudy', 'rain', 'storm', 'snow'];
export const SEASON_MODES = ['auto', 'spring', 'summer', 'autumn', 'winter'];
export const TIME_PRESETS = [
  { id: 'auto', hour: null },
  { id: 'dawn', hour: 6.0 },
  { id: 'noon', hour: 13.0 },
  { id: 'sunset', hour: 17.6 },
  { id: 'bluehour', hour: 19.2 },
  { id: 'night', hour: 22.5 },
];

const cA = new THREE.Color();
const cB = new THREE.Color();
function lerpHex(hexA, hexB, t) {
  cA.setHex(hexA);
  cB.setHex(hexB);
  cA.lerp(cB, t);
  return cA.getHex();
}

function mapWmoToWeather(code) {
  if (code === undefined || code === null) return 'clear';
  if (code >= 95) return 'storm';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return 'rain';
  if (code >= 2 && code <= 48) return 'cloudy';
  return 'clear';
}

export class RealTimeWeatherSystem {
  constructor() {
    this.timePresetIdx = 0; // 0 = real system clock
    this.weatherModeIdx = 0; // 0 = live Open-Meteo weather
    this.seasonModeIdx = 0; // 0 = real calendar month
    this.liveWeather = 'clear';
    this.displayHour = this.getActiveHour();
    this.lightningFlash = 0;
    this.nextLightning = 6.0 + Math.random() * 8.0;

    this.nextWeatherCheck = 0;
  }

  _fetchLiveWeather() {
    const queryCoords = (lat, lon) => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&current=weather_code`;
      fetch(url)
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data && data.current) {
            this.liveWeather = mapWmoToWeather(data.current.weather_code);
          }
        })
        .catch(() => {});
    };

    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => queryCoords(pos.coords.latitude, pos.coords.longitude),
        () => queryCoords(35.676, 139.65),
        { timeout: 4500, maximumAge: 600000 }
      );
    } else {
      queryCoords(35.676, 139.65);
    }
  }

  cycleTime() {
    this.timePresetIdx = (this.timePresetIdx + 1) % TIME_PRESETS.length;
    return TIME_PRESETS[this.timePresetIdx];
  }

  cycleWeather() {
    this.weatherModeIdx = (this.weatherModeIdx + 1) % WEATHER_MODES.length;
    const w = this.getActiveWeather();
    // Trigger a dramatic opening lightning flash shortly after entering storm mode!
    if (w === 'storm') this.nextLightning = 0.55;
    return w;
  }

  cycleSeason() {
    this.seasonModeIdx = (this.seasonModeIdx + 1) % SEASON_MODES.length;
    return this.getActiveSeason();
  }

  getActiveSeason() {
    const m = SEASON_MODES[this.seasonModeIdx];
    if (m !== 'auto') return m;
    const month = new Date().getMonth() + 1; // 1..12
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'autumn';
    return 'winter';
  }

  getActiveHour() {
    const preset = TIME_PRESETS[this.timePresetIdx];
    if (preset.hour !== null) return preset.hour;
    const now = new Date();
    return now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
  }

  getActiveWeather() {
    const m = WEATHER_MODES[this.weatherModeIdx];
    return m === 'auto' ? this.liveWeather : m;
  }

  evaluate(dt) {
    const targetH = this.getActiveHour();
    // Smooth ~0.6s shortest-arc 24h transition when cycling time presets with 'T'!
    let diff = targetH - this.displayHour;
    if (diff > 12) diff -= 24;
    if (diff < -12) diff += 24;
    if (Math.abs(diff) < 0.01) {
      this.displayHour = targetH;
    } else {
      this.displayHour = (this.displayHour + diff * Math.min(1, dt * 5.2) + 24) % 24;
    }
    const h = this.displayHour;
    if (this.weatherModeIdx === 0 && Date.now() >= this.nextWeatherCheck) {
      this.nextWeatherCheck = Date.now() + 15 * 60 * 1000;
      this._fetchLiveWeather();
    }
    const weather = this.getActiveWeather();
    const season = this.getActiveSeason();

    let k0 = TIME_KEYS[TIME_KEYS.length - 1];
    let k1 = TIME_KEYS[0];
    let t = 0;

    for (let i = 0; i < TIME_KEYS.length; i++) {
      const a = TIME_KEYS[i];
      const b = TIME_KEYS[(i + 1) % TIME_KEYS.length];
      const span = b.h > a.h ? b.h - a.h : 24 - a.h + b.h;
      const dist = h >= a.h ? h - a.h : 24 - a.h + h;
      if (dist <= span) {
        k0 = a;
        k1 = b;
        t = span > 0 ? dist / span : 0;
        break;
      }
    }
    const u = t * t * (3 - 2 * t);

    let top = lerpHex(k0.top, k1.top, u);
    let mid = lerpHex(k0.mid, k1.mid, u);
    let bottom = lerpHex(k0.bottom, k1.bottom, u);
    let fog = lerpHex(k0.fog, k1.fog, u);
    let fogD = THREE.MathUtils.lerp(k0.fogD, k1.fogD, u);
    let amb = lerpHex(k0.amb, k1.amb, u);
    let ambI = THREE.MathUtils.lerp(k0.ambI, k1.ambI, u);
    let hemiSky = lerpHex(k0.hemiSky, k1.hemiSky, u);
    let hemiGnd = lerpHex(k0.hemiGnd, k1.hemiGnd, u);
    let hemiI = THREE.MathUtils.lerp(k0.hemiI, k1.hemiI, u);
    let sunCol = lerpHex(k0.sunCol, k1.sunCol, u);
    let sunI = THREE.MathUtils.lerp(k0.sunI, k1.sunI, u);
    let rimCol = lerpHex(k0.rimCol, k1.rimCol, u);
    let rimI = THREE.MathUtils.lerp(k0.rimI, k1.rimI, u);
    let sunGlow = THREE.MathUtils.lerp(k0.sunGlow, k1.sunGlow, u);
    const sunGlowCol = lerpHex(k0.sunGlowCol, k1.sunGlowCol, u);
    let nightFactor = THREE.MathUtils.lerp(k0.nightFactor, k1.nightFactor, u);
    let bloom = THREE.MathUtils.lerp(k0.bloom, k1.bloom, u);
    const bloomThr = THREE.MathUtils.lerp(k0.bloomThr, k1.bloomThr, u);

    let sunPos;
    let sunDir;
    if (h >= 5.5 && h <= 18.8) {
      const dayT = (h - 5.5) / (18.8 - 5.5);
      const elev = Math.sin(dayT * Math.PI);
      const sx = THREE.MathUtils.lerp(22, -20, dayT);
      const sz = THREE.MathUtils.lerp(18, -20, dayT);
      const sy = 7.0 + elev * 20.0;
      sunPos = [sx, sy, sz];
      sunDir = [sx, sy * 0.55, sz];
    } else {
      sunPos = [16, 22, 14];
      sunDir = [-0.55, 0.42, -0.72];
    }

    let rainIntensity = 0;
    let snowIntensity = 0;
    let wetness = 0.35;

    if (weather === 'clear') {
      // Crisp, sparkling clear air — bright sculpted sun, ZERO rain or snow!
      sunI *= 1.12;
      this.lightningFlash = 0;
      this._lightningTriggered = false;
    } else if (weather === 'cloudy') {
      // Distinctly muted, cool silver-slate overcast sky & soft diffused light
      const overcast = lerpHex(0x8899ad, 0x161f30, nightFactor);
      top = lerpHex(top, overcast, 0.72);
      mid = lerpHex(mid, overcast, 0.68);
      bottom = lerpHex(bottom, lerpHex(0xa8b6c7, 0x1e283b, nightFactor), 0.55);
      fog = lerpHex(fog, overcast, 0.62);
      fogD *= 1.45;
      sunI *= 0.40;
      ambI *= 0.94;
      hemiI *= 0.88;
      sunGlow = 0;
      wetness = 0.45;
      this.lightningFlash = 0;
      this._lightningTriggered = false;
    } else if (weather === 'rain') {
      // Moody slate-blue Japanese rainy day: visible rainfall, glossy streets & cozy warm daytime windows!
      const rainTint = lerpHex(0x465c75, 0x0a1120, nightFactor);
      top = lerpHex(top, rainTint, 0.82);
      mid = lerpHex(mid, rainTint, 0.78);
      bottom = lerpHex(bottom, lerpHex(0x637a94, 0x101a2e, nightFactor), 0.72);
      fog = lerpHex(fog, rainTint, 0.74);
      fogD *= 1.85;
      sunI *= 0.24;
      ambI *= 0.82;
      hemiI *= 0.78;
      sunGlow = 0;
      rainIntensity = 0.95;
      wetness = 0.96;
      nightFactor = Math.max(nightFactor, 0.46); // shops & shrine lanterns glow warmly in rainy afternoons!
      bloom += 0.03;
      this.lightningFlash = 0;
      this._lightningTriggered = false;
    } else if (weather === 'storm') {
      // Dramatic dark thunderhead storm: driving slanted downpour, cozy bright windows & vivid lightning bolts!
      const stormTint = lerpHex(0x1f2b3d, 0x050912, nightFactor);
      top = lerpHex(top, stormTint, 0.92);
      mid = lerpHex(mid, stormTint, 0.88);
      bottom = lerpHex(bottom, lerpHex(0x314157, 0x0a1120, nightFactor), 0.85);
      fog = lerpHex(fog, stormTint, 0.86);
      fogD *= 2.25;
      sunI *= 0.14;
      ambI *= 0.68;
      hemiI *= 0.64;
      sunGlow = 0;
      rainIntensity = 1.55;
      wetness = 1.0;
      nightFactor = Math.max(nightFactor, 0.72);
      bloom += 0.04;

      this.nextLightning -= dt;
      let lightningTriggered = false;
      if (this.nextLightning <= 0) {
        this.lightningFlash = 1.0;
        lightningTriggered = true;
        this.nextLightning = 4.2 + Math.random() * 4.8;
      }
      this._lightningTriggered = lightningTriggered;
      this.lightningFlash = Math.max(0, this.lightningFlash - dt * 3.4);
      if (this.lightningFlash > 0.01) {
        // Dramatic double-pulse lightning bolt effect!
        const pulse = this.lightningFlash > 0.62 ? 1.0 : this.lightningFlash > 0.48 ? 0.25 : this.lightningFlash * 1.4;
        const f = Math.min(1.0, pulse);
        top = lerpHex(top, 0xd4e8ff, f * 0.78);
        mid = lerpHex(mid, 0xe3f1ff, f * 0.75);
        bottom = lerpHex(bottom, 0xcce3ff, f * 0.65);
        fog = lerpHex(fog, 0xa8c8eb, f * 0.55);
        ambI += f * 2.1;
        sunI += f * 3.2;
        sunCol = lerpHex(sunCol, 0xe0f0ff, f * 0.9);
      }
    } else if (weather === 'snow') {
      // Soft misty silver-white snowfall sky + lush drifting snowflakes & warm glowing windows!
      const snowTint = lerpHex(0xb8cadb, 0x142036, nightFactor);
      top = lerpHex(top, snowTint, 0.74);
      mid = lerpHex(mid, snowTint, 0.70);
      bottom = lerpHex(bottom, lerpHex(0xd4e2f0, 0x1c2b45, nightFactor), 0.66);
      fog = lerpHex(fog, snowTint, 0.68);
      fogD *= 1.85;
      sunI *= 0.44;
      ambI *= 1.05;
      sunGlow = 0;
      snowIntensity = 1.0;
      wetness = 0.72;
      nightFactor = Math.max(nightFactor, 0.34);
      this.lightningFlash = 0;
      this._lightningTriggered = false;
    }

    // Distinct Seasonal Atmospheric Color Grading (keeps Weather Clear 100% crisp without forcing snow!)
    if (season === 'spring') {
      const springTint = lerpHex(0xfce3ec, 0x261e38, nightFactor);
      bottom = lerpHex(bottom, springTint, 0.22);
      sunCol = lerpHex(sunCol, 0xffe8e0, 0.25);
      amb = lerpHex(amb, lerpHex(0xd9c3d4, 0x322b4a, nightFactor), 0.16);
    } else if (season === 'summer') {
      const summerSky = lerpHex(0x2c94f5, 0x0b1a3b, nightFactor);
      top = lerpHex(top, summerSky, 0.24);
      sunI *= 1.06;
      rimCol = lerpHex(rimCol, 0x7acbff, 0.22);
    } else if (season === 'autumn') {
      const autumnWarm = lerpHex(0xe89b5a, 0x2b1d26, nightFactor);
      bottom = lerpHex(bottom, autumnWarm, 0.26);
      sunCol = lerpHex(sunCol, 0xffbe73, 0.34);
      fog = lerpHex(fog, lerpHex(0xd99f77, 0x1a1524, nightFactor), 0.18);
    } else if (season === 'winter') {
      const winterFrost = lerpHex(0xcce2f5, 0x101d36, nightFactor);
      top = lerpHex(top, lerpHex(0x6e9bc7, 0x081124, nightFactor), 0.26);
      bottom = lerpHex(bottom, winterFrost, 0.28);
      fog = lerpHex(fog, winterFrost, 0.22);
      sunCol = lerpHex(sunCol, 0xdbeeff, 0.34);
      amb = lerpHex(amb, lerpHex(0xb3cde6, 0x243659, nightFactor), 0.24);
    }

    const starVisibility = weather === 'clear' ? Math.max(0, (nightFactor - 0.55) / 0.45) : 0.0;

    return {
      hour: targetH,
      displayHour: h,
      weather,
      season,
      nightFactor,
      rainIntensity,
      snowIntensity,
      wetness,
      lightningTriggered: Boolean(this._lightningTriggered),
      sky: { top, mid, bottom, sunDir, sunColor: sunGlowCol, sunGlow, starVisibility },
      fog,
      fogD,
      amb,
      ambI,
      hemiSky,
      hemiGnd,
      hemiI,
      sunCol,
      sunI,
      sunPos,
      rimCol,
      rimI,
      bloom,
      bloomThr,
    };
  }
}
