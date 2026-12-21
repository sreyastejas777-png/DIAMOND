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
          posX,
          posY,
          pageY,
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
    const sendScroll = () => {
      window.parent?.postMessage(
        {
          type: 'INNOVA_SCROLL_STATE',
          scrollY: window.scrollY || window.pageYOffset || 0,
          clientWidth: document.documentElement.clientWidth || window.innerWidth,
        },
        '*'
      );
    };

    const onMessage = (event) => {
      if (event?.data?.type === 'INNOVA_WIDGET_PREVIEW') {
        const payload = event.data.payload;
        if (payload && (payload.targetPage === page || payload.targetPage === 'both')) {
          setPreviewWidget({ ...payload, _isLivePreview: true });
        } else {
          setPreviewWidget(null);
        }
      } else if (event?.data?.type === 'INNOVA_PING') {
        window.parent?.postMessage(
          {
            type: 'INNOVA_PREVIEW_READY',
            page,
            clientWidth: document.documentElement.clientWidth || window.innerWidth,
          },
          '*'
        );
        sendScroll();
      }
    };
    window.addEventListener('message', onMessage);
    window.parent?.postMessage(
      {
        type: 'INNOVA_PREVIEW_READY',
        page,
        clientWidth: document.documentElement.clientWidth || window.innerWidth,
      },
      '*'
    );
    sendScroll();
    window.addEventListener('scroll', sendScroll, { passive: true });
    return () => {
      window.removeEventListener('message', onMessage);
      window.removeEventListener('scroll', sendScroll);
    };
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
  const topVal = isFloating
    ? `${typeof widget.posY === 'number' ? widget.posY : 20}%`
    : `${typeof widget.pageY === 'number' ? widget.pageY : 220}px`;
  const widthPx = typeof widget.widthPx === 'number' ? widget.widthPx : 160;
  const rotation = typeof widget.rotation === 'number' ? widget.rotation : 0;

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
        top: topVal,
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

export function PageWidgetLayer({ widgets = [] }) {
  const [dismissedIds, setDismissedIds] = useState([]);

  const visible = widgets.filter((w) => !dismissedIds.includes(w._id));
  if (visible.length === 0) return null;

  const handleDismiss = (id) => {
    setDismissedIds((prev) => [...prev, id]);
  };

  const content = (
    <>
      {visible.map((widget) => (
        <WidgetItem
          key={widget._id}
          widget={widget}
          isFloating={widget.placementMode === 'floating'}
          onDismiss={handleDismiss}
        />
      ))}
    </>
  );

  if (typeof document !== 'undefined') {
    return createPortal(content, document.body);
  }

  return content;
}
