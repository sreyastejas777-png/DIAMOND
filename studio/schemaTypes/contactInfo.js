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
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'address',
    },
  },
}
