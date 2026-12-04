export interface Settings {
  village_name_te: string;
  village_name_en: string;
  tagline_te: string;
  tagline_en: string;
  hero_photo: string;
  office_phone: string;
  map_link: string;
  emergency_banner_te: string;
  emergency_banner_en: string;
  news_form_link: string;
  last_published: string;
}

export interface Announcement {
  id: string;
  date: string;
  title_te: string;
  title_en: string;
  body_te: string;
  body_en: string;
  category: string;
  pinned: string;
  expires_on: string;
  photo: string;
  show: string;
}

export interface Event {
  id: string;
  start_date: string;
  end_date: string;
  time: string;
  title_te: string;
  title_en: string;
  description_te: string;
  description_en: string;
  place_te: string;
  place_en: string;
  photo: string;
  show: string;
}

export interface Place {
  name_te: string;
  name_en: string;
  type: string;
  description_te: string;
  description_en: string;
  timings: string;
  map_link: string;
  photo: string;
  order: number;
  show: string;
}

export interface DirectoryEntry {
  category: string;
  name_te: string;
  name_en: string;
  role: string;
  phone: string;
  hours: string;
  address: string;
  order: number;
  show: string;
}

export interface Scheme {
  name_te: string;
  name_en: string;
  who_te: string;
  who_en: string;
  where_to_apply: string;
  link: string;
  show: string;
}

export interface GalleryItem {
  album_id: string;
  album: string;
  album_date: string;
  photo: string;
  caption_te: string;
  caption_en: string;
  show: string;
}

export interface Person {
  name: string;
  title_te: string;
  title_en: string;
  story_te: string;
  story_en: string;
  photo: string;
  consent: string;
  show: string;
}

export interface PageSection {
  page: string;
  section: string;
  heading_te: string;
  heading_en: string;
  text_te: string;
  text_en: string;
  order: number;
  show: string;
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

const ANNOUNCEMENT_CATEGORIES = ['water', 'power', 'health', 'meeting', 'general'];
const PLACE_TYPES = ['temple', 'school', 'lake', 'other'];
const PAGE_SLUGS = ['about', 'history', 'how_to_reach'];

export type FieldRule = {
  field: string;
  required?: boolean;
  date?: boolean;
  time?: boolean;
  oneOf?: string[];
  yesNo?: boolean;
  unique?: boolean;
};

export type TabSchema = {
  tab: string;
  rules: FieldRule[];
};

export const schemas: Record<string, TabSchema> = {
  announcements: {
    tab: 'announcements',
    rules: [
      { field: 'id', required: true, unique: true },
      { field: 'date', required: true, date: true },
      { field: 'title_te', required: true },
      { field: 'category', required: true, oneOf: ANNOUNCEMENT_CATEGORIES },
      { field: 'pinned', yesNo: true },
      { field: 'expires_on', date: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  events: {
    tab: 'events',
    rules: [
      { field: 'id', required: true, unique: true },
      { field: 'start_date', required: true, date: true },
      { field: 'end_date', required: true, date: true },
      { field: 'time', time: true },
      { field: 'title_te', required: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  places: {
    tab: 'places',
    rules: [
      { field: 'name_te', required: true },
      { field: 'type', required: true, oneOf: PLACE_TYPES },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  directory: {
    tab: 'directory',
    rules: [
      { field: 'category', required: true },
      { field: 'name_te', required: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  schemes: {
    tab: 'schemes',
    rules: [
      { field: 'name_te', required: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  gallery: {
    tab: 'gallery',
    rules: [
      { field: 'album_id', required: true },
      { field: 'album', required: true },
      { field: 'photo', required: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  people: {
    tab: 'people',
    rules: [
      { field: 'name', required: true },
      { field: 'consent', required: true, yesNo: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
  pages: {
    tab: 'pages',
    rules: [
      { field: 'page', required: true, oneOf: PAGE_SLUGS },
      { field: 'heading_te', required: true },
      { field: 'text_te', required: true },
      { field: 'show', required: true, yesNo: true },
    ],
  },
};

export function validateRow(
  row: Record<string, unknown>,
  schema: TabSchema,
  rowIndex: number,
  seenIds: Set<string>,
): string[] {
  const errors: string[] = [];

  for (const rule of schema.rules) {
    const val = row[rule.field];
    const str = typeof val === 'string' ? val.trim() : '';
    const label = `row ${rowIndex}, field "${rule.field}"`;

    if (rule.required && !str && typeof val !== 'number') {
      errors.push(`${label}: required but empty`);
      continue;
    }

    if (!str && typeof val !== 'number') continue;

    if (rule.date && str && !DATE_RE.test(str)) {
      errors.push(`${label}: invalid date "${str}" (expected YYYY-MM-DD)`);
    }

    if (rule.time && str && !TIME_RE.test(str)) {
      errors.push(`${label}: invalid time "${str}" (expected HH:MM)`);
    }

    if (rule.oneOf && str && !rule.oneOf.includes(str)) {
      errors.push(`${label}: "${str}" not in [${rule.oneOf.join(', ')}]`);
    }

    if (rule.yesNo && str && str !== 'yes' && str !== 'no') {
      errors.push(`${label}: "${str}" must be "yes" or "no"`);
    }

    if (rule.unique && str) {
      if (seenIds.has(str)) {
        errors.push(`${label}: duplicate id "${str}"`);
      } else {
        seenIds.add(str);
      }
    }
  }

  return errors;
}
