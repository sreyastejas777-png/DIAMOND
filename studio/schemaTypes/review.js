export default {
  name: 'review',
  title: 'Customer Reviews',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'role',
      title: 'Role / Business / Location',
      type: 'string',
      description: 'e.g., Jackfruit Farmer, Kerala',
    },
    {
      name: 'rating',
      title: 'Star Rating (1–5)',
      type: 'number',
      initialValue: 5,
      options: {
        list: [
          { title: '5 Stars', value: 5 },
          { title: '4 Stars', value: 4 },
          { title: '3 Stars', value: 3 },
          { title: '2 Stars', value: 2 },
          { title: '1 Star', value: 1 },
        ],
      },
      validation: (Rule) => Rule.required().min(1).max(5),
    },
    {
      name: 'quote',
      title: 'Review Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'approved',
      title: 'Show on Website (Owner Approved)',
      type: 'boolean',
      initialValue: false,
      description: 'Turn ON to display this review on the live website. Unapproved reviews stay hidden.',
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first (e.g., 1, 2, 3...).',
    },
    {
      name: 'submittedAt',
      title: 'Submitted At',
      type: 'datetime',
    },
  ],
  preview: {
    select: {
      title: 'name',
      role: 'role',
      rating: 'rating',
      approved: 'approved',
    },
    prepare({ title, role, rating, approved }) {
      const status = approved ? 'LIVE' : 'HIDDEN';
      const stars = '★'.repeat(Math.max(1, Math.min(5, rating || 5)));
      return {
        title: `${title || 'Anonymous'} (${stars})`,
        subtitle: `[${status}] ${role || 'Customer'}`,
      };
    },
  },
}
