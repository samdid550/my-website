/**
 * Approved BFE instructor-led courses.
 *
 * Add a record only after the owner confirms the actual course outline,
 * instructor, and commercial details. Course details are based on the recovered Carrd content.
 * No recordings, accounts or online checkout are part of the MVP.
 */
export type LocalizedText = { es: string; en: string };
export type CourseCategory = "oil-gas" | "engineering" | "technology" | "other";
export type CourseStatus = "open" | "upcoming" | "inquiry-only" | "closed";

export interface BfeCourse {
  slug: string;
  externalUrl?: string;
  category: CourseCategory;
  title: LocalizedText;
  summary: LocalizedText;
  status: CourseStatus;
  delivery: "live-online";
  syllabus: Array<{ title: LocalizedText; topics: LocalizedText[] }>;
  learningOutcomes?: LocalizedText[];
  audience?: LocalizedText;
  prerequisites?: LocalizedText;
  instructor?: LocalizedText;
  durationHours?: number;
  schedule?: LocalizedText;
  price?: { amount: number; currency: "CAD" | "USD" | "MXN" };
}

// Source: BFE-Catalogo-Carrd.md; detailed syllabus ordering. Spanish technical topics retained in both locales pending translation review.
export const publishedCourses: BfeCourse[] = [
  {
    "slug": "ingles-tecnico-petroleo",
    "externalUrl": "https://bfeoil.carrd.co/",
    "category": "oil-gas",
    "title": {
      "es": "Inglés Técnico para Profesionales del Petróleo",
      "en": "Technical English for Oil and Gas Professionals"
    },
    "summary": {
      "es": "Curso en línea dirigido a ingenieros y profesionales hispanohablantes del sector de petróleo y gas que buscan mejorar su capacidad para comunicar situaciones operacionales en inglés con claridad, precisión y confianza.",
      "en": "Live online course for Spanish-speaking oil and gas engineers and professionals seeking to communicate operational situations in English clearly, accurately and confidently."
    },
    "status": "inquiry-only",
    "delivery": "live-online",
    "syllabus": [
      {
        "title": {
          "es": "Habilidades de capacitación | Training Skills",
          "en": "Training Skills | Habilidades de capacitación"
        },
        "topics": [
          {
            "es": "Gramática: Present simple: to be",
            "en": "Grammar: Present simple: to be"
          },
          {
            "es": "Gramática: Present simple: negativas y preguntas",
            "en": "Grammar: Present simple: negativas y preguntas"
          },
          {
            "es": "Gramática: Partes de la oración",
            "en": "Grammar: Partes de la oración"
          },
          {
            "es": "Gramática: Formas de pregunta",
            "en": "Grammar: Formas de pregunta"
          },
          {
            "es": "Vocabulario: Identificación de equipos",
            "en": "Vocabulary: Identificación de equipos"
          },
          {
            "es": "Vocabulario: El alfabeto inglés",
            "en": "Vocabulary: El alfabeto inglés"
          },
          {
            "es": "Vocabulario: Opuestos",
            "en": "Vocabulary: Opuestos"
          },
          {
            "es": "Vocabulario: Formas y adjetivos de forma",
            "en": "Vocabulary: Formas y adjetivos de forma"
          },
          {
            "es": "Vocabulario: Colores",
            "en": "Vocabulary: Colores"
          },
          {
            "es": "Vocabulario: Puestos de la industria petrolera",
            "en": "Vocabulary: Puestos de la industria petrolera"
          },
          {
            "es": "Lenguaje funcional: Preguntas de capacitación",
            "en": "Functional language: Preguntas de capacitación"
          },
          {
            "es": "Lenguaje funcional: Preguntas personales básicas",
            "en": "Functional language: Preguntas personales básicas"
          },
          {
            "es": "Lenguaje funcional: Inglés social: conocer y presentar",
            "en": "Functional language: Inglés social: conocer y presentar"
          },
          {
            "es": "Lenguaje técnico: Lenguaje de capacitación",
            "en": "Technical language: Lenguaje de capacitación"
          }
        ]
      },
      {
        "title": {
          "es": "Números y medición | Numbers and Measurement",
          "en": "Numbers and Measurement | Números y medición"
        },
        "topics": [
          {
            "es": "Gramática: Sustantivos contables y no contables",
            "en": "Grammar: Sustantivos contables y no contables"
          },
          {
            "es": "Gramática: How much / how many",
            "en": "Grammar: How much / how many"
          },
          {
            "es": "Vocabulario: Números grandes y decimales",
            "en": "Vocabulary: Números grandes y decimales"
          },
          {
            "es": "Vocabulario: Fracciones",
            "en": "Vocabulary: Fracciones"
          },
          {
            "es": "Vocabulario: Porcentajes",
            "en": "Vocabulary: Porcentajes"
          },
          {
            "es": "Vocabulario: Números ordinales",
            "en": "Vocabulary: Números ordinales"
          },
          {
            "es": "Vocabulario: Unidades de medida",
            "en": "Vocabulary: Unidades de medida"
          },
          {
            "es": "Lenguaje funcional: Ordenar por jerarquía (ranking)",
            "en": "Functional language: Ordenar por jerarquía (ranking)"
          },
          {
            "es": "Lenguaje funcional: Medir",
            "en": "Functional language: Medir"
          },
          {
            "es": "Lenguaje funcional: Describir área y masa",
            "en": "Functional language: Describir área y masa"
          },
          {
            "es": "Lenguaje funcional: Decir la hora",
            "en": "Functional language: Decir la hora"
          },
          {
            "es": "Lenguaje técnico: Cálculos",
            "en": "Technical language: Cálculos"
          },
          {
            "es": "Lenguaje técnico: Medición de tuberías",
            "en": "Technical language: Medición de tuberías"
          },
          {
            "es": "Lenguaje técnico: Medición de presión",
            "en": "Technical language: Medición de presión"
          }
        ]
      },
      {
        "title": {
          "es": "Descripción de equipos | Describing Equipment",
          "en": "Describing Equipment | Descripción de equipos"
        },
        "topics": [
          {
            "es": "Gramática: Present simple passive",
            "en": "Grammar: Present simple passive"
          },
          {
            "es": "Gramática: Can para expresar habilidad",
            "en": "Grammar: Can para expresar habilidad"
          },
          {
            "es": "Vocabulario: Preposiciones de lugar",
            "en": "Vocabulary: Preposiciones de lugar"
          },
          {
            "es": "Vocabulario: Preposiciones de movimiento",
            "en": "Vocabulary: Preposiciones de movimiento"
          },
          {
            "es": "Lenguaje funcional: Describir el uso de herramientas de taller",
            "en": "Functional language: Describir el uso de herramientas de taller"
          },
          {
            "es": "Lenguaje funcional: Describir ubicación",
            "en": "Functional language: Describir ubicación"
          },
          {
            "es": "Lenguaje funcional: Describir equipos",
            "en": "Functional language: Describir equipos"
          },
          {
            "es": "Lenguaje técnico: Herramientas de taller y su uso",
            "en": "Technical language: Herramientas de taller y su uso"
          },
          {
            "es": "Lenguaje técnico: Medidores de nivel, presión y temperatura",
            "en": "Technical language: Medidores de nivel, presión y temperatura"
          },
          {
            "es": "Lenguaje técnico: Bombas",
            "en": "Technical language: Bombas"
          }
        ]
      },
      {
        "title": {
          "es": "Dar instrucciones | Giving Instructions",
          "en": "Giving Instructions | Dar instrucciones"
        },
        "topics": [
          {
            "es": "Gramática: Imperativos",
            "en": "Grammar: Imperativos"
          },
          {
            "es": "Gramática: Present continuous",
            "en": "Grammar: Present continuous"
          },
          {
            "es": "Vocabulario: Tipos de controles",
            "en": "Vocabulary: Tipos de controles"
          },
          {
            "es": "Vocabulario: Verbos de control",
            "en": "Vocabulary: Verbos de control"
          },
          {
            "es": "Vocabulario: Sinónimos",
            "en": "Vocabulary: Sinónimos"
          },
          {
            "es": "Lenguaje funcional: Dar advertencias",
            "en": "Functional language: Dar advertencias"
          },
          {
            "es": "Lenguaje funcional: Identificar situaciones peligrosas",
            "en": "Functional language: Identificar situaciones peligrosas"
          },
          {
            "es": "Lenguaje funcional: Señales con las manos",
            "en": "Functional language: Señales con las manos"
          },
          {
            "es": "Lenguaje técnico: Controles de grúas",
            "en": "Technical language: Controles de grúas"
          },
          {
            "es": "Lenguaje técnico: Sistemas de control",
            "en": "Technical language: Sistemas de control"
          },
          {
            "es": "Lenguaje técnico: Operaciones con grúas",
            "en": "Technical language: Operaciones con grúas"
          }
        ]
      },
      {
        "title": {
          "es": "Descripción de sistemas | Describing Systems",
          "en": "Describing Systems | Descripción de sistemas"
        },
        "topics": [
          {
            "es": "Gramática: Zero conditional",
            "en": "Grammar: Zero conditional"
          },
          {
            "es": "Vocabulario: Expresar ventajas y desventajas",
            "en": "Vocabulary: Expresar ventajas y desventajas"
          },
          {
            "es": "Vocabulario: Adverbios de frecuencia",
            "en": "Vocabulary: Adverbios de frecuencia"
          },
          {
            "es": "Lenguaje funcional: Describir diagramas",
            "en": "Functional language: Describir diagramas"
          },
          {
            "es": "Lenguaje funcional: Describir sistemas",
            "en": "Functional language: Describir sistemas"
          },
          {
            "es": "Lenguaje técnico: Sistemas de lazo abierto y cerrado",
            "en": "Technical language: Sistemas de lazo abierto y cerrado"
          },
          {
            "es": "Lenguaje técnico: Sistemas de alarma",
            "en": "Technical language: Sistemas de alarma"
          },
          {
            "es": "Lenguaje técnico: Circuitos eléctricos",
            "en": "Technical language: Circuitos eléctricos"
          },
          {
            "es": "Lenguaje técnico: Diagramas de proceso e instrumentación (P&ID)",
            "en": "Technical language: Diagramas de proceso e instrumentación (P&ID)"
          },
          {
            "es": "Lenguaje técnico: Medidores de flujo",
            "en": "Technical language: Medidores de flujo"
          }
        ]
      },
      {
        "title": {
          "es": "Seguridad | Safety",
          "en": "Safety | Seguridad"
        },
        "topics": [
          {
            "es": "Gramática: Past simple",
            "en": "Grammar: Past simple"
          },
          {
            "es": "Gramática: Past continuous",
            "en": "Grammar: Past continuous"
          },
          {
            "es": "Vocabulario: Partes del cuerpo",
            "en": "Vocabulary: Partes del cuerpo"
          },
          {
            "es": "Vocabulario: Tipos de lesiones",
            "en": "Vocabulary: Tipos de lesiones"
          },
          {
            "es": "Vocabulario: Formación de palabras",
            "en": "Vocabulary: Formación de palabras"
          },
          {
            "es": "Vocabulario: Palabras interrogativas",
            "en": "Vocabulary: Palabras interrogativas"
          },
          {
            "es": "Lenguaje funcional: Identificar peligros",
            "en": "Functional language: Identificar peligros"
          },
          {
            "es": "Lenguaje funcional: Evaluación de riesgos",
            "en": "Functional language: Evaluación de riesgos"
          },
          {
            "es": "Lenguaje funcional: Reportar incidentes",
            "en": "Functional language: Reportar incidentes"
          },
          {
            "es": "Lenguaje técnico: Señales de seguridad",
            "en": "Technical language: Señales de seguridad"
          },
          {
            "es": "Lenguaje técnico: Equipo de protección personal",
            "en": "Technical language: Equipo de protección personal"
          },
          {
            "es": "Lenguaje técnico: Equipo de seguridad",
            "en": "Technical language: Equipo de seguridad"
          },
          {
            "es": "Lenguaje técnico: Las 8 reglas de oro de seguridad de BP",
            "en": "Technical language: Las 8 reglas de oro de seguridad de BP"
          }
        ]
      },
      {
        "title": {
          "es": "Hacer comparaciones | Making Comparisons",
          "en": "Making Comparisons | Hacer comparaciones"
        },
        "topics": [
          {
            "es": "Gramática: Comparativos",
            "en": "Grammar: Comparativos"
          },
          {
            "es": "Gramática: Superlativos",
            "en": "Grammar: Superlativos"
          },
          {
            "es": "Gramática: as … as",
            "en": "Grammar: as … as"
          },
          {
            "es": "Vocabulario: Adverbios modificadores (much, slightly)",
            "en": "Vocabulary: Adverbios modificadores (much, slightly)"
          },
          {
            "es": "Lenguaje funcional: Describir objetos y materiales",
            "en": "Functional language: Describir objetos y materiales"
          },
          {
            "es": "Lenguaje funcional: Expresar similitudes y diferencias",
            "en": "Functional language: Expresar similitudes y diferencias"
          },
          {
            "es": "Lenguaje técnico: Estados de la materia",
            "en": "Technical language: Estados de la materia"
          },
          {
            "es": "Lenguaje técnico: Métodos de recuperación de petróleo",
            "en": "Technical language: Métodos de recuperación de petróleo"
          },
          {
            "es": "Lenguaje técnico: Refinación y productos del petróleo",
            "en": "Technical language: Refinación y productos del petróleo"
          },
          {
            "es": "Lenguaje técnico: Tipos de motor",
            "en": "Technical language: Tipos de motor"
          },
          {
            "es": "Lenguaje técnico: Cualidades de los metales",
            "en": "Technical language: Cualidades de los metales"
          },
          {
            "es": "Lenguaje técnico: Dispositivos de temperatura",
            "en": "Technical language: Dispositivos de temperatura"
          }
        ]
      },
      {
        "title": {
          "es": "Descripción de procesos | Describing Processes",
          "en": "Describing Processes | Descripción de procesos"
        },
        "topics": [
          {
            "es": "Gramática: Present perfect: experiencia pasada",
            "en": "Grammar: Present perfect: experiencia pasada"
          },
          {
            "es": "Gramática: Present perfect: pasado no terminado",
            "en": "Grammar: Present perfect: pasado no terminado"
          },
          {
            "es": "Vocabulario: Primeros auxilios",
            "en": "Vocabulary: Primeros auxilios"
          },
          {
            "es": "Vocabulario: Palabras de secuencia",
            "en": "Vocabulary: Palabras de secuencia"
          },
          {
            "es": "Vocabulario: yet y already",
            "en": "Vocabulary: yet y already"
          },
          {
            "es": "Vocabulario: Formación de palabras (2)",
            "en": "Vocabulary: Formación de palabras (2)"
          },
          {
            "es": "Lenguaje funcional: Secuenciar eventos",
            "en": "Functional language: Secuenciar eventos"
          },
          {
            "es": "Lenguaje funcional: Describir procesos",
            "en": "Functional language: Describir procesos"
          },
          {
            "es": "Lenguaje funcional: Describir experiencias pasadas",
            "en": "Functional language: Describir experiencias pasadas"
          },
          {
            "es": "Lenguaje funcional: Describir situaciones en curso",
            "en": "Functional language: Describir situaciones en curso"
          },
          {
            "es": "Lenguaje técnico: Pigging",
            "en": "Technical language: Pigging"
          },
          {
            "es": "Lenguaje técnico: Procedimientos seguros de levantamiento",
            "en": "Technical language: Procedimientos seguros de levantamiento"
          },
          {
            "es": "Lenguaje técnico: Bloqueo y etiquetado (lockout/tagout)",
            "en": "Technical language: Bloqueo y etiquetado (lockout/tagout)"
          },
          {
            "es": "Lenguaje técnico: Termostatos",
            "en": "Technical language: Termostatos"
          },
          {
            "es": "Lenguaje técnico: Técnicas de separación de petróleo",
            "en": "Technical language: Técnicas de separación de petróleo"
          }
        ]
      },
      {
        "title": {
          "es": "Expresar posibilidad | Expressing Possibility",
          "en": "Expressing Possibility | Expresar posibilidad"
        },
        "topics": [
          {
            "es": "Gramática: Verbos modales: obligación, consejo y necesidad",
            "en": "Grammar: Verbos modales: obligación, consejo y necesidad"
          },
          {
            "es": "Gramática: Modales en voz pasiva",
            "en": "Grammar: Modales en voz pasiva"
          },
          {
            "es": "Gramática: Second conditional",
            "en": "Grammar: Second conditional"
          },
          {
            "es": "Vocabulario: Expresiones técnicas e inglés sencillo",
            "en": "Vocabulary: Expresiones técnicas e inglés sencillo"
          },
          {
            "es": "Lenguaje funcional: Dar consejos",
            "en": "Functional language: Dar consejos"
          },
          {
            "es": "Lenguaje funcional: Expresar prohibición",
            "en": "Functional language: Expresar prohibición"
          },
          {
            "es": "Lenguaje funcional: Expresar posibilidad",
            "en": "Functional language: Expresar posibilidad"
          },
          {
            "es": "Lenguaje técnico: Diagnóstico y búsqueda de fallas",
            "en": "Technical language: Diagnóstico y búsqueda de fallas"
          },
          {
            "es": "Lenguaje técnico: Seguridad al conducir",
            "en": "Technical language: Seguridad al conducir"
          },
          {
            "es": "Lenguaje técnico: Charlas de seguridad (Tool Box Talks)",
            "en": "Technical language: Charlas de seguridad (Tool Box Talks)"
          },
          {
            "es": "Lenguaje técnico: Peligros de resbalones",
            "en": "Technical language: Peligros de resbalones"
          }
        ]
      }
    ],
    "instructor": {
      "es": "Samer Ibrahim — Ingeniero de Petróleo",
      "en": "Samer Ibrahim — Petroleum Engineer"
    },
    "durationHours": 30,
    "schedule": {
      "es": "Consultar fechas y horarios",
      "en": "Inquire about dates and times"
    }
  }
];

export function validateCourseCatalog(courses: BfeCourse[]): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();
  courses.forEach((course, index) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(course.slug)) errors.push(`Course ${index + 1}: invalid slug`);
    if (slugs.has(course.slug)) errors.push(`Course ${index + 1}: duplicate slug`);
    slugs.add(course.slug);
    if (!course.title.es.trim() || !course.title.en.trim()) errors.push(`Course ${index + 1}: missing title translation`);
    if (!course.summary.es.trim() || !course.summary.en.trim()) errors.push(`Course ${index + 1}: missing summary translation`);
    if (course.syllabus.length === 0) errors.push(`Course ${index + 1}: missing syllabus`);
  });
  return errors;
}
