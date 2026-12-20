import React, { useEffect, useState } from 'react';
import { useFormValue, useClient } from 'sanity';

const FONT_FAMILY_MAP = {
  display: '"Playfair Display", Georgia, serif',
  sans: '"Roboto", "Inter", system-ui, sans-serif',
  condensed: '"Roboto Condensed", system-ui, sans-serif',
};

const HEADING_SIZE_PX = {
  sm: 32,
  md: 38,
  lg: 44,
  xl: 50,
};

export default function HomeHeroPreview() {
  const doc = useFormValue([]) || {};
  const client = useClient({ apiVersion: '2024-01-01' });
  const [imageUrl, setImageUrl] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const images = Array.isArray(doc.images) ? doc.images : [];
  const currentRef = images[activeIdx]?.asset?._ref || images[0]?.asset?._ref;

  useEffect(() => {
    let cancelled = false;
    if (!currentRef) {
      setImageUrl('');
      return undefined;
    }
    client
      .fetch('*[_id == $id][0].url', { id: currentRef })
      .then((url) => {
        if (!cancelled) setImageUrl(url || '');
      })
      .catch(() => {
        if (!cancelled) setImageUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [client, currentRef]);

  const placement = doc.contentPlacement || 'left';
  const backdrop = doc.textBackdrop || 'none';
  const imagePos = doc.imagePosition || 'bottom';
  const imageOffsetY = typeof doc.imageOffsetY === 'number' ? doc.imageOffsetY : 5;
  const imageScale = typeof doc.imageScale === 'number' ? doc.imageScale : 1;

  const headingFont = FONT_FAMILY_MAP[doc.headingFont || 'display'];
  const bodyFont = FONT_FAMILY_MAP[doc.bodyFont || 'sans'];
  const baseHeadingPx = HEADING_SIZE_PX[doc.headingSize || 'lg'] || 44;

  // Scale down desktop px to preview container (~55% of 1440px)
  const scale = 0.55;

  const containerJustify =
    placement === 'center' ? 'center' : placement === 'right' ? 'flex-end' : 'flex-start';

  const backdropStyle =
    backdrop === 'softLight'
      ? {
          backgroundColor: 'rgba(255, 255, 255, 0.72)',
          backdropFilter: 'blur(8px)',
          borderRadius: '16px',
          padding: '20px',
          border: '1px solid rgba(255,255,255,0.4)',
        }
      : backdrop === 'softDark'
        ? {
            backgroundColor: 'rgba(0, 0, 0, 0.58)',
            backdropFilter: 'blur(8px)',
            borderRadius: '16px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.12)',
          }
        : {};

  const offsetStyle = (x, y) => ({
    transform: `translate(${(x || 0) * scale}px, ${(y || 0) * scale}px)`,
    display: 'inline-block',
  });

  return (
    <div style={{ border: '1px solid #d4d4d8', borderRadius: 12, overflow: 'hidden', background: '#faf8f5' }}>
      <div
        style={{
          padding: '8px 14px',
          background: '#1C1C1C',
          color: '#fff',
          fontSize: 12,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <span>LIVE HERO PREVIEW (Before Publish)</span>
        {images.length > 1 && (
          <div style={{ display: 'flex', gap: 6 }}>
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIdx(i)}
                style={{
                  padding: '2px 8px',
                  fontSize: 11,
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.25)',
                  background: i === activeIdx ? '#E09F3E' : 'transparent',
                  color: i === activeIdx ? '#1C1C1C' : '#fff',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                Img {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '1804 / 872',
          overflow: 'hidden',
          background: '#faf8f5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: containerJustify,
          padding: '0 28px',
          boxSizing: 'border-box',
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="Hero Preview"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: imagePos,
              transform: `translateY(${imageOffsetY}%) scale(${imageScale})`,
              transformOrigin: 'center bottom',
              pointerEvents: 'none',
            }}
          />
        ) : (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: 36,
              color: '#999',
              fontSize: 12,
            }}
          >
            Default hero image (mf.png) will be used until you upload an image
          </div>
        )}

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '48%',
            textAlign: placement === 'center' ? 'center' : 'left',
            display: 'flex',
            flexDirection: 'column',
            alignItems: placement === 'center' ? 'center' : 'flex-start',
            ...backdropStyle,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 10,
              transform: `translate(${(doc.eyebrowOffsetX || 0) * scale}px, ${(doc.eyebrowOffsetY || 0) * scale}px)`,
            }}
          >
            <span style={{ width: 22, height: 1.5, background: '#E09F3E', display: 'inline-block' }} />
            <span
              style={{
                fontSize: (doc.eyebrowSize || 12) * scale + 3,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontWeight: 700,
                color: doc.eyebrowColor || 'rgba(28,28,28,0.6)',
              }}
            >
              {doc.eyebrow || 'Industrial Food Dehydration'}
            </span>
          </div>

          {/* Heading */}
          <div
            style={{
              fontFamily: headingFont,
              fontWeight: 800,
              lineHeight: 1.06,
              textTransform: 'uppercase',
              marginBottom: 10,
            }}
          >
            <span
              style={{
                ...offsetStyle(doc.headingLine1OffsetX, doc.headingLine1OffsetY),
                fontSize: (doc.headingLine1Size || baseHeadingPx) * scale,
                color: doc.headingColor || '#1C1C1C',
                marginRight: 6,
              }}
            >
              {doc.headingLine1 ?? 'PRESERVE'}
            </span>
            {(doc.headingHighlight ?? 'MORE.') && (
              <span
                style={{
                  ...offsetStyle(doc.highlightOffsetX, doc.highlightOffsetY),
                  fontSize: (doc.highlightSize || baseHeadingPx) * scale,
                  color: doc.highlightColor || '#E09F3E',
                }}
              >
                {doc.headingHighlight ?? 'MORE.'}
              </span>
            )}
            {(doc.headingLine2 ?? 'WASTE LESS.') && (
              <div
                style={{
                  transform: `translate(${(doc.headingLine2OffsetX || 0) * scale}px, ${(doc.headingLine2OffsetY || 0) * scale}px)`,
                  fontSize: (doc.headingLine2Size || baseHeadingPx) * scale,
                  color: doc.headingLine2Color || doc.headingColor || '#1C1C1C',
                }}
              >
                {doc.headingLine2 ?? 'WASTE LESS.'}
              </div>
            )}
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: bodyFont,
              fontSize: Math.max(9, (doc.descriptionSize || 17) * scale),
              lineHeight: 1.5,
              color: doc.descriptionColor || 'rgba(28,28,28,0.75)',
              margin: '0 0 14px 0',
              transform: `translate(${(doc.descriptionOffsetX || 0) * scale}px, ${(doc.descriptionOffsetY || 0) * scale}px)`,
            }}
          >
            {doc.description ||
              'Industrial food dehydration engineered for longer shelf life and greater value from every harvest.'}
          </p>

          {/* Buttons */}
          <div
            style={{
              display: 'flex',
              gap: 8,
              transform: `translate(${(doc.buttonsOffsetX || 0) * scale}px, ${(doc.buttonsOffsetY || 0) * scale}px)`,
            }}
          >
            <span
              style={{
                background: '#E09F3E',
                color: '#1C1C1C',
                fontSize: 9,
                fontWeight: 700,
                padding: '6px 12px',
                borderRadius: 999,
              }}
            >
              {doc.primaryButtonText || 'Get a Quote'}
            </span>
            <span
              style={{
                border: '1px solid rgba(28,28,28,0.45)',
                color: '#1C1C1C',
                fontSize: 9,
                fontWeight: 600,
                padding: '6px 12px',
                borderRadius: 999,
              }}
            >
              {doc.secondaryButtonText || 'Explore Innova Tech'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
