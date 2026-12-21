import React, { useEffect, useState } from 'react';
import { useClient } from 'sanity';

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return '0 KB';
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function StickerSizeInput(props) {
  return <FileSizeHintInput {...props} maxMb={2} label="Stickers (PNG / WebP / GIF / SVG)" />;
}

export function VideoSizeInput(props) {
  return <FileSizeHintInput {...props} maxMb={10} label="Video Widgets (MP4 / WebM)" />;
}

function FileSizeHintInput({ maxMb, label, ...props }) {
  const client = useClient({ apiVersion: '2024-01-01' });
  const assetRef = props?.value?.asset?._ref;
  const [fileSize, setFileSize] = useState(null);

  useEffect(() => {
    let cancelled = false;
    if (!assetRef) {
      setFileSize(null);
      return undefined;
    }
    client
      .fetch('*[_id == $id][0].size', { id: assetRef })
      .then((size) => {
        if (!cancelled) setFileSize(typeof size === 'number' ? size : null);
      })
      .catch(() => {
        if (!cancelled) setFileSize(null);
      });
    return () => {
      cancelled = true;
    };
  }, [assetRef, client]);

  const maxBytes = maxMb * 1024 * 1024;
  const isOverLimit = fileSize != null && fileSize > maxBytes;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 8,
          padding: '8px 12px',
          borderRadius: 8,
          fontSize: 12,
          fontWeight: 600,
          backgroundColor: isOverLimit ? '#FEF2F2' : '#F8FAFC',
          border: `1px solid ${isOverLimit ? '#FECACA' : '#E2E8F0'}`,
          color: isOverLimit ? '#B91C1C' : '#334155',
        }}
      >
        <span>
          {label} — Recommended limit: <strong>{maxMb} MB max</strong>
        </span>
        {fileSize != null && (
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 999,
              backgroundColor: isOverLimit ? '#FEE2E2' : '#DCFCE7',
              color: isOverLimit ? '#991B1B' : '#166534',
            }}
          >
            Uploaded: {formatBytes(fileSize)} {isOverLimit ? '(Over limit — compress for fast loading)' : '(OK)'}
          </span>
        )}
      </div>
      {props.renderDefault(props)}
    </div>
  );
}
