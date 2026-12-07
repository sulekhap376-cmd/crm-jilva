import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { CloseIcon } from '../Icons';
import './VideoModal.css';

const withAutoplay = (url) => `${url}${url.includes('?') ? '&' : '?'}autoplay=1&rel=0`;

function VideoModal({ open, videoUrl, onClose, title = 'Video' }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const lastFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      lastFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="video-modal" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="video-modal__box" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          className="video-modal__close"
          aria-label="Close video"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        {videoUrl ? (
          <iframe
            className="video-modal__frame"
            src={withAutoplay(videoUrl)}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <p className="video-modal__empty">Video coming soon.</p>
        )}
      </div>
    </div>,
    document.body
  );
}

export default VideoModal;
