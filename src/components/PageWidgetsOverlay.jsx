import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';
import { client, urlFor } from '../sanityClient';

function isWithinSchedule(widget, nowMs) {
  if (widget.startDate) {
    const startMs = Date.parse(widget.startDate);
    if (!Number.isNaN(startMs) && nowMs < startMs) return false;
  }
  if (widget.endDate) {
    const endMs = Date.parse(widget.endDate);
    if (!Number.isNaN(endMs) && nowMs > endMs) return false;
  }
  return true;
}

function isPreviewFrame() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.search.includes('widgetPreview=1') ||
    window.location.hash.includes('widgetPreview=1')
  );
}

export function usePageWidgets(page) {
  const [widgets, setWidgets] = useState([]);
  const [previewWidget, setPreviewWidget] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchWidgets = async () => {
      try {
        const query = `*[_type == "pageWidget" && enabled != false && targetPage in [$page, "both"]] | order(_createdAt asc) {
          _id,
          title,
          targetPage,
          widgetType,
          stickerImage,
          "videoUrl": coalesce(videoFile.asset->url, externalVideoUrl),
          placementMode,
          targetSection,
          posX,
          posY,
          widthPx,
          rotation,
          linkUrl,
          dismissible,
          startDate,
          endDate
        }`;
        const data = await client.fetch(query, { page });
        if (!mounted || !Array.isArray(data)) return;
        const nowMs = Date.now();
        setWidgets(data.filter((w) => isWithinSchedule(w, nowMs)));
      } catch (err) {
        console.error('Error fetching page widgets:', err);
      }
    };
    fetchWidgets();
    return () => {
      mounted = false;
    };
  }, [page]);

  useEffect(() => {
    if (!isPreviewFrame()) return undefined;
    const onMessage = (event) => {
      if (event?.data?.type === 'INNOVA_WIDGET_PREVIEW') {
        const payload = event.data.payload;
        if (payload && (payload.targetPage === page || payload.targetPage === 'both')) {
          setPreviewWidget({ ...payload, _isLivePreview: true });
        } else {
          setPreviewWidget(null);
        }
      }
    };
    window.addEventListener('message', onMessage);
    window.parent?.postMessage({ type: 'INNOVA_PREVIEW_READY', page }, '*');
    return () => window.removeEventListener('message', onMessage);
  }, [page]);

  if (!previewWidget) return widgets;
  const filtered = widgets.filter((w) => w._id !== previewWidget._id);
  return [...filtered, previewWidget];
}

function WidgetItem({ widget, onDismiss, isFloating }) {
  const isVideo = widget.widgetType === 'video';
  const stickerSrc =
    widget.previewMediaUrl && !isVideo
      ? widget.previewMediaUrl
      : !isVideo && widget.stickerImage
        ? urlFor(widget.stickerImage).url()
        : '';
  const videoSrc = isVideo ? widget.previewMediaUrl || widget.videoUrl : '';
  if (!stickerSrc && !videoSrc) return null;

  const leftPct = typeof widget.posX === 'number' ? widget.posX : 82;
  const topPct = typeof widget.posY === 'number' ? widget.posY : 20;
  const widthPx = typeof widget.widthPx === 'number' ? widget.widthPx : 160;
  const rotation = typeof widget.rotation === 'number' ? widget.rotation : 0;

  // Scale width proportionally to 1440px desktop reference so relative screen placement stays consistent
  const responsiveWidth = `${(widthPx / 1440) * 100}vw`;

  const mediaNode = isVideo ? (
    <video
      src={videoSrc}
      autoPlay
      loop
      muted
      playsInline
      className="w-full h-auto rounded-2xl shadow-xl block object-cover border border-white/20"
    />
  ) : (
    <img
      src={stickerSrc}
      alt={widget.title || 'Promotional sticker'}
      loading="lazy"
      decoding="async"
      className="w-full h-auto object-contain block drop-shadow-[0_10px_25px_rgba(0,0,0,0.2)]"
    />
  );

  const link = !widget._isLivePreview ? (widget.linkUrl || '').trim() : '';
  const isExternal = link.startsWith('http://') || link.startsWith('https://');
  const wrappedMedia = link ? (
    isExternal ? (
      <a href={link} target="_blank" rel="noopener noreferrer" className="block pointer-events-auto">
        {mediaNode}
      </a>
    ) : (
      <Link to={link} className="block pointer-events-auto">
        {mediaNode}
      </Link>
    )
  ) : (
    mediaNode
  );

  return (
    <div
      className={`hidden lg:block ${isFloating ? 'fixed z-40' : 'absolute z-30'} group ${
        link ? 'pointer-events-auto' : 'pointer-events-none'
      } ${widget._isLivePreview ? 'ring-2 ring-dashed ring-[#E09F3E] rounded-xl p-0.5' : ''}`}
      style={{
        left: `${leftPct}%`,
        top: `${topPct}%`,
        width: responsiveWidth,
        transform: `rotate(${rotation}deg)`,
        transformOrigin: 'center center',
      }}
    >
      {!widget._isLivePreview && widget.dismissible !== false && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDismiss(widget._id);
          }}
          aria-label={`Dismiss ${widget.title || 'widget'}`}
          className="pointer-events-auto absolute -top-2 -right-2 z-10 w-6 h-6 rounded-full bg-black/75 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-black cursor-pointer"
        >
          <FaTimes className="w-3 h-3" />
        </button>
      )}
      {wrappedMedia}
    </div>
  );
}

export function PageWidgetLayer({ widgets = [], mode = 'floating', section }) {
  const [dismissedIds, setDismissedIds] = useState([]);

  // Report section bounding rect to Sanity preview iframe so section-mode dragging maps 1:1
  useEffect(() => {
    if (mode !== 'section' || !section || !isPreviewFrame()) return undefined;
    let markerEl = document.querySelector(`[data-widget-section="${section}"]`);
    const parentEl = markerEl?.parentElement;
    if (!parentEl) return undefined;

    const sendRect = () => {
      const r = parentEl.getBoundingClientRect();
      window.parent?.postMessage(
        {
          type: 'INNOVA_SECTION_RECT',
          section,
          rect: { left: r.left, top: r.top, width: r.width, height: r.height },
        },
        '*'
      );
    };

    sendRect();
    window.addEventListener('scroll', sendRect, { passive: true });
    window.addEventListener('resize', sendRect);
    const interval = setInterval(sendRect, 500);
    return () => {
      window.removeEventListener('scroll', sendRect);
      window.removeEventListener('resize', sendRect);
      clearInterval(interval);
    };
  }, [mode, section]);

  const visible = widgets.filter((w) => {
    if (dismissedIds.includes(w._id)) return false;
    const wMode = w.placementMode || 'floating';
    if (wMode !== mode) return false;
    if (mode === 'section') {
      return (w.targetSection || 'hero') === section;
    }
    return true;
  });

  const handleDismiss = (id) => {
    setDismissedIds((prev) => [...prev, id]);
  };

  const content = (
    <>
      {mode === 'section' && section && (
        <span data-widget-section={section} className="hidden" aria-hidden="true" />
      )}
      {visible.map((widget) => (
        <WidgetItem
          key={widget._id}
          widget={widget}
          isFloating={mode === 'floating'}
          onDismiss={handleDismiss}
        />
      ))}
    </>
  );

  if (mode === 'floating' && typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }

  return content;
}
