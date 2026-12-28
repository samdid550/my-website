import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, CalendarDays, Clock3, Mail, MonitorPlay, UserRound } from "lucide-react";
import { publishedCourses, type BfeCourse } from "@/data/courses";

interface Props { en: boolean; slug?: string; }

const local = (es: string, en: string, english: boolean) => english ? en : es;
const emailLink = (subject: string) => "mailto:info@bf-education.com?subject=" + encodeURIComponent(subject);

function CourseDetails({ course, en }: { course: BfeCourse; en: boolean }) {
  const t = (es: string, english: string) => local(es, english, en);
  return <article className="mt-12 rounded-2xl border border-slate-200 bg-[#FFF9ED] p-6 shadow-sm md:p-9">
    <Link to={en ? "/en/courses" : "/cursos"} className="text-sm font-semibold text-orange-800 hover:underline">{t("← Volver a cursos", "← Back to courses")}</Link>
    <p className="mt-8 text-sm font-bold uppercase tracking-wider text-orange-800">{t("Curso online en vivo", "Live online course")}</p>
    <h2 className="mt-3 text-3xl font-bold">{en ? course.title.en : course.title.es}</h2>
    <p className="mt-4 text-lg text-slate-600">{en ? course.summary.en : course.summary.es}</p>
    <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-600">
      <span className="inline-flex items-center gap-2"><MonitorPlay size={17}/>{t("Instructor en vivo", "Live instructor")}</span>
      {course.durationHours !== undefined && <span className="inline-flex items-center gap-2"><Clock3 size={17}/>{course.durationHours} {t("horas","hours")}</span>}
      {course.schedule && <span className="inline-flex items-center gap-2"><CalendarDays size={17}/>{en ? course.schedule.en : course.schedule.es}</span>}
      {course.instructor && <span className="inline-flex items-center gap-2"><UserRound size={17}/>{en ? course.instructor.en : course.instructor.es}</span>}
    </div>
    {course.slug === "ingles-tecnico-petroleo" && <div className="mt-6 rounded-xl bg-[#FFF0D3] p-5 text-slate-800"><p className="font-semibold">{t("Certificado de finalización · 3 módulos · 9 unidades","Completion certificate · 3 modules · 9 units")}</p></div>}
    {course.learningOutcomes && course.learningOutcomes.length > 0 && <section className="mt-10"><h3 className="text-xl font-bold">{t("Qué aprenderás", "What you will learn")}</h3><ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">{course.learningOutcomes.map((outcome, index)=><li key={index}>{en ? outcome.en : outcome.es}</li>)}</ul></section>}
    <section className="mt-10"><h3 className="flex items-center gap-2 text-2xl font-bold"><BookOpen size={22}/>{t("Temario", "Syllabus")}</h3>
      {course.slug === "ingles-tecnico-petroleo" ? <div className="mt-6 space-y-8">{[["Fundamentos","Foundations"],["Operación y seguridad","Operations and safety"],["Procesos y análisis","Processes and analysis"]].map((names,m)=><section key={m} className="rounded-xl border border-slate-200 overflow-hidden"><h4 className="bg-[#202A38] p-4 font-semibold text-white">{t("Módulo","Module")} {m+1} · {names[en?1:0]}</h4>{course.syllabus.slice(m*3,m*3+3).map((unit,i)=><details key={i} className="group border-b border-slate-200 last:border-0"><summary className="cursor-pointer p-5 font-semibold hover:bg-[#FFF0D3]">{m*3+i+1}. {en?unit.title.en:unit.title.es}</summary><div className="px-5 pb-5 grid gap-4 sm:grid-cols-2">{(en?["Grammar","Vocabulary","Functional language","Technical language"]:["Gramática","Vocabulario","Lenguaje funcional","Lenguaje técnico"]).map(category=><div key={category}><h5 className="font-semibold text-orange-800">{category}</h5><ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-slate-700">{unit.topics.map(topic=>en?topic.en:topic.es).filter(topic=>topic.startsWith(category+": ")).map((topic,j)=><li key={j}>{topic.slice(category.length+2)}</li>)}</ul></div>)}</div></details>)}</section>)}</div> : <div className="mt-6 space-y-8">{course.syllabus.map((unit,index)=><details open key={index} className="overflow-hidden rounded-xl border border-slate-200"><summary className="cursor-pointer bg-[#202A38] p-4 font-semibold text-white">{en?unit.title.en:unit.title.es}</summary><ul className="m-5 space-y-2 list-disc pl-5">{unit.topics.map((topic,i)=><li key={i}>{en?topic.en:topic.es}</li>)}</ul></details>)}</div>}
    </section>
    {course.audience && <section className="mt-8"><h3 className="font-semibold">{t("Dirigido a", "Audience")}</h3><p className="mt-2 text-slate-600">{en ? course.audience.en : course.audience.es}</p></section>}
    {course.prerequisites && <section className="mt-6"><h3 className="font-semibold">{t("Requisitos previos", "Prerequisites")}</h3><p className="mt-2 text-slate-600">{en ? course.prerequisites.en : course.prerequisites.es}</p></section>}
    {course.price && <p className="mt-8 font-semibold">{new Intl.NumberFormat(en ? "en-CA" : "es-MX", {style:"currency",currency:course.price.currency}).format(course.price.amount)}</p>}
    <a className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F97849] to-[#FF9B54] px-6 py-3 font-semibold text-[#202A38] hover:brightness-95" href={emailLink("BFE - "+course.title.es)}><Mail size={18}/>{t("Solicitar inscripción", "Inquire about enrollment")}</a>
    <p className="mt-3 text-xs text-slate-500">{t("Se abrirá tu aplicación de correo; no hay pago ni inscripción automática.", "Your email application will open; no payment or automatic enrollment is made.")}</p>
  </article>;
}


const groups = [
  {
    "label": [
      "Destacados",
      "Featured"
    ],
    "items": [
      [
        "Inglés técnico para profesionales del petróleo",
        "Technical English for Oil and Gas Professionals",
        "Vocabulario de campo • Reportes operativos • Comunicación con equipos internacionales",
        "Field terminology • Operations reports • Communicating with international teams"
      ],
      [
        "IA y machine learning en ingeniería de petróleo y gas",
        "AI and Machine Learning for Oil and Gas Engineering",
        "60 horas en 10 módulos, sin programación previa • Preparación de datos de pozos • Pronósticos de producción y evaluación de modelos",
        "60 hours across 10 modules, no coding experience required • Preparing well data • Production forecasts and model evaluation"
      ]
    ]
  },
  {
    "label": [
      "Diseño y construcción de pozos",
      "Well design and construction"
    ],
    "items": [
      [
        "Fluidos de perforación · Nivel básico",
        "Drilling Fluids · Entry Level",
        "Funciones y aditivos • Propiedades de lodos base agua (WBM) • Circulación y equipos de control de sólidos",
        "Functions and additives • Water-based mud (WBM) properties • Circulation and solids control equipment"
      ],
      [
        "Perforación y terminación de pozos",
        "Well Drilling and Completion",
        "Etapas de perforación • Revestimiento y cementación • Opciones de terminación",
        "Drilling phases • Casing and cementing • Completion options"
      ],
      [
        "Reparación mayor y menor de pozos",
        "Major and Minor Well Interventions",
        "Diagnóstico de fallas • Selección de la intervención • Evaluación del retorno a producción",
        "Failure diagnosis • Intervention selection • Return-to-production assessment"
      ],
      [
        "Diseño de pozos (VCDSE)",
        "Well Design (VCDSE)",
        "Objetivos del pozo • Comparación de alternativas • Seguimiento del diseño durante la ejecución",
        "Well objectives • Design alternatives • Tracking design performance during execution"
      ],
      [
        "Estimulación de pozos",
        "Well Stimulation",
        "Daño de formación • Acidificación y fracturamiento • Cambios en la productividad",
        "Formation damage • Acidizing and fracturing • Productivity changes"
      ],
      [
        "Perforación horizontal",
        "Horizontal Drilling",
        "Perfil direccional • Aterrizaje del pozo • Control de la trayectoria lateral",
        "Directional profile • Well landing • Lateral trajectory control"
      ]
    ]
  },
  {
    "label": [
      "Modelo estático",
      "Static reservoir modelling"
    ],
    "items": [
      [
        "Análisis e interpretación sísmica 3D",
        "3D Seismic Analysis and Interpretation",
        "Lectura de volúmenes sísmicos • Horizontes y fallas • Mapas estructurales",
        "Reading seismic volumes • Horizons and faults • Structural maps"
      ],
      [
        "Registros geofísicos e interpretación del modelo petrofísico",
        "Well Log Interpretation and Petrophysical Modelling",
        "Curvas de registros • Cálculo de porosidad • Estimación de saturación de agua",
        "Log curves • Porosity calculations • Water saturation estimates"
      ],
      [
        "Geología de superficie y de subsuelo",
        "Surface and Subsurface Geology",
        "Afloramientos • Correlación estratigráfica • Secciones geológicas",
        "Outcrops • Stratigraphic correlation • Geological cross sections"
      ],
      [
        "Análisis de núcleos y muestras de pared",
        "Core and Sidewall Sample Analysis",
        "Tipos de muestras • Porosidad y permeabilidad • Comparación con registros",
        "Sample types • Porosity and permeability • Comparison with well logs"
      ],
      [
        "Análisis del modelo estático integrado",
        "Integrated Static Model Analysis",
        "Integración de sísmica y pozos • Distribución de facies • Incertidumbre volumétrica",
        "Seismic and well data integration • Facies distribution • Volumetric uncertainty"
      ]
    ]
  },
  {
    "label": [
      "Modelo dinámico",
      "Dynamic reservoir modelling"
    ],
    "items": [
      [
        "Análisis nodal",
        "Nodal Analysis",
        "Afluencia del yacimiento • Pérdidas de presión en tubería • Punto de operación",
        "Reservoir inflow • Tubing pressure losses • Operating point"
      ],
      [
        "Análisis de pruebas de presión",
        "Pressure Test Analysis",
        "Pruebas de restauración • Derivada de presión • Permeabilidad y factor de daño",
        "Buildup tests • Pressure derivative • Permeability and skin factor"
      ],
      [
        "Análisis PVT",
        "PVT Analysis",
        "Comportamiento de fases • Presión de burbuja • Factores volumétricos",
        "Phase behaviour • Bubble point pressure • Formation volume factors"
      ],
      [
        "Pronóstico de producción",
        "Production Forecasting",
        "Historial de caudales • Curvas de declinación • Escenarios de producción",
        "Rate history • Decline curves • Production scenarios"
      ],
      [
        "Caracterización dinámica de yacimientos",
        "Dynamic Reservoir Characterization",
        "Evolución de presión • Conectividad entre pozos • Mecanismos de empuje",
        "Pressure trends • Interwell connectivity • Drive mechanisms"
      ]
    ]
  },
  {
    "label": [
      "Infraestructura",
      "Infrastructure"
    ],
    "items": [
      [
        "Análisis integral de la infraestructura de superficie",
        "Integrated Surface Infrastructure Analysis",
        "Flujo desde los pozos • Capacidad de separación • Restricciones de transporte",
        "Flow from wells • Separation capacity • Transport constraints"
      ],
      [
        "Simulación de redes",
        "Network Simulation",
        "Topología de la red • Balance de caudales • Perfiles de presión",
        "Network topology • Flow balance • Pressure profiles"
      ],
      [
        "Optimización de la infraestructura",
        "Infrastructure Optimization",
        "Cuellos de botella • Uso de la capacidad instalada • Alternativas de expansión",
        "Bottlenecks • Capacity utilization • Expansion options"
      ],
      [
        "Operaciones de las instalaciones de superficie",
        "Surface Facility Operations",
        "Recolección • Separación de fases • Monitoreo de variables operativas",
        "Gathering • Phase separation • Operating variable monitoring"
      ]
    ]
  },
  {
    "label": [
      "Seguridad, higiene y ambiente",
      "Health, safety and environment"
    ],
    "items": [
      [
        "Seguridad, higiene y ambiente",
        "Health, Safety and Environment",
        "Peligros laborales • Exposición ocupacional • Prevención de impactos ambientales",
        "Workplace hazards • Occupational exposure • Environmental impact prevention"
      ],
      [
        "Mecanismos de seguridad durante la perforación de pozos petroleros",
        "Safety Systems in Oil Well Drilling",
        "Riesgos de perforación • Barreras de pozo • Funciones de los equipos de protección",
        "Drilling hazards • Well barriers • Protective equipment functions"
      ],
      [
        "Gestión de calidad y ambiente",
        "Quality and Environmental Management",
        "Control documental • Indicadores ambientales • Auditorías y acciones correctivas",
        "Document control • Environmental indicators • Audits and corrective actions"
      ]
    ]
  },
  {
    "label": [
      "Análisis de proyectos",
      "Project analysis"
    ],
    "items": [
      [
        "Análisis económico y rentabilidad de proyectos",
        "Project Economics and Profitability",
        "Flujos de caja • Valor presente neto y tasa interna de retorno • Sensibilidad al precio",
        "Cash flows • Net present value and internal rate of return • Price sensitivity"
      ],
      [
        "Análisis de proyectos de exploración y explotación",
        "Exploration and Production Project Analysis",
        "Riesgo exploratorio • Escenarios de desarrollo • Comparación de inversiones",
        "Exploration risk • Development scenarios • Investment comparisons"
      ]
    ]
  }
];
const normalize=(x:string)=>x.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const slugFor=(row:string[])=>row[0].startsWith("Inglés")?"ingles-tecnico-petroleo":normalize(row[0]).replace(/[^a-z0-9]+/g,"-").replace(/-$/,"");
const catalog:BfeCourse[]=groups.flatMap(group=>group.items.map((row):BfeCourse=>{
  const slug=slugFor(row);
  const full=publishedCourses.find(c=>c.slug===slug);
  if(full) return full;
  const topics=row[2].split(" • ").map((es,i)=>({es,en:row[3].split(" • ")[i]}));
  return {slug,title:{es:row[0],en:row[1]},category:"oil-gas",status:"inquiry-only",delivery:"live-online",
    summary:{es:group.label[0],en:group.label[1]},
    syllabus:[{title:{es:"Contenido del curso",en:"Course outline"},topics}]};
}));
// Pexels photo IDs keyed by the shared Spanish and English route.
const photos: Record<string, number> = {
  "fluidos-de-perforacion-nivel-basico": 21047659,
  "perforacion-y-terminacion-de-pozos": 3207536,
  "reparacion-mayor-y-menor-de-pozos": 15391048,
  "diseno-de-pozos-vcdse": 3932298,
  "estimulacion-de-pozos": 13726337,
  "perforacion-horizontal": 16952913,
  "analisis-e-interpretacion-sismica-3d": 11110872,
  "registros-geofisicos-e-interpretacion-del-modelo-petrofisico": 33654713,
  "geologia-de-superficie-y-de-subsuelo": 35390816,
  "analisis-de-nucleos-y-muestras-de-pared": 5909436,
  "analisis-del-modelo-estatico-integrado": 18314357,
  "analisis-nodal": 12265849,
  "analisis-de-pruebas-de-presion": 38166366,
  "analisis-pvt": 8532836,
  "pronostico-de-produccion": 16862261,
  "caracterizacion-dinamica-de-yacimientos": 16133914,
  "analisis-integral-de-la-infraestructura-de-superficie": 15970032,
  "simulacion-de-redes": 36824351,
  "optimizacion-de-la-infraestructura": 9336587,
  "operaciones-de-las-instalaciones-de-superficie": 5884386,
  "seguridad-higiene-y-ambiente": 32845660,
  "mecanismos-de-seguridad-durante-la-perforacion-de-pozos-petroleros": 37510660,
  "gestion-de-calidad-y-ambiente": 2995864,
  "analisis-economico-y-rentabilidad-de-proyectos": 36950598,
  "analisis-de-proyectos-de-exploracion-y-explotacion": 20259607
};

// Decorative schematics, keyed to the corresponding photo. No measured data.
const diagrams: Record<number, [string,string]> = {
  "3932298": [
    "M26 8V27H74V8M33 27V49H67V27M40 49V74H60V49M12 8H88",
    "M48 8V70H52V8"
  ],
  "8532836": [
    "M9 7V70H95M13 63Q33 11 50 11T90 63",
    "M11 41H93M68 8V65"
  ],
  "9336587": [
    "M5 12H35V40H92M5 68H35V40",
    "M35 22H76V40M58 35L64 40L58 45M51 17L57 22L51 27"
  ],
  "11110872": [
    "M4 12L7 13L10 14L13 15L16 16L19 16L22 17L25 17L28 17L31 17L34 17L37 16L40 15L43 15L46 14L49 13L52 12L55 11L58 16L61 15L64 14L67 14L70 13L73 13L76 13L79 13L82 14L85 14L88 15L91 16L94 17 M4 19L7 20L10 21L13 22L16 22L19 23L22 23L25 23L28 23L31 23L34 22L37 21L40 21L43 20L46 19L49 18L52 17L55 16L58 21L61 20L64 20L67 19L70 19L73 19L76 19L79 20L82 20L85 21L88 22L91 23L94 24 M4 26L7 27L10 28L13 28L16 29L19 29L22 29L25 29L28 29L31 28L34 27L37 27L40 26L43 25L46 24L49 23L52 22L55 21L58 26L61 26L64 25L67 25L70 25L73 25L76 26L79 26L82 27L85 28L88 29L91 30L94 31 M4 33L7 34L10 34L13 35L16 35L19 35L22 35L25 35L28 34L31 33L34 33L37 32L40 31L43 30L46 29L49 28L52 27L55 26L58 32L61 31L64 31L67 31L70 31L73 32L76 32L79 33L82 34L85 35L88 36L91 37L94 38 M4 40L7 40L10 41L13 41L16 41L19 41L22 41L25 40L28 39L31 39L34 38L37 37L40 36L43 35L46 34L49 33L52 32L55 32L58 37L61 37L64 37L67 37L70 38L73 38L76 39L79 40L82 41L85 42L88 43L91 44L94 44 M4 46L7 47L10 47L13 47L16 47L19 47L22 46L25 45L28 45L31 44L34 43L37 42L40 41L43 40L46 39L49 38L52 38L55 37L58 43L61 43L64 43L67 44L70 44L73 45L76 46L79 47L82 48L85 49L88 50L91 50L94 51 M4 53L7 53L10 53L13 53L16 53L19 52L22 51L25 51L28 50L31 49L34 48L37 47L40 46L43 45L46 44L49 44L52 43L55 43L58 49L61 49L64 50L67 50L70 51L73 52L76 53L79 54L82 55L85 56L88 56L91 57L94 58 M4 59L7 59L10 59L13 59L16 58L19 57L22 57L25 56L28 55L31 54L34 53L37 52L40 51L43 50L46 50L49 49L52 49L55 49L58 55L61 56L64 56L67 57L70 58L73 59L76 60L79 61L82 62L85 62L88 63L91 64L94 64 M4 65L7 65L10 65L13 64L16 63L19 63L22 62L25 61L28 60L31 59L34 58L37 57L40 56L43 56L46 55L49 55L52 55L55 55L58 62L61 62L64 63L67 64L70 65L73 66L76 67L79 68L82 68L85 69L88 70L91 70L94 71 M4 71L7 71L10 70L13 69L16 69L19 68L22 67L25 66L28 65L31 64L34 63L37 62L40 62L43 61L46 61L49 61L52 61L55 62L58 68L61 69L64 70L67 71L70 72L73 73L76 74L79 74L82 75L85 76L88 76L91 77L94 77",
    "M47 6L69 76"
  ],
  "12265849": [
    "M9 7V70H95M12 12Q75 15 90 68",
    "M12 51Q38 72 88 8"
  ],
  "13726337": [
    "M45 5V48H55V5M5 34H40M60 34H95M5 64H95",
    "M50 48L30 38L20 45L7 39M50 48L29 55L14 51M50 48L66 41L80 48L94 40M50 48L68 56L87 52"
  ],
  "16133914": [
    "M4 27H96M4 66H96M18 7V51M82 7V51",
    "M20 47H75M68 41L75 47L68 53M20 38Q42 26 76 38M20 56Q42 68 76 56"
  ],
  "16862261": [
    "M9 7V70H95M12 12L20 23L26 20L32 34L39 32L47 43L52 40",
    "M52 40Q68 54 93 58M52 40L93 48M52 40L93 68"
  ],
  "16952913": [
    "M5 15H95M5 31H95M5 50H95M5 68H95",
    "M22 4V34Q22 59 47 59H93M87 54L93 59L87 64"
  ],
  "18314357": [
    "M5 26L8 28L11 29L14 31L17 32L20 33L23 33L26 34L29 34L32 34L35 33L38 32L41 31L44 30L47 29L50 27L53 26L56 24L59 22L62 21L65 20L68 19L71 18L74 18L77 18L80 18L83 19L86 20L89 21L92 22L95 24 M5 33L8 35L11 36L14 38L17 39L20 40L23 40L26 41L29 41L32 41L35 40L38 39L41 38L44 37L47 36L50 34L53 33L56 31L59 29L62 28L65 27L68 26L71 25L74 25L77 25L80 25L83 26L86 27L89 28L92 29L95 31 M5 40L8 42L11 43L14 45L17 46L20 47L23 47L26 48L29 48L32 48L35 47L38 46L41 45L44 44L47 43L50 41L53 40L56 38L59 36L62 35L65 34L68 33L71 32L74 32L77 32L80 32L83 33L86 34L89 35L92 36L95 38 M5 47L8 49L11 50L14 52L17 53L20 54L23 54L26 55L29 55L32 55L35 54L38 53L41 52L44 51L47 50L50 48L53 47L56 45L59 43L62 42L65 41L68 40L71 39L74 39L77 39L80 39L83 40L86 41L89 42L92 43L95 45 M5 54L8 56L11 57L14 59L17 60L20 61L23 61L26 62L29 62L32 62L35 61L38 60L41 59L44 58L47 57L50 55L53 54L56 52L59 50L62 49L65 48L68 47L71 46L74 46L77 46L80 46L83 47L86 48L89 49L92 50L95 52 M5 26L27 9H96V39L95 52M27 9V32",
    "M20 33V61M35 33V61M50 27V55M65 20V48M80 18V46"
  ],
  "21047659": [
    "M12 14H38V52H89V20H53V36H72V67H22V41",
    "M12 25H38M60 29H84M16 48L22 41L28 48M63 60L70 67L63 74"
  ],
  "33654713": [
    "M4 5H96V75H4ZM34 5V75M65 5V75",
    "M19 6L27 8L22 11L25 13L25 15L13 17L13 20L16 22L11 24L19 26L27 29L22 31L25 33L25 35L13 38L13 40L15 42L11 44L20 47L27 49L22 51L25 53L24 56L13 58L13 60L15 62L11 65L20 67L27 69L22 71L26 74 M60 6L53 8L45 11L48 13L43 15L42 17L53 20L54 22L53 24L60 26L53 29L45 31L48 33L43 35L42 38L53 40L54 42L53 44L60 47L53 49L45 51L48 53L43 56L42 58L53 60L54 62L54 65L60 67L52 69L45 71L48 74 M79 6L71 8L75 11L83 13L81 15L87 17L91 20L81 22L80 24L79 26L71 29L76 31L83 33L81 35L88 38L91 40L81 42L80 44L79 47L71 49L76 51L83 53L81 56L88 58L91 60L81 62L80 65L79 67L70 69L76 71L83 74"
  ],
  "36824351": [
    "M9 13H47V41H88M9 67H47V41M67 41V13H88M67 41V67H88",
    "M5 9H13V17H5ZM5 63H13V71H5ZM42 36H52V46H42ZM84 9H92V17H84ZM84 37H92V45H84ZM84 63H92V71H84Z"
  ],
  "36950598": [
    "M5 46H95M10 46V70H20V46M29 46V37H39V46M48 46V29H58V46M67 46V20H77V46",
    "M9 64L35 55L54 41L75 22L91 7"
  ],
  "38166366": [
    "M9 7V70H95M12 16Q36 40 46 58V60",
    "M46 60Q48 12 93 12"
  ]
};


function CoursePhoto({row}: {row:string[]}) {
  const id = photos[slugFor(row)];
  const url = (w:number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${Math.round(w*0.56)}`;
  return <div className="relative overflow-hidden bg-[#202A38]">
    <img alt="" loading={id ? "lazy" : "eager"} decoding="async"
      className={"w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 " + (id ? "aspect-video" : "aspect-[2/1]")}
      src={id ? url(640) : row[0].startsWith("IA ") ? "/artificial-intelligence.jpg" : "/technical-english.jpg"}
      srcSet={id ? [400,640,960].map(w=>url(w)+" "+w+"w").join(", ") : undefined}
      sizes="(min-width:1024px) 315px, (min-width:768px) 46vw, 94vw"
      onError={({currentTarget:img})=>{
        if(img.getAttribute("src")==="/oil-gas.jpg") return;
        img.removeAttribute("srcset");
        img.src="/oil-gas.jpg";
      }}
    />
    {diagrams[id] && <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-end bg-gradient-to-l from-[#202A38] via-[#202A38]/60 to-transparent pr-3">
      <svg viewBox="0 0 100 80" className="w-[42%]" fill="none" strokeLinejoin="round" strokeLinecap="round">
        <path d={diagrams[id][0]} stroke="#FFF9ED" strokeWidth="1.6"/>
        <path d={diagrams[id][1]} stroke="#FF985A" strokeWidth="2.4"/>
      </svg>
    </div>}
  </div>;
}

export default function CourseCatalog({ en, slug }: Props) {
  const t = (es: string, english: string) => local(es,english,en);
  const [query,setQuery]=useState("");
  const [area,setArea]=useState("");
  const lang=en?1:0;
  const results=groups.map(g=>({...g,items:g.items.filter(row=>(!area||area===g.label[0])&&normalize([...g.label,...row].join(" ")).includes(normalize(query.trim())))})).filter(g=>g.items.length);
  const count=results.reduce((n,g)=>n+g.items.length,0);
  if (slug) {
    const course = catalog.find(c=>c.slug===slug && c.status!=="closed");
    return course ? <CourseDetails en={en} course={course}/> : <div className="mt-12 rounded-xl border p-6"><h2 className="text-xl font-bold">{t("Curso no disponible","Course unavailable")}</h2><p className="mt-2 text-slate-600">{t("No tenemos información publicada para este curso.", "We don't have published information for this course.")}</p><Link to={en?"/en/courses":"/cursos"} className="mt-4 inline-block text-orange-700 underline">{t("Ver catálogo","View catalog")}</Link></div>;
  }

 return <section className="mt-10" aria-label={t("Catálogo","Catalog")}>
 <div className="rounded-2xl bg-[#202A38] p-6 text-white md:p-8">
 <p className="text-xs font-bold uppercase tracking-widest text-[#FF985A]">BFE / {t("Petróleo y gas","Oil and gas")}</p>
 <h2 className="my-3 text-3xl font-bold">{t("Catálogo de cursos","Course catalog")}</h2>
 <div className="grid gap-3 text-[#202A38] md:grid-cols-2">
 <input type="search" className="min-w-0 rounded-lg bg-white p-3" aria-label={t("Buscar","Search")} placeholder={t("Buscar por curso o tema","Search by course or topic")} value={query} onChange={e=>setQuery(e.target.value)}/>
 <select className="min-w-0 rounded-lg bg-white p-3" aria-label={t("Área","Area")} value={area} onChange={e=>setArea(e.target.value)}><option value="">{t("Todas las áreas","All areas")}</option>{groups.map(g=><option key={g.label[0]} value={g.label[0]}>{g.label[lang]}</option>)}</select></div>
 <div className="mt-4 flex justify-between text-sm"><span aria-live="polite">{count} {t("de 27 cursos","of 27 courses")}</span>{(query||area)&&<button className="underline" onClick={()=>{setQuery("");setArea("")}}>{t("Ver todos","Show all")}</button>}</div></div>
 {results.map(g=><section key={g.label[0]} className="mt-9">
 <h3 className="mb-4 border-l-4 border-[#FF985A] pl-3 text-xl font-bold">{g.label[lang]}</h3>
 <div className={"grid items-start gap-4 md:grid-cols-2 "+(g.label[0]==="Destacados"?"":"lg:grid-cols-3")}>{g.items.map(row=><article key={row[0]} className="group overflow-hidden rounded-xl border border-orange-200 bg-[#FFF9ED] shadow-sm">
 <CoursePhoto row={row}/>
 <details className="group p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">{row[lang]}<span aria-hidden="true" className="text-2xl text-orange-800 group-open:rotate-45">+</span></summary>
 <ul className="my-4 list-disc space-y-2 pl-5 text-sm text-slate-700">{row[2+lang].split(" • ").map(topic=><li key={topic}>{topic}</li>)}</ul>
 <div className="flex flex-wrap gap-4 text-sm font-bold text-orange-900"><Link className="underline" to={(en?"/en/courses/":"/cursos/")+slugFor(row)}>{t("Ver curso","View course")}</Link>
 <a href={emailLink("BFE - "+row[lang])}>{t("Consultar fechas y precios","Ask about dates and fees")} ↗</a></div></details></article>)}</div></section>)}
 </section>;
}
