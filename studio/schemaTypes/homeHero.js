import HomeHeroPreview from '../components/HomeHeroPreview'
import ColorPaletteInput from '../components/ColorPaletteInput'

export default {
  name: 'homeHero',
  title: 'Home Hero Background (Desktop)',
  type: 'document',
  groups: [
    { name: 'images', title: 'Background & Transitions', default: true },
    { name: 'layout', title: 'Image & Content Placement' },
    { name: 'content', title: 'Text Content' },
  ],
  fields: [
    {
      name: 'livePreview',
      title: 'Live Preview',
      type: 'string',
      components: {
        input: HomeHeroPreview,
      },
      group: ['images', 'layout', 'content'],
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      initialValue: 'Desktop Hero Background Images',
      group: 'images',
    },
    {
      name: 'transitionSeconds',
      title: 'Transition Interval (Seconds)',
      type: 'number',
      description: 'How many seconds each background image stays visible before transitioning (default: 5).',
      initialValue: 5,
      validation: Rule => Rule.min(2).max(20),
      group: 'images',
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
      group: 'images',
    },
    {
      name: 'textTransitionStyle',
      title: 'Text Transition Style',
      type: 'string',
      description: 'Transition effect used when an image has its own custom text content.',
      options: {
        list: [
          { title: 'Auto-Cycle Varieties (Smooth Mix)', value: 'auto' },
          { title: 'Smooth Fade Up', value: 'fadeUp' },
          { title: 'Soft Blur Dissolve', value: 'blurFade' },
          { title: 'Smooth Slide In', value: 'slideIn' },
          { title: 'Crisp Crossfade', value: 'crossfade' },
        ],
        layout: 'radio',
      },
      initialValue: 'auto',
      group: 'images',
    },
    {
      name: 'images',
      title: 'Background Images (1804 × 872 ratio)',
      type: 'array',
      description: 'Upload wide landscape images close to 1804 × 872 (~2.07:1 aspect ratio). You can optionally add custom text & colors per image, or leave them blank to use the default Text Content.',
      group: 'images',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            {
              name: 'eyebrow',
              title: 'Custom Eyebrow (Optional)',
              type: 'string',
              description: 'Leave blank to use default Eyebrow.',
            },
            {
              name: 'headingLine1',
              title: 'Custom Heading Line 1 (Optional)',
              type: 'string',
              description: 'Leave blank to use default Heading Line 1.',
            },
            {
              name: 'headingHighlight',
              title: 'Custom Highlighted Word (Optional)',
              type: 'string',
              description: 'Leave blank to use default Highlighted Word.',
            },
            {
              name: 'headingLine2',
              title: 'Custom Heading Line 2 (Optional)',
              type: 'string',
              description: 'Leave blank to use default Heading Line 2.',
            },
            {
              name: 'description',
              title: 'Custom Description (Optional)',
              type: 'text',
              description: 'Leave blank to use default Description.',
            },
            {
              name: 'primaryButtonText',
              title: 'Custom Primary Button Text (Optional)',
              type: 'string',
            },
            {
              name: 'secondaryButtonText',
              title: 'Custom Secondary Button Text (Optional)',
              type: 'string',
            },
            {
              name: 'eyebrowColor',
              title: 'Custom Eyebrow Color (Optional)',
              type: 'string',
              components: { input: ColorPaletteInput },
            },
            {
              name: 'headingColor',
              title: 'Custom Heading Line 1 Color (Optional)',
              type: 'string',
              components: { input: ColorPaletteInput },
            },
            {
              name: 'highlightColor',
              title: 'Custom Highlighted Word Color (Optional)',
              type: 'string',
              components: { input: ColorPaletteInput },
            },
            {
              name: 'headingLine2Color',
              title: 'Custom Heading Line 2 Color (Optional)',
              type: 'string',
              components: { input: ColorPaletteInput },
            },
            {
              name: 'descriptionColor',
              title: 'Custom Description Color (Optional)',
              type: 'string',
              components: { input: ColorPaletteInput },
            },
            {
              name: 'imagePosition',
              title: 'Custom Image Alignment (Optional)',
              type: 'string',
              options: {
                list: [
                  { title: 'Bottom', value: 'bottom' },
                  { title: 'Center', value: 'center' },
                  { title: 'Top', value: 'top' },
                  { title: 'Left', value: 'left' },
                  { title: 'Right', value: 'right' },
                ],
                layout: 'radio',
              },
            },
            {
              name: 'imageOffsetY',
              title: 'Custom Image Vertical Offset (%)',
              type: 'number',
              validation: Rule => Rule.min(-30).max(30),
            },
            {
              name: 'imageScale',
              title: 'Custom Image Zoom Scale',
              type: 'number',
              validation: Rule => Rule.min(0.85).max(1.25),
            },
            {
              name: 'contentPlacement',
              title: 'Custom Text Placement (Optional)',
              type: 'string',
              options: {
                list: [
                  { title: 'Left', value: 'left' },
                  { title: 'Center', value: 'center' },
                  { title: 'Right', value: 'right' },
                ],
                layout: 'radio',
              },
            },
            {
              name: 'textBackdrop',
              title: 'Custom Readability Backdrop (Optional)',
              type: 'string',
              options: {
                list: [
                  { title: 'None', value: 'none' },
                  { title: 'Soft Light Glass', value: 'softLight' },
                  { title: 'Soft Dark Glass', value: 'softDark' },
                ],
                layout: 'radio',
              },
            },
            {
              name: 'headingFont',
              title: 'Custom Heading Font (Optional)',
              type: 'string',
              options: {
                list: [
                  { title: 'Playfair Display', value: 'display' },
                  { title: 'Roboto / Inter', value: 'sans' },
                  { title: 'Roboto Condensed', value: 'condensed' },
                  { title: 'Cinzel', value: 'cinzel' },
                  { title: 'Montserrat', value: 'montserrat' },
                  { title: 'Oswald', value: 'oswald' },
                  { title: 'Poppins', value: 'poppins' },
                  { title: 'Lora', value: 'lora' },
                  { title: 'Space Grotesk', value: 'spaceGrotesk' },
                ],
                layout: 'dropdown',
              },
            },
            {
              name: 'bodyFont',
              title: 'Custom Description Font (Optional)',
              type: 'string',
              options: {
                list: [
                  { title: 'Roboto / Inter', value: 'sans' },
                  { title: 'Playfair Display', value: 'display' },
                  { title: 'Roboto Condensed', value: 'condensed' },
                  { title: 'Poppins', value: 'poppins' },
                  { title: 'Montserrat', value: 'montserrat' },
                  { title: 'Lora', value: 'lora' },
                  { title: 'Space Grotesk', value: 'spaceGrotesk' },
                  { title: 'Cinzel', value: 'cinzel' },
                  { title: 'Oswald', value: 'oswald' },
                ],
                layout: 'dropdown',
              },
            },
            { name: 'eyebrowSize', title: 'Custom Eyebrow Size (px)', type: 'number' },
            { name: 'eyebrowOffsetX', title: 'Eyebrow Offset X (px)', type: 'number' },
            { name: 'eyebrowOffsetY', title: 'Eyebrow Offset Y (px)', type: 'number' },
            { name: 'headingLine1Size', title: 'Custom Heading Line 1 Size (px)', type: 'number' },
            { name: 'headingLine1OffsetX', title: 'Heading Line 1 Offset X (px)', type: 'number' },
            { name: 'headingLine1OffsetY', title: 'Heading Line 1 Offset Y (px)', type: 'number' },
            { name: 'highlightSize', title: 'Custom Highlighted Word Size (px)', type: 'number' },
            { name: 'highlightOffsetX', title: 'Highlighted Word Offset X (px)', type: 'number' },
            { name: 'highlightOffsetY', title: 'Highlighted Word Offset Y (px)', type: 'number' },
            { name: 'headingLine2Size', title: 'Custom Heading Line 2 Size (px)', type: 'number' },
            { name: 'headingLine2OffsetX', title: 'Heading Line 2 Offset X (px)', type: 'number' },
            { name: 'headingLine2OffsetY', title: 'Heading Line 2 Offset Y (px)', type: 'number' },
            { name: 'descriptionSize', title: 'Custom Description Size (px)', type: 'number' },
            { name: 'descriptionOffsetX', title: 'Description Offset X (px)', type: 'number' },
            { name: 'descriptionOffsetY', title: 'Description Offset Y (px)', type: 'number' },
            { name: 'buttonsOffsetX', title: 'Buttons Offset X (px)', type: 'number' },
            { name: 'buttonsOffsetY', title: 'Buttons Offset Y (px)', type: 'number' },
          ],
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

    // --- IMAGE & CONTENT PLACEMENT ---
    {
      name: 'imagePosition',
      title: 'Image Alignment',
      type: 'string',
      group: 'layout',
      options: {
        list: [
          { title: 'Bottom (Default)', value: 'bottom' },
          { title: 'Center', value: 'center' },
          { title: 'Top', value: 'top' },
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'bottom',
    },
    {
      name: 'imageOffsetY',
      title: 'Image Vertical Offset (%)',
      type: 'number',
      description: 'Shift the background image up (negative, e.g. -5) or down (positive, e.g. 5). Default is 5.',
      initialValue: 5,
      validation: Rule => Rule.min(-30).max(30),
      group: 'layout',
    },
    {
      name: 'imageScale',
      title: 'Image Zoom Scale',
      type: 'number',
      description: 'Zoom level for the background image (0.85 to 1.25). Default is 1.',
      initialValue: 1,
      validation: Rule => Rule.min(0.85).max(1.25),
      group: 'layout',
    },
    {
      name: 'contentPlacement',
      title: 'Text Content Placement',
      type: 'string',
      group: 'layout',
      description: 'Place the hero text on the left, center, or right depending on the image.',
      options: {
        list: [
          { title: 'Left (Default)', value: 'left' },
          { title: 'Center', value: 'center' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
      initialValue: 'left',
    },
    {
      name: 'textBackdrop',
      title: 'Readability Backdrop Behind Text',
      type: 'string',
      group: 'layout',
      description: 'Add a soft frosted backdrop behind the text if the photo is busy.',
      options: {
        list: [
          { title: 'None (Default)', value: 'none' },
          { title: 'Soft Light Glass', value: 'softLight' },
          { title: 'Soft Dark Glass', value: 'softDark' },
        ],
        layout: 'radio',
      },
      initialValue: 'none',
    },

    // --- TEXT CONTENT (with per-text color, size & position right below each text) ---
    {
      name: 'headingFont',
      title: 'Heading Font Style',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Playfair Display (Default Serif)', value: 'display' },
          { title: 'Roboto / Inter (Clean Sans)', value: 'sans' },
          { title: 'Roboto Condensed (Bold Industrial)', value: 'condensed' },
          { title: 'Cinzel (Classic Luxury Serif)', value: 'cinzel' },
          { title: 'Montserrat (Modern Geometric)', value: 'montserrat' },
          { title: 'Oswald (Tall Industrial)', value: 'oswald' },
          { title: 'Poppins (Friendly Modern)', value: 'poppins' },
          { title: 'Lora (Editorial Serif)', value: 'lora' },
          { title: 'Space Grotesk (Tech Modern)', value: 'spaceGrotesk' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'display',
    },
    {
      name: 'bodyFont',
      title: 'Description Font Style',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Roboto / Inter (Default Sans)', value: 'sans' },
          { title: 'Playfair Display (Serif)', value: 'display' },
          { title: 'Roboto Condensed', value: 'condensed' },
          { title: 'Poppins (Modern Clean)', value: 'poppins' },
          { title: 'Montserrat (Geometric)', value: 'montserrat' },
          { title: 'Lora (Editorial Serif)', value: 'lora' },
          { title: 'Space Grotesk (Tech Modern)', value: 'spaceGrotesk' },
          { title: 'Cinzel (Classic Serif)', value: 'cinzel' },
          { title: 'Oswald (Condensed)', value: 'oswald' },
        ],
        layout: 'dropdown',
      },
      initialValue: 'sans',
    },
    {
      name: 'headingSize',
      title: 'Default Heading Font Size',
      type: 'string',
      group: 'content',
      options: {
        list: [
          { title: 'Compact', value: 'sm' },
          { title: 'Medium', value: 'md' },
          { title: 'Large (Default)', value: 'lg' },
          { title: 'Extra Large', value: 'xl' },
        ],
        layout: 'radio',
      },
      initialValue: 'lg',
    },

    // 1. Eyebrow
    {
      name: 'eyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      initialValue: 'Industrial Food Dehydration',
      group: 'content',
    },
    {
      name: 'eyebrowColor',
      title: 'Eyebrow Text Color',
      type: 'string',
      components: { input: ColorPaletteInput },
      group: 'content',
    },
    {
      name: 'eyebrowSize',
      title: 'Eyebrow Font Size (px)',
      type: 'number',
      description: 'Optional custom font size in px (default: 12).',
      group: 'content',
    },
    {
      name: 'eyebrowOffsetX',
      title: 'Eyebrow Horizontal Position Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
    {
      name: 'eyebrowOffsetY',
      title: 'Eyebrow Vertical Position Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },

    // 2. Heading Line 1
    {
      name: 'headingLine1',
      title: 'Heading Line 1',
      type: 'string',
      initialValue: 'PRESERVE',
      group: 'content',
    },
    {
      name: 'headingColor',
      title: 'Heading Line 1 Color',
      type: 'string',
      components: { input: ColorPaletteInput },
      group: 'content',
    },
    {
      name: 'headingLine1Size',
      title: 'Heading Line 1 Font Size (px)',
      type: 'number',
      description: 'Optional custom font size in px (leave blank for default).',
      group: 'content',
    },
    {
      name: 'headingLine1OffsetX',
      title: 'Heading Line 1 Horizontal Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
    {
      name: 'headingLine1OffsetY',
      title: 'Heading Line 1 Vertical Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },

    // 3. Highlighted Word
    {
      name: 'headingHighlight',
      title: 'Heading Highlighted Word',
      type: 'string',
      initialValue: 'MORE.',
      group: 'content',
    },
    {
      name: 'highlightColor',
      title: 'Highlighted Word Color',
      type: 'string',
      components: { input: ColorPaletteInput },
      group: 'content',
    },
    {
      name: 'highlightSize',
      title: 'Highlighted Word Font Size (px)',
      type: 'number',
      description: 'Optional custom font size in px (leave blank for default).',
      group: 'content',
    },
    {
      name: 'highlightOffsetX',
      title: 'Highlighted Word Horizontal Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
    {
      name: 'highlightOffsetY',
      title: 'Highlighted Word Vertical Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },

    // 4. Heading Line 2
    {
      name: 'headingLine2',
      title: 'Heading Line 2',
      type: 'string',
      initialValue: 'WASTE LESS.',
      group: 'content',
    },
    {
      name: 'headingLine2Color',
      title: 'Heading Line 2 Color',
      type: 'string',
      components: { input: ColorPaletteInput },
      group: 'content',
    },
    {
      name: 'headingLine2Size',
      title: 'Heading Line 2 Font Size (px)',
      type: 'number',
      description: 'Optional custom font size in px (leave blank for default).',
      group: 'content',
    },
    {
      name: 'headingLine2OffsetX',
      title: 'Heading Line 2 Horizontal Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
    {
      name: 'headingLine2OffsetY',
      title: 'Heading Line 2 Vertical Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },

    // 5. Description
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      initialValue: 'Industrial food dehydration engineered for longer shelf life and greater value from every harvest.',
      group: 'content',
    },
    {
      name: 'descriptionColor',
      title: 'Description Text Color',
      type: 'string',
      components: { input: ColorPaletteInput },
      group: 'content',
    },
    {
      name: 'descriptionSize',
      title: 'Description Font Size (px)',
      type: 'number',
      description: 'Optional custom font size in px (default: 18).',
      group: 'content',
    },
    {
      name: 'descriptionOffsetX',
      title: 'Description Horizontal Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
    {
      name: 'descriptionOffsetY',
      title: 'Description Vertical Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },

    // 6. Buttons
    {
      name: 'primaryButtonText',
      title: 'Primary Button Text',
      type: 'string',
      initialValue: 'Get a Quote',
      group: 'content',
    },
    {
      name: 'secondaryButtonText',
      title: 'Secondary Button Text',
      type: 'string',
      initialValue: 'Explore Innova Tech',
      group: 'content',
    },
    {
      name: 'buttonsOffsetX',
      title: 'Buttons Horizontal Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
    {
      name: 'buttonsOffsetY',
      title: 'Buttons Vertical Offset (px)',
      type: 'number',
      initialValue: 0,
      group: 'content',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'images.0',
    },
  },
}
