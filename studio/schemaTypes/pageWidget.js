import PageWidgetPreview from '../components/PageWidgetPreview'
import { StickerSizeInput, VideoSizeInput } from '../components/FileSizeHintInput'

export default {
  name: 'pageWidget',
  title: 'Page Stickers & Video Widgets (Desktop)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Widget / Sticker Name',
      type: 'string',
      description: 'e.g., "Christmas Offer Sticker" or "Diwali Promo Video"',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'enabled',
      title: 'Active (Show on Desktop Website)',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'targetPage',
      title: 'Show On Page (Desktop Only)',
      type: 'string',
      initialValue: 'home',
      options: {
        list: [
          { title: 'Home Page', value: 'home' },
          { title: 'Products Page', value: 'products' },
          { title: 'Both Home & Products', value: 'both' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'widgetType',
      title: 'Widget Type',
      type: 'string',
      initialValue: 'sticker',
      options: {
        list: [
          { title: 'Custom Sticker (PNG / WebP / GIF / SVG)', value: 'sticker' },
          { title: 'Video Widget / Video Sticker (MP4 / WebM)', value: 'video' },
        ],
        layout: 'radio',
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'stickerImage',
      title: 'Upload Custom Sticker',
      type: 'image',
      description: 'Recommended max file size: 2 MB. Transparent PNG, WebP, GIF, or SVG works best.',
      options: { accept: 'image/png,image/webp,image/gif,image/svg+xml,image/jpeg' },
      components: { input: StickerSizeInput },
      hidden: ({ document }) => document?.widgetType === 'video',
    },
    {
      name: 'videoFile',
      title: 'Upload Video Widget / Video Sticker',
      type: 'file',
      description: 'Recommended max file size: 10 MB. Short, muted looping MP4 or WebM clip.',
      options: { accept: 'video/mp4,video/webm' },
      components: { input: VideoSizeInput },
      hidden: ({ document }) => document?.widgetType !== 'video',
    },
    {
      name: 'externalVideoUrl',
      title: 'Or External Video URL (Optional)',
      type: 'url',
      description: 'Optional direct MP4/WebM URL if hosted externally instead of uploading to Sanity.',
      hidden: ({ document }) => document?.widgetType !== 'video',
    },
    {
      name: 'placementMode',
      title: 'Placement Mode',
      type: 'string',
      initialValue: 'floating',
      options: {
        list: [
          { title: 'Floating on Screen (stays visible while scrolling)', value: 'floating' },
          { title: 'Attached to Page Section (scrolls with that section)', value: 'section' },
        ],
        layout: 'radio',
      },
    },
    {
      name: 'targetSection',
      title: 'Target Section',
      type: 'string',
      initialValue: 'hero',
      options: {
        list: [
          { title: 'Home — Hero Banner', value: 'hero' },
          { title: 'Home — Stats & Why Choose Us', value: 'stats' },
          { title: 'Home — Featured Crops', value: 'applications' },
          { title: 'Home — Machine Overview', value: 'machine' },
          { title: 'Home — Testimonials & FAQ', value: 'testimonials' },
          { title: 'Products — Catalog Header', value: 'catalogHeader' },
          { title: 'Products — Product Cards', value: 'catalogList' },
        ],
      },
      hidden: ({ document }) => document?.placementMode !== 'section',
    },
    {
      name: 'livePreview',
      title: 'Interactive Desktop Live Preview (Drag & Drop)',
      type: 'string',
      components: { input: PageWidgetPreview },
    },
    {
      name: 'posX',
      title: 'Horizontal Position (% from left)',
      type: 'number',
      initialValue: 82,
      validation: (Rule) => Rule.min(0).max(95),
    },
    {
      name: 'posY',
      title: 'Vertical Position (% from top)',
      type: 'number',
      initialValue: 20,
      validation: (Rule) => Rule.min(0).max(95),
    },
    {
      name: 'widthPx',
      title: 'Width on Desktop (px)',
      type: 'number',
      initialValue: 160,
      validation: (Rule) => Rule.min(40).max(500),
    },
    {
      name: 'rotation',
      title: 'Tilt / Rotation (degrees)',
      type: 'number',
      initialValue: 0,
      validation: (Rule) => Rule.min(-45).max(45),
    },
    {
      name: 'linkUrl',
      title: 'Click Link (Optional)',
      type: 'string',
      description: 'e.g., /quote, /products, or https://...',
    },
    {
      name: 'dismissible',
      title: 'Allow Visitor to Close (× button)',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'startDate',
      title: 'Schedule Start (Optional)',
      type: 'datetime',
    },
    {
      name: 'endDate',
      title: 'Schedule End (Optional)',
      type: 'datetime',
    },
  ],
  preview: {
    select: {
      title: 'title',
      page: 'targetPage',
      type: 'widgetType',
      enabled: 'enabled',
      media: 'stickerImage',
    },
    prepare({ title, page, type, enabled, media }) {
      const status = enabled === false ? 'OFF' : 'LIVE';
      const kind = type === 'video' ? 'Video' : 'Sticker';
      return {
        title: title || 'Untitled Widget',
        subtitle: `[${status}] ${kind} • Page: ${page || 'home'}`,
        media,
      };
    },
  },
}
