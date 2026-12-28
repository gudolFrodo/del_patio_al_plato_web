import { useEffect, useState } from "react";

const WORDMARK_VISIBLE_MS = 4000;
const WORDMARK_HIDDEN_MS = 20000;

export function usePageChrome() {
  const [compact, setCompact] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);

  useEffect(() => {
    let timer = 0;
    let cancelled = false;

    const schedule = (fn: () => void, ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (!cancelled) fn();
      }, ms);
    };

    const hideWordmark = () => {
      setIntroVisible(false);
      schedule(() => {
        setIntroVisible(true);
        schedule(hideWordmark, WORDMARK_VISIBLE_MS);
      }, WORDMARK_HIDDEN_MS);
    };

    setIntroVisible(true);
    schedule(hideWordmark, WORDMARK_VISIBLE_MS);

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

  useEffect(() => {
    const alignWaitlistLanding = () => {
      if (window.location.hash !== "#acceso-fundador") return;
      const landing = document.querySelector<HTMLElement>(".acceso-landing");
      const header = document.querySelector<HTMLElement>(".site-header");
      const banner = landing?.querySelector<HTMLElement>(".manifesto-strip");
      if (!landing || !header || !banner) return;
      const delta = banner.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
      if (Math.abs(delta) > 0.5) window.scrollBy(0, delta);
    };

    let settleTimer = 0;
    const scheduleAlign = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(alignWaitlistLanding, 90);
    };

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[href='#acceso-fundador']");
      if (!link) return;
      window.setTimeout(alignWaitlistLanding, 480);
      window.setTimeout(alignWaitlistLanding, 820);
    };

    document.addEventListener("click", onClick);
    window.addEventListener("scrollend", scheduleAlign);
    window.addEventListener("hashchange", scheduleAlign);
    if (window.location.hash === "#acceso-fundador") scheduleAlign();

    return () => {
      window.clearTimeout(settleTimer);
      document.removeEventListener("click", onClick);
      window.removeEventListener("scrollend", scheduleAlign);
      window.removeEventListener("hashchange", scheduleAlign);
    };
  }, []);

  return { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible };
}
