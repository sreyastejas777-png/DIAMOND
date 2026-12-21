import React, { useEffect, useRef, useState } from 'react';
import { useFormValue, useClient, useDocumentOperation } from 'sanity';

const DEFAULT_WIDTH = 1440;
const DEFAULT_HEIGHT = 810;
const LIVE_DEFAULT_URL = 'https://sreyastejas777-png.github.io/DIAMOND';
const LOCAL_DEFAULT_URL = 'http://localhost:5173';
const STORAGE_KEY = 'innova_widget_preview_base_url';

function getScreenPresetDimensions(preset) {
  if (preset === '1920x1080') return { width: 1920, height: 1080 };
  if (preset === '1440x810') return { width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT };
  if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
    return { width: window.innerWidth, height: window.innerHeight };
  }
  return { width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT };
}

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
  const [isHandleHovered, setIsHandleHovered] = useState(false);
  const [dragDraft, setDragDraft] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [bridgeReady, setBridgeReady] = useState(false);
  const [iframeScrollY, setIframeScrollY] = useState(0);
  const [screenPreset, setScreenPreset] = useState('match'); // 'match' | '1440x810' | '1920x1080'
  const [iframeClientWidth, setIframeClientWidth] = useState(null);

  const { width: designWidth, height: designHeight } = getScreenPresetDimensions(screenPreset);

  const targetPage = doc.targetPage || 'home';
  const widgetType = doc.widgetType || 'sticker';
  const placementMode = doc.placementMode === 'floating' ? 'floating' : 'page';

  const savedPosX = typeof doc.posX === 'number' ? doc.posX : 82;
  const savedPosY = typeof doc.posY === 'number' ? doc.posY : 20;
  const savedPageY = typeof doc.pageY === 'number' ? doc.pageY : 220;

  useEffect(() => {
    if (!dragDraft || isDragging) return;
    if (
      dragDraft.posX === savedPosX &&
      (placementMode === 'page' ? dragDraft.pageY === savedPageY : dragDraft.posY === savedPosY)
    ) {
      setDragDraft(null);
    }
  }, [dragDraft, isDragging, savedPosX, savedPosY, savedPageY, placementMode]);

  const posX = dragDraft ? dragDraft.posX : savedPosX;
  const posY = dragDraft ? dragDraft.posY : savedPosY;
  const pageY = dragDraft ? dragDraft.pageY : savedPageY;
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
      if (w > 0) setScale(w / designWidth);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen, designWidth]);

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

  useEffect(() => {
    const onMessage = (event) => {
      const msg = event?.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'INNOVA_PREVIEW_READY') {
        setBridgeReady(true);
        if (typeof msg.clientWidth === 'number') setIframeClientWidth(msg.clientWidth);
      } else if (msg.type === 'INNOVA_SCROLL_STATE' && typeof msg.scrollY === 'number') {
        setBridgeReady(true);
        setIframeScrollY(msg.scrollY);
        if (typeof msg.clientWidth === 'number') setIframeClientWidth(msg.clientWidth);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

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
          posX,
          posY,
          pageY,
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
    posX,
    posY,
    pageY,
    widthPx,
    rotation,
  ]);

  const applyBaseUrl = (next) => {
    const cleaned = (next || '').trim().replace(/\/+$/, '') || LIVE_DEFAULT_URL;
    setBaseUrl(cleaned);
    setUrlDraft(cleaned);
    setBridgeReady(false);
    setIframeScrollY(0);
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

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const containerEl = containerRef.current;
    if (!containerEl) return;
    const containerRect = containerEl.getBoundingClientRect();

    const contentWidthPx = (iframeClientWidth || designWidth) * scale;

    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: posX,
      origY: posY,
      origPageY: pageY,
      rectW: Math.max(50, contentWidthPx),
      rectH: containerRect.height,
      latest: { posX, posY, pageY },
    };

    const handleMove = (moveEvent) => {
      if (!dragRef.current) return;
      const dxPct = ((moveEvent.clientX - dragRef.current.startX) / dragRef.current.rectW) * 100;
      const nextX = Math.max(0, Math.min(95, Math.round((dragRef.current.origX + dxPct) * 10) / 10));

      if (placementMode === 'page') {
        const dyPx = (moveEvent.clientY - dragRef.current.startY) / scale;
        const nextPageY = Math.max(0, Math.round(dragRef.current.origPageY + dyPx));
        const nextState = { posX: nextX, posY: dragRef.current.origY, pageY: nextPageY };
        dragRef.current.latest = nextState;
        setDragDraft(nextState);
      } else {
        const dyPct = ((moveEvent.clientY - dragRef.current.startY) / dragRef.current.rectH) * 100;
        const nextY = Math.max(0, Math.min(95, Math.round((dragRef.current.origY + dyPct) * 10) / 10));
        const nextState = { posX: nextX, posY: nextY, pageY: dragRef.current.origPageY };
        dragRef.current.latest = nextState;
        setDragDraft(nextState);
      }
    };

    const handleUp = () => {
      const latest = dragRef.current?.latest;
      dragRef.current = null;
      setIsDragging(false);
      if (latest) {
        if (placementMode === 'page') {
          commitPatch({ posX: latest.posX, pageY: latest.pageY });
        } else {
          commitPatch({ posX: latest.posX, posY: latest.posY });
        }
      } else {
        setDragDraft(null);
      }
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  const routeHash = previewPage === 'products' ? '/#/products' : '/#/';
  const iframeSrc = `${baseUrl}/?widgetPreview=1${routeHash}`;
  const showDomRenderedMedia = bridgeReady && Boolean(mediaUrl);

  const handleTopCss =
    placementMode === 'page' ? `${(pageY - iframeScrollY) * scale}px` : `${posY}%`;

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
                setIframeScrollY(0);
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

          <span
            style={{
              padding: '4px 9px',
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 700,
              backgroundColor: bridgeReady ? '#DCFCE7' : '#FEF3C7',
              color: bridgeReady ? '#166534' : '#92400E',
              border: `1px solid ${bridgeReady ? '#86EFAC' : '#FCD34D'}`,
            }}
          >
            {bridgeReady
              ? `● Live Sync Active (Scroll: ${Math.round(iframeScrollY)}px)`
              : '● Sync Waiting — click Refresh or check URL'}
          </span>

          {placementMode === 'page' && (
            <button
              type="button"
              onClick={() =>
                commitPatch({ posX: 78, pageY: Math.max(0, Math.round(iframeScrollY + 140)) })
              }
              style={{
                padding: '5px 10px',
                borderRadius: 6,
                border: 'none',
                backgroundColor: '#E09F3E',
                color: '#0F172A',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Place Here (Current View)
            </button>
          )}

          <select
            value={screenPreset}
            onChange={(e) => setScreenPreset(e.target.value)}
            title="Preview Screen Resolution"
            style={{
              padding: '4px 8px',
              borderRadius: 6,
              border: '1px solid #CBD5E1',
              backgroundColor: '#FFFFFF',
              fontSize: 12,
              fontWeight: 600,
              color: '#334155',
            }}
          >
            <option value="match">Match My Screen ({designWidth}×{designHeight})</option>
            <option value="1440x810">Desktop 1440×810</option>
            <option value="1920x1080">Desktop 1920×1080</option>
          </select>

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
            onClick={() => commitPatch({ posX: 82, posY: 20, pageY: 220, widthPx: 160, rotation: 0 })}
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

      {/* Scaled Live Website Canvas */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: `${designWidth} / ${designHeight}`,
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
          onLoad={() => {
            iframeRef.current?.contentWindow?.postMessage({ type: 'INNOVA_PING' }, '*');
          }}
          title="Live Website Desktop Preview"
          style={{
            width: designWidth,
            height: designHeight,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            border: 'none',
            pointerEvents: isDragging ? 'none' : 'auto',
            backgroundColor: '#FEFAF1',
          }}
        />

        {/* Drag Handle (syncs 1:1 with live DOM sticker) */}
        <div
          onPointerDown={handlePointerDown}
          onMouseEnter={() => setIsHandleHovered(true)}
          onMouseLeave={() => setIsHandleHovered(false)}
          title="Drag to position on Desktop screen"
          style={{
            position: 'absolute',
            left: `${((iframeClientWidth || designWidth) * scale * posX) / 100}px`,
            top: handleTopCss,
            width: Math.max(28, (widthPx / 1440) * designWidth * scale),
            minHeight: showDomRenderedMedia ? Math.max(28, (widthPx / 1440) * designWidth * scale * 0.65) : undefined,
            transform: `rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            cursor: isDragging ? 'grabbing' : 'grab',
            pointerEvents: 'auto',
            zIndex: 20,
            border:
              !showDomRenderedMedia || isHandleHovered || isDragging
                ? '2px dashed #E09F3E'
                : '2px dashed transparent',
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
          {bridgeReady ? '1:1 Live DOM sync active' : 'Preview'} — scroll anywhere and click{' '}
          <strong>Place Here (Current View)</strong> or drag directly.
        </span>
        <span>
          Position: X = <strong>{posX}%</strong>,{' '}
          {placementMode === 'page' ? (
            <>
              Page Y = <strong>{pageY}px</strong> (Attached to Page)
            </>
          ) : (
            <>
              Screen Y = <strong>{posY}%</strong> (Floating)
            </>
          )}
        </span>
      </div>
    </div>
  );
}
