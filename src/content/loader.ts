import type {
  Settings,
  Announcement,
  Event,
  Place,
  DirectoryEntry,
  Scheme,
  GalleryItem,
  Person,
  PageSection,
} from './schema';
import { schemas, validateRow } from './schema';

import rawSettings from '../data/settings.json';
import rawAnnouncements from '../data/announcements.json';
import rawEvents from '../data/events.json';
import rawPlaces from '../data/places.json';
import rawDirectory from '../data/directory.json';
import rawSchemes from '../data/schemes.json';
import rawGallery from '../data/gallery.json';
import rawPeople from '../data/people.json';
import rawPages from '../data/pages.json';

export interface SkippedRow {
  tab: string;
  row: number;
  reasons: string[];
}

export interface BuildLog {
  timestamp: string;
  success: boolean;
  tabs: Record<string, { total: number; accepted: number; skipped: number }>;
  skipped: SkippedRow[];
  error?: string;
}

function validateTab<T>(
  tab: string,
  rows: unknown[],
  log: BuildLog,
): T[] {
  const schema = schemas[tab];
  if (!schema) {
    log.error = `Unknown tab "${tab}" — no schema defined`;
    log.success = false;
    return [];
  }

  const accepted: T[] = [];
  const seenIds = new Set<string>();
  let skippedCount = 0;

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i] as Record<string, unknown>;
    const rowNum = i + 2; // +2: row 1 is headers, data starts at row 2
    const errors = validateRow(row, schema, rowNum, seenIds);

    if (errors.length > 0) {
      log.skipped.push({ tab, row: rowNum, reasons: errors });
      skippedCount++;
    } else {
      accepted.push(row as T);
    }
  }

  log.tabs[tab] = {
    total: rows.length,
    accepted: accepted.length,
    skipped: skippedCount,
  };

  return accepted;
}

function buildTimestamp(): string {
  return new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
}

function createBuildLog(): BuildLog {
  return {
    timestamp: buildTimestamp(),
    success: true,
    tabs: {},
    skipped: [],
  };
}

export interface SiteContent {
  settings: Settings;
  announcements: Announcement[];
  events: Event[];
  places: Place[];
  directory: DirectoryEntry[];
  schemes: Scheme[];
  gallery: GalleryItem[];
  people: Person[];
  pages: PageSection[];
  buildLog: BuildLog;
}

let _cached: SiteContent | null = null;

export function loadContent(): SiteContent {
  if (_cached) return _cached;

  const log = createBuildLog();

  const settings = rawSettings as Settings;
  log.tabs['settings'] = { total: 1, accepted: 1, skipped: 0 };

  if (!settings.village_name_te) {
    log.error = 'settings: village_name_te is required';
    log.success = false;
  }

  const announcements = validateTab<Announcement>('announcements', rawAnnouncements, log);
  const events = validateTab<Event>('events', rawEvents, log);
  const places = validateTab<Place>('places', rawPlaces, log);
  const directory = validateTab<DirectoryEntry>('directory', rawDirectory, log);
  const schemes = validateTab<Scheme>('schemes', rawSchemes, log);
  const gallery = validateTab<GalleryItem>('gallery', rawGallery, log);
  const pages = validateTab<PageSection>('pages', rawPages, log);

  const rawPeopleValid = validateTab<Person>('people', rawPeople, log);
  const people = rawPeopleValid.filter((p) => p.consent === 'yes');
  const consentFiltered = rawPeopleValid.length - people.length;
  if (consentFiltered > 0) {
    log.tabs['people'].accepted = people.length;
    log.tabs['people'].skipped += consentFiltered;
    for (const p of rawPeopleValid) {
      if (p.consent !== 'yes') {
        log.skipped.push({
          tab: 'people',
          row: 0,
          reasons: [`"${p.name}": consent is not "yes" — excluded from published site`],
        });
      }
    }
  }

  if (log.skipped.length > 0) {
    console.warn(`[build] ${log.skipped.length} row(s) skipped across tabs:`);
    for (const s of log.skipped) {
      console.warn(`  ${s.tab} row ${s.row}: ${s.reasons.join('; ')}`);
    }
  }

  _cached = { settings, announcements, events, places, directory, schemes, gallery, people, pages, buildLog: log };
  return _cached;
}

const IST_NOW = new Date(
  new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
);
const TODAY = IST_NOW.toISOString().split('T')[0];

export function activeAnnouncements(all: Announcement[], limit?: number): Announcement[] {
  const active = all
    .filter((a) => a.show === 'yes')
    .filter((a) => !a.date || a.date <= TODAY) // hide future-dated
    .filter((a) => !a.expires_on || a.expires_on >= TODAY)
    .sort((a, b) => {
      if (a.pinned === 'yes' && b.pinned !== 'yes') return -1;
      if (b.pinned === 'yes' && a.pinned !== 'yes') return 1;
      return b.date.localeCompare(a.date);
    });
  return limit ? active.slice(0, limit) : active;
}

export function upcomingEvents(all: Event[], limit?: number): Event[] {
  const upcoming = all
    .filter((e) => e.show === 'yes' && e.end_date >= TODAY)
    .sort((a, b) => a.start_date.localeCompare(b.start_date));
  return limit ? upcoming.slice(0, limit) : upcoming;
}

export function pastEvents(all: Event[]): Event[] {
  return all
    .filter((e) => e.show === 'yes' && e.end_date < TODAY)
    .sort((a, b) => b.start_date.localeCompare(a.start_date));
}

export function visibleRows<T extends { show: string }>(rows: T[]): T[] {
  return rows.filter((r) => r.show === 'yes');
}

export function sortedByOrder<T extends { order: number }>(rows: T[]): T[] {
  return [...rows].sort((a, b) => a.order - b.order);
}
