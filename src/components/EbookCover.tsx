import { BookOpen } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";

export function EbookCover({
  title = "Tu Primera Cosecha",
  subtitle = "Una guía para empezar en casa",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="ebook-cover">
      <div className="ebook-cover-head">
        <span className="ebook-cover-kicker">Tu huerto, tu ritmo</span>
        <BookOpen className="ebook-cover-icon" size={22} strokeWidth={1.6} />
      </div>
      <div className="ebook-cover-copy">
        <p className="ebook-cover-title">{title}</p>
        <p className="ebook-cover-sub">{subtitle}</p>
      </div>
      <div className="ebook-cover-logo-wrap">
        <Imagotipo className="ebook-cover-logo" />
      </div>
    </div>
  );
}
