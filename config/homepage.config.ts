/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["gadget","review"],
    guides: ["phone","guide","tips"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Gadget Reviews & Tech Tips',
    heroFallbackDescription: 'Gadget reviews and device tips, zero jargon.',
    heroCtaText: 'Read More',

    featuredEyebrow: 'Hot',
    featuredTitle: 'Hot Right Now',

    destinationsEyebrow: 'Tested',
    destinationsTitle: 'Gadget Reviews',
    destinationsSubtitle: 'Phones, wearables and everyday tech, compared',

    guidesEyebrow: 'Level Up',
    guidesTitle: 'Android & iOS Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Tech Tips',

    emptyStateTitle: 'Rebooting',
    emptyStateDescription: 'Fresh gadget reviews are installing. Nearly there.',

    newsletterTitle: 'Get More From Your Tech',
    newsletterDescription: 'Reviews and device tips with zero jargon',
  },
};
