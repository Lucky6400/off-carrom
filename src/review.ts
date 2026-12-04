/* Google Play in-app review: asked after a success moment (3rd win, then at most once every 60 days).
   Never from a button and never after a loss (Play policy). The card itself is Google's; we only request it. */
import { Capacitor } from '@capacitor/core';
import { InAppReview } from '@capacitor-community/in-app-review';

const KEY = 'arcadoff.review';
const GAP = 60 * 864e5;

export function noteWin() {
  if (!Capacitor.isNativePlatform()) return;
  let s = { w: 0, t: 0 };
  try { s = { ...s, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* fresh */ }
  s.w++;
  const now = Date.now();
  const ask = s.w >= 3 && now - s.t > GAP;
  if (ask) s.t = now;
  localStorage.setItem(KEY, JSON.stringify(s));
  if (ask) setTimeout(() => { InAppReview.requestReview().catch(() => { /* quota or no Play Store */ }); }, 1800);
}
