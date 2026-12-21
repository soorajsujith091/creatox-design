"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export type LifePhotoPreview = { src: string; title: string };

export function LifePhotoLightbox({ photo, onClose }: { photo: LifePhotoPreview | null; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (photo && !element.open) element.showModal();
    if (!photo && element.open) element.close();
  }, [photo]);

  return (
    <dialog ref={dialog} className="life-photo-lightbox" aria-label="Full-size photo" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      {photo && (
        <div className="life-photo-lightbox-content">
          <button type="button" className="life-photo-lightbox-close" aria-label="Close photo" onClick={() => dialog.current?.close()} autoFocus><X size={24} aria-hidden="true" /></button>
          {/* The full-resolution image may come from the CMS or the local media library. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo.src} alt={photo.title} />
          <p>{photo.title}</p>
        </div>
      )}
    </dialog>
  );
}
