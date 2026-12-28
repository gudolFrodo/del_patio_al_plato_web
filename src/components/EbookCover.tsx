import { useRef, useState } from "react";
import { BookOpen, Play, X } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";

const PILOT_VIDEO_SRC = "/videos/ad1_piloto_v7_fatima_mx.mp4?v=20261228b";
const PILOT_POSTER_SRC = "/videos/ad1_piloto_v7_fatima_mx_poster.jpg";

export function EbookCover({
  title = "Tu Primera Cosecha",
  subtitle = "Una guía para empezar en casa",
  pilotVideo = false,
  href,
}: {
  title?: string;
  subtitle?: string;
  pilotVideo?: boolean;
  href?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);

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
    playFromGesture();
  };

  const coverInner = (
    <>
      <div className="ebook-cover-head">
        <span className="ebook-cover-kicker">Tu huerto, tu ritmo</span>
        <BookOpen className="ebook-cover-icon" size={22} strokeWidth={1.6} />
      </div>
      <div className="ebook-cover-copy">
        <p className="ebook-cover-title">{title}</p>
        <p className="ebook-cover-sub">{subtitle}</p>
        {pilotVideo ? (
          <span className="ebook-cover-play">
            <Play size={13} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
            Ver video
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
      aria-label="Ver video de Tu Primera Cosecha"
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
    <a className="ebook-cover ebook-cover-link" href={href} aria-label={`Conocer ${title}`}>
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
        <video
          ref={(node) => {
            videoRef.current = node;
            if (node) node.muted = false;
          }}
          muted={false}
          playsInline
          preload="none"
          poster={PILOT_POSTER_SRC}
          width={720}
          height={1280}
          controls
          loop={false}
          onEnded={() => {
            const video = videoRef.current;
            if (video) video.currentTime = 0;
          }}
        >
          <source src={PILOT_VIDEO_SRC} type="video/mp4" />
        </video>
        <button
          type="button"
          className="ebook-pilot-close"
          aria-label="Cerrar video"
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
