import { Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  {
    quote: {
      en: "BFE has completely transformed how our students learn. We've seen a 40% improvement in test scores within the first semester.",
      es: "BFE ha transformado completamente la forma en que nuestros estudiantes aprenden. Hemos visto una mejora del 40% en las calificaciones durante el primer semestre."
    },
    author: "Dr. Sarah Chen",
    role: {
      en: "Principal, Lincoln High School",
      es: "Directora, Escuela Lincoln"
    },
    rating: 5,
  },
  {
    quote: {
      en: "The personalized learning paths mean no student gets left behind. Our teachers finally have the tools to help every child succeed.",
      es: "Las rutas de aprendizaje personalizadas aseguran que ningún estudiante se quede atrás. Nuestros maestros finalmente tienen las herramientas para ayudar a cada niño a tener éxito."
    },
    author: "Michael Rodriguez",
    role: {
      en: "Superintendent, Valley School District",
      es: "Superintendente, Distrito Escolar Valley"
    },
    rating: 5,
  },
  {
    quote: {
      en: "Parents love getting real-time updates on their children's progress. It's strengthened our school-family partnership immensely.",
      es: "A los padres les encanta recibir actualizaciones en tiempo real sobre el progreso de sus hijos. Ha fortalecido enormemente nuestra relación escuela-familia."
    },
    author: "Jennifer Thompson",
    role: {
      en: "Director of Technology, Westfield Academy",
      es: "Directora de Tecnología, Academia Westfield"
    },
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const { t, language } = useLanguage();
  
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            {t('testimonials.badge')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('testimonials.title')}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="p-8 rounded-2xl bg-card border border-border shadow-soft hover:shadow-card transition-all duration-300"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                ))}
              </div>
              <blockquote className="text-lg text-foreground mb-6 leading-relaxed">
                "{testimonial.quote[language]}"
              </blockquote>
              <div>
                <div className="font-semibold text-foreground">{testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role[language]}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;