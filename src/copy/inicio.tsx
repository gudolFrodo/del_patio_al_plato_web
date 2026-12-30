import type { ReactNode } from "react";
import { Heart, Leaf, Sprout, Sun, Users } from "lucide-react";
import type { IdiomaSitio } from "@/lib/preferencias";
import { CONTACTO_PATH, STORE_PATH } from "@/lib/routes";

export function homeNav(idioma: IdiomaSitio) {
  const en = idioma === "en";
  return [
    { href: "#historia", label: en ? "Story" : "Historia" },
    { href: "#como-funciona", label: en ? "How it works" : "Cómo funciona" },
    {
      href: "#soluciones",
      label: "Soluciones DPaP",
      children: [
        { href: "/mi_primer_huerto", label: en ? "Course: My first home garden" : "Curso: Mi primer huerto en casa" },
        { href: "/tu_primera_cosecha", label: en ? "Ebook: Your First Harvest" : "Ebook: Tu Primera Cosecha" },
        { href: STORE_PATH, label: en ? "Supply shop" : "Tienda de insumos", subtitle: en ? "Physical products and supplies" : "Productos físicos e insumos" },
      ],
    },
    { href: "#preguntas", label: "FAQ" },
    { href: CONTACTO_PATH, label: en ? "Contact" : "Contacto" },
    { href: "#acceso-fundador", label: "DelPatieros", cta: true },
  ];
}

export function homeFooter(idioma: IdiomaSitio) {
  const en = idioma === "en";
  return [
    { href: "#historia", label: en ? "Story" : "Historia" },
    { href: "#como-funciona", label: en ? "How it works" : "Cómo funciona" },
    { href: "#curso", label: en ? "Course" : "Curso" },
    { href: STORE_PATH, label: "Soluciones DPaP" },
    { href: "#preguntas", label: "FAQ" },
  ];
}

export function homePillars(idioma: IdiomaSitio) {
  if (idioma === "en") {
    return [
      { icon: Sprout, title: "Food self-reliance", text: <>Grow <strong>a share of what you eat</strong> and gain autonomy.</> },
      { icon: Heart, title: "Value beyond the price", text: <>Discover <strong>what food is worth</strong> when you watch it grow.</> },
      { icon: Sun, title: "Back to nature", text: <>Reconnect with <strong>plants and their living cycles</strong>.</> },
      { icon: Leaf, title: "Healthier. Tastier. More real.", text: <>Flavor just harvested, <strong>without unnecessary chemicals</strong>.</> },
      { icon: Users, title: "A community that grows", text: <><strong>Nobody learns alone:</strong> share seeds and harvests.</> },
    ];
  }
  return [
    { icon: Sprout, title: "Autosuficiencia alimenticia", text: <>Cultiva <strong>una parte de lo que comes</strong> y gana autonomía.</> },
    { icon: Heart, title: "El valor, más allá del precio", text: <>Descubre <strong>lo que vale un alimento</strong> al verlo crecer.</> },
    { icon: Sun, title: "Volver a la naturaleza", text: <>Reconecta con <strong>las plantas y sus ciclos vivos</strong>.</> },
    { icon: Leaf, title: "Más sano. Más rico. Más real.", text: <>Sabor recién cosechado, <strong>sin químicos innecesarios</strong>.</> },
    { icon: Users, title: "Una comunidad que cultiva", text: <><strong>Nadie aprende a solas:</strong> comparte semillas y cosechas.</> },
  ];
}

export function homeSteps(idioma: IdiomaSitio) {
  if (idioma === "en") {
    return [
      { title: "Look at your space.", text: <>Discover what you can sow with the <strong>light you have</strong>, on your balcony, patio, rooftop, or window.</> },
      { title: "Start small.", text: <>Your first harvests come from a jar or a tray, <strong>with what you already have at home</strong>.</> },
      { title: "Follow the order.", text: <><strong>Short videos</strong> and animation, in 13 modules, and <strong>a brief daily check</strong> to care for what grows.</> },
      { title: "Harvest and grow.", text: <>Each crop has <strong>its own timing</strong>; here we say it clearly. Later, if you want, you move to a pot or a box.</> },
    ];
  }
  return [
    { title: "Mira tu espacio.", text: <>Descubre qué puedes sembrar con la <strong>luz que tienes</strong>, en tu balcón, patio, azotea o ventana.</> },
    { title: "Empieza pequeño.", text: <>Tus primeras cosechas salen de un frasco o una charola, <strong>con lo que ya tienes en casa</strong>.</> },
    { title: "Sigue el orden.", text: <><strong>Videos cortos</strong> y animados, en 13 módulos, y <strong>una revisión breve al día</strong> para cuidar lo que crece.</> },
    { title: "Cosecha y crece.", text: <>Cada cultivo tiene <strong>su tiempo</strong>; aquí te lo decimos claro. Después, si quieres, pasas a la maceta o al cajón.</> },
  ];
}

export function homeCourseChecks(idioma: IdiomaSitio): ReactNode[] {
  if (idioma === "en") {
    return [
      <><strong>From zero</strong>, even if you have never sown.</>,
      <>For a <strong>balcony, patio, rooftop</strong>, or indoors.</>,
      <>First the <strong>home option</strong>; later, if you want, our solutions.</>,
      <>From the <strong>first question</strong> to the <strong>first harvest</strong>.</>,
    ];
  }
  return [
    <><strong>Desde cero</strong>, aunque nunca hayas sembrado.</>,
    <>Para <strong>balcón, patio, azotea</strong> o interior.</>,
    <>Primero la <strong>opción casera</strong>; después, si quieres, nuestras soluciones.</>,
    <>De la <strong>primera pregunta</strong> a la <strong>primera cosecha</strong>.</>,
  ];
}

export function homeCourseIncludes(idioma: IdiomaSitio): ReactNode[] {
  if (idioma === "en") {
    return [
      <><strong>92 short animated videos</strong> in 13 modules, from zero.</>,
      <><strong>Your first harvest in 5–7 days</strong>, with jar sprouts.</>,
      <><strong>20 “Do it yourself” infographics + 1 extra guide</strong> and the planting calendar for Mexico.</>,
      <><strong>Plan for the 60×60 cm box</strong> for balcony, patio, or rooftop.</>,
      <><strong>Guide to myths and good practices.</strong></>,
      <><strong>Practical reviews, 13 badges to get there step by step, and a certificate.</strong></>,
      <><strong>Community</strong> to share your harvests.</>,
    ];
  }
  return [
    <><strong>92 videos animados cortos</strong> en 13 módulos, desde cero.</>,
    <><strong>Tu primera cosecha en 5–7 días</strong>, con germinados en frasco.</>,
    <><strong>20 infografías «Hazlo tú» + 1 guía extra</strong> y el calendario de siembra para México.</>,
    <><strong>Plano del cajón de 60×60 cm</strong> para balcón, patio o azotea.</>,
    <><strong>Guía de mitos vs. buenas prácticas.</strong></>,
    <><strong>Repasos prácticos, 13 insignias para lograrlo paso a paso y certificado.</strong></>,
    <><strong>Comunidad</strong> para compartir tus cosechas.</>,
  ];
}

export function homeDeliverables(idioma: IdiomaSitio) {
  return idioma === "en"
    ? ["Lifetime access", "30-day guarantee", "At your pace, in your space", "No kit required"]
    : ["Acceso de por vida", "Garantía de 30 días", "A tu ritmo, en tu espacio", "Sin kit obligatorio"];
}

export function homeFaqs(idioma: IdiomaSitio): { q: string; a: ReactNode; safety?: boolean }[] {
  if (idioma === "en") {
    return [
      { q: "1. Do I need a lot of space?", a: <>You can start on <strong>a balcony, a patio, a rooftop, or your kitchen window</strong>. Notice how many hours of light that corner receives: that clue helps you choose what to sow first. The path is designed for <strong>real home spaces</strong>, with a jar, a tray, a pot, or a small box, and you move calmly where you already live.</> },
      { q: "2. How much time does it take each day?", a: <>A <strong>brief daily check</strong> is enough to accompany what grows: you look at moisture, light, and how your plants are moving. Each video is <strong>short</strong>, so you watch it when it suits you and return when you need it. You move <strong>at your own pace</strong>, in your space and with your schedule, and that daily check helps you care for what you sowed with calm.</> },
      { q: "3. How soon will I see my first harvest?", a: <>The timing of your first harvest depends on the <strong>crop</strong>, your <strong>climate or zone</strong>, and the <strong>light your space receives</strong>. On the timing board you will see real examples: <strong>jar sprouts, 5 to 12 days</strong>; <strong>microgreens, 8 to 16 days</strong>; <strong>cilantro, 21 to 28 days</strong>. Fruit crops such as <strong>zucchini, cucumber, or tomato</strong> take a little longer, around <strong>50 to 90 days</strong> depending on climate and light. That is why the course combines fast crops with longer cycles: you start harvesting from the first days while the rest grows. <a href="#tiempos-cosecha">See the timing board by crop ↑</a></>, safety: true },
      { q: "4. Do I need to buy a kit?", a: <>First you learn <strong>with what you already have at home</strong>: a jar, a tray, or a pot. That way you start today, with simple materials and clear steps to watch your first sowings grow. If later you want to save yourself some errands, visit <a href="/soluciones_dpap"><strong>Soluciones DPaP</strong></a>; the kit is <strong>optional</strong> and you choose when to take that step.</> },
      { q: "5. What do you do with my data if I join the DelPatieros?", a: <>At <strong>Del Patio al Plato</strong> we know how valuable your privacy is, so <strong>we care for and respect your data</strong>. We use your email to share <strong>news, useful resources, and notes from our community</strong>, with <strong>one-click unsubscribe</strong> whenever you want. More details in our <a href="#aviso-de-privacidad" data-privacy><strong>Privacy notice</strong></a>.</> },
    ];
  }
  return [
    { q: "1. ¿Necesito mucho espacio?", a: <>Puedes empezar en <strong>un balcón, un patio, una azotea o la ventana de tu cocina</strong>. Observa cuántas horas de luz recibe ese rincón: con esa pista eliges mejor qué sembrar primero. El camino está pensado para <strong>espacios reales de casa</strong>, con un frasco, una charola, una maceta o un cajón pequeño, y avanzas con calma donde ya vives.</> },
    { q: "2. ¿Cuánto tiempo me toma al día?", a: <>Con <strong>una revisión breve al día</strong> basta para acompañar lo que crece: miras humedad, luz y el avance de tus plantas. Cada video es <strong>corto</strong>, así que lo ves cuando te acomode y lo retomas cuando lo necesites. Avanzas <strong>a tu propio ritmo</strong>, en tu espacio y con tu agenda, y esa revisión diaria te ayuda a cuidar lo sembrado con calma.</> },
    { q: "3. ¿En cuánto tiempo veo mi primera cosecha?", a: <>El tiempo de tu primera cosecha depende del <strong>cultivo</strong>, de tu <strong>clima o zona</strong> y de la <strong>luz que recibe tu espacio</strong>. En el tablero de tiempos verás ejemplos reales: <strong>germinados en frasco, 5 a 12 días</strong>; <strong>microgreens, 8 a 16 días</strong>; <strong>cilantro, 21 a 28 días</strong>. Las hortalizas de fruto como <strong>calabacita, pepino o jitomate</strong> toman un poco más, alrededor de <strong>50 a 90 días</strong> según el clima y la luz. Por eso en el curso combinas cultivos rápidos con los de ciclo largo: empiezas a cosechar desde los primeros días mientras lo demás crece. <a href="#tiempos-cosecha">Consulta el tablero de tiempos por cultivo ↑</a></>, safety: true },
    { q: "4. ¿Necesito comprar un kit?", a: <>Primero aprendes <strong>con lo que ya tienes en casa</strong>: un frasco, una charola o una maceta. Así empiezas hoy, con materiales sencillos y pasos claros para ver crecer tus primeras siembras. Si más adelante quieres ahorrarte vueltas, visita <a href="/soluciones_dpap"><strong>Soluciones DPaP</strong></a>; el kit es <strong>opcional</strong> y tú eliges cuándo dar ese paso.</> },
    { q: "5. ¿Qué hacen con mis datos si me uno a los DelPatieros?", a: <>En <strong>Del Patio al Plato</strong> sabemos lo valiosa que es tu privacidad, por eso <strong>cuidamos y respetamos tus datos</strong>. Usamos tu correo para compartirte <strong>novedades, recursos útiles y avisos de nuestra comunidad</strong>, con <strong>baja en un solo clic</strong> cuando quieras. Más detalles en nuestro <a href="#aviso-de-privacidad" data-privacy><strong>Aviso de privacidad</strong></a>.</> },
  ];
}
