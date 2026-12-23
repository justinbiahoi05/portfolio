"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { ProjectPhoto } from "@/lib/content/gallery";
import type { Locale } from "@/lib/i18n/locales";

export function ProjectGallery({ photos, locale, wide, storeUrl }: {
  photos: ProjectPhoto[]; locale: Locale; wide: boolean; storeUrl?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const vi = locale === "vi";
  const step = (delta: number) => setIndex((i) => (i + delta + photos.length) % photos.length);
  const current = photos[index];
  return (
    <section className="case-gallery" aria-labelledby="gallery-title">
      <h2 id="gallery-title" className="section-label">{vi ? "Hình ảnh dự án" : "Project gallery"}</h2>
      {storeUrl ? (
        <p>
          {vi ? "Ảnh phát hành từ " : "Screenshots from the "}
          <a className="text-link" href={storeUrl} target="_blank" rel="noreferrer">
            {vi ? "trang VNC Viewer trên Google Play" : "VNC Viewer listing on Google Play"}
          </a>.
        </p>
      ) : <p>{vi ? "Một số ảnh dùng dữ liệu mẫu. Chọn ảnh để xem lớn." : "Some screens use sample data. Select an image to enlarge it."}</p>}
      <div className={wide ? "gallery-grid gallery-wide" : "gallery-grid"}>
        {photos.map(({ src, label }, i) => (
          <button type="button" key={src} aria-haspopup="dialog" onClick={() => {
            setIndex(i);
            dialog.current?.showModal();
          }}>
            <span><Image src={src} alt="" fill sizes={wide ? "(max-width: 700px) 85vw, 340px" : "(max-width: 700px) 42vw, 215px"} /></span>
            {label}
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={current.label} className="photo-dialog"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}>
        <div className="photo-toolbar">
          <span aria-live="polite">{index + 1} / {photos.length} · {current.label}</span>
          <button type="button" aria-label={vi ? "Ảnh trước" : "Previous image"} onClick={() => step(-1)}>←</button>
          <button type="button" aria-label={vi ? "Ảnh sau" : "Next image"} onClick={() => step(1)}>→</button>
          <button type="button" aria-label={vi ? "Đóng" : "Close"} onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="photo-full"><Image key={current.src} src={current.src} alt={current.label} fill unoptimized /></div>
      </dialog>
    </section>
  );
}
