export default {
  name: 'award',
  title: 'Award & Achievement',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          'Innovation Awards',
          'Quality Certifications',
          'Industry Milestones',
          'Patents & Accreditations'
        ],
      },
      initialValue: 'Innovation Awards',
    },
    {
      name: 'organization',
      title: 'Issuing Organization',
      type: 'string',
    },
    {
      name: 'year',
      title: 'Year / Date',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
    {
      name: 'image',
      title: 'Certificate / Award Image',
      type: 'image',
      options: { hotspot: true },
    },
    {
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'organization',
      media: 'image',
    },
  },
}
