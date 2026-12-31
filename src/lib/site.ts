export const site = {
  name: 'KrozFu',
  author: 'Juan Carlos Charfuelan',
  url: 'https://krozfu.github.io',
} as const;

export type SectionId = 'courses' | 'articles' | 'writeups';

export interface Section {
  id: SectionId;
  title: string;
  url: string;
}

/** Main navigation, in the order of the header. */
export const sections: Section[] = [
  { id: 'courses', title: 'Courses', url: '/courses/' },
  { id: 'articles', title: 'Projects', url: '/articles/' },
  { id: 'writeups', title: 'Writeups', url: '/writeups/' },
];

/** Folders of content/ that have a designed index page, so breadcrumbs and the sidebar can link to them. */
export const folderIndexes: Record<string, string> = {
  courses: '/courses/',
  articles: '/articles/',
  writeups: '/writeups/',
  'writeups/hackthebox': '/writeups/hackthebox/',
  'writeups/ctf-fluidattacks': '/writeups/ctf-fluidattacks/',
  'writeups/ctf-fluidattacks/2026-2': '/writeups/ctf-fluidattacks/2026-2/',
};

export type SocialId = 'linkedin' | 'github' | 'youtube' | 'x' | 'instagram';

export const socials: { id: SocialId; label: string; url: string }[] = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/juan-carlos-charfuelan-caipe' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/krozfu' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@krozfuhack' },
  { id: 'x', label: 'X', url: 'https://twitter.com/krozfu' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/kr0zfu/' },
];

export const profiles = {
  hackthebox: { name: 'HackTheBox', url: 'https://app.hackthebox.com/profile/1591596' },
  tryhackme: { name: 'TryHackMe', url: 'https://tryhackme.com/p/KrozFu' },
} as const;

export const channels = {
  youtube: { name: 'YouTube', handle: '@krozfuhack', url: 'https://www.youtube.com/@krozfuhack' },
  twitch: { name: 'Twitch', handle: 'krozfu', url: 'https://www.twitch.tv/krozfu' },
} as const;

export const community = { name: 'SentrySec', url: 'https://sentrysecit.github.io/' } as const;
