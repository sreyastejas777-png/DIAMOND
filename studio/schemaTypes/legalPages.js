export default {
  name: 'legalPages',
  title: 'Privacy Policy & Terms',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Document Label',
      type: 'string',
      initialValue: 'Legal Pages Content',
    },
    {
      name: 'privacyParagraphs',
      title: 'Privacy Policy Paragraphs',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'Each item is displayed as a paragraph on the Privacy Policy page.',
    },
    {
      name: 'termsParagraphs',
      title: 'Terms of Service Paragraphs',
      type: 'array',
      of: [{ type: 'text' }],
      description: 'Each item is displayed as a paragraph on the Terms of Service page.',
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
}
