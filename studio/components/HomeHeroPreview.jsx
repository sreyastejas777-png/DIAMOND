import React, { useEffect, useRef, useState } from 'react';
import { useFormValue, useClient } from 'sanity';

const FONT_FAMILY_MAP = {
  display: '"Playfair Display", Georgia, serif',
  sans: '"Roboto", "Inter", system-ui, sans-serif',
  condensed: '"Roboto Condensed", system-ui, sans-serif',
};

// Matches Tailwind xl (1280-1535px) sizes in src/pages/Home.jsx
const HEADING_SIZE_PX = {
  sm: 51.2, // 3.2rem
  md: 59.2, // 3.7rem
  lg: 67.2, // 4.2rem (default xl:text-[4.2rem])
  xl: 75.2, // 4.7rem
};

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 760;

export default function HomeHeroPreview() {
  const doc = useFormValue([]) || {};
  const client = useClient({ apiVersion: '2024-01-01' });
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.45);
  const [imageUrl, setImageUrl] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const images = Array.isArray(doc.images) ? doc.images : [];
  const currentRef = images[activeIdx]?.asset?._ref || images[0]?.asset?._ref;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / DESIGN_WIDTH);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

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
  const baseHeadingPx = HEADING_SIZE_PX[doc.headingSize || 'lg'] || 67.2;

  const containerJustify =
    placement === 'center' ? 'center' : placement === 'right' ? 'flex-end' : 'flex-start';

  const backdropStyle =
    backdrop === 'softLight'
      ? {
          backgroundColor: 'rgba(255, 255, 255, 0.65)',
          backdropFilter: 'blur(12px)',
          borderRadius: '24px',
          padding: '40px',
          border: '1px solid rgba(255,255,255,0.4)',
          boxShadow: '0 10px 40px -10px rgba(28, 28, 28, 0.15)',
        }
      : backdrop === 'softDark'
        ? {
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            backdropFilter: 'blur(12px)',
            borderRadius: '24px',
            padding: '40px',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow: '0 10px 40px -10px rgba(28, 28, 28, 0.25)',
          }
        : {};

  return (
    <div style={{ border: '1px solid #d4d4d8', borderRadius: 12, overflow: 'hidden', background: '#faf8f5' }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Roboto+Condensed:wght@600;700&family=Roboto:wght@400;500;700&display=swap');`}
      </style>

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
        <span>LIVE DESKTOP PREVIEW (1440px 1:1 Scale)</span>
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

      {/* Responsive outer wrapper maintaining exact 1440:760 aspect */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: `${DESIGN_HEIGHT * scale}px`,
          overflow: 'hidden',
          background: '#faf8f5',
        }}
      >
        {/* Unscaled 1440x760 desktop canvas scaled down cleanly */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: `${DESIGN_WIDTH}px`,
            height: `${DESIGN_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            background: '#faf8f5',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            paddingTop: '96px',
            paddingBottom: '56px',
            boxSizing: 'border-box',
          }}
        >
          {/* Full Scene Background matching Home.jsx */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              overflow: 'hidden',
              pointerEvents: 'none',
            }}
          >
            {imageUrl ? (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  transform: `translateY(${imageOffsetY}%) scale(${imageScale})`,
                  transformOrigin: 'center bottom',
                }}
              >
                <img
                  src={imageUrl}
                  alt="Hero Preview"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    right: 0,
                    width: '100%',
                    minWidth: '1200px',
                    height: 'auto',
                    objectFit: 'cover',
                    objectPosition: imagePos,
                  }}
                />
              </div>
            ) : (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  paddingRight: '80px',
                  color: '#888',
                  fontSize: '20px',
                  fontFamily: FONT_FAMILY_MAP.sans,
                }}
              >
                Default hero image (mf.png) active until you upload an image
              </div>
            )}
          </div>

          {/* Desktop Hero Content Container matching Home.jsx */}
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: containerJustify,
            }}
          >
            <div
              style={{
                width: '42%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: placement === 'center' ? 'center' : 'flex-start',
                textAlign: placement === 'center' ? 'center' : 'left',
                paddingLeft: placement === 'left' ? '56px' : placement === 'center' ? '32px' : '0px',
                paddingRight: placement === 'right' ? '56px' : placement === 'center' ? '32px' : '0px',
                paddingTop: '32px',
                paddingBottom: '32px',
                boxSizing: 'border-box',
                ...backdropStyle,
              }}
            >
              {/* Eyebrow */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '28px',
                  transform: `translate(${doc.eyebrowOffsetX || 0}px, ${doc.eyebrowOffsetY || 0}px)`,
                }}
              >
                <div style={{ height: '2px', width: '40px', background: 'rgba(224,159,62,0.8)' }} />
                <p
                  style={{
                    margin: 0,
                    fontFamily: FONT_FAMILY_MAP.condensed,
                    fontSize: `${doc.eyebrowSize || 12}px`,
                    letterSpacing: '0.22em',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    color: doc.eyebrowColor || 'rgba(28,28,28,0.5)',
                  }}
                >
                  {doc.eyebrow || 'Industrial Food Dehydration'}
                </p>
              </div>

              {/* Heading */}
              <h1
                style={{
                  margin: '0 0 24px 0',
                  fontFamily: headingFont,
                  fontSize: `${baseHeadingPx}px`,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: '-0.01em',
                  textTransform: 'uppercase',
                  color: doc.headingColor || '#1C1C1C',
                }}
              >
                <span
                  style={{
                    display: 'inline-block',
                    fontSize: doc.headingLine1Size ? `${doc.headingLine1Size}px` : undefined,
                    transform: `translate(${doc.headingLine1OffsetX || 0}px, ${doc.headingLine1OffsetY || 0}px)`,
                  }}
                >
                  {doc.headingLine1 ?? 'PRESERVE'}
                </span>{' '}
                {(doc.headingHighlight ?? 'MORE.') && (
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: doc.highlightSize ? `${doc.highlightSize}px` : undefined,
                      transform: `translate(${doc.highlightOffsetX || 0}px, ${doc.highlightOffsetY || 0}px)`,
                      ...(doc.highlightColor
                        ? { color: doc.highlightColor }
                        : {
                            backgroundImage: 'linear-gradient(to right, #C48E28, #E09F3E)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent',
                          }),
                    }}
                  >
                    {doc.headingHighlight ?? 'MORE.'}
                  </span>
                )}
                {(doc.headingLine2 ?? 'WASTE LESS.') && (
                  <span
                    style={{
                      display: 'block',
                      fontSize: doc.headingLine2Size ? `${doc.headingLine2Size}px` : undefined,
                      color: doc.headingLine2Color || doc.headingColor || '#1C1C1C',
                      transform: `translate(${doc.headingLine2OffsetX || 0}px, ${doc.headingLine2OffsetY || 0}px)`,
                    }}
                  >
                    {doc.headingLine2 ?? 'WASTE LESS.'}
                  </span>
                )}
              </h1>

              {/* Description */}
              <p
                style={{
                  margin: '0 0 40px 0',
                  maxWidth: '500px',
                  fontFamily: bodyFont,
                  fontSize: `${doc.descriptionSize || 18}px`,
                  lineHeight: 1.65,
                  fontWeight: 400,
                  color: doc.descriptionColor || 'rgba(28,28,28,0.75)',
                  transform: `translate(${doc.descriptionOffsetX || 0}px, ${doc.descriptionOffsetY || 0}px)`,
                }}
              >
                {doc.description ||
                  'Industrial food dehydration engineered for longer shelf life and greater value from every harvest.'}
              </p>

              {/* Buttons */}
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '16px',
                  transform: `translate(${doc.buttonsOffsetX || 0}px, ${doc.buttonsOffsetY || 0}px)`,
                }}
              >
                <span
                  style={{
                    background: '#E09F3E',
                    color: '#1C1C1C',
                    fontFamily: FONT_FAMILY_MAP.sans,
                    fontSize: '15px',
                    fontWeight: 600,
                    padding: '14px 28px',
                    borderRadius: '9999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  → {doc.primaryButtonText || 'Get a Quote'}
                </span>
                <span
                  style={{
                    border: '1.5px solid #1C1C1C',
                    color: '#1C1C1C',
                    fontFamily: FONT_FAMILY_MAP.sans,
                    fontSize: '15px',
                    fontWeight: 600,
                    padding: '13px 28px',
                    borderRadius: '9999px',
                  }}
                >
                  {doc.secondaryButtonText || 'Explore Innova Tech'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
