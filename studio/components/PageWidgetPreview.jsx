import React, { useEffect, useRef, useState } from 'react';
import { useFormValue, useClient, useDocumentOperation } from 'sanity';

const DESIGN_WIDTH = 1440;
const DESIGN_HEIGHT = 810;
const LIVE_DEFAULT_URL = 'https://sreyastejas777-png.github.io/DIAMOND';
const LOCAL_DEFAULT_URL = 'http://localhost:5173';
const STORAGE_KEY = 'innova_widget_preview_base_url';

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

function getInitialBaseUrl() {
  if (typeof window === 'undefined') return LIVE_DEFAULT_URL;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
  } catch {
    // Ignore storage errors
  }
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1' ? LOCAL_DEFAULT_URL : LIVE_DEFAULT_URL;
}

export default function PageWidgetPreview() {
  const doc = useFormValue([]) || {};
  const rawId = (doc._id || '').replace(/^drafts\./, '');
  const { patch } = useDocumentOperation(rawId || 'pageWidget', 'pageWidget');
  const client = useClient({ apiVersion: '2024-01-01' });

  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const dragRef = useRef(null);

  const [scale, setScale] = useState(0.45);
  const [previewPage, setPreviewPage] = useState('home');
  const [mediaUrl, setMediaUrl] = useState('');
  const [baseUrl, setBaseUrl] = useState(getInitialBaseUrl);
  const [urlDraft, setUrlDraft] = useState(getInitialBaseUrl);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [bridgeReady, setBridgeReady] = useState(false);
  const [sectionRects, setSectionRects] = useState({});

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
  }, [isFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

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

  // Listen for live-site preview bridge messages (section rects & ready signal)
  useEffect(() => {
    const onMessage = (event) => {
      const msg = event?.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'INNOVA_PREVIEW_READY') {
        setBridgeReady(true);
      } else if (msg.type === 'INNOVA_SECTION_RECT' && msg.section && msg.rect) {
        setBridgeReady(true);
        setSectionRects((prev) => ({ ...prev, [msg.section]: msg.rect }));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Push live sticker state into the real website iframe so it renders 1:1 in DOM
  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(
      {
        type: 'INNOVA_WIDGET_PREVIEW',
        payload: {
          _id: rawId || 'preview-widget',
          title: doc.title || 'Preview Widget',
          targetPage,
          widgetType,
          previewMediaUrl: mediaUrl,
          placementMode,
          targetSection,
          posX,
          posY,
          widthPx,
          rotation,
        },
      },
      '*'
    );
  }, [
    bridgeReady,
    rawId,
    doc.title,
    targetPage,
    widgetType,
    mediaUrl,
    placementMode,
    targetSection,
    posX,
    posY,
    widthPx,
    rotation,
  ]);

  const applyBaseUrl = (next) => {
    const cleaned = (next || '').trim().replace(/\/+$/, '') || LIVE_DEFAULT_URL;
    setBaseUrl(cleaned);
    setUrlDraft(cleaned);
    setBridgeReady(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, cleaned);
    } catch {
      // Ignore storage errors
    }
    setReloadKey((k) => k + 1);
  };

  const commitPatch = (fields) => {
    if (!patch) return;
    patch.execute([{ set: fields }]);
  };

  const activeSectionRect = placementMode === 'section' ? sectionRects[targetSection] : null;

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const containerEl = containerRef.current;
    if (!containerEl) return;
    const containerRect = containerEl.getBoundingClientRect();

    // Map drag deltas to the exact reference box:
    // - Floating: the scaled viewport (containerRect)
    // - Section: the real section bounding rect reported by the live iframe (scaled to preview)
    const refW = activeSectionRect ? activeSectionRect.width * scale : containerRect.width;
    const refH = activeSectionRect ? activeSectionRect.height * scale : containerRect.height;

    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: posX,
      origY: posY,
      refW: Math.max(50, refW),
      refH: Math.max(50, refH),
    };

    const handleMove = (moveEvent) => {
      if (!dragRef.current) return;
      const dxPct = ((moveEvent.clientX - dragRef.current.startX) / dragRef.current.refW) * 100;
      const dyPct = ((moveEvent.clientY - dragRef.current.startY) / dragRef.current.refH) * 100;
      const nextX = Math.max(0, Math.min(95, Math.round((dragRef.current.origX + dxPct) * 10) / 10));
      const nextY = Math.max(0, Math.min(95, Math.round((dragRef.current.origY + dyPct) * 10) / 10));
      commitPatch({ posX: nextX, posY: nextY });
    };

    const handleUp = () => {
      dragRef.current = null;
      setIsDragging(false);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const sectionOptions = previewPage === 'products' ? PRODUCT_SECTIONS : HOME_SECTIONS;
  const routeHash = previewPage === 'products' ? '/#/products' : '/#/';
  const iframeSrc = `${baseUrl}/?widgetPreview=1${routeHash}`;

  // Compute where the drag handle sits inside the scaled preview container
  const handleLeftPx = activeSectionRect
    ? (activeSectionRect.left + (activeSectionRect.width * posX) / 100) * scale
    : undefined;
  const handleTopPx = activeSectionRect
    ? (activeSectionRect.top + (activeSectionRect.height * posY) / 100) * scale
    : undefined;
  const showDomRenderedMedia = bridgeReady && Boolean(mediaUrl);

  return (
    <div
      style={
        isFullscreen
          ? {
              position: 'fixed',
              inset: 0,
              zIndex: 99999,
              backgroundColor: '#FFFFFF',
              padding: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              overflow: 'auto',
            }
          : { display: 'flex', flexDirection: 'column', gap: 10 }
      }
    >
      {/* Live Website URL Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
          padding: '8px 12px',
          borderRadius: 10,
          backgroundColor: '#F1F5F9',
          border: '1px solid #CBD5E1',
          fontSize: 12,
        }}
      >
        <strong style={{ color: '#0F172A' }}>Live Website URL:</strong>
        <input
          type="url"
          value={urlDraft}
          onChange={(e) => setUrlDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              applyBaseUrl(urlDraft);
            }
          }}
          placeholder="https://yourdomain.com"
          style={{
            flex: 1,
            minWidth: 200,
            padding: '5px 8px',
            borderRadius: 6,
            border: '1px solid #CBD5E1',
            backgroundColor: '#FFFFFF',
            fontSize: 12,
          }}
        />
        <button
          type="button"
          onClick={() => applyBaseUrl(urlDraft)}
          style={{
            padding: '5px 10px',
            borderRadius: 6,
            border: 'none',
            backgroundColor: '#153B2E',
            color: '#FFFFFF',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Load URL
        </button>
        <button
          type="button"
          onClick={() => applyBaseUrl(LIVE_DEFAULT_URL)}
          style={{
            padding: '5px 9px',
            borderRadius: 6,
            border: '1px solid #CBD5E1',
            backgroundColor: baseUrl === LIVE_DEFAULT_URL ? '#E09F3E' : '#FFFFFF',
            color: '#0F172A',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          GitHub Live
        </button>
        <button
          type="button"
          onClick={() => applyBaseUrl(LOCAL_DEFAULT_URL)}
          style={{
            padding: '5px 9px',
            borderRadius: 6,
            border: '1px solid #CBD5E1',
            backgroundColor: baseUrl === LOCAL_DEFAULT_URL ? '#E09F3E' : '#FFFFFF',
            color: '#0F172A',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Localhost
        </button>
        <button
          type="button"
          onClick={() => {
            setBridgeReady(false);
            setReloadKey((k) => k + 1);
          }}
          style={{
            padding: '5px 9px',
            borderRadius: 6,
            border: '1px solid #CBD5E1',
            backgroundColor: '#FFFFFF',
            color: '#334155',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Refresh
        </button>
      </div>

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
          <strong style={{ color: '#0F172A' }}>Page:</strong>
          {['home', 'products'].map((pg) => (
            <button
              key={pg}
              type="button"
              onClick={() => {
                setBridgeReady(false);
                setPreviewPage(pg);
              }}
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

          <button
            type="button"
            onClick={() => setIsFullscreen((v) => !v)}
            style={{
              padding: '5px 11px',
              borderRadius: 6,
              border: 'none',
              backgroundColor: isFullscreen ? '#DC2626' : '#0F172A',
              color: '#FFFFFF',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {isFullscreen ? 'Exit Full Screen (Esc)' : 'Full Screen'}
          </button>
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

      {/* Scaled 1440x810 Live Website Canvas */}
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
        <iframe
          ref={iframeRef}
          key={`${iframeSrc}-${reloadKey}`}
          src={iframeSrc}
          title="Live Website Desktop Preview"
          style={{
            width: DESIGN_WIDTH,
            height: DESIGN_HEIGHT,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            border: 'none',
            pointerEvents: isDragging ? 'none' : 'auto',
            backgroundColor: '#FEFAF1',
          }}
        />

        {/* Drag Handle (syncs 1:1 with live DOM sticker when bridgeReady is active) */}
        <div
          onPointerDown={handlePointerDown}
          title="Drag to position on Desktop screen"
          style={{
            position: 'absolute',
            left: handleLeftPx !== undefined ? `${handleLeftPx}px` : `${posX}%`,
            top: handleTopPx !== undefined ? `${handleTopPx}px` : `${posY}%`,
            width: Math.max(28, widthPx * scale),
            minHeight: showDomRenderedMedia ? Math.max(28, widthPx * scale * 0.65) : undefined,
            transform: `rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            cursor: isDragging ? 'grabbing' : 'grab',
            pointerEvents: 'auto',
            zIndex: 20,
            border: showDomRenderedMedia ? '2px dashed transparent' : '2px dashed #E09F3E',
            borderRadius: 10,
            padding: 2,
            backgroundColor: showDomRenderedMedia || mediaUrl ? 'transparent' : 'rgba(224,159,62,0.18)',
          }}
        >
          {!showDomRenderedMedia &&
            (mediaUrl ? (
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
            ))}
        </div>
      </div>

      <div style={{ fontSize: 12, color: '#64748B', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span>
          {bridgeReady ? '1:1 Live DOM sync active' : 'Preview'} — <code>{iframeSrc}</code>
        </span>
        <span>
          Position: X = <strong>{posX}%</strong>, Y = <strong>{posY}%</strong> ({placementMode === 'floating' ? 'Floating' : `Section: ${targetSection}`})
        </span>
      </div>
    </div>
  );
}
