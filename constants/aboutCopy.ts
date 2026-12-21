import { REPO_URL } from '../components/settings/StarTicket';

export const LICENCE_URL = `${REPO_URL}/blob/main/LICENSE`;

export const SPONSORS_URL = 'https://github.com/sponsors/SMSMy';
export const REDDIT_URL = 'https://github.com/SMSMy/jiyad/discussions';

export const aboutExtrasCopy = {
  tagline: 'Downloads almost any link: videos, files, magnets and torrents.',
  licence: { title: 'Open-source license', value: 'GPL-3.0', hint: 'Opens the license page' },
  website: { title: 'Website', hint: 'Opens the Maglev website in your browser' },
  privacy: { title: 'Privacy policy', hint: 'Opens the privacy policy in your browser' },
  reddit: { title: 'Reddit community', subtitle: 'r/MaglevDownloader', hint: 'Opens the Maglev community on Reddit' },
  sections: { help: 'Help', community: 'Community', legal: 'Legal' },
  releaseNotes: 'Release notes',
  openFailed: "Couldn't open that link. Try again in a browser.",
  releaseNotesFor: (version: string) => `Release notes for ${version}`,
  licences: {
    title: 'Licenses',
    intro: 'Maglev is free software under the GNU General Public License v3.0.',
    read: 'Read the license',
    readHint: 'Opens the license text on GitHub',
    builtWith: 'Built with',
    rowHint: 'Opens the project page',
  },
  debugLog: {
    title: 'Export debug log',
    subtitle: 'For bug reports',
    dialogTitle: 'Share debug log?',
    dialogBody: 'The log can include file names and website addresses. Send it only to someone you trust.',
    share: 'Share',
    cancel: 'Cancel',
    failed: "Couldn't make the debug log.",
  },
  notes: {
    title: "What's new",
    noneTitle: 'No release notes',
    none: 'There are no notes for this version.',
  },
  support: {
    // The row on the About list.
    row: { title: 'Support Maglev', subtitle: 'Always free and ad-free', hint: 'Shows the GitHub Sponsors card' },
    sheetTitle: 'Support Maglev',
    intro:
      'Maglev is free and open source, with no ads and no paid version. Using it is free, and support is an open choice for anyone who wants to help.',
    sponsors: {
      title: 'GitHub Sponsors',
      cardTitle: 'Sponsor SMSMy',
      cardBody: 'Support ongoing Maglev development.',
      subtitle: 'Monthly or one-time',
      cta: 'Sponsor on GitHub Sponsors',
      hint: 'Opens GitHub Sponsors',
      linkCopied: "Couldn't open the link. Link copied.",
      linkFailed: (url: string) => `Couldn't open the link. ${url}`,
    },
    ticket: {
      top: 'FREE · NO ADS · OPEN SOURCE',
      title: 'Enjoying Maglev? Support it',
      body: 'GitHub Sponsors. Every bit keeps it going.',
      stub: 'TIP',
      label: 'Enjoying Maglev? Support it',
      hint: 'Shows the GitHub Sponsors card',
    },
  },
  carousel: {
    region: 'Promotions, 2 items',
    slide: (n: number, total: number, name: string) => `${n} of ${total}: ${name}`,
    starName: 'Give Maglev a star on GitHub',
    supportName: 'Support Maglev',
    show: (n: number, total: number, name: string) => `Ticket ${n} of ${total}: ${name}`,
  },
} as const;

