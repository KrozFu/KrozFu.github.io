import type { Dictionary } from './es';

export const en: Dictionary = {
  meta: {
    description:
      'Personal site of KrozFu: CTF writeups, courses and projects on cybersecurity, DevSecOps and automation.',
    topic: 'Cybersecurity, DevSecOps and automation',
  },

  skipToContent: 'Skip to content',
  opensInNewTab: '(opens in a new tab)',
  home: 'home',
  mainNavigation: 'Main',
  footerNavigation: 'Footer',
  language: 'Language',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',

  search: {
    label: 'Search the site',
    short: 'Search',
    fumadocs: {
      'Search(search dialog)': 'Search the site',
      'No results found(search dialog)': 'No results found',
      'Search failed(search dialog)': 'Search failed',
      'Search failed, showing results for {query}(search dialog)': 'Search failed, showing results for {query}',
      'Close Search(search dialog)(aria-label)': 'Close search',
      'Open Search(search trigger)(aria-label)': 'Open search',
      'Copy Text(code block)(aria-label)': 'Copy code',
      'Copied Text(code block)(aria-label)': 'Code copied',
      'Copy Anchor Link(heading anchor)(aria-label)': 'Copy link to this section',
      'Copied Anchor Link(heading anchor)(aria-label)': 'Link copied',
    },
  },

  languageNames: { es: 'Spanish', en: 'English' },
  difficulty: { label: 'Difficulty', easy: 'Easy', medium: 'Medium', hard: 'Hard' },

  homePage: {
    hero: {
      greeting: "I'm",
      introduction:
        ', a Software Engineer passionate about technology, with a strong focus on cybersecurity, servers, and infrastructure. Here I document real-world experiences so that you can learn from them too.',
      roles: 'Software Engineer · DevSecOps · Cybersecurity Researcher · Content Creator',
      writeups: 'Read writeups',
      courses: 'See courses',
    },
    pillars: {
      label: 'Pillars',
      secure: 'Offensive security, pentesting, CTF, analysis and defense.',
      automate: 'Scripts, CI/CD, DevSecOps and infrastructure as code.',
      deliver: 'Infrastructure, deployment, documenting and sharing.',
    },
    latest: {
      title: 'My latest posts',
      note: 'Most of the content on this site is in Spanish. Each post shows its language.',
    },
    explore: {
      title: 'Where to start',
      note: 'These sections, and most of their content, are in Spanish. Some writeups are in English.',
      courses: 'Sessions and guides on programming languages and operating systems.',
      articles: 'Tutorials on networking, infrastructure, cybersecurity and AI.',
      writeups: 'Machines and challenges from HackTheBox, TryHackMe and Fluid Attacks CTF.',
      post: 'post',
      posts: 'posts',
    },
    focus: {
      title: 'Areas of Focus',
      goal: 'My goal is to educate, document real-world experiences, and contribute to the growth of the tech community, helping both beginners and professionals stay updated in an ever-evolving field.',
      profiles: 'My profiles on cybersecurity platforms',
      security: {
        title: 'Cybersecurity & Pentesting',
        text: 'Research, ethical hacking, vulnerability analysis, and CTF writeups on HackTheBox and TryHackMe.',
      },
      tools: {
        title: 'Security Tools',
        text: 'Development of custom security tools like VulnAnalyzer to streamline vulnerability assessment workflows.',
      },
      servers: {
        title: 'Servers & Infrastructure',
        text: 'Linux server administration, networking configurations, VPN implementations, and cloud infrastructure.',
      },
      backend: {
        title: 'Backend Development',
        text: 'Building robust APIs and services with FastAPI, .NET, and Spring Boot.',
      },
    },
    community: {
      title: 'I founded SentrySec, a cybersecurity community',
      logo: 'SentrySec logo: a golden shield with a Roman helmet',
      learning: 'Collaborative learning and knowledge sharing',
      hacking: 'Ethical hacking & pentesting techniques',
      development: 'Secure development best practices',
      bridge: 'Bridging the gap between beginners and professionals',
      visit: 'Visit SentrySec',
    },
    channels: {
      title: 'Follow me on video',
      youtube: 'Tutorials, CTF walkthroughs, and cybersecurity content for the community.',
      twitch: 'Live hacking sessions, CTF streams, and real-time security demos.',
      on: 'on',
    },
  },
};
