import { useEffect } from "react";
import { ArrowRight, Sprout, ShoppingBag, Droplets, Check, Plus, Minus } from "lucide-react";
import { homeCourseChecks, homeCourseIncludes, homeDeliverables, homeFaqs, homeFooter, homeNav, homePillars, homeSteps } from "@/copy/inicio";
import { usePreferencias } from "@/hooks/use_preferencias";
import { COURSE_URL } from "@/lib/course-link";
import { BESTIA_PATH, EBOOK_PATH, STORE_PATH, isBestiaPath, isContactoPath, isCourseCheckoutPath, isCoursePath, isEbookPath, isGuideCheckoutPath, isLegacyEbookPath, isStorePath, isTerminosPath } from "@/lib/routes";
import { kitHref } from "@/lib/store";
import { kitsPorIdioma } from "@/lib/tienda_idioma";
import { EbookCover } from "@/components/EbookCover";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { HarvestRotator } from "@/components/HarvestRotator";
import { HeroLeaf, Imagotipo } from "@/components/BrandMarks";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WaitlistForm } from "@/components/WaitlistForm";
import { usePageChrome } from "@/hooks/usePageChrome";
import CheckoutPage from "@/pages/CheckoutPage";
import ContactoPage from "@/pages/ContactoPage";
import CoursePage from "@/pages/CoursePage";
import EbookPage from "@/pages/EbookPage";
import LaBestiaPage from "@/pages/LaBestiaPage";
import StorePage from "@/pages/StorePage";
import TerminosPage from "@/pages/TerminosPage";

const KIT_ICONS = [Sprout, ShoppingBag, Droplets] as const;

function Photo({ name, alt, className = "", eager = false, width, height }: { name: string; alt: string; className?: string; eager?: boolean; width: number; height: number }) {
  return (
    <picture className={className}>
      <source srcSet={`/fotos/${name}.webp`} type="image/webp" />
      <img src={`/fotos/${name}.jpg`} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : "auto"} />
    </picture>
  );
}

function HomePage() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const courseHref = COURSE_URL.trim() || "/mi_primer_huerto";

  useEffect(() => {
    document.title = t(
      "Del Patio al Plato · Huertos Urbanos & Momentos Verdes",
      "Del Patio al Plato · Urban Gardens & Green Moments",
    );
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      t(
        "Tu comida puede empezar mucho más cerca de ti. Cultiva en casa una parte de lo que comes, aunque tengas poco espacio.",
        "Your food can begin much closer to you. Grow at home a share of what you eat, even if you have little space.",
      ),
    );
  }, [idioma, t]);
  const pillars = homePillars(idioma);
  const steps = homeSteps(idioma);
  const courseChecks = homeCourseChecks(idioma);
  const courseIncludes = homeCourseIncludes(idioma);
  const deliverables = homeDeliverables(idioma);
  const faqs = homeFaqs(idioma);
  const kits = kitsPorIdioma(idioma).map((kit, i) => ({
    icon: KIT_ICONS[i],
    level: `${kit.level} · ${kit.space}`,
    title: kit.space,
    text: kit.blurb,
    href: kitHref(kit.anchor),
  }));

  return <>
    <a className="skip-link" href="#contenido">{t("Saltar al contenido", "Skip to content")}</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="#inicio"
      links={homeNav(idioma)}
    />

    <main id="contenido">
      <section className="hero wrap hero-enter" id="inicio">
        <div className="hero-copy">
          <h1 className="hero-title hero-brand-line"><span className="hero-brand">Del Patio al Plato</span><span className="hero-brand-sep" aria-hidden="true"> · </span><span className="hero-huertos">{t("Huertos Urbanos", "Urban Gardens")}</span></h1>
          <p className="hero-eyebrow"><span className="hero-eyebrow-dash" aria-hidden="true" /><span><em>{t("Pequeños Espacios,", "Small Spaces,")}</em> <strong>{t("Grandes Sabores", "Big Flavors")}</strong></span><HeroLeaf /></p>
          <p className="hero-lead">{t("Tu comida puede empezar mucho más cerca de ti.", "Your food can begin much closer to you.")}</p>
          <p className="hero-description">{t(<>Cultiva en casa <strong>una parte de lo que comes</strong>, aunque tengas <strong>poco espacio</strong>. En un <strong>balcón, patio, azotea</strong> o la ventana de tu cocina — paso a paso, en <strong>videos cortos y animados</strong>.</>, <>Grow at home <strong>a share of what you eat</strong>, even if you have <strong>little space</strong>. On a <strong>balcony, patio, rooftop</strong>, or your kitchen window — step by step, in <strong>short animated videos</strong>.</>)}</p>
          <div className="hero-actions">
            <a className="button hero-primary" href="#curso">{t("Ir al curso", "Go to the course")} <ArrowRight size={18} /></a>
            <a className="button secondary-button" href="#acceso-fundador">DelPatieros</a>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-arch">
            <span className="arch-line" /><span className="art-sun" />
            <div className="hero-logo-panel"><Imagotipo className="hero-logo" eager /><span className="logo-caption"><span className="cap-full">{t("HUERTOS URBANOS", "URBAN GARDENS")} <span className="logo-amp">&amp;</span> {t("MOMENTOS VERDES", "GREEN MOMENTS")}</span><span className="cap-tight">{t("HUERTOS URBANOS", "URBAN GARDENS")}</span></span></div>
          </div>
        </div>
      </section>

      <div className="acceso-landing" id="acceso-fundador">
        <div className="manifesto-strip"><span>{t("Menos distancia entre un huerto y tu plato.", "Less distance between a garden and your plate.")}</span><span className="strip-dot">✦</span><span>{t("La vida se cultiva.", "Life is cultivated.")}</span><span className="strip-dot">✦</span><span>{t("Más vida en lo cotidiano.", "More life in the everyday.")}</span></div>

        <section className="waitlist-section">
          <div className="wrap">
            <div className="waitlist-intro reveal">
              <h2 className="waitlist-heading">DelPatieros</h2>
            </div>
            <div className="waitlist-grid">
              <div className="waitlist-copy reveal">
                <p className="eyebrow">{t("Crezcamos juntos", "Let’s grow together")}</p>
                <p>{t(<>Estamos echando raíces con el curso y <strong>Soluciones DPaP</strong>. Súmate a nuestra comunidad de <strong>DelPatieros</strong> y te avisamos en cuanto todo esté listo para ti.</>, <>We are putting down roots with the course and <strong>Soluciones DPaP</strong>. Join our community of <strong>DelPatieros</strong> and we will write when everything is ready for you.</>)}</p>
                <ul className="waitlist-points"><li><i /><span><strong>{t("A tu ritmo.", "At your pace.")}</strong> {t("En tu espacio.", "In your space.")}</span></li><li><i /><span>{t("Con la naturaleza de tu lado.", "With nature on your side.")}</span></li></ul>
              </div>
              <div className="form-panel reveal">
                <WaitlistForm
                  heading={t("Acompáñanos desde el inicio", "Join us from the start")}
                  subtitle={t("Te escribimos solo cuando abramos puertas y cuando llegue Soluciones DPaP.", "We write only when we open the doors and when Soluciones DPaP arrives.")}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="ebook-section wrap" id="ebook">
        <div className="ebook-panel reveal">
          <div className="ebook-copy">
            <p className="eyebrow ebook-series-line">{t("Ebook · Tu huerto, tu ritmo", "Ebook · Your garden, your pace")}</p>
            <h2>{t("Tu Primera Cosecha", "Your First Harvest")}</h2>
            <p className="ebook-lead">{t(<>Una guía digital para quien quiere empezar a leer con calma y cultivar en casa <strong>una parte de lo que comes</strong>.</>, <>A digital guide for anyone who wants to start reading calmly and grow at home <strong>a share of what you eat</strong>.</>)}</p>
            <p className="ebook-description">{t(<>Si prefieres avanzar a tu propio ritmo, esta guía práctica te acompaña <strong>paso a paso</strong>: germinados en frasco, microgreens y el cuidado sencillo de lo que siembras, aunque tengas poco espacio. En un balcón, un patio, una azotea o la ventana de tu cocina.</>, <>If you prefer to move at your own pace, this practical guide walks with you <strong>step by step</strong>: jar sprouts, microgreens, and simple care for what you sow, even if you have little space. On a balcony, a patio, a rooftop, or your kitchen window.</>)}</p>
            <ul className="ebook-points">
              <li><i aria-hidden="true" /> {t("Paso a paso, con ilustraciones claras", "Step by step, with clear illustrations")}</li>
              <li><i aria-hidden="true" /> {t("Primero la opción casera: frasco, charola o maceta", "First the home option: jar, tray, or pot")}</li>
              <li><i aria-hidden="true" /> {t("Tiempos reales de cada cultivo", "Real timing for each crop")}</li>
            </ul>
            <a className="button ebook-button" href={EBOOK_PATH}>{t("Conocer la guía", "Discover the guide")} <ArrowRight size={18} /></a>
          </div>
          <EbookCover href={EBOOK_PATH} />
        </div>
      </section>

      <section id="historia" className="story-section section-space">
        <div className="wrap">
          <div className="story-heading reveal">
            <div className="story-copy">
              <p className="eyebrow story-eyebrow">{t("Nuestra historia", "Our story")}</p>
              <h2>{t("Todo empezó con una maceta en casa.", "It all started with a pot at home.")}</h2>
              <div className="story-intro">
                <p className="story-lead"><strong>{t("Todo empezó con una maceta, un poco de tierra y la sorpresa de cortar algo que tú mismo viste crecer.", "It all started with a pot, a little soil, and the surprise of cutting something you watched grow.")}</strong></p>
                <p>{t(<>En <strong>Del Patio al Plato</strong> descubrimos que no hace falta un rancho ni un jardín enorme para cambiar cómo vives tu comida. Basta un <strong>rincón con luz</strong>, una semilla y unos minutos al día para bajar el ritmo, meter las manos a la tierra y volver a sentir <strong>orgullo de lo que llega a tu mesa</strong>.</>, <>At <strong>Del Patio al Plato</strong> we discovered that you do not need a ranch or a huge garden to change how you live with food. A <strong>corner with light</strong>, a seed, and a few minutes a day are enough to slow down, put your hands in the soil, and feel <strong>pride in what reaches your table</strong>.</>)}</p>
                <p>{t(<>Pasamos por lo mismo que casi todos al empezar: consejos hechos para otros climas, plantas que se secan sin explicación y la idea de que cultivar en casa es solo para expertos. Por eso reunimos años de <strong>prueba, error y cosechas reales</strong> para volverlo algo claro, alcanzable y disfrutable desde el primer brote.</>, <>We went through what almost everyone meets at the start: advice made for other climates, plants that dry out without explanation, and the idea that growing at home is only for experts. So we gathered years of <strong>trial, error, and real harvests</strong> to make it clear, reachable, and enjoyable from the first sprout.</>)}</p>
                <p>{t(<>No se trata de producirlo todo ni de hacerlo perfecto. Se trata de <strong>sembrar algo tuyo</strong>, saborear la diferencia de lo recién cortado y llevar, a tu ritmo, un pedacito de vida <strong>del patio al plato</strong>. Así, con calma, vamos tejiendo nuestra comunidad de <strong>DelPatieros</strong>: quienes cultivan en casa, se acompañan y celebran cada cosecha.</>, <>The aim is to <strong>sow something of your own</strong>, taste the difference of what was just cut, and bring, at your pace, a little piece of life <strong>from the patio to the plate</strong>. That is how, calmly, we weave our community of <strong>DelPatieros</strong>: people who grow at home, accompany one another, and celebrate each harvest.</>)}</p>
              </div>
            </div>
            <Photo className="story-photo" name="foto_real_chiles_colores" alt={t("Chiles de colores rojo, amarillo y verde creciendo en un cajón de cultivo", "Red, yellow, and green chilies growing in a wooden box")} width={438} height={554} />
          </div>
          <p className="pillars-badge">{t("Los 5 pilares de Del Patio al Plato", "The 5 pillars of Del Patio al Plato")}</p>
          <div className="pillars">{pillars.map(({ icon: Icon, title, text }, i) => <article className="pillar reveal" style={{ transitionDelay: `${i * 70}ms` }} key={title}><div className="pillar-top"><span className="pillar-icon"><Icon size={24} strokeWidth={1.5} /></span><span className="pillar-num">0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></article>)}</div>
          <p className="story-closing">{t("Una semilla pequeña. Una manera distinta de vivir.", "A small seed. A different way of living.")} <Sprout size={22} strokeWidth={1.3} /></p>
          <p className="story-more">
            <a href={BESTIA_PATH}>{t("Conocer más", "Learn more")} <ArrowRight size={16} /></a>
          </p>
        </div>
      </section>

      <section className="method-section wrap" id="como-funciona">
        <div className="method-panel reveal">
          <p className="method-support">{t("Cultiva tus propios alimentos en espacios pequeños.", "Grow your own food in small spaces.")}</p>
          <p className="method-seed">{t(<>Tu próximo comienzo puede ser <em>una semilla.</em></>, <>Your next beginning can be <em>a seed.</em></>)}</p>
          <div className="method-head">
            <div className="method-head-copy">
              <p className="eyebrow">{t("Cómo funciona", "How it works")}</p>
              <h2>{t("Así funciona el método:", "This is how the method works:")} <span className="method-steps-inline">{t("Cuatro pasos sencillos", "Four simple steps")}</span></h2>
              <p className="method-quote">{t("Un camino ordenado para acompañarte desde tu primera semilla hasta tu primera cosecha.", "An ordered path to accompany you from your first seed to your first harvest.")}</p>
            </div>
            <figure className="method-progression"><Photo name="foto_real_maduracion_jitomates" alt={t("Evolución real de maduración de jitomates cosechados en casa: de verde a rojo maduro", "Real ripening of tomatoes grown at home: from green to ripe red")} width={547} height={302} /></figure>
          </div>
          <ol className="steps">{steps.map((s, i) => <li key={s.title}><span className="step-num">{i + 1}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol>
          <HarvestRotator />
        </div>
      </section>

      <section className="course-section wrap" id="curso">
        <div className="course-panel reveal">
          <div className="course-copy">
            <p className="eyebrow">{t("El curso · Aprender haciendo", "The course · Learning by doing")}</p>
            <h2>{t("Curso «Del Patio al Plato»:", "Course “Del Patio al Plato”:")}<br /><em>{t("paso a paso y en animación", "step by step and in animation")}</em></h2>
            <p className="course-lead">{t(<>Un curso <strong>100% animado</strong>, visual y paso a paso desde cero, para cultivar <strong>sin miedo</strong> y aunque tengas poco espacio. <strong>Videos cortos</strong>, para avanzar <strong>a tu ritmo</strong>.</>, <>A <strong>100% animated</strong> course, visual and step by step from zero, to grow <strong>without fear</strong> even if you have little space. <strong>Short videos</strong>, to move <strong>at your pace</strong>.</>)}</p>
            <ul className="course-checks">{courseChecks.map((c, i) => <li key={i}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{c}</span></li>)}</ul>
            <p className="course-path">{t("Un camino ordenado para acompañarte desde tu primera semilla hasta tu primera cosecha.", "An ordered path to accompany you from your first seed to your first harvest.")}</p>
            <p className="includes-label">{t("Lo que incluye", "What it includes")}</p>
            <ul className="course-includes">{courseIncludes.map((c, i) => <li key={i}>{c}</li>)}</ul>
          </div>
          <div className="course-cta">
            <p className="course-kicker">{t("Acceso al curso", "Course access")}</p>
            <p className="course-title">{t("Empieza hoy", "Start today")}</p>
            <p className="course-sub">{t("A tu ritmo. En tu espacio.", "At your pace. In your space.")}</p>
            <p className="diff-label">{t("Lo que te llevas", "What you take with you")}</p>
            <ul className="deliverables">{deliverables.map(d => <li key={d}><span className="check-dot orange"><Check size={12} strokeWidth={3} /></span>{d}</li>)}</ul>
            <a className="button primary-button course-link" href={courseHref}>{t("Ir al curso", "Go to the course")} <ArrowRight size={18} /></a>
            <p className="course-dest">{t("Únete a los DelPatieros. Te avisamos en cuanto esté listo para ti.", "Join the DelPatieros. We will write when it is ready for you.")}</p>
            <a className="course-founder" href="#acceso-fundador">DelPatieros <ArrowRight size={14} /></a>
          </div>
        </div>
      </section>

      <section className="faq-section section-space wrap" id="preguntas">
        <div className="faq-grid">
          <div className="faq-head reveal"><p className="eyebrow">{t("Preguntas frecuentes", "Frequently asked questions")}</p><h2>{t(<>Resolvemos tus<br />dudas, <em>paso a paso</em></>, <>We answer your<br />questions, <em>step by step</em></>)}</h2></div>
          <div className="faq-list">{faqs.map((f, i) => <details className="faq reveal" key={f.q} open={i === 0}><summary><span>{f.q}</span><span className="faq-icon" aria-hidden="true"><Plus className="ico-plus" size={16} /><Minus className="ico-minus" size={16} /></span></summary><div className="faq-body"><p>{f.a}</p>{f.safety ? <p className="faq-safety"><strong>{t("Nota de seguridad:", "Safety note:")}</strong> {t("antes de comer germinados crudos, lávalos y enjuágalos con agua limpia; usa siempre semillas para germinar y agua potable, y consúmelos frescos.", "before eating raw sprouts, wash and rinse them with clean water; always use seeds meant for sprouting and drinking water, and eat them fresh.")}</p> : null}</div></details>)}</div>
        </div>
      </section>

      <section className="store-section section-space wrap" id="soluciones">
        <div className="store-head reveal">
          <div>
            <p className="eyebrow">Soluciones DPaP</p>
            <h2>Soluciones DPaP</h2>
            <p className="section-description">{t(<>Primero aprendes a hacerlo <strong>con lo que ya tienes en casa</strong>: un frasco, una charola, una maceta. Y cuando quieras <strong>ahorrarte vueltas</strong>, <span className="brand-name">Del Patio al Plato</span> te soluciona lo esencial para cada etapa.</>, <>First you learn to do it <strong>with what you already have at home</strong>: a jar, a tray, a pot. And when you want to <strong>save yourself some errands</strong>, <span className="brand-name">Del Patio al Plato</span> solves the essentials for each stage.</>)}</p>
            <a className="button forest-button store-shop-link" href={STORE_PATH}>{t("Ver Tienda", "See the shop")} <ArrowRight size={18} /></a>
          </div>
          <div className="store-photos">
            <Photo name="foto_real_cajones_madera" alt={t("Tres cajones de cultivo de madera con repisa integrada en un patio", "Three wooden growing boxes with a built-in shelf on a patio")} width={566} height={507} />
            <Photo name="foto_real_cajon_madera_detalle" alt={t("Detalle de cajón de cultivo de madera con albahaca, lechuga, frascos y recetario", "Detail of a wooden growing box with basil, lettuce, jars, and a recipe book")} width={541} height={531} />
          </div>
        </div>
        <div className="kits-grid">{kits.map(({ icon: Icon, level, title, text, href }, i) => <article className="kit reveal" style={{ transitionDelay: `${i * 70}ms` }} key={title}><span className="kit-icon"><Icon size={30} strokeWidth={1.4} /></span><div><p className="kit-level">{level}</p><h3>{title}</h3><p className="kit-text">{text}</p><a className="button forest-button kit-view" href={href}>{t("Ver Kit", "See kit")}</a></div></article>)}</div>
        <p className="store-closing">{t("Menos vueltas. Más tiempo para cultivar.", "Fewer errands. More time to grow.")}</p>
      </section>
    </main>

    <SiteFooter links={homeFooter(idioma)} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <GardenChatWidget />
  </>;
}

export default function App() {
  if (typeof window !== "undefined") {
    const path = window.location.pathname;
    if (isCoursePath(path)) return <CoursePage />;
    if (isStorePath(path)) return <StorePage />;
    if (isBestiaPath(path)) return <LaBestiaPage />;
    if (isContactoPath(path)) return <ContactoPage />;
    if (isTerminosPath(path)) return <TerminosPage />;
    if (isLegacyEbookPath(path)) {
      window.location.replace(`${EBOOK_PATH}${window.location.search}${window.location.hash}`);
      return null;
    }
    if (isEbookPath(path)) return <EbookPage variant="cosecha" />;
    if (isGuideCheckoutPath(path)) return <CheckoutPage offer="guide" />;
    if (isCourseCheckoutPath(path)) return <CheckoutPage offer="course" />;
  }
  return <HomePage />;
}
