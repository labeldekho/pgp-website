export type Locale = 'te' | 'en';

export const locales: Locale[] = ['te', 'en'];
export const defaultLocale: Locale = 'te';

export const labels: Record<Locale, Record<string, string>> = {
  te: {
    home: 'హోమ్',
    about: 'మా గ్రామం గురించి',
    places: 'దేవాలయాలు & ప్రదేశాలు',
    events: 'పండుగలు & కార్యక్రమాలు',
    announcements: 'ప్రకటనలు',
    directory: 'డైరెక్టరీ',
    schemes: 'ప్రభుత్వ పథకాలు',
    gallery: 'గ్యాలరీ',
    people: 'ప్రజలు & గర్వం',
    contact: 'సంప్రదించండి',
    langSwitch: 'English',
    langCode: 'EN',
    viewAll: 'అన్నీ చూడండి',
    latestAnnouncements: 'తాజా ప్రకటనలు',
    upcomingEvents: 'రాబోయే కార్యక్రమాలు',
    importantContacts: 'ముఖ్యమైన సంప్రదింపులు',
    directions: 'మార్గదర్శకాలు',
    noAnnouncements: 'ప్రస్తుతం ప్రకటనలు లేవు',
    noEvents: 'రాబోయే కార్యక్రమాలు లేవు',
    lastPublished: 'చివరిగా నవీకరించబడింది',
    shareOnWhatsApp: 'WhatsApp లో షేర్ చేయండి',
    menu: 'మెనూ',
    close: 'మూసివేయండి',
    emergencyNotice: 'అత్యవసర సూచన',
    sampleContent: '[నమూనా]',
    pinned: 'పిన్ చేయబడింది',
    call: 'కాల్ చేయండి',
    pastEvents: 'గత కార్యక్రమాలు',
    noPastEvents: 'గత కార్యక్రమాలు లేవు',
    addToCalendar: 'క్యాలెండర్‌కు జోడించండి',
    when: 'ఎప్పుడు',
    where: 'ఎక్కడ',
    noPlaces: 'ప్రస్తుతం ప్రదేశాలు లేవు',
    timings: 'సమయాలు',
    noSchemes: 'ప్రస్తుతం పథకాలు లేవు',
    eligibility: 'అర్హత',
    howToApply: 'ఎక్కడ దరఖాస్తు చేయాలి',
    officialLink: 'అధికారిక లింక్',
    noGallery: 'ప్రస్తుతం ఆల్బమ్‌లు లేవు',
    noPeople: 'ప్రస్తుతం ఎవరూ లేరు',
    contactUs: 'సంప్రదించండి',
    officeAddress: 'కార్యాలయ చిరునామా',
    shareNews: 'వార్తలు పంపండి',
    shareNewsDesc: 'మీ వద్ద గ్రామ వార్తలు లేదా సవరణలు ఉంటే, దయచేసి ఈ ఫారమ్ పూరించండి. సంపాదకులు సమీక్షించిన తర్వాత ప్రచురిస్తారు.',
    noContent: 'ఈ పేజీ కోసం కంటెంట్ త్వరలో వస్తుంది',
    expired: 'ఈ ప్రకటన గడువు ముగిసింది',
    backToAnnouncements: 'ప్రకటనలకు తిరిగి వెళ్ళండి',
    backToEvents: 'కార్యక్రమాలకు తిరిగి వెళ్ళండి',
    photos: 'ఫోటోలు',
    backToGallery: 'గ్యాలరీకి తిరిగి వెళ్ళండి',
  },
  en: {
    home: 'Home',
    about: 'About the village',
    places: 'Temples & places',
    events: 'Festivals & events',
    announcements: 'Announcements',
    directory: 'Directory',
    schemes: 'Government schemes',
    gallery: 'Gallery',
    people: 'People & pride',
    contact: 'Contact',
    langSwitch: 'తెలుగు',
    langCode: 'తె',
    viewAll: 'View all',
    latestAnnouncements: 'Latest announcements',
    upcomingEvents: 'Upcoming events',
    importantContacts: 'Important contacts',
    directions: 'Directions',
    noAnnouncements: 'No announcements at this time',
    noEvents: 'No upcoming events',
    lastPublished: 'Last updated',
    shareOnWhatsApp: 'Share on WhatsApp',
    menu: 'Menu',
    close: 'Close',
    emergencyNotice: 'Emergency notice',
    sampleContent: '[Sample]',
    pinned: 'Pinned',
    call: 'Call',
    pastEvents: 'Past events',
    noPastEvents: 'No past events',
    addToCalendar: 'Add to calendar',
    when: 'When',
    where: 'Where',
    noPlaces: 'No places listed yet',
    timings: 'Timings',
    noSchemes: 'No schemes listed yet',
    eligibility: 'Eligibility',
    howToApply: 'Where to apply',
    officialLink: 'Official link',
    noGallery: 'No albums yet',
    noPeople: 'No profiles yet',
    contactUs: 'Contact us',
    officeAddress: 'Office address',
    shareNews: 'Share news',
    shareNewsDesc: 'If you have village news or corrections, please fill in this form. Editors will review and publish approved items.',
    noContent: 'Content for this page is coming soon',
    expired: 'This announcement has expired',
    backToAnnouncements: 'Back to announcements',
    backToEvents: 'Back to events',
    photos: 'Photos',
    backToGallery: 'Back to gallery',
  },
};

export function t(locale: Locale, key: string): string {
  return labels[locale]?.[key] ?? labels[defaultLocale]?.[key] ?? key;
}

export function localizedField(item: Record<string, unknown>, field: string, locale: Locale): string {
  const localized = item[`${field}_${locale}`] as string | undefined;
  const fallback = item[`${field}_te`] as string | undefined;
  return localized || fallback || '';
}

export function getLocaleFromUrl(url: URL): Locale {
  const segments = url.pathname.split('/').filter(Boolean);
  const basePath = import.meta.env.BASE_URL.replace(/^\/|\/$/g, '');
  const pathSegments = basePath ? segments.slice(basePath.split('/').length) : segments;
  const first = pathSegments[0];
  if (first === 'en') return 'en';
  return 'te';
}

export function localePath(path: string, locale: Locale): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${locale}/${clean}`;
}

export function switchLocalePath(url: URL, targetLocale: Locale): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const basePath = base.replace(/^\//, '');
  const pathname = url.pathname.replace(/\/$/, '');
  const segments = pathname.split('/').filter(Boolean);
  const baseSegments = basePath ? basePath.split('/').filter(Boolean) : [];
  const pathSegments = segments.slice(baseSegments.length);

  if (pathSegments.length > 0 && (pathSegments[0] === 'te' || pathSegments[0] === 'en')) {
    pathSegments[0] = targetLocale;
  } else {
    pathSegments.unshift(targetLocale);
  }

  return `${base}/${pathSegments.join('/')}`;
}

export function formatDate(dateStr: string, locale: Locale): string {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString(locale === 'te' ? 'te-IN' : 'en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateRange(start: string, end: string, locale: Locale): string {
  if (!start) return '';
  if (!end || start === end) return formatDate(start, locale);
  return `${formatDate(start, locale)} – ${formatDate(end, locale)}`;
}

const navKeys = ['announcements', 'events', 'directory', 'about'] as const;
const allNavKeys = ['about', 'places', 'events', 'announcements', 'directory', 'schemes', 'gallery', 'people', 'contact'] as const;

export type NavItem = { label: string; href: string };

export function primaryNav(locale: Locale): NavItem[] {
  return navKeys.map((key) => ({
    label: t(locale, key),
    href: localePath(`${key}/`, locale),
  }));
}

export function fullNav(locale: Locale): NavItem[] {
  return allNavKeys.map((key) => ({
    label: t(locale, key),
    href: localePath(`${key}/`, locale),
  }));
}
