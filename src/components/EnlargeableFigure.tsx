"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

type Props = {
  src: string;
  width: number;
  height: number;
  /** Accessible description of the image itself. */
  alt: string;
  /** Short label used for the enlarge control and the full-size view, e.g. "Figure 5". */
  label: string;
  caption: ReactNode;
  readingNote?: ReactNode;
  credit: ReactNode;
};

/**
 * A figure whose image opens in a full-screen <dialog> for close reading.
 * Without JavaScript the image link simply opens the original file.
 */
export default function EnlargeableFigure({
  src,
  width,
  height,
  alt,
  label,
  caption,
  readingNote,
  credit,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLAnchorElement>(null);
  const [zoom, setZoom] = useState<"fit" | "actual">("fit");
  const titleId = useId();
  const captionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => openerRef.current?.focus();
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const open = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || typeof dialog.showModal !== "function") return;
    event.preventDefault();
    // Small screens start at full resolution so the panel labels are legible.
    setZoom(window.matchMedia("(max-width: 48rem)").matches ? "actual" : "fit");
    dialog.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <figure className="figure breakout" aria-describedby={captionId}>
      <a
        ref={openerRef}
        href={src}
        onClick={open}
        className="figure-open figure-frame"
        aria-label={`Enlarge ${label}: ${alt}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={width} height={height} alt="" decoding="async" />
        <span className="figure-hint" aria-hidden="true">
          Enlarge
        </span>
      </a>
      <figcaption id={captionId}>
        {caption}
        {readingNote ? <span className="reading-note">{readingNote}</span> : null}
        <span className="credit">{credit}</span>
      </figcaption>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="lightbox-bar">
          <p id={titleId} className="lightbox-title">
            {label}, full size
          </p>
          <div className="lightbox-controls">
            <button type="button" onClick={close}>
              Close
            </button>
            <button
              type="button"
              aria-pressed={zoom === "actual"}
              onClick={() => setZoom(zoom === "fit" ? "actual" : "fit")}
            >
              {zoom === "fit" ? "Actual size" : "Fit to screen"}
            </button>
          </div>
        </div>
        <div
          className="lightbox-body"
          data-zoom={zoom}
          tabIndex={0}
          role="region"
          aria-label={`${label}; scroll to pan`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} width={width} height={height} alt={alt} />
        </div>
      </dialog>
    </figure>
  );
}
