export default {
  name: 'mobileHeroCarousel',
  title: 'Mobile Home Carousel (Wallpaper)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Carousel Name',
      type: 'string',
      initialValue: 'Mobile Home Hero Carousel',
      description: 'Internal label (only affects the mobile version Home hero carousel).',
    },
    {
      name: 'enabled',
      title: 'Use Custom Photos on Mobile Home',
      type: 'boolean',
      initialValue: true,
      description: 'Turn off to fall back to the default 3 built-in slides.',
    },
    {
      name: 'autoplayDelayMs',
      title: 'Slide Autoplay Interval (ms)',
      type: 'number',
      initialValue: 3500,
      description: 'Time per slide in milliseconds (e.g., 3500 = 3.5 seconds).',
      validation: (Rule) => Rule.min(1500).max(15000),
    },
    {
      name: 'slides',
      title: 'Mobile Hero Carousel Photos',
      type: 'array',
      description: 'Upload and reorder custom photos for the mobile Home page first-section carousel.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'image',
              title: 'Photo',
              type: 'image',
              options: { hotspot: true },
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'alt',
              title: 'Alt Text / Description',
              type: 'string',
              description: 'Short description for accessibility.',
            },
            {
              name: 'fitMode',
              title: 'Image Fit',
              type: 'string',
              initialValue: 'cover',
              options: {
                list: [
                  { title: 'Fill Card (Cover)', value: 'cover' },
                  { title: 'Show Full Image (Contain)', value: 'contain' },
                ],
                layout: 'radio',
              },
            },
          ],
          preview: {
            select: {
              title: 'alt',
              fitMode: 'fitMode',
              media: 'image',
            },
            prepare({ title, fitMode, media }) {
              return {
                title: title || 'Mobile Carousel Photo',
                subtitle: fitMode === 'contain' ? 'Fit: Contain' : 'Fit: Cover',
                media,
              };
            },
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      enabled: 'enabled',
      slides: 'slides',
    },
    prepare({ title, enabled, slides }) {
      const count = Array.isArray(slides) ? slides.length : 0;
      return {
        title: title || 'Mobile Home Carousel',
        subtitle: `${enabled === false ? 'OFF' : 'LIVE'} • ${count} custom photo${count === 1 ? '' : 's'}`,
        media: slides?.[0]?.image,
      };
    },
  },
}
