// Your details live in src/data/site.json, which you can edit in Pages CMS
// under "Site details" or by hand. This file reads it with safe fallbacks.
import data from '../data/site.json';
import { url } from './url';

interface Job {
  role: string;
  org: string;
  dates: string;
}

interface Course {
  qualification: string;
  institution: string;
  dates: string;
}

interface Link {
  label: string;
  href: string;
}

// Fields added after the first version may be missing from older copies of site.json
const extra = data as typeof data & Partial<Record<'intro' | 'about' | 'aboutHeading' | 'contactHeading' | 'contactText' | 'workNote', string>>;

const clean = <T>(list: (T | null | undefined)[] | null | undefined): T[] =>
  (list ?? []).filter((item): item is T => item != null);

const email = data.email || '';
const cvFile = data.cvFile || '';

export const site = {
  name: data.name || 'Your Name',
  headline: data.headline || '',
  intro: extra.intro || '',
  tagline: data.tagline || '',
  description: data.description || '',
  role: data.role || '',
  company: data.company || '',
  openForRoles: Boolean(data.openForRoles),
  statusText: data.statusText || 'Open for roles',
  aboutHeading: extra.aboutHeading || '',
  about: extra.about || '',
  contactHeading: extra.contactHeading || 'Say hello.',
  contactText: extra.contactText || '',
  workNote: extra.workNote || '',
  email,
  phone: data.phone || '',
  phoneHref: `tel:${(data.phone || '').replace(/[^\d+]/g, '')}`,
  formAccessKey: data.formAccessKey || '',
  resumeIntro: data.resumeIntro || '',
  // Pages CMS saves the CV as /files/cv.pdf; a full https:// link also works
  cvHref: cvFile ? (cvFile.startsWith('/') ? url(cvFile) : cvFile) : '',
  experience: clean<Job>(data.experience),
  education: clean<Course>(data.education),
  links: clean<Link>(data.links as Link[]).filter((l) => l.label && l.href),
};
