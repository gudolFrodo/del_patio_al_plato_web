import type { ReactNode } from "react";
import type { IdiomaSitio } from "@/lib/preferencias";
import { CHECKOUT_GUIDE_PATH, CONTACTO_PATH } from "@/lib/routes";

export function ebookNav(idioma: IdiomaSitio) {
  const en = idioma === "en";
  return [
    { href: "/", label: en ? "Home" : "Inicio" },
    { href: "#incluye", label: en ? "What it includes" : "Lo que incluye" },
    { href: "#preguntas", label: "FAQ" },
    { href: CONTACTO_PATH, label: en ? "Contact" : "Contacto" },
    { href: CHECKOUT_GUIDE_PATH, label: en ? "I want my guide" : "Quiero mi guía", cta: true },
  ];
}

export function ebookIncludes(idioma: IdiomaSitio): ReactNode[] {
  if (idioma === "en") {
    return [
      <><strong>Step by step</strong> for jar sprouts, from soaking to harvest.</>,
      <><strong>Microgreens in a tray</strong>, with clear timing of 7–14 days.</>,
      <><strong>Crop sheets</strong>, a calendar for Mexico, and printable lists.</>,
      <>First the <strong>home option</strong>: jar, tray, or pot.</>,
      <><strong>A brief daily check</strong> to care for what grows.</>,
      <><strong>Immediate</strong> delivery of the digital file.</>,
    ];
  }
  return [
    <><strong>Paso a paso</strong> de germinados en frasco, del remojo a la cosecha.</>,
    <><strong>Microgreens en charola</strong>, con tiempos claros de 7–14 días.</>,
    <><strong>Fichas de cultivo</strong>, calendario para México y listas imprimibles.</>,
    <>Primero la <strong>opción casera</strong>: frasco, charola o maceta.</>,
    <><strong>Una revisión breve al día</strong> para cuidar lo que crece.</>,
    <>Entrega <strong>inmediata</strong> del archivo digital.</>,
  ];
}

export function ebookCards(idioma: IdiomaSitio) {
  if (idioma === "en") {
    return [
      { num: "01", title: "Look at your space", text: <>Learn to read the <strong>light you have</strong> and choose what to sow on your balcony, patio, rooftop, or window.</> },
      { num: "02", title: "Jar sprouts", text: <>The full step by step, from soaking to harvest, to see your first sprouts in <strong>5–7 days</strong>.</> },
      { num: "03", title: "Tray microgreens", text: <>How to prepare the tray and substrate, and what to expect in <strong>7–14 days</strong>.</> },
      { num: "04", title: "Simple daily care", text: <>A routine of <strong>a brief daily check</strong> to accompany what grows.</> },
      { num: "05", title: "Responsible handling", text: <>Good practices for hygiene, watering, and <strong>natural care</strong> from the first day.</> },
      { num: "06", title: "Calendar for Mexico", text: <>What to sow by season, with <strong>clear timing</strong> for each crop.</> },
    ];
  }
  return [
    { num: "01", title: "Mira tu espacio", text: <>Aprende a leer la <strong>luz que tienes</strong> y a elegir qué sembrar en tu balcón, patio, azotea o ventana.</> },
    { num: "02", title: "Germinados en frasco", text: <>El paso a paso completo, del remojo a la cosecha, para ver tus primeros germinados en <strong>5–7 días</strong>.</> },
    { num: "03", title: "Microgreens en charola", text: <>Cómo preparar la charola y el sustrato, y qué esperar en <strong>7–14 días</strong>.</> },
    { num: "04", title: "Cuidado diario sencillo", text: <>Una rutina de <strong>una revisión breve al día</strong> para acompañar lo que crece.</> },
    { num: "05", title: "Manejo responsable", text: <>Buenas prácticas de higiene, riego y <strong>cuidado natural</strong> desde el primer día.</> },
    { num: "06", title: "Calendario para México", text: <>Qué sembrar según la temporada, con <strong>tiempos claros</strong> para cada cultivo.</> },
  ];
}

export function ebookFaqs(idioma: IdiomaSitio): { q: string; a: ReactNode; safety?: boolean }[] {
  if (idioma === "en") {
    return [
      { q: "What materials do I need to start?", a: <><strong>Very little, and easy to find.</strong> You start with the basics — a glass jar, a tray or a pot, seeds, and simple substrate — and the guide tells you exactly what to choose for your space and budget.</> },
      { q: "Do I need previous experience?", a: <>It is designed <strong>from zero</strong>, with short illustrated steps.</> },
      { q: "How much time do I need each day?", a: <>With <strong>a brief daily check</strong> you can accompany your sprouts and review moisture and light.</> },
      { q: "In what format do I receive it?", a: <>You receive it in <strong>digital format</strong>, to read on your phone, tablet, or computer.</> },
      { q: "What if it is not for me?", a: <>The guide is a <strong>digital product with immediate download</strong>. Once the file is delivered, the sale is final. Details are in the <a href="/terminos_de_uso"><strong>Terms of use</strong></a>.</> },
    ];
  }
  return [
    { q: "¿Qué materiales necesito para empezar?", a: <><strong>Muy poco y fácil de conseguir.</strong> Empiezas con lo básico —un frasco de vidrio, una charola o una maceta, semillas y sustrato sencillo— y la guía te dice exactamente qué elegir según tu espacio y presupuesto.</> },
    { q: "¿Necesito experiencia previa?", a: <>Tampoco. Está pensado <strong>desde cero</strong>, con pasos cortos e ilustrados.</> },
    { q: "¿Cuánto tiempo al día necesito?", a: <>Con <strong>una revisión breve al día</strong> puedes acompañar tus germinados y revisar humedad y luz.</> },
    { q: "¿En qué formato lo recibo?", a: <>La recibes en <strong>formato digital</strong>, para leerla en tu celular, tableta o computadora.</> },
    { q: "¿Y si no es para mí?", a: <>La guía es un <strong>producto digital de descarga inmediata</strong>. Una vez entregado el archivo, la venta es definitiva. Los detalles están en los <a href="/terminos_de_uso"><strong>Términos de uso</strong></a>.</> },
  ];
}

export function ebookGuideVsCourseFaq(idioma: IdiomaSitio): { q: string; a: ReactNode } {
  if (idioma === "en") {
    return {
      q: "What is the difference between the Your First Harvest guide and the My first home garden course?",
      a: <>The <strong>Your First Harvest</strong> guide is the practical written guide to read at your pace, check timing tables, and start your first crops today. The <strong>My first home garden</strong> course is the full path in short animated videos, divided into four step-by-step phases, with a community to accompany you from the first seed to your harvest at home.</>,
    };
  }
  return {
    q: "¿Cuál es la diferencia entre la guía Tu Primera Cosecha y el curso Mi primer huerto en casa?",
    a: <>La guía <strong>Tu Primera Cosecha</strong> es la guía escrita práctica para leer a tu ritmo, consultar tablas de tiempos y arrancar tus primeros cultivos desde hoy. El curso <strong>Mi primer huerto en casa</strong> es el recorrido completo en videos cortos y animados, dividido en cuatro fases paso a paso, acompañado de comunidad para acompañarte desde la primera semilla hasta tu cosecha en casa.</>,
  };
}
