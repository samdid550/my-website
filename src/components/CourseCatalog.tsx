import { Link } from "react-router-dom";
import { BookOpen, CalendarDays, Clock3, Mail, MonitorPlay, ArrowRight, UserRound } from "lucide-react";
import { publishedCourses, type BfeCourse } from "@/data/courses";

interface Props { en: boolean; slug?: string; }

const local = (es: string, en: string, english: boolean) => english ? en : es;
const coursePath = (course: BfeCourse, en: boolean) => (en ? "/en/courses/" : "/cursos/") + course.slug;
const emailLink = (subject: string) => "mailto:info@bf-education.com?subject=" + encodeURIComponent(subject);

function CourseDetails({ course, en }: { course: BfeCourse; en: boolean }) {
  const t = (es: string, english: string) => local(es, english, en);
  return <article className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-9">
    <Link to={en ? "/en/courses" : "/cursos"} className="text-sm font-semibold text-teal-800 hover:underline">{t("← Volver a cursos", "← Back to courses")}</Link>
    <p className="mt-8 text-sm font-bold uppercase tracking-wider text-teal-800">{t("Curso online en vivo", "Live online course")}</p>
    <h2 className="mt-3 text-3xl font-bold">{en ? course.title.en : course.title.es}</h2>
    <p className="mt-4 text-lg text-slate-600">{en ? course.summary.en : course.summary.es}</p>
    <div className="mt-6 flex flex-wrap gap-5 text-sm text-slate-600">
      <span className="inline-flex items-center gap-2"><MonitorPlay size={17}/>{t("Instructor en vivo", "Live instructor")}</span>
      {course.durationHours !== undefined && <span className="inline-flex items-center gap-2"><Clock3 size={17}/>{course.durationHours} {t("horas","hours")}</span>}
      {course.schedule && <span className="inline-flex items-center gap-2"><CalendarDays size={17}/>{en ? course.schedule.en : course.schedule.es}</span>}
      {course.instructor && <span className="inline-flex items-center gap-2"><UserRound size={17}/>{en ? course.instructor.en : course.instructor.es}</span>}
    </div>
    {course.slug === "ingles-tecnico-petroleo" && <div className="mt-6 rounded-xl bg-orange-50 p-5 text-slate-800"><p className="font-semibold">{t("Certificado de finalización · 3 módulos · 9 unidades","Completion certificate · 3 modules · 9 units")}</p><a className="mt-4 inline-flex rounded-lg bg-orange-700 px-5 py-3 font-semibold text-white hover:bg-orange-800" href={emailLink("Inscripción Curso Inglés Técnico")}>{t("Solicitar información e inscripción","Request enrollment information")}</a></div>}
    {course.learningOutcomes && course.learningOutcomes.length > 0 && <section className="mt-10"><h3 className="text-xl font-bold">{t("Qué aprenderás", "What you will learn")}</h3><ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">{course.learningOutcomes.map((outcome, index)=><li key={index}>{en ? outcome.en : outcome.es}</li>)}</ul></section>}
    <section className="mt-10"><h3 className="flex items-center gap-2 text-2xl font-bold"><BookOpen size={22}/>{t("Temario", "Syllabus")}</h3>
      {course.slug === "ingles-tecnico-petroleo" ? <div className="mt-6 space-y-8">{[["Fundamentos","Foundations"],["Operación y seguridad","Operations and safety"],["Procesos y análisis","Processes and analysis"]].map((names,m)=><section key={m} className="rounded-xl border border-slate-200 overflow-hidden"><h4 className="bg-slate-900 p-4 font-semibold text-white">{t("Módulo","Module")} {m+1} · {names[en?1:0]}</h4>{course.syllabus.slice(m*3,m*3+3).map((unit,i)=><details key={i} className="group border-b border-slate-200 last:border-0"><summary className="cursor-pointer p-5 font-semibold hover:bg-orange-50">{m*3+i+1}. {en?unit.title.en:unit.title.es}</summary><div className="px-5 pb-5 grid gap-4 sm:grid-cols-2">{(en?["Grammar","Vocabulary","Functional language","Technical language"]:["Gramática","Vocabulario","Lenguaje funcional","Lenguaje técnico"]).map(category=><div key={category}><h5 className="font-semibold text-orange-800">{category}</h5><ul className="mt-2 list-disc pl-5 space-y-1 text-sm text-slate-700">{unit.topics.map(topic=>en?topic.en:topic.es).filter(topic=>topic.startsWith(category+": ")).map((topic,j)=><li key={j}>{topic.slice(category.length+2)}</li>)}</ul></div>)}</div></details>)}</section>)}</div> : <div className="mt-4 space-y-4">{course.syllabus.map((unit,index)=><details key={index} className="rounded-lg border p-5"><summary className="cursor-pointer font-semibold">{en?unit.title.en:unit.title.es}</summary><ul className="mt-3 list-disc pl-5">{unit.topics.map((topic,i)=><li key={i}>{en?topic.en:topic.es}</li>)}</ul></details>)}</div>}
    </section>
    {course.audience && <section className="mt-8"><h3 className="font-semibold">{t("Dirigido a", "Audience")}</h3><p className="mt-2 text-slate-600">{en ? course.audience.en : course.audience.es}</p></section>}
    {course.prerequisites && <section className="mt-6"><h3 className="font-semibold">{t("Requisitos previos", "Prerequisites")}</h3><p className="mt-2 text-slate-600">{en ? course.prerequisites.en : course.prerequisites.es}</p></section>}
    {course.price && <p className="mt-8 font-semibold">{new Intl.NumberFormat(en ? "en-CA" : "es-MX", {style:"currency",currency:course.price.currency}).format(course.price.amount)}</p>}
    <a className="mt-8 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-6 py-3 font-semibold text-white hover:bg-teal-800" href={emailLink("BFE - "+course.title.es)}><Mail size={18}/>{t("Solicitar inscripción", "Inquire about enrollment")}</a>
    <p className="mt-3 text-xs text-slate-500">{t("Se abrirá tu aplicación de correo; no hay pago ni inscripción automática.", "Your email application will open; no payment or automatic enrollment is made.")}</p>
  </article>;
}

export default function CourseCatalog({ en, slug }: Props) {
  const t = (es: string, english: string) => local(es,english,en);
  if (slug) {
    const course = publishedCourses.find(c=>c.slug===slug && c.status!=="closed");
    return course ? <CourseDetails en={en} course={course}/> : <div className="mt-12 rounded-xl border p-6"><h2 className="text-xl font-bold">{t("Curso no disponible","Course unavailable")}</h2><p className="mt-2 text-slate-600">{t("No tenemos información publicada para este curso.", "We don't have published information for this course.")}</p><Link to={en?"/en/courses":"/cursos"} className="mt-4 inline-block text-teal-700 underline">{t("Ver catálogo","View catalog")}</Link></div>;
  }
  return <section className="mt-12" aria-labelledby="courses-heading">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-sm font-bold uppercase tracking-widest text-teal-700">{t("Cursos en vivo", "Live courses")}</p><h2 id="courses-heading" className="mt-2 text-3xl font-bold">{t("Catálogo de formación profesional", "Professional training catalog")}</h2></div></div>
    {publishedCourses.length ? <div className="mt-8 grid gap-5 md:grid-cols-2">{publishedCourses.filter(c=>c.status!=="closed").map(course=><article key={course.slug} className="flex flex-col rounded-xl border border-slate-200 p-6 shadow-sm"><p className="text-sm font-bold uppercase tracking-wider text-teal-700">{t("Online en vivo","Live online")}</p><h3 className="mt-3 text-xl font-bold">{en?course.title.en:course.title.es}</h3><p className="mt-3 flex-1 text-slate-600">{en?course.summary.en:course.summary.es}</p><Link to={coursePath(course,en)} className="mt-6 inline-flex items-center gap-2 font-semibold text-teal-800">{t("Ver temario","View syllabus")}<ArrowRight size={18}/></Link></article>)}</div> : <div className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-7"><h3 className="text-xl font-bold text-slate-900">{t("Consulta nuestra oferta de capacitación", "Ask about our training programs")}</h3><p className="mt-3 max-w-2xl text-slate-700">{t("Estamos preparando el catálogo de cursos y sus temarios. Podemos compartir información sobre formación en petróleo y gas y futuras sesiones en vivo.", "We are preparing the course catalog and syllabuses. Contact us about oil and gas training and future live sessions.")}</p><a href={emailLink("BFE - Interés en cursos profesionales")} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"><Mail size={18}/>{t("Solicitar información", "Request information")}</a></div>}
    <div className="mt-8 rounded-xl bg-slate-100 p-6"><h3 className="text-xl font-bold">{t("Cómo funcionan nuestros cursos", "How our courses work")}</h3><ol className="mt-4 grid gap-4 md:grid-cols-3"><li><strong>01. {t("Explora", "Explore")}</strong><p className="mt-2 text-sm text-slate-600">{t("Conoce el temario y las características de cada curso.", "Review the course syllabus and details.")}</p></li><li><strong>02. {t("Consulta", "Inquire")}</strong><p className="mt-2 text-sm text-slate-600">{t("Envía un correo indicando el curso de tu interés.", "Send an email identifying the course you are interested in.")}</p></li><li><strong>03. {t("Coordina", "Coordinate")}</strong><p className="mt-2 text-sm text-slate-600">{t("Confirma disponibilidad, fechas y condiciones directamente con BFE.", "Confirm availability, dates and enrollment details directly with BFE.")}</p></li></ol></div>
    <p className="mt-7 text-sm text-slate-600">{t("También puedes consultar nuestra página actual de cursos:", "You can also visit our existing course website:")} <a href="https://bfeoil.carrd.co/" className="font-semibold text-teal-800 underline" target="_blank" rel="noopener noreferrer">BFE Oil</a>.</p>
  </section>;
}
