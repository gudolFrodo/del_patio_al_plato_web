import { useEffect, useRef, useState } from "react";
import { BookOpen, Play, X } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";
import { videoListo, videoPorIdioma } from "@/config/videos_idioma";
import { usePreferencias } from "@/hooks/use_preferencias";

export function EbookCover({
  title,
  subtitle,
  pilotVideo = false,
  href,
}: {
  title?: string;
  subtitle?: string;
  pilotVideo?: boolean;
  href?: string;
}) {
  const { idioma, t } = usePreferencias();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const fuente = videoPorIdioma("ebook_piloto", idioma);
  const coverTitle = title ?? t("Tu Primera Cosecha", "Your First Harvest");
  const coverSubtitle = subtitle ?? t("Una guía para empezar en casa", "A guide to start at home");
  const canPlay = videoListo(fuente);

  useEffect(() => {
    setOpen(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }, [idioma, fuente.src]);

  const playFromGesture = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    void video.play();
  };

  const closeVideo = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
    setOpen(false);
  };

  const openVideo = () => {
    setOpen(true);
    if (canPlay) playFromGesture();
  };

  const coverInner = (
    <>
      <div className="ebook-cover-head">
        <span className="ebook-cover-kicker">{t("Tu huerto, tu ritmo", "Your garden, your pace")}</span>
        <BookOpen className="ebook-cover-icon" size={22} strokeWidth={1.6} />
      </div>
      <div className="ebook-cover-copy">
        <p className="ebook-cover-title">{coverTitle}</p>
        <p className="ebook-cover-sub">{coverSubtitle}</p>
        {pilotVideo ? (
          <span className="ebook-cover-play">
            <Play size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
            {t("Ver video", "Watch video")}
          </span>
        ) : null}
      </div>
      <div className="ebook-cover-logo-wrap">
        <Imagotipo className="ebook-cover-logo" eager />
      </div>
    </>
  );

  const cover = pilotVideo ? (
    <div
      className="ebook-cover"
      role="button"
      tabIndex={0}
      aria-expanded={open}
      aria-label={t("Ver video de Tu Primera Cosecha", "Watch the Your First Harvest video")}
      onClick={() => {
        if (open) return;
        openVideo();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (!open) openVideo();
        }
      }}
    >
      {coverInner}
    </div>
  ) : href ? (
    <a className="ebook-cover ebook-cover-link" href={href} aria-label={t(`Conocer ${coverTitle}`, `Discover ${coverTitle}`)}>
      {coverInner}
    </a>
  ) : (
    <div className="ebook-cover">{coverInner}</div>
  );

  if (!pilotVideo) return cover;

  return (
    <div className={`ebook-pilot-stage${open ? " is-open" : ""}`}>
      {cover}
      <div className="ebook-pilot-player">
        {fuente.src ? (
          <video
            key={`${idioma}-${fuente.src}`}
            ref={(node) => {
              videoRef.current = node;
              if (node) node.muted = false;
            }}
            muted={false}
            playsInline
            preload="none"
            poster={fuente.poster ?? undefined}
            width={720}
            height={1280}
            controls
            loop={false}
            onEnded={() => {
              const video = videoRef.current;
              if (video) video.currentTime = 0;
            }}
          >
            <source src={fuente.src} type="video/mp4" />
          </video>
        ) : fuente.href ? (
          <a className="ebook-pilot-fallback" href={fuente.href} target="_blank" rel="noopener noreferrer">
            {fuente.poster ? <img src={fuente.poster} alt="" /> : null}
            <span>{t("Ver video", "Watch video")}</span>
          </a>
        ) : (
          <div className="ebook-pilot-fallback" role="status">
            {fuente.poster ? <img src={fuente.poster} alt="" /> : null}
            <span>{t("El video en inglés estará disponible pronto.", "The English video will be available soon.")}</span>
          </div>
        )}
        <button
          type="button"
          className="ebook-pilot-close"
          aria-label={t("Cerrar video", "Close video")}
          onClick={(event) => {
            event.stopPropagation();
            closeVideo();
          }}
        >
          <X size={18} strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}
