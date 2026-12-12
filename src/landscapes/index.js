import { compose } from './paint.js';
import { coast, skyrail } from './stations.js';
import { shop, room } from './city.js';
import { forest } from './forest.js';

export const landscapeNames = {
  coast: '海边电车站', shop: '雨夜便利店', forest: '森林小木屋', room: '少年卧室', skyrail: '云海天空车站',
};
const scenes = { coast, shop, forest, room, skyrail };

export function createLandscape() {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'width:100%;height:100%;image-rendering:pixelated';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d', { alpha: false });
  let key, draw;
  return {
    canvas,
    render(id, time, env) {
      const width = Math.round(360 * innerWidth / innerHeight);
      const stamp = [id, width, env.season, env.weather, Math.round(env.hour * 12)].join('/');
      if (key !== stamp) {
        key = stamp;
        canvas.width = width;
        canvas.height = 360;
        ctx.imageSmoothingEnabled = false;
        draw = compose(ctx, env, id, scenes[id]);
      }
      return draw(time, env);
    },
  };
}
