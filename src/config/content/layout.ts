import { PERSON_NAME } from '@/config/site';

const navigationItems = [
  { href: '/#home', label: 'Home' },
  { href: '/#about', label: 'About' },
  { href: '/#portfolio', label: 'Portfolio' },
  { href: '/#career', label: 'Career' },
  { href: '/#testimonials', label: 'Testimonials' },
  { href: '/#certifications', label: 'Certifications' },
  { href: '/#contact', label: 'Contact' },
] as const;

const resumeLabel = 'Resume';

/** `'/#about'` → `'about'`. */
export const sectionIdFromHref = (href: string): string => href.replace(/^\/#/, '');

export const layout = {
  header: {
    /**
     * Public path to PDF in `/public`. Not an app route: every link to it must
     * set `prefetch={false}`, otherwise Next prefetches it as a route and the
     * `?_rsc=` request 404s (`GET .../kevin_sauvage_resume.pdf?_rsc=...`).
     */
    resumeHref: '/kevin_sauvage_resume.pdf',
    ctaButton: resumeLabel,
    mobileMenu: {
      title: 'Navigation',
      subtitle: 'Explore my portfolio',
      closeButton: 'Close menu',
      closeDialogButton: 'Close navigation menu',
      openButton: 'Open menu',
      ctaButton: resumeLabel,
    },
    navigation: {
      items: navigationItems,
    },
  },
  footer: {
    name: PERSON_NAME,
    tagline: 'Frontend developer at Keolis Group (remote), based in Barcelona.',
    sections: {
      quickLinks: {
        title: 'Quick Links',
        links: [
          ...navigationItems.map(({ href, label }) => ({ href, name: label })),
          { name: 'Privacy', href: '/privacy' },
        ],
      },
      availability: {
        title: 'Availability',
        status: 'Currently at Keolis Group',
        location: 'Barcelona, Spain',
      },
      contact: {
        title: 'Get in Touch',
        description: 'Feel free to reach out to connect or just to say hello.',
      },
    },
    copyright: 'All rights reserved.',
    motion: { pause: 'Pause animations', play: 'Play animations' },
  },
} as const;

export const NAVIGATION_SECTION_IDS = navigationItems.map(({ href }) => sectionIdFromHref(href));
