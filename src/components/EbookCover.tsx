import { BookOpen } from "lucide-react";
import { Imagotipo } from "@/components/BrandMarks";

export function EbookCover({
  title = "Tu primer brote",
  subtitle = "Una guía para empezar en casa",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div className="ebook-cover">
      <span className="ebook-cover-kicker">Ebook · Tu huerto a tu ritmo</span>
      <p className="ebook-cover-title">{title}</p>
      <p className="ebook-cover-sub">{subtitle}</p>
      <div className="ebook-cover-logo-wrap">
        <Imagotipo className="ebook-cover-logo" />
      </div>
      <span className="ebook-cover-foot">DEL PATIO AL PLATO</span>
      <BookOpen className="ebook-cover-icon" size={22} strokeWidth={1.6} />
    </div>
  );
}
