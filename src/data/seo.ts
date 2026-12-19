/*
 * SEO facts that are not page copy: image descriptors and profile dates.
 *
 * Route/URL facts deliberately are NOT redefined here — they come from
 * src/i18n/routes.ts, which is the single source of truth for locale paths.
 */
import { absoluteUrl } from '@/i18n/routes';

/*
 * One static OG image for the whole site, locale-independent — never derived
 * from the current locale path.
 *
 * Regenerated 2026-09-03 from a full-resolution RAW source (previously
 * 667x375, upscaled from a low-quality preview). True 16:9, well above the
 * OG minimum of 600x315 and close to the 1200x630 ideal — 630 isn't used
 * because that ratio (1.905:1) isn't actually 16:9; 675 keeps the filename's
 * aspect ratio honest instead of quietly drifting from it.
 */
export const ogImage = {
  path: '/images/alex16x9.jpg',
  width: 1200,
  height: 675,
  type: 'image/jpeg',
} as const;

/*
 * JSON-LD Person.image — the same three crops the legacy site published, so
 * URLs already indexed keep resolving. Regenerated 2026-09-03 alongside
 * ogImage above, from the same source photo (see about-photo.jpg).
 */
export const profileImages = [
  '/images/alex1x1.jpg',
  '/images/alex4x3.jpg',
  '/images/alex16x9.jpg',
].map(absoluteUrl);

export const profileDates = {
  /*
   * Preserved verbatim from the legacy site's JSON-LD (en/index.html). This
   * is the value the site has been publishing — it is NOT an independently
   * verified fact, and it was not re-derived or checked against anything.
   * (The legacy EN and RU pages differed by three minutes; the EN value
   * stands.) Leave it alone unless there is real evidence it is wrong.
   */
  created: '2025-06-20T10:01:00+03:00',

  /*
   * Set by hand on the date the redesigned site actually went live
   * (confirmed working at https://petrachuk.com/ru/
   * — not a build or deploy timestamp).
   *
   * Stays a manually maintained constant from here on. Never `new Date()`, a
   * build timestamp, or a filesystem mtime: a rebuild with no content change
   * must not move it. Update it only when the profile/page content
   * materially changes.
   */
  modified: '2026-09-03T14:30:00+03:00',
} as const;
