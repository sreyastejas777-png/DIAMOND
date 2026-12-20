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

const FONT_OPTIONS = [
  { label: 'Default', value: '' },
  { label: 'Playfair Display', value: 'display' },
  { label: 'Roboto / Inter', value: 'sans' },
  { label: 'Roboto Condensed', value: 'condensed' },
  { label: 'Cinzel', value: 'cinzel' },
  { label: 'Montserrat', value: 'montserrat' },
  { label: 'Oswald', value: 'oswald' },
  { label: 'Poppins', value: 'poppins' },
  { label: 'Lora', value: 'lora' },
  { label: 'Space Grotesk', value: 'spaceGrotesk' },
];

const SWATCHES = ['#1C1C1C', '#FFFFFF', '#E09F3E', '#C48E28', '#4B5563', '#0F172A', '#153B2E', '#DC2626'];

const TEXT_TARGETS = [
  { key: 'eyebrow', label: 'Eyebrow', colorField: 'eyebrowColor', sizeField: 'eyebrowSize', defaultSize: 12 },
  { key: 'line1', label: 'Line 1', colorField: 'headingColor', sizeField: 'headingLine1Size', defaultSize: 67 },
  { key: 'highlight', label: 'Highlight', colorField: 'highlightColor', sizeField: 'highlightSize', defaultSize: 67 },
  { key: 'line2', label: 'Line 2', colorField: 'headingLine2Color', sizeField: 'headingLine2Size', defaultSize: 67 },
  { key: 'desc', label: 'Description', colorField: 'descriptionColor', sizeField: 'descriptionSize', defaultSize: 18 },
];

// Matches Tailwind xl (1280-1535px) sizes in src/pages/Home.jsx
const HEADING_SIZE_PX = {
  sm: 51.2,
  md: 59.2,
  lg: 67.2,
  xl: 75.2,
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
  const [selectedTarget, setSelectedTarget] = useState('line1');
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

  const patchTargetField = (field, val) => {
    if (!rawId || !patch) return;
    const keyPath = activeSlideKey ? `images[_key=="${activeSlideKey}"].${field}` : field;
    if (val === '' || val === null || val === undefined) {
      patch.execute([{ unset: [keyPath] }]);
    } else {
      patch.execute([{ set: { [keyPath]: val } }]);
    }
  };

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
    const matchTarget = TEXT_TARGETS.find((t) => t.key === key);
    if (matchTarget) setSelectedTarget(matchTarget.key);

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

  const draggableHoverStyle = (isDragging, isSelected) => ({
    cursor: isDragging ? 'grabbing' : 'grab',
    outline: isDragging
      ? '2px solid #E09F3E'
      : isSelected
        ? '1px dashed rgba(224,159,62,0.8)'
        : '1px dashed transparent',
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

  const targetMeta = TEXT_TARGETS.find((t) => t.key === selectedTarget) || TEXT_TARGETS[1];
  const currentTargetColor = activeSlide[targetMeta.colorField] || doc[targetMeta.colorField] || '';
  const currentTargetSize = numVal(
    activeSlide[targetMeta.sizeField],
    doc[targetMeta.sizeField],
    targetMeta.defaultSize
  );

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
            ? `EDITING IMG ${safeIdx + 1} — Click or drag any text below`
            : 'LIVE DESKTOP PREVIEW — Click or drag any text'}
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
                title="Click or drag Eyebrow"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginBottom: '28px',
                  transform: `translate(${eyebrowPos.x}px, ${eyebrowPos.y}px)`,
                  ...draggableHoverStyle(dragState?.key === 'eyebrow', selectedTarget === 'eyebrow'),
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
                  title="Click or drag Heading Line 1"
                  style={{
                    display: 'inline-block',
                    fontSize: line1Size ? `${line1Size}px` : undefined,
                    transform: `translate(${line1Pos.x}px, ${line1Pos.y}px)`,
                    ...draggableHoverStyle(dragState?.key === 'line1', selectedTarget === 'line1'),
                  }}
                >
                  {line1Text}
                </span>{' '}
                {highlightText && (
                  <span
                    onPointerDown={startDrag('highlight', 'highlightOffsetX', 'highlightOffsetY')}
                    title="Click or drag Highlighted Word"
                    style={{
                      display: 'inline-block',
                      fontSize: highlightSize ? `${highlightSize}px` : undefined,
                      transform: `translate(${highlightPos.x}px, ${highlightPos.y}px)`,
                      ...draggableHoverStyle(dragState?.key === 'highlight', selectedTarget === 'highlight'),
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
                    title="Click or drag Heading Line 2"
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
                      ...draggableHoverStyle(dragState?.key === 'line2', selectedTarget === 'line2'),
                    }}
                  >
                    {line2Text}
                  </span>
                )}
              </h1>

              {/* Description (Draggable) */}
              <p
                onPointerDown={startDrag('desc', 'descriptionOffsetX', 'descriptionOffsetY')}
                title="Click or drag Description"
                style={{
                  margin: '0 0 40px 0',
                  maxWidth: '500px',
                  fontFamily: bodyFont,
                  fontSize: `${descSize}px`,
                  lineHeight: 1.65,
                  fontWeight: 400,
                  color: activeSlide.descriptionColor || doc.descriptionColor || 'rgba(28,28,28,0.75)',
                  transform: `translate(${descPos.x}px, ${descPos.y}px)`,
                  ...draggableHoverStyle(dragState?.key === 'desc', selectedTarget === 'desc'),
                }}
              >
                {descText}
              </p>

              {/* Buttons (Draggable) */}
              <div
                onPointerDown={startDrag('buttons', 'buttonsOffsetX', 'buttonsOffsetY')}
                title="Click or drag Buttons"
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '16px',
                  transform: `translate(${btnPos.x}px, ${btnPos.y}px)`,
                  ...draggableHoverStyle(dragState?.key === 'buttons', false),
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

      {/* Quick Per-Image Toolbar directly below preview */}
      <div
        style={{
          padding: '10px 14px',
          background: '#f4f4f5',
          borderTop: '1px solid #e4e4e7',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          fontSize: 12,
          color: '#18181b',
        }}
      >
        {/* Row 1: Select Text Element + Color Palette + Font Size */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
            {TEXT_TARGETS.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setSelectedTarget(t.key)}
                style={{
                  padding: '4px 9px',
                  borderRadius: 6,
                  border: selectedTarget === t.key ? '1px solid #E09F3E' : '1px solid #d4d4d8',
                  background: selectedTarget === t.key ? '#E09F3E' : '#fff',
                  color: '#1C1C1C',
                  fontWeight: 700,
                  fontSize: 11,
                  cursor: 'pointer',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {SWATCHES.map((hex) => (
              <button
                key={hex}
                type="button"
                title={hex}
                onClick={() => patchTargetField(targetMeta.colorField, hex)}
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 4,
                  backgroundColor: hex,
                  border:
                    currentTargetColor?.toLowerCase() === hex.toLowerCase()
                      ? '2px solid #E09F3E'
                      : '1px solid rgba(0,0,0,0.25)',
                  cursor: 'pointer',
                  padding: 0,
                }}
              />
            ))}
            <input
              type="color"
              title="Custom Color"
              value={/^#[0-9A-Fa-f]{6}$/.test(currentTargetColor) ? currentTargetColor : '#1C1C1C'}
              onChange={(e) => patchTargetField(targetMeta.colorField, e.target.value.toUpperCase())}
              style={{ width: 22, height: 22, border: 'none', padding: 0, background: 'transparent', cursor: 'pointer' }}
            />
            {activeSlide[targetMeta.colorField] && (
              <button
                type="button"
                onClick={() => patchTargetField(targetMeta.colorField, null)}
                style={{
                  padding: '2px 6px',
                  borderRadius: 4,
                  border: '1px solid #d4d4d8',
                  background: '#fff',
                  fontSize: 10,
                  cursor: 'pointer',
                }}
              >
                Reset
              </button>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Size:</span>
            <button
              type="button"
              onClick={() => patchTargetField(targetMeta.sizeField, Math.max(8, currentTargetSize - 2))}
              style={{ width: 22, height: 22, borderRadius: 4, border: '1px solid #d4d4d8', background: '#fff', cursor: 'pointer' }}
            >
              -
            </button>
            <input
              type="number"
              value={currentTargetSize}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (!Number.isNaN(n) && n > 0) patchTargetField(targetMeta.sizeField, n);
              }}
              style={{
                width: 46,
                padding: '2px 4px',
                borderRadius: 4,
                border: '1px solid #d4d4d8',
                textAlign: 'center',
                fontSize: 11,
              }}
            />
            <button
              type="button"
              onClick={() => patchTargetField(targetMeta.sizeField, currentTargetSize + 2)}
              style={{ width: 22, height: 22, borderRadius: 4, border: '1px solid #d4d4d8', background: '#fff', cursor: 'pointer' }}
            >
              +
            </button>
          </div>
        </div>

        {/* Row 2: Per-Image Fonts, Placement, Backdrop & Image Framing */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Heading Font:</span>
            <select
              value={activeSlide.headingFont || ''}
              onChange={(e) => patchTargetField('headingFont', e.target.value)}
              style={{ padding: '3px 6px', borderRadius: 4, border: '1px solid #d4d4d8', fontSize: 11, background: '#fff' }}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Body Font:</span>
            <select
              value={activeSlide.bodyFont || ''}
              onChange={(e) => patchTargetField('bodyFont', e.target.value)}
              style={{ padding: '3px 6px', borderRadius: 4, border: '1px solid #d4d4d8', fontSize: 11, background: '#fff' }}
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f.value} value={f.value}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Text Side:</span>
            <select
              value={activeSlide.contentPlacement || ''}
              onChange={(e) => patchTargetField('contentPlacement', e.target.value)}
              style={{ padding: '3px 6px', borderRadius: 4, border: '1px solid #d4d4d8', fontSize: 11, background: '#fff' }}
            >
              <option value="">Default</option>
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </label>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Backdrop:</span>
            <select
              value={activeSlide.textBackdrop || ''}
              onChange={(e) => patchTargetField('textBackdrop', e.target.value)}
              style={{ padding: '3px 6px', borderRadius: 4, border: '1px solid #d4d4d8', fontSize: 11, background: '#fff' }}
            >
              <option value="">Default</option>
              <option value="none">None</option>
              <option value="softLight">Light Glass</option>
              <option value="softDark">Dark Glass</option>
            </select>
          </label>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Img Y%:</span>
            <input
              type="number"
              min={-30}
              max={30}
              value={imageOffsetY}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (!Number.isNaN(n)) patchTargetField('imageOffsetY', n);
              }}
              style={{ width: 44, padding: '2px 4px', borderRadius: 4, border: '1px solid #d4d4d8', textAlign: 'center', fontSize: 11 }}
            />
          </label>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <span style={{ fontWeight: 600 }}>Zoom:</span>
            <input
              type="number"
              step={0.05}
              min={0.85}
              max={1.25}
              value={imageScale}
              onChange={(e) => {
                const n = Number(e.target.value);
                if (!Number.isNaN(n)) patchTargetField('imageScale', n);
              }}
              style={{ width: 48, padding: '2px 4px', borderRadius: 4, border: '1px solid #d4d4d8', textAlign: 'center', fontSize: 11 }}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
