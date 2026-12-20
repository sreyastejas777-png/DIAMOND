export default {
  name: 'contactInfo',
  title: 'Contact Info',
  type: 'document',
  fields: [
    {
      name: 'address',
      title: 'Address',
      type: 'string',
      initialValue: 'Industrial Estate, Kochi, Kerala, India',
    },
    {
      name: 'phone',
      title: 'Phone Number',
      type: 'string',
      initialValue: '+91 99999 99999',
    },
    {
      name: 'email',
      title: 'Email Address',
      type: 'string',
      initialValue: 'info@calormega.com',
    },
    {
      name: 'workingHours',
      title: 'Working Hours',
      type: 'string',
      initialValue: 'Mon - Sat: 9:00 AM - 6:00 PM',
    },
    {
      name: 'mapEmbedUrl',
      title: 'Google Maps Embed URL or Location',
      type: 'string',
      description: 'Paste a Google Maps embed URL or type a location name (e.g. Kochi, Kerala, India).',
      initialValue: 'https://www.google.com/maps?q=Kochi,Kerala,India&output=embed',
    },
    {
      name: 'socialLinks',
      title: 'Social Media Links',
      type: 'object',
      fields: [
        { name: 'facebook', title: 'Facebook URL', type: 'url' },
        { name: 'instagram', title: 'Instagram URL', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn URL', type: 'url' },
        { name: 'youtube', title: 'YouTube URL', type: 'url' },
        { name: 'twitter', title: 'Twitter / X URL (Mobile Footer)', type: 'url' },
      ],
    },
    {
      name: 'whatsappChannels',
      title: 'WhatsApp Numbers, Groups & Broadcasts',
      type: 'array',
      description: 'Add WhatsApp numbers, group invite links, or broadcast channel links to display when the WhatsApp icon is clicked.',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Display Title',
              type: 'string',
              description: 'e.g. Sales Enquiries, Support Team, Farmers Group, Updates Broadcast',
              validation: Rule => Rule.required(),
            },
            {
              name: 'type',
              title: 'Type',
              type: 'string',
              options: {
                list: [
                  { title: 'Phone Number', value: 'number' },
                  { title: 'WhatsApp Group', value: 'group' },
                  { title: 'Broadcast / Channel', value: 'broadcast' },
                ],
                layout: 'radio',
              },
              initialValue: 'number',
            },
            {
              name: 'value',
              title: 'Phone Number or Link URL',
              type: 'string',
              description: 'For Phone Number, enter with country code (e.g. 919999999999). For Group/Broadcast, paste the full https://... link.',
              validation: Rule => Rule.required(),
            },
            {
              name: 'message',
              title: 'Pre-filled Message (Optional, for Phone Numbers)',
              type: 'string',
            },
          ],
          preview: {
            select: {
              title: 'label',
              subtitle: 'type',
            },
          },
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'address',
    },
  },
}
