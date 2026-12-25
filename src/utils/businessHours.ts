import { SITE_CONFIG } from '../data/siteConfig';

export interface VilniusOpenStatus {
  isOpen: boolean;
  timeFormatted: string;
}

/**
 * Evaluates current open/closed status dynamically in Europe/Vilnius timezone.
 * Regular hours: Mon–Fri 09:00–18:00, Sat–Sun closed.
 */
export function getVilniusOpenStatus(now: Date = new Date()): VilniusOpenStatus {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: SITE_CONFIG.timezone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);

  const isWeekend = weekday === 'Sat' || weekday === 'Sun';
  const isOpen =
    !isWeekend &&
    hour >= SITE_CONFIG.workingHours.openHour &&
    hour < SITE_CONFIG.workingHours.closeHour;

  const hh = String(hour === 24 ? 0 : hour).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');

  return { isOpen, timeFormatted: `${hh}:${mm}` };
}

/**
 * Formats a JS Date as YYYY-MM-DD in local calendar coordinates (avoids UTC shifts).
 */
export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function isSelectableWorkday(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const [y, m, d] = isoDate.split('-').map(Number);
  const candidate = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (candidate < today) return false;
  const day = candidate.getDay();
  return day !== 0 && day !== 6;
}
