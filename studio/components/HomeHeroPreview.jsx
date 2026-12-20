import React, { useEffect, useRef, useState } from 'react';
import { useFormValue, useClient, useDocumentOperation } from 'sanity';

const FONT_FAMILY_MAP = {
  display: '"Playfair Display", Georgia, serif',
  sans: '"Roboto", "Inter", system-ui, sans-serif',
  condensed: '"Roboto Condensed", system-ui, sans-serif',
  cinzel: '"Cinzel", Georgia, serif',
  montserrat: '"Montserrat", system-ui, sans-serif',
  oswald: '"Oswald", system-ui, sans-serif',
  poppins: '"Poppins", system-ui, sans-serif',
  lora: '"Lora", Georgia, serif',
  spaceGrotesk: '"Space Grotesk", system-ui, sans-serif',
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
  const rawId = (doc._id || '').replace(/^drafts\./, '');
  const { patch } = useDocumentOperation(rawId || 'homeHero', 'homeHero');
  const client = useClient({ apiVersion: '2024-01-01' });
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.45);
  const [imageUrl, setImageUrl] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragState, setDragState] = useState(null);
  const dragRef = useRef(null);

  const images = Array.isArray(doc.images) ? doc.images : [];
  const safeIdx = activeIdx < images.length ? activeIdx : 0;
  const activeSlide = images[safeIdx] || {};
  const activeSlideKey = activeSlide?._key || null;
  const currentRef = activeSlide?.asset?._ref;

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

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!dragRef.current) return;
      const { key, xField, yField, startClientX, startClientY, startX, startY, currentScale, slideKey } =
        dragRef.current;
      const dx = Math.round((e.clientX - startClientX) / currentScale);
      const dy = Math.round((e.clientY - startClientY) / currentScale);
      const next = { key, xField, yField, x: startX + dx, y: startY + dy, slideKey };
      dragRef.current.latest = next;
      setDragState(next);
    };

    const handlePointerUp = () => {
      if (!dragRef.current) return;
      const latest = dragRef.current.latest;
      dragRef.current = null;
      setDragState(null);
      if (latest && rawId && patch) {
        const prefix = latest.slideKey ? `images[_key=="${latest.slideKey}"].` : '';
        patch.execute([
          {
            set: {
              [`${prefix}${latest.xField}`]: latest.x,
              [`${prefix}${latest.yField}`]: latest.y,
            },
          },
        ]);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [patch, rawId]);

  const numVal = (slideVal, docVal, fallback = 0) => {
    if (typeof slideVal === 'number') return slideVal;
    if (typeof docVal === 'number') return docVal;
    return fallback;
  };

  const startDrag = (key, xField, yField) => (e) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = numVal(activeSlide[xField], doc[xField], 0);
    const startY = numVal(activeSlide[yField], doc[yField], 0);
    const initial = { key, xField, yField, x: startX, y: startY, slideKey: activeSlideKey };
    dragRef.current = {
      ...initial,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startX,
      startY,
      currentScale: scale || 0.45,
      latest: initial,
    };
    setDragState(initial);
  };

  const getOffset = (key, xField, yField) => {
    if (dragState && dragState.key === key) {
      return { x: dragState.x, y: dragState.y };
    }
    return {
      x: numVal(activeSlide[xField], doc[xField], 0),
      y: numVal(activeSlide[yField], doc[yField], 0),
    };
  };

  const handleResetPositions = () => {
    if (!rawId || !patch) return;
    const prefix = activeSlideKey ? `images[_key=="${activeSlideKey}"].` : '';
    patch.execute([
      {
        set: {
          [`${prefix}eyebrowOffsetX`]: 0,
          [`${prefix}eyebrowOffsetY`]: 0,
          [`${prefix}headingLine1OffsetX`]: 0,
          [`${prefix}headingLine1OffsetY`]: 0,
          [`${prefix}highlightOffsetX`]: 0,
          [`${prefix}highlightOffsetY`]: 0,
          [`${prefix}headingLine2OffsetX`]: 0,
          [`${prefix}headingLine2OffsetY`]: 0,
          [`${prefix}descriptionOffsetX`]: 0,
          [`${prefix}descriptionOffsetY`]: 0,
          [`${prefix}buttonsOffsetX`]: 0,
          [`${prefix}buttonsOffsetY`]: 0,
        },
      },
    ]);
  };

  const placement = activeSlide.contentPlacement || doc.contentPlacement || 'left';
  const backdrop = activeSlide.textBackdrop || doc.textBackdrop || 'none';
  const imagePos = activeSlide.imagePosition || doc.imagePosition || 'bottom';
  const imageOffsetY = numVal(activeSlide.imageOffsetY, doc.imageOffsetY, 5);
  const imageScale = numVal(activeSlide.imageScale, doc.imageScale, 1);

  const headingFont = FONT_FAMILY_MAP[activeSlide.headingFont || doc.headingFont || 'display'];
  const bodyFont = FONT_FAMILY_MAP[activeSlide.bodyFont || doc.bodyFont || 'sans'];
  const baseHeadingPx = HEADING_SIZE_PX[doc.headingSize || 'lg'] || 67.2;

  const eyebrowSize = numVal(activeSlide.eyebrowSize, doc.eyebrowSize, 12);
  const line1Size = numVal(activeSlide.headingLine1Size, doc.headingLine1Size, null);
  const highlightSize = numVal(activeSlide.highlightSize, doc.highlightSize, null);
  const line2Size = numVal(activeSlide.headingLine2Size, doc.headingLine2Size, null);
  const descSize = numVal(activeSlide.descriptionSize, doc.descriptionSize, 18);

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

  const eyebrowPos = getOffset('eyebrow', 'eyebrowOffsetX', 'eyebrowOffsetY');
  const line1Pos = getOffset('line1', 'headingLine1OffsetX', 'headingLine1OffsetY');
  const highlightPos = getOffset('highlight', 'highlightOffsetX', 'highlightOffsetY');
  const line2Pos = getOffset('line2', 'headingLine2OffsetX', 'headingLine2OffsetY');
  const descPos = getOffset('desc', 'descriptionOffsetX', 'descriptionOffsetY');
  const btnPos = getOffset('buttons', 'buttonsOffsetX', 'buttonsOffsetY');

  const draggableHoverStyle = (isDragging) => ({
    cursor: isDragging ? 'grabbing' : 'grab',
    outline: isDragging ? '2px dashed #E09F3E' : '1px dashed transparent',
    outlineOffset: '4px',
    borderRadius: '6px',
    userSelect: 'none',
  });

  const eyebrowText = activeSlide.eyebrow || doc.eyebrow || 'Industrial Food Dehydration';
  const line1Text = activeSlide.headingLine1 || doc.headingLine1 || 'PRESERVE';
  const highlightText = activeSlide.headingHighlight || doc.headingHighlight || 'MORE.';
  const line2Text = activeSlide.headingLine2 || doc.headingLine2 || 'WASTE LESS.';
  const descText =
    activeSlide.description ||
    doc.description ||
    'Industrial food dehydration engineered for longer shelf life and greater value from every harvest.';

  return (
    <div style={{ border: '1px solid #d4d4d8', borderRadius: 12, overflow: 'hidden', background: '#faf8f5' }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Lora:wght@400;600;700&family=Montserrat:wght@400;600;700;800&family=Oswald:wght@500;600;700&family=Playfair+Display:wght@700;800&family=Poppins:wght@400;500;600;700;800&family=Roboto+Condensed:wght@600;700&family=Roboto:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');`}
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
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <span>
          {images.length > 0
            ? `EDITING IMG ${safeIdx + 1} — Drag text/buttons to position for this image`
            : 'LIVE DESKTOP PREVIEW — Drag text/buttons to reposition'}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {images.length > 1 &&
            images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveIdx(i)}
                style={{
                  padding: '2px 8px',
                  fontSize: 11,
                  borderRadius: 999,
                  border: '1px solid rgba(255,255,255,0.25)',
                  background: i === safeIdx ? '#E09F3E' : 'transparent',
                  color: i === safeIdx ? '#1C1C1C' : '#fff',
                  cursor: 'pointer',
                  fontWeight: 700,
                }}
              >
                Img {i + 1}
              </button>
            ))}
          <button
            type="button"
            onClick={handleResetPositions}
            style={{
              padding: '2px 10px',
              fontSize: 11,
              borderRadius: 999,
              border: '1px solid rgba(255,255,255,0.3)',
              background: 'rgba(255,255,255,0.1)',
              color: '#fff',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {activeSlideKey ? `Reset Img ${safeIdx + 1} Pos` : 'Reset Positions'}
          </button>
        </div>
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
              {/* Eyebrow (Draggable) */}
              <div
                onPointerDown={startDrag('eyebrow', 'eyebrowOffsetX', 'eyebrowOffsetY')}
                title="Drag to move Eyebrow"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '28px',
                  transform: `translate(${eyebrowPos.x}px, ${eyebrowPos.y}px)`,
                  ...draggableHoverStyle(dragState?.key === 'eyebrow'),
                }}
              >
                <div style={{ height: '2px', width: '40px', background: 'rgba(224,159,62,0.8)' }} />
                <p
                  style={{
                    margin: 0,
                    fontFamily: FONT_FAMILY_MAP.condensed,
                    fontSize: `${eyebrowSize}px`,
                    letterSpacing: '0.22em',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    color: activeSlide.eyebrowColor || doc.eyebrowColor || 'rgba(28,28,28,0.5)',
                  }}
                >
                  {eyebrowText}
                </p>
              </div>

              {/* Heading (Each part individually draggable) */}
              <h1
                style={{
                  margin: '0 0 24px 0',
                  fontFamily: headingFont,
                  fontSize: `${baseHeadingPx}px`,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: '-0.01em',
                  textTransform: 'uppercase',
                  color: activeSlide.headingColor || doc.headingColor || '#1C1C1C',
                }}
              >
                <span
                  onPointerDown={startDrag('line1', 'headingLine1OffsetX', 'headingLine1OffsetY')}
                  title="Drag to move Heading Line 1"
                  style={{
                    display: 'inline-block',
                    fontSize: line1Size ? `${line1Size}px` : undefined,
                    transform: `translate(${line1Pos.x}px, ${line1Pos.y}px)`,
                    ...draggableHoverStyle(dragState?.key === 'line1'),
                  }}
                >
                  {line1Text}
                </span>{' '}
                {highlightText && (
                  <span
                    onPointerDown={startDrag('highlight', 'highlightOffsetX', 'highlightOffsetY')}
                    title="Drag to move Highlighted Word"
                    style={{
                      display: 'inline-block',
                      fontSize: highlightSize ? `${highlightSize}px` : undefined,
                      transform: `translate(${highlightPos.x}px, ${highlightPos.y}px)`,
                      ...draggableHoverStyle(dragState?.key === 'highlight'),
                      ...(activeSlide.highlightColor || doc.highlightColor
                        ? { color: activeSlide.highlightColor || doc.highlightColor }
                        : {
                            backgroundImage: 'linear-gradient(to right, #C48E28, #E09F3E)',
                            WebkitBackgroundClip: 'text',
                            backgroundClip: 'text',
                            color: 'transparent',
                          }),
                    }}
                  >
                    {highlightText}
                  </span>
                )}
                {line2Text && (
                  <span
                    onPointerDown={startDrag('line2', 'headingLine2OffsetX', 'headingLine2OffsetY')}
                    title="Drag to move Heading Line 2"
                    style={{
                      display: 'block',
                      fontSize: line2Size ? `${line2Size}px` : undefined,
                      color:
                        activeSlide.headingLine2Color ||
                        doc.headingLine2Color ||
                        activeSlide.headingColor ||
                        doc.headingColor ||
                        '#1C1C1C',
                      transform: `translate(${line2Pos.x}px, ${line2Pos.y}px)`,
                      ...draggableHoverStyle(dragState?.key === 'line2'),
                    }}
                  >
                    {line2Text}
                  </span>
                )}
              </h1>

              {/* Description (Draggable) */}
              <p
                onPointerDown={startDrag('desc', 'descriptionOffsetX', 'descriptionOffsetY')}
                title="Drag to move Description"
                style={{
                  margin: '0 0 40px 0',
                  maxWidth: '500px',
                  fontFamily: bodyFont,
                  fontSize: `${descSize}px`,
                  lineHeight: 1.65,
                  fontWeight: 400,
                  color: activeSlide.descriptionColor || doc.descriptionColor || 'rgba(28,28,28,0.75)',
                  transform: `translate(${descPos.x}px, ${descPos.y}px)`,
                  ...draggableHoverStyle(dragState?.key === 'desc'),
                }}
              >
                {descText}
              </p>

              {/* Buttons (Draggable) */}
              <div
                onPointerDown={startDrag('buttons', 'buttonsOffsetX', 'buttonsOffsetY')}
                title="Drag to move Buttons"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '16px',
                  transform: `translate(${btnPos.x}px, ${btnPos.y}px)`,
                  ...draggableHoverStyle(dragState?.key === 'buttons'),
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
                  → {activeSlide.primaryButtonText || doc.primaryButtonText || 'Get a Quote'}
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
                  {activeSlide.secondaryButtonText || doc.secondaryButtonText || 'Explore Innova Tech'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
