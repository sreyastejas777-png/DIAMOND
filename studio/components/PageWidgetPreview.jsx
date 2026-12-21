import React, { useEffect, useRef, useState } from 'react';
import { useFormValue, useClient, useDocumentOperation } from 'sanity';

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 760;

const HOME_SECTIONS = [
  { value: 'hero', label: 'Hero Banner' },
  { value: 'stats', label: 'Stats & Why Choose Us' },
  { value: 'applications', label: 'Featured Crops' },
  { value: 'machine', label: 'Machine Overview' },
  { value: 'testimonials', label: 'Testimonials & FAQ' },
];

const PRODUCT_SECTIONS = [
  { value: 'catalogHeader', label: 'Catalog Header' },
  { value: 'catalogList', label: 'Product Cards' },
];

export default function PageWidgetPreview() {
  const doc = useFormValue([]) || {};
  const rawId = (doc._id || '').replace(/^drafts\./, '');
  const { patch } = useDocumentOperation(rawId || 'pageWidget', 'pageWidget');
  const client = useClient({ apiVersion: '2024-01-01' });

  const containerRef = useRef(null);
  const dragRef = useRef(null);
  const [scale, setScale] = useState(0.45);
  const [previewPage, setPreviewPage] = useState('home');
  const [mediaUrl, setMediaUrl] = useState('');

  const targetPage = doc.targetPage || 'home';
  const widgetType = doc.widgetType || 'sticker';
  const placementMode = doc.placementMode || 'floating';
  const targetSection =
    doc.targetSection || (previewPage === 'products' ? 'catalogHeader' : 'hero');

  const posX = typeof doc.posX === 'number' ? doc.posX : 82;
  const posY = typeof doc.posY === 'number' ? doc.posY : 20;
  const widthPx = typeof doc.widthPx === 'number' ? doc.widthPx : 160;
  const rotation = typeof doc.rotation === 'number' ? doc.rotation : 0;

  useEffect(() => {
    if (targetPage === 'home' || targetPage === 'products') {
      setPreviewPage(targetPage);
    }
  }, [targetPage]);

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

  const stickerRef = doc?.stickerImage?.asset?._ref;
  const videoRef = doc?.videoFile?.asset?._ref;
  const externalVideoUrl = (doc?.externalVideoUrl || '').trim();

  useEffect(() => {
    let cancelled = false;
    if (widgetType === 'video') {
      if (externalVideoUrl) {
        setMediaUrl(externalVideoUrl);
        return undefined;
      }
      if (!videoRef) {
        setMediaUrl('');
        return undefined;
      }
      client
        .fetch('*[_id == $id][0].url', { id: videoRef })
        .then((url) => {
          if (!cancelled) setMediaUrl(url || '');
        })
        .catch(() => {
          if (!cancelled) setMediaUrl('');
        });
      return () => {
        cancelled = true;
      };
    }

    if (!stickerRef) {
      setMediaUrl('');
      return undefined;
    }
    client
      .fetch('*[_id == $id][0].url', { id: stickerRef })
      .then((url) => {
        if (!cancelled) setMediaUrl(url || '');
      })
      .catch(() => {
        if (!cancelled) setMediaUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [widgetType, stickerRef, videoRef, externalVideoUrl, client]);

  const commitPatch = (fields) => {
    if (!patch) return;
    patch.execute([{ set: fields }]);
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: posX,
      origY: posY,
      rectW: rect.width,
      rectH: rect.height,
    };

    const handleMove = (moveEvent) => {
      if (!dragRef.current) return;
      const dxPct = ((moveEvent.clientX - dragRef.current.startX) / dragRef.current.rectW) * 100;
      const dyPct = ((moveEvent.clientY - dragRef.current.startY) / dragRef.current.rectH) * 100;
      const nextX = Math.max(0, Math.min(92, Math.round((dragRef.current.origX + dxPct) * 10) / 10));
      const nextY = Math.max(0, Math.min(92, Math.round((dragRef.current.origY + dyPct) * 10) / 10));
      commitPatch({ posX: nextX, posY: nextY });
    };

    const handleUp = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const sectionOptions = previewPage === 'products' ? PRODUCT_SECTIONS : HOME_SECTIONS;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Top Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          padding: '10px 12px',
          borderRadius: 10,
          backgroundColor: '#F8FAFC',
          border: '1px solid #E2E8F0',
          fontSize: 12,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <strong style={{ color: '#0F172A' }}>Desktop Preview:</strong>
          {['home', 'products'].map((pg) => (
            <button
              key={pg}
              type="button"
              onClick={() => setPreviewPage(pg)}
              style={{
                padding: '4px 10px',
                borderRadius: 6,
                border: '1px solid #CBD5E1',
                cursor: 'pointer',
                fontWeight: 600,
                backgroundColor: previewPage === pg ? '#153B2E' : '#FFFFFF',
                color: previewPage === pg ? '#FFFFFF' : '#334155',
              }}
            >
              {pg === 'home' ? 'Home Page' : 'Products Page'}
            </button>
          ))}

          {placementMode === 'section' && (
            <select
              value={targetSection}
              onChange={(e) => commitPatch({ targetSection: e.target.value })}
              style={{
                padding: '4px 8px',
                borderRadius: 6,
                border: '1px solid #CBD5E1',
                backgroundColor: '#FFFFFF',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {sectionOptions.map((s) => (
                <option key={s.value} value={s.value}>
                  Section: {s.label}
                </option>
              ))}
            </select>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#334155', fontWeight: 600 }}>
            Size: {widthPx}px
            <input
              type="range"
              min={60}
              max={420}
              step={5}
              value={widthPx}
              onChange={(e) => commitPatch({ widthPx: Number(e.target.value) })}
            />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#334155', fontWeight: 600 }}>
            Tilt: {rotation}°
            <input
              type="range"
              min={-30}
              max={30}
              step={1}
              value={rotation}
              onChange={(e) => commitPatch({ rotation: Number(e.target.value) })}
            />
          </label>

          <button
            type="button"
            onClick={() => commitPatch({ posX: 82, posY: 20, widthPx: 160, rotation: 0 })}
            style={{
              padding: '4px 10px',
              borderRadius: 6,
              border: '1px solid #CBD5E1',
              backgroundColor: '#FFFFFF',
              color: '#334155',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Scaled 1440x760 Interactive Desktop Canvas */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: `${DESIGN_WIDTH} / ${DESIGN_HEIGHT}`,
          borderRadius: 12,
          overflow: 'hidden',
          border: '2px solid #CBD5E1',
          backgroundColor: '#FEFAF1',
          userSelect: 'none',
        }}
      >
        {/* Scaled Page Mockup Layer */}
        <div
          style={{
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            pointerEvents: 'none',
            position: 'relative',
            fontFamily: 'Roboto, Inter, sans-serif',
            color: '#1C1C1C',
          }}
        >
          {/* Mock Desktop Navbar */}
          <div
            style={{
              height: 80,
              padding: '0 64px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(28,28,28,0.08)',
              backgroundColor: 'rgba(254,250,241,0.95)',
            }}
          >
            <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: 1 }}>
              INNOVA <span style={{ color: '#E09F3E' }}>TECH</span>
            </div>
            <div style={{ display: 'flex', gap: 28, fontSize: 15, fontWeight: 600, color: '#4B5563' }}>
              <span>Home</span>
              <span>Products</span>
              <span>Technology</span>
              <span>Gallery</span>
              <span>About Us</span>
              <span>Contact</span>
            </div>
            <div
              style={{
                padding: '10px 22px',
                borderRadius: 999,
                backgroundColor: '#E09F3E',
                color: '#1C1C1C',
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Get Quote
            </div>
          </div>

          {/* Mock Page Body */}
          {previewPage === 'home' ? (
            <div style={{ padding: '56px 72px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: DESIGN_HEIGHT - 80 }}>
              <div style={{ maxWidth: 620 }}>
                <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 3, color: '#4B5563', textTransform: 'uppercase' }}>
                  Industrial Food Dehydration — {targetSection.toUpperCase()}
                </div>
                <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.05, marginTop: 16 }}>
                  PRESERVE <span style={{ color: '#E09F3E' }}>MORE.</span>
                  <br />
                  WASTE LESS.
                </div>
                <p style={{ fontSize: 18, color: '#4B5563', marginTop: 18, lineHeight: 1.6 }}>
                  Drag and drop your sticker or video widget anywhere on this desktop preview canvas.
                </p>
                <div style={{ display: 'flex', gap: 16, marginTop: 28 }}>
                  <div style={{ padding: '14px 28px', borderRadius: 999, backgroundColor: '#E09F3E', fontWeight: 700 }}>
                    Get a Quote
                  </div>
                  <div style={{ padding: '14px 28px', borderRadius: 999, border: '1.5px solid #1C1C1C', fontWeight: 700 }}>
                    Explore Innova Tech
                  </div>
                </div>
              </div>
              <div
                style={{
                  width: 560,
                  height: 440,
                  borderRadius: 28,
                  border: '2px dashed rgba(224,159,62,0.4)',
                  backgroundColor: 'rgba(224,159,62,0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#9A6B1E',
                  fontWeight: 700,
                  fontSize: 18,
                }}
              >
                Desktop Home Section Area ({targetSection})
              </div>
            </div>
          ) : (
            <div style={{ padding: '44px 72px', height: DESIGN_HEIGHT - 80 }}>
              <div style={{ textAlign: 'center', marginBottom: 36 }}>
                <div style={{ fontSize: 44, fontWeight: 900 }}>
                  INNOVA TECH <span style={{ color: '#E09F3E' }}>Product Catalog</span>
                </div>
                <div style={{ fontSize: 16, color: '#4B5563', marginTop: 8 }}>
                  Desktop Products Page Preview ({targetSection})
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
                {['CALOR MEGA', 'CALOR PRO'].map((name) => (
                  <div
                    key={name}
                    style={{
                      height: 360,
                      borderRadius: 24,
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(28,28,28,0.1)',
                      padding: 28,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ height: 180, borderRadius: 16, backgroundColor: '#F3EFE6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#78716C' }}>
                      {name} Image
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 800 }}>{name}</div>
                    <div style={{ display: 'flex', gap: 10 }}>
                      <div style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #D6D3D1', fontSize: 13, fontWeight: 700 }}>Download PDF</div>
                      <div style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#E09F3E', color: '#FFF', fontSize: 13, fontWeight: 700 }}>View Details</div>
                      <div style={{ padding: '10px 16px', borderRadius: 8, backgroundColor: '#25D366', color: '#FFF', fontSize: 13, fontWeight: 700 }}>WhatsApp</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Draggable Sticker / Video Widget */}
        <div
          onPointerDown={handlePointerDown}
          title="Drag to position on Desktop screen"
          style={{
            position: 'absolute',
            left: `${posX}%`,
            top: `${posY}%`,
            width: Math.max(28, widthPx * scale),
            transform: `rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            cursor: 'grab',
            zIndex: 20,
            border: '2px dashed #E09F3E',
            borderRadius: 10,
            padding: 2,
            backgroundColor: mediaUrl ? 'transparent' : 'rgba(224,159,62,0.18)',
          }}
        >
          {mediaUrl ? (
            widgetType === 'video' ? (
              <video
                src={mediaUrl}
                autoPlay
                loop
                muted
                playsInline
                style={{ width: '100%', height: 'auto', borderRadius: 8, display: 'block', pointerEvents: 'none' }}
              />
            ) : (
              <img
                src={mediaUrl}
                alt={doc.title || 'Sticker preview'}
                style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain', pointerEvents: 'none' }}
              />
            )
          ) : (
            <div
              style={{
                padding: '12px 8px',
                textAlign: 'center',
                fontSize: 11,
                fontWeight: 700,
                color: '#9A6B1E',
              }}
            >
              {widgetType === 'video' ? 'Upload Video' : 'Upload Sticker'}
            </div>
          )}
        </div>
      </div>

      <div style={{ fontSize: 12, color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
        <span>
          Tip: Drag the highlighted box above to place it anywhere on the screen.
        </span>
        <span>
          Position: X = <strong>{posX}%</strong>, Y = <strong>{posY}%</strong> ({placementMode === 'floating' ? 'Floating' : `Section: ${targetSection}`})
        </span>
      </div>
    </div>
  );
}
