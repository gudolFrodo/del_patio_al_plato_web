import { useEffect, useState } from "react";

const INTRO_VISIBLE_MS = 2800;
const WORDMARK_HIDDEN_MS = 12000;
const WORDMARK_PEEK_MS = 3000;

export function usePageChrome() {
  const [compact, setCompact] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    let cancelled = false;

    const schedule = (fn: () => void, ms: number) => {
      timer = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const startPeekLoop = () => {
      if (reduceMotion.matches) return;
      schedule(() => {
        setIntroVisible(true);
        schedule(() => {
          setIntroVisible(false);
          startPeekLoop();
        }, WORDMARK_PEEK_MS);
      }, WORDMARK_HIDDEN_MS);
    };

    schedule(() => {
      setIntroVisible(false);
      startPeekLoop();
    }, INTRO_VISIBLE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) { items.forEach(el => el.classList.add("is-visible")); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-privacy], a[href='#aviso-de-privacidad']");
      if (a) { e.preventDefault(); setPrivacyOpen(true); }
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === "#aviso-de-privacidad") setPrivacyOpen(true);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible };
}
