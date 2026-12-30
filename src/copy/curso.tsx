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
      { kicker: "Phase 1 · From Seed to Root", image: "/ilustraciones_fases/fase_1_semilla_raiz.webp", alt: "Botanical illustration of a seed putting down a root", text: <>This is where it all begins: you learn how a plant lives, read the <strong>real sunlight</strong> in your corner and choose what to grow. You prepare a <strong>living soil mix</strong>, set up your containers and make your first sowings, with a first win within days.</> },
      { kicker: "Phase 2 · From Root to Sprout", image: "/ilustraciones_fases/fase_2_raiz_brote.webp", alt: "Botanical illustration of a root becoming a sprout", text: <>Your plants take root and grow strong. You learn to <strong>water just what they need</strong>, feed them naturally and keep your garden healthy, preventing pests with simple care.</> },
      { kicker: "Phase 3 · From Sprout to Harvest", image: "/ilustraciones_fases/fase_3_brote_cosecha.webp", alt: "Botanical illustration of a plant reaching harvest", text: <>Now come the flowers and fruit. You guide each crop to its ideal point, <strong>harvest hygienically</strong> and bring to your table what you grew yourself.</> },
      { kicker: "Phase 4 · From Patio to Plate", image: "/ilustraciones_fases/fase_4_patio_plato.webp", alt: "Illustration of a harvest on a plate, from patio to table", text: <>You close the cycle: you save <strong>your own seeds</strong> and turn your garden into a habit that stays with you season after season.</> },
    ];
  }
  return [
    { kicker: "Fase 1 · De la Semilla a la Raíz", image: "/ilustraciones_fases/fase_1_semilla_raiz.webp", alt: "Ilustración botánica de una semilla que echa raíz", text: <>Aquí empieza todo: conoces cómo vive una planta, lees el <strong>sol real</strong> de tu rincón y eliges qué sembrar. Preparas un <strong>sustrato vivo</strong>, armas tus recipientes y haces tus primeras siembras, con un primer logro en pocos días.</> },
    { kicker: "Fase 2 · De la Raíz al Brote", image: "/ilustraciones_fases/fase_2_raiz_brote.webp", alt: "Ilustración botánica de una raíz que se convierte en brote", text: <>Tus plantas echan raíz y crecen fuertes. Aprendes a <strong>regar justo lo necesario</strong>, a alimentarlas de forma natural y a mantener tu huerto sano, previniendo plagas con cuidados sencillos.</> },
    { kicker: "Fase 3 · Del Brote a la Cosecha", image: "/ilustraciones_fases/fase_3_brote_cosecha.webp", alt: "Ilustración botánica de una planta que llega a la cosecha", text: <>Llega el momento de ver flores y frutos. Acompañas cada cultivo hasta su punto ideal, <strong>cosechas con higiene</strong> y llevas a tu mesa lo que tú mismo sembraste.</> },
    { kicker: "Fase 4 · Del Patio al Plato", image: "/ilustraciones_fases/fase_4_patio_plato.webp", alt: "Ilustración de cosecha en un plato, del patio a la mesa", text: <>Cierras el ciclo: guardas <strong>tus propias semillas</strong> y conviertes tu huerto en un hábito que te acompaña temporada tras temporada.</> },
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
      { q: "How soon will I see my first harvest?", a: <>It depends on the crop: radish microgreens, 8–12 days · cilantro, 21–28 days · jar sprouts, 5–7 days.</>, safety: true },
      { q: "When can I start?", a: <>You have <strong>immediate access to the full course</strong>, so you can return to each module when you need it.</> },
      { q: "What if it is not for me?", a: <>You have a <strong>30-calendar-day satisfaction guarantee</strong>. It applies when you complete <strong>the course's Essential Path (62 videos)</strong> and request the refund at <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Details are in the <a href="/terminos_de_uso"><strong>Terms of use</strong></a>.</> },
    ];
  }
  return [
    { q: "¿Necesito experiencia previa?", a: <>No. El curso está hecho <strong>desde cero</strong>, con un camino ordenado y <strong>videos cortos</strong>.</> },
    { q: "¿Necesito mucho espacio?", a: <>Tampoco. Puedes empezar en <strong>un balcón, un patio, una azotea o la ventana de tu cocina</strong>.</> },
    { q: "¿Cuánto tiempo me toma al día?", a: <>Con <strong>una revisión breve al día</strong> basta. Cada video es <strong>corto</strong>, así que avanzas a tu propio ritmo.</> },
    { q: "¿En cuánto tiempo veo mi primera cosecha?", a: <>Depende del cultivo: microgreens de rábano, 8–12 días · cilantro, 21–28 días · germinados en frasco, 5–7 días.</>, safety: true },
    { q: "¿Cuándo puedo empezar?", a: <>Tienes <strong>acceso inmediato a todo el curso</strong>, para volver a cada módulo cuando lo necesites.</> },
    { q: "¿Qué pasa si no es para mí?", a: <>Tienes <strong>garantía de satisfacción de 30 días naturales</strong>. Aplica cuando completes la <strong>Ruta esencial del curso (62 videos)</strong> y solicites el reembolso en <a href="mailto:info@delpatioalplato.com"><strong>info@delpatioalplato.com</strong></a>. Los detalles están en los <a href="/terminos_de_uso"><strong>Términos de uso</strong></a>.</> },
  ];
}
