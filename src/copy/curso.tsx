import type { ReactNode } from "react";
import type { IdiomaSitio } from "@/lib/preferencias";
import { CONTACTO_PATH } from "@/lib/routes";

export function courseNav(idioma: IdiomaSitio) {
  const en = idioma === "en";
  return [
    { href: "/", label: en ? "Home" : "Inicio" },
    { href: "#temario", label: en ? "The phases" : "Las fases" },
    { href: "#preguntas", label: "FAQ" },
    { href: CONTACTO_PATH, label: en ? "Contact" : "Contacto" },
    { href: "#acceso-fundador", label: "DelPatieros", cta: true },
  ];
}

export function coursePhases(idioma: IdiomaSitio) {
  if (idioma === "en") {
    return [
      { kicker: "Phase 1 · From seed to root", image: "/ilustraciones_fases/fase_1_semilla_raiz.webp", alt: "Botanical illustration of a seed putting down a root", text: <>Prepare your <strong>space</strong>, a living substrate, and simple containers to start well from the first day.</> },
      { kicker: "Phase 2 · From root to sprout", image: "/ilustraciones_fases/fase_2_raiz_brote.webp", alt: "Botanical illustration of a root becoming a sprout", text: <>Your first sowings, <strong>jar sprouts</strong>, and fresh shoots ready to cut in a few days.</> },
      { kicker: "Phase 3 · From sprout to harvest", image: "/ilustraciones_fases/fase_3_brote_cosecha.webp", alt: "Botanical illustration of a plant reaching harvest", text: <>Watering without drowning, <strong>real sun</strong>, and natural care so your plants grow strong and healthy.</> },
      { kicker: "Phase 4 · From your patio to your plate", image: "/ilustraciones_fases/fase_4_patio_plato.webp", alt: "Illustration of a harvest on a plate, from patio to table", text: <>Continuous harvest, <strong>your own seeds</strong>, and a garden that sustains itself season after season.</> },
    ];
  }
  return [
    { kicker: "Fase 1 · De la semilla a la raíz", image: "/ilustraciones_fases/fase_1_semilla_raiz.webp", alt: "Ilustración botánica de una semilla que echa raíz", text: <>Prepara tu <strong>espacio</strong>, un sustrato vivo y recipientes simples para empezar con el pie derecho desde el primer día.</> },
    { kicker: "Fase 2 · De la raíz al brote", image: "/ilustraciones_fases/fase_2_raiz_brote.webp", alt: "Ilustración botánica de una raíz que se convierte en brote", text: <>Tus primeras siembras, <strong>germinados en frasco</strong> y brotes frescos listos para cortar en pocos días.</> },
    { kicker: "Fase 3 · Del brote a la cosecha", image: "/ilustraciones_fases/fase_3_brote_cosecha.webp", alt: "Ilustración botánica de una planta que llega a la cosecha", text: <>Riego sin ahogar, <strong>sol real</strong> y cuidado natural de tus plantas para verlas crecer fuertes y sanas.</> },
    { kicker: "Fase 4 · De tu patio a tu plato", image: "/ilustraciones_fases/fase_4_patio_plato.webp", alt: "Ilustración de cosecha en un plato, del patio a la mesa", text: <>Cosecha continua, <strong>semillas propias</strong> y un huerto que se sostiene solo temporada tras temporada.</> },
  ];
}

export function courseIncludes(idioma: IdiomaSitio): ReactNode[] {
  if (idioma === "en") {
    return [
      <><strong>92 short animated videos</strong> in 13 modules.</>,
      <><strong>More than 50 downloadable guides</strong>, ready to print.</>,
      <><strong>Practical reviews, 13 badges to get there step by step, and a certificate.</strong></>,
      <><strong>Diario de tu Huerto (PDF journal) to log your sowing, watering and harvests and see your garden's real progress.</strong></>,
      <><strong>Immediate access to the full course</strong>, at your pace and in your space.</>,
      <><strong>30-day satisfaction guarantee.</strong></>,
      <>Optional guidance with <strong>Soluciones DPaP</strong>.</>,
    ];
  }
  return [
    <><strong>92 videos animados cortos</strong> en 13 módulos.</>,
    <><strong>Más de 50 guías descargables</strong> y listas para imprimir.</>,
    <><strong>Repasos prácticos, 13 insignias para lograrlo paso a paso y certificado.</strong></>,
    <><strong>Diario de tu Huerto en PDF, para anotar tus siembras, riegos y cosechas y ver el avance real de tu huerto.</strong></>,
    <><strong>Acceso inmediato a todo el curso</strong>, a tu ritmo y en tu espacio.</>,
    <><strong>Garantía de satisfacción de 30 días.</strong></>,
    <>Orientación opcional con <strong>Soluciones DPaP</strong>.</>,
  ];
}

export function courseFaqs(idioma: IdiomaSitio): { q: string; a: ReactNode; safety?: boolean }[] {
  if (idioma === "en") {
    return [
      { q: "Do I need previous experience?", a: <>No. The course is made <strong>from zero</strong>, with an ordered path and <strong>short videos</strong>.</> },
      { q: "Do I need a lot of space?", a: <>You can start on <strong>a balcony, a patio, a rooftop, or your kitchen window</strong>.</> },
      { q: "How much time does it take each day?", a: <>A <strong>brief daily check</strong> is enough. Each video is <strong>short</strong>, so you move at your own pace.</> },
      { q: "How soon will I see my first harvest?", a: <>It depends on the crop: <strong>radish microgreens, 8–12 days</strong> · <strong>cilantro, 21–28 days</strong>. Jar sprouts usually appear in 5–7 days.</>, safety: true },
      { q: "When can I start?", a: <>You have <strong>immediate access to the full course</strong>, so you can return to each module when you need it.</> },
      { q: "What if it is not for me?", a: <>You have a <strong>30-calendar-day satisfaction guarantee</strong>. It applies when you complete <strong>the course's Essential Path (62 videos)</strong> and request the refund at <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Details are in the <a href="/terminos_de_uso"><strong>Terms of use</strong></a>.</> },
    ];
  }
  return [
    { q: "¿Necesito experiencia previa?", a: <>No. El curso está hecho <strong>desde cero</strong>, con un camino ordenado y <strong>videos cortos</strong>.</> },
    { q: "¿Necesito mucho espacio?", a: <>Tampoco. Puedes empezar en <strong>un balcón, un patio, una azotea o la ventana de tu cocina</strong>.</> },
    { q: "¿Cuánto tiempo me toma al día?", a: <>Con <strong>una revisión breve al día</strong> basta. Cada video es <strong>corto</strong>, así que avanzas a tu propio ritmo.</> },
    { q: "¿En cuánto tiempo veo mi primera cosecha?", a: <>Depende del cultivo: <strong>microgreens de rábano, 8–12 días</strong> · <strong>cilantro, 21–28 días</strong>. Los germinados en frasco suelen verse en 5–7 días.</>, safety: true },
    { q: "¿Cuándo puedo empezar?", a: <>Tienes <strong>acceso inmediato a todo el curso</strong>, para volver a cada módulo cuando lo necesites.</> },
    { q: "¿Qué pasa si no es para mí?", a: <>Tienes <strong>garantía de satisfacción de 30 días naturales</strong>. Aplica cuando completes la <strong>Ruta esencial del curso (62 videos)</strong> y solicites el reembolso en <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Los detalles están en los <a href="/terminos_de_uso"><strong>Términos de uso</strong></a>.</> },
  ];
}
