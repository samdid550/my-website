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

const supplied: Record<string,string> = {
  "ingles-tecnico-petroleo": "technical-english",
  "ia-y-machine-learning-en-ingenieria-de-petroleo-y-gas": "ai-oil",
  "fluidos-de-perforacion-nivel-basico": "drilling-fluids",
  "perforacion-y-terminacion-de-pozos": "well-drilling"
};

function CoursePhoto({row}: {row:string[]}) {
  const slug = slugFor(row);
  const name = supplied[slug];
  const id = photos[slug];
  const featured = name === "technical-english" || name === "ai-oil";
  const url = (w:number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${Math.round(w*0.56)}`;
  return <div className="overflow-hidden bg-[#202A38]">
    <img alt="" loading={featured ? "eager" : "lazy"} decoding="async"
      className={"w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 " + (featured ? "aspect-[16/10] object-top" : "aspect-video")}
      style={{objectPosition:name==="drilling-fluids"?"50% 78%":name==="well-drilling"?"50% 74%":undefined}}
      src={name ? "/courses/"+name+".svg" : url(640)}
      srcSet={name ? undefined : [400,640,960].map(w=>url(w)+" "+w+"w").join(", ")}
      sizes="(min-width:1024px) 315px, (min-width:768px) 46vw, 94vw"
      onError={({currentTarget:img})=>{
        if(img.getAttribute("src")==="/oil-gas.jpg") return;
        img.removeAttribute("srcset");
        img.src="/oil-gas.jpg";
      }}
    />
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
