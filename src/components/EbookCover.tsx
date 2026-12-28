import { useEffect, useRef, useState } from "react";
import { BookOpen, Volume2, VolumeX, X } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";

const PILOT_VIDEO_SRC = "/videos/ad1_piloto_v7_fatima_mx.mp4";
const PILOT_POSTER_SRC = "/videos/ad1_piloto_v7_fatima_mx_poster.jpg";

function canHoverOpen() {
  return typeof window !== "undefined"
    && window.innerWidth > 760
    && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export function EbookCover({
  title = "Tu Primera Cosecha",
  subtitle = "Una guía para empezar en casa",
  pilotVideo = false,
}: {
  title?: string;
  subtitle?: string;
  pilotVideo?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [muted, setMuted] = useState(true);

  const playVideo = async (withSound: boolean) => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !withSound;
    setMuted(!withSound);
    try {
      await video.play();
    } catch {
      video.muted = true;
      setMuted(true);
      try { await video.play(); } catch { /* autoplay can still be blocked until a gesture */ }
    }
  };

  const closeVideo = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
      video.muted = true;
    }
    setMuted(true);
    setOpen(false);
  };

  const openVideo = (withSound: boolean) => {
    setOpen(true);
    window.requestAnimationFrame(() => {
      void playVideo(withSound);
      if (!canHoverOpen()) {
        videoRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  };

  useEffect(() => {
    if (!open) return;
    void playVideo(!canHoverOpen());
  }, [open]);

  const cover = (
    <div
      className="ebook-cover"
      role={pilotVideo ? "button" : undefined}
      tabIndex={pilotVideo ? 0 : undefined}
      aria-label={pilotVideo ? "Abrir el video de Fátima en la cocina" : undefined}
      onClick={() => {
        if (!pilotVideo || canHoverOpen()) return;
        openVideo(true);
      }}
      onKeyDown={(event) => {
        if (!pilotVideo) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openVideo(!canHoverOpen());
        }
      }}
    >
      <div className="ebook-cover-head">
        <span className="ebook-cover-kicker">Tu huerto, tu ritmo</span>
        <BookOpen className="ebook-cover-icon" size={22} strokeWidth={1.6} />
      </div>
      <div className="ebook-cover-copy">
        <p className="ebook-cover-title">{title}</p>
        <p className="ebook-cover-sub">{subtitle}</p>
      </div>
      <div className="ebook-cover-logo-wrap">
        <Imagotipo className="ebook-cover-logo" eager />
      </div>
    </div>
  );

  if (!pilotVideo) return cover;

  return (
    <div
      className={`ebook-pilot-stage${open ? " is-open" : ""}`}
      onMouseEnter={() => { if (canHoverOpen()) openVideo(false); }}
      onMouseLeave={() => { if (canHoverOpen()) closeVideo(); }}
    >
      {cover}
      <div className="ebook-pilot-player">
        <video
          ref={videoRef}
          muted={muted}
          playsInline
          preload="metadata"
          poster={PILOT_POSTER_SRC}
          width={1080}
          height={1920}
          controls={!muted || !canHoverOpen()}
          loop
        >
          <source src={PILOT_VIDEO_SRC} type="video/mp4" />
        </video>
        <button
          type="button"
          className="ebook-pilot-unmute"
          onClick={(event) => {
            event.stopPropagation();
            const video = videoRef.current;
            if (!video) return;
            const nextMuted = !video.muted;
            video.muted = nextMuted;
            setMuted(nextMuted);
            if (video.paused) void video.play();
          }}
        >
          {muted ? <VolumeX size={16} strokeWidth={2.2} /> : <Volume2 size={16} strokeWidth={2.2} />}
          {muted ? "Activar sonido" : "Silenciar"}
        </button>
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
