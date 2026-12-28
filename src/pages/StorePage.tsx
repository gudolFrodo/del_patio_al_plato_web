import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Check, Droplets, ShoppingBag, Sprout } from "lucide-react";
import { CartButton } from "@/components/CartButton";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider, useCart } from "@/components/CartContext";
import { GardenChatWidget } from "@/components/GardenChatWidget";
import { PrivacyModal } from "@/components/PrivacyModal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { usePageChrome } from "@/hooks/usePageChrome";
import { CONTACTO_PATH, STORE_PATH } from "@/lib/routes";
import { CATALOG_FILTERS, STORE_KITS, STORE_PRODUCTS, formatMxn, type CatalogFilter } from "@/lib/store";

const STORE_NAV = [
  { href: "/", label: "Inicio" },
  { href: `${STORE_PATH}#kits`, label: "Kits" },
  { href: `${STORE_PATH}#catalogo`, label: "Catálogo" },
  { href: "/mi_primer_huerto", label: "Curso" },
  { href: CONTACTO_PATH, label: "Contacto" },
];

const STORE_FOOTER = [
  { href: "/", label: "Inicio" },
  { href: STORE_PATH, label: "Soluciones DPaP" },
  { href: "/mi_primer_huerto", label: "Curso" },
  { href: "/tu_primera_cosecha", label: "Tu Primera Cosecha" },
];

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
  const { addItem } = useCart();
  const [filter, setFilter] = useState<CatalogFilter>("todos");

  const products = useMemo(
    () => filter === "todos" ? STORE_PRODUCTS : STORE_PRODUCTS.filter(product => product.category === filter),
    [filter],
  );

  useEffect(() => {
    document.title = "Soluciones DPaP · Del Patio al Plato";
    const description = "Kits y productos de Soluciones DPaP para cultivar en cocina, ventana, balcón, terraza, patio o azotea.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.body.classList.add("is-store");
    return () => document.body.classList.remove("is-store");
  }, []);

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
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader
      compact={compact}
      introVisible={introVisible}
      menuOpen={menuOpen}
      onToggleMenu={() => setMenuOpen(v => !v)}
      onCloseMenu={() => setMenuOpen(false)}
      brandHref="/"
      links={STORE_NAV}
      actions={<CartButton />}
    />

    <main id="contenido">
      <section className="store-hero wrap" id="inicio">
        <p className="eyebrow">Tienda · Soluciones DPaP</p>
        <h1>Lo esencial para cultivar en tu espacio</h1>
        <p className="store-hero-lead">Tres kits pensados para cocina, balcón o patio, y un catálogo de productos sueltos para reponer lo que ya usas. Elige, agrega al carrito y aparta tu pedido con tus datos.</p>
        <div className="hero-actions">
          <a className="button hero-primary" href="#kits">Ver los kits <ArrowRight size={18} /></a>
          <a className="button secondary-button" href="#catalogo">Ver catálogo</a>
        </div>
      </section>

      <div className="manifesto-strip">
        <span>Menos vueltas para conseguir lo esencial.</span>
        <span className="strip-dot">✦</span>
        <span>Más tiempo para cultivar.</span>
      </div>

      <section className="store-kits section-space wrap" id="kits">
        <div className="store-kits-head reveal">
          <p className="eyebrow">3 kits</p>
          <h2>Elige el kit de tu espacio</h2>
          <p>Cada kit reúne lo necesario para esa etapa. Los precios de lanzamiento se pueden actualizar cuando cierre el inventario final.</p>
        </div>

        <div className="store-kit-list">
          {STORE_KITS.map((kit, i) => {
            const Icon = KIT_ICONS[i] ?? Sprout;
            return (
              <article className="store-kit reveal" id={kit.anchor} key={kit.id}>
                <div className="store-kit-copy">
                  <p className="kit-level">{kit.level} · {kit.space}</p>
                  <h3>{kit.name}</h3>
                  <p className="store-kit-ideal">{kit.ideal}</p>
                  <p className="store-kit-includes-label">Qué viene en el kit</p>
                  <ul className="store-kit-checklist">
                    {kit.items.map(item => (
                      <li key={item}><span className="check-dot"><Check size={13} strokeWidth={3} /></span><span>{item}</span></li>
                    ))}
                  </ul>
                  <div className="store-kit-buy">
                    <p className="store-price" data-price-mxn={kit.priceMxn}>{formatMxn(kit.priceMxn)}</p>
                    <p className="store-price-note">Precio de lanzamiento · referencia editable</p>
                    <button type="button" className="button forest-button" onClick={() => addItem(kit.id)}>Agregar al carrito</button>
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
          <p className="eyebrow">Ver tienda</p>
          <h2>Productos sueltos de Soluciones DPaP</h2>
          <p>Sustrato, semillas, jardineras y herramientas para reponer o armar tu propio rincón.</p>
        </div>
        <div className="store-filters" role="tablist" aria-label="Filtrar catálogo">
          {CATALOG_FILTERS.map(option => (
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
              <p className="kit-level">{CATALOG_FILTERS.find(option => option.id === product.category)?.label}</p>
              <h3>{product.name}</h3>
              <p>{product.blurb}</p>
              <p className="store-price" data-price-mxn={product.priceMxn}>{formatMxn(product.priceMxn)}</p>
              <p className="store-price-note">Precio de lanzamiento · referencia editable</p>
              <button type="button" className="button forest-button" onClick={() => addItem(product.id)}>Agregar al carrito</button>
            </article>
          ))}
        </div>
      </section>
    </main>

    <SiteFooter links={STORE_FOOTER} topHref="#inicio" />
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
