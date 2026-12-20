export default {
  name: 'homeHero',
  title: 'Home Hero Background (Desktop)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Desktop Hero Background Images',
    },
    {
      name: 'transitionSeconds',
      title: 'Transition Interval (Seconds)',
      type: 'number',
      description: 'How many seconds each background image stays visible before transitioning (default: 5).',
      initialValue: 5,
      validation: Rule => Rule.min(2).max(20),
    },
    {
      name: 'transitionStyle',
      title: 'Transition Style',
      type: 'string',
      description: 'Choose a transition effect between hero background images.',
      options: {
        list: [
          { title: 'Auto-Cycle Varieties (Smooth Mix)', value: 'auto' },
          { title: 'Smooth Crossfade', value: 'crossfade' },
          { title: 'Slow Cinema Zoom (Ken Burns)', value: 'kenBurns' },
          { title: 'Smooth Horizontal Slide', value: 'slide' },
          { title: 'Soft Curtain Wipe', value: 'curtain' },
          { title: 'Soft Blur Dissolve', value: 'blurFade' },
        ],
        layout: 'radio',
      },
      initialValue: 'auto',
    },
    {
      name: 'images',
      title: 'Background Images (1804 × 872 ratio)',
      type: 'array',
      description: 'Upload wide landscape images close to 1804 × 872 (~2.07:1 aspect ratio). Multiple images will transition automatically on desktop.',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          validation: Rule =>
            Rule.custom(async (value, context) => {
              if (!value?.asset?._ref) return true;
              try {
                const client = context.getClient({ apiVersion: '2024-01-01' });
                const dimensions = await client.fetch(
                  '*[_id == $id][0].metadata.dimensions',
                  { id: value.asset._ref }
                );
                if (!dimensions?.width || !dimensions?.height) return true;
                const ratio = dimensions.width / dimensions.height;
                const target = 1804 / 872; // ~2.07
                if (ratio < 1.8 || ratio > 2.35) {
                  return `Image aspect ratio must be close to 1804 × 872 (~${target.toFixed(2)}:1). Uploaded image is ${dimensions.width} × ${dimensions.height} (${ratio.toFixed(2)}:1).`;
                }
              } catch {
                return true;
              }
              return true;
            }),
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'images.0',
    },
  },
}
