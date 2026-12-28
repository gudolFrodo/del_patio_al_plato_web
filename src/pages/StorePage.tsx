import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Droplets, ShoppingBag, Sprout } from "lucide-react";
import { CartButton } from "@/components/CartButton";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider, useCart } from "@/components/CartContext";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePreferencias } from "@/hooks/use_preferencias";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CONTACTO_PATH, STORE_PATH } from "@/lib/routes";
import { formatMxn, type CatalogFilter } from "@/lib/store";
import { filtrosPorIdioma, kitsPorIdioma, productosPorIdioma } from "@/lib/tienda_idioma";

const KIT_ICONS = [Sprout, ShoppingBag, Droplets];

function Photo({ name, alt, width, height, objectPosition }: { name: string; alt: string; width: number; height: number; objectPosition?: string }) {
  return (
    <picture>
      <source srcSet={`/fotos/${name}.webp`} type="image/webp" />
      <img src={`/fotos/${name}.jpg`} alt={alt} width={width} height={height} loading="eager" decoding="async" style={objectPosition ? { objectPosition } : undefined} />
    </picture>
  );
}

function StorePageInner() {
  const { compact, privacyOpen, setPrivacyOpen, menuOpen, setMenuOpen, introVisible } = usePageChrome();
  const { idioma, t } = usePreferencias();
  const { addItem } = useCart();
  const [filter, setFilter] = useState<CatalogFilter>("todos");
  const kits = kitsPorIdioma(idioma);
  const catalog = productosPorIdioma(idioma);
  const filters = filtrosPorIdioma(idioma);
  const storeNav = [
    { href: "/", label: t("Inicio", "Home") },
    { href: `${STORE_PATH}#kits`, label: "Kits" },
    { href: `${STORE_PATH}#catalogo`, label: t("Catálogo", "Catalog") },
    { href: "/mi_primer_huerto", label: t("Curso", "Course") },
    { href: CONTACTO_PATH, label: t("Contacto", "Contact") },
  ];
  const storeFooter = [
    { href: "/", label: t("Inicio", "Home") },
    { href: STORE_PATH, label: "Soluciones DPaP" },
    { href: "/mi_primer_huerto", label: t("Curso", "Course") },
    { href: "/tu_primera_cosecha", label: t("Tu Primera Cosecha", "Your First Harvest") },
  ];

  const products = useMemo(
    () => filter === "todos" ? catalog : catalog.filter(product => product.category === filter),
    [filter, catalog],
  );

  useEffect(() => {
    document.title = "Soluciones DPaP · Del Patio al Plato";
    const description = t(
      "Kits y productos de Soluciones DPaP para cultivar en cocina, ventana, balcón, terraza, patio o azotea.",
      "Soluciones DPaP kits and products for growing in a kitchen, window, balcony, terrace, patio, or rooftop.",
    );
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-store");
    return () => document.body.classList.remove("is-store");
  }, [idioma, t]);

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    const timer = window.setTimeout(scrollToHash, 80);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return <>
    <a className="skip-link" href="#contenido">{t("Saltar al contenido", "Skip to content")}</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={storeNav}
      actions={<CartButton />}
    />

    <main id="contenido">
      <section className="store-hero wrap" id="inicio">
        <p className="eyebrow">{t("Tienda · Soluciones DPaP", "Shop · Soluciones DPaP")}</p>
        <h1>{t("Lo esencial para cultivar en tu espacio", "The essentials for growing in your space")}</h1>
        <p className="store-hero-lead">{t("Tres kits pensados para cocina, balcón o patio, y un catálogo de productos sueltos para reponer lo que ya usas. Elige, agrega al carrito y aparta tu pedido con tus datos.", "Three kits for a kitchen, balcony, or patio, plus a catalog of single products to restock what you already use. Choose, add to the cart, and reserve your order with your details.")}</p>
        <div className="hero-actions">
          <a className="button hero-primary" href="#kits">{t("Ver los kits", "See the kits")} <ArrowRight size={18} /></a>
          <a className="button secondary-button" href="#catalogo">{t("Ver catálogo", "See catalog")}</a>
        </div>
      </section>

      <div className="manifesto-strip">
        <span>{t("Menos vueltas para conseguir lo esencial.", "Fewer errands to gather the essentials.")}</span>
        <span className="strip-dot">✦</span>
        <span>{t("Más tiempo para cultivar.", "More time to grow.")}</span>
      </div>

      <section className="store-kits section-space wrap" id="kits">
        <div className="store-kits-head reveal">
          <p className="eyebrow">{t("3 kits", "3 kits")}</p>
          <h2>{t("Elige el kit de tu espacio", "Choose the kit for your space")}</h2>
          <p>{t("Cada kit reúne lo necesario para esa etapa. Los precios de lanzamiento se pueden actualizar cuando cierre el inventario final.", "Each kit gathers what that stage needs. Launch prices may be updated when the final inventory is set.")}</p>
        </div>

        <div className="store-kit-list">
          {kits.map((kit, i) => {
            const Icon = KIT_ICONS[i] ?? Sprout;
            return (
              <article className="store-kit reveal" id={kit.anchor} key={kit.id}>
                <div className="store-kit-copy">
                  <p className="kit-level">{kit.level} · {kit.space}</p>
                  <h3>{kit.name}</h3>
                  <p className="store-kit-ideal">{kit.ideal}</p>
                  <p className="store-kit-includes-label">{t("Qué viene en el kit", "What comes in the kit")}</p>
                  <ul className="store-kit-checklist">
                    {kit.items.map(item => (
                      <li key={item}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
                    ))}
                  </ul>
                  <div className="store-kit-buy">
                    <p className="store-price" data-price-mxn={kit.priceMxn}>{formatMxn(kit.priceMxn)}</p>
                    <p className="store-price-note">{t("Precio de lanzamiento · referencia editable", "Launch price · editable reference")}</p>
                    <button type="button" className="button forest-button" onClick={() => addItem(kit.id)}>{t("Agregar al carrito", "Add to cart")}</button>
                  </div>
                </div>
                <div className="store-kit-art">
                  {kit.photo ? (
                    <Photo name={kit.photo.name} alt={kit.photo.alt} width={kit.photo.width} height={kit.photo.height} objectPosition={kit.photo.objectPosition} />
                  ) : (
                    <div className="store-kit-mark" aria-hidden="true">
                      <Icon size={42} strokeWidth={1.4} />
                      <span>{kit.space}</span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="store-catalog section-space wrap" id="catalogo">
        <div className="store-catalog-head reveal">
          <p className="eyebrow">{t("Ver tienda", "See the shop")}</p>
          <h2>{t("Productos sueltos de Soluciones DPaP", "Single products from Soluciones DPaP")}</h2>
          <p>{t("Sustrato, semillas, jardineras y herramientas para reponer o armar tu propio rincón.", "Substrate, seeds, planters, and tools to restock or build your own corner.")}</p>
        </div>
        <div className="store-filters" role="tablist" aria-label={t("Filtrar catálogo", "Filter catalog")}>
          {filters.map(option => (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={filter === option.id}
              className={`store-filter${filter === option.id ? " is-active" : ""}`}
              onClick={() => setFilter(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="store-product-grid">
          {products.map(product => (
            <article className="store-product" key={product.id}>
              <p className="kit-level">{filters.find(option => option.id === product.category)?.label}</p>
              <h3>{product.name}</h3>
              <p>{product.blurb}</p>
              <p className="store-price" data-price-mxn={product.priceMxn}>{formatMxn(product.priceMxn)}</p>
              <p className="store-price-note">{t("Precio de lanzamiento · referencia editable", "Launch price · editable reference")}</p>
              <button type="button" className="button forest-button" onClick={() => addItem(product.id)}>{t("Agregar al carrito", "Add to cart")}</button>
            </article>
          ))}
        </div>
      </section>
    </main>

    <SiteFooter links={storeFooter} topHref="#inicio" />
    {privacyOpen && <PrivacyModal onClose={() => setPrivacyOpen(false)} />}
    <CartDrawer />
    <GardenChatWidget />
  </>;
}

export default function StorePage() {
  return (
    <CartProvider>
      <StorePageInner />
    </CartProvider>
  );
}
