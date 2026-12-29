export default {
  name: 'faq',
  title: 'Frequently Asked Questions',
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (e.g., 1, 2, 3...).',
    },
    {
      name: 'enabled',
      title: 'Active (Show on Website)',
      type: 'boolean',
      initialValue: true,
    },
  ],
  preview: {
    select: {
      title: 'question',
      order: 'order',
      enabled: 'enabled',
    },
    prepare({ title, order, enabled }) {
      const status = enabled === false ? 'OFF' : 'LIVE';
      const prefix = typeof order === 'number' ? `#${order} • ` : '';
      return {
        title: title || 'Untitled FAQ',
        subtitle: `[${status}] ${prefix}FAQ`,
      };
    },
  },
}
