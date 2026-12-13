import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'es';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    'nav.features': 'Features',
    'nav.howItWorks': 'How It Works',
    'nav.testimonials': 'Testimonials',
    'nav.login': 'Log In',
    'nav.getStarted': 'Get Started',
    
    // Hero
    'hero.badge': 'Bright Future Education',
    'hero.title': 'The Future of',
    'hero.titleHighlight': 'Learning is Here',
    'hero.subtitle': 'Empower your institution with AI-powered educational tools that adapt to every student\'s unique learning journey.',
    'hero.cta.primary': 'Start Free Trial',
    'hero.cta.secondary': 'Watch Demo',
    'hero.stats.schools': 'Partner Schools',
    'hero.stats.students': 'Students Helped',
    'hero.stats.satisfaction': 'Satisfaction Rate',
    'hero.feature.title': 'Adaptive Learning',
    'hero.feature.desc': 'AI adjusts to each student',
    
    // Features
    'features.badge': 'Why Choose Us',
    'features.title': 'Features Designed for Modern Education',
    'features.subtitle': 'Everything you need to transform learning experiences',
    'features.adaptive.title': 'Adaptive Learning Paths',
    'features.adaptive.desc': 'AI-powered curriculum that adjusts to each student\'s pace and learning style.',
    'features.analytics.title': 'Real-time Analytics',
    'features.analytics.desc': 'Comprehensive dashboards providing insights into student progress and engagement.',
    'features.collab.title': 'Collaborative Tools',
    'features.collab.desc': 'Foster teamwork with interactive group projects and peer learning features.',
    'features.assessment.title': 'Smart Assessments',
    'features.assessment.desc': 'Automated grading with detailed feedback to help students improve.',
    'features.content.title': 'Content Library',
    'features.content.desc': 'Access thousands of curated educational resources across subjects.',
    'features.integration.title': 'Easy Integration',
    'features.integration.desc': 'Seamlessly connect with existing school systems and LMS platforms.',
    
    // How It Works
    'howItWorks.badge': 'Simple Process',
    'howItWorks.title': 'How It Works',
    'howItWorks.subtitle': 'Get started in three simple steps',
    'howItWorks.step1.title': 'Quick Setup',
    'howItWorks.step1.desc': 'Our team helps you configure the platform for your institution\'s specific needs.',
    'howItWorks.step1.point1': 'Customized curriculum mapping',
    'howItWorks.step1.point2': 'User account creation',
    'howItWorks.step1.point3': 'System integration support',
    'howItWorks.step2.title': 'Teacher Training',
    'howItWorks.step2.desc': 'Comprehensive training sessions to ensure your educators are confident using all features.',
    'howItWorks.step2.point1': 'Live training workshops',
    'howItWorks.step2.point2': 'On-demand video tutorials',
    'howItWorks.step2.point3': '24/7 support access',
    'howItWorks.step3.title': 'Launch & Support',
    'howItWorks.step3.desc': 'Go live with ongoing support to ensure success for your institution.',
    'howItWorks.step3.point1': 'Dedicated success manager',
    'howItWorks.step3.point2': 'Regular check-ins',
    'howItWorks.step3.point3': 'Continuous updates',
    
    // Testimonials
    'testimonials.badge': 'What Educators Say',
    'testimonials.title': 'Trusted by Educators Worldwide',
    'testimonials.subtitle': 'See how schools are transforming education with our platform',
    
    // CTA
    'cta.title': 'Ready to Transform Your School?',
    'cta.subtitle': 'Join hundreds of institutions already using our platform to deliver personalized, effective education.',
    'cta.button': 'Get Started Today',
    'cta.contact': 'Contact Sales',
    
    // Footer
    'footer.description': 'Empowering educators with AI-powered tools for personalized learning experiences.',
    'footer.product': 'Product',
    'footer.company': 'Company',
    'footer.resources': 'Resources',
    'footer.legal': 'Legal',
    'footer.rights': 'All rights reserved.',
    'footer.features': 'Features',
    'footer.howItWorks': 'How It Works',
    'footer.testimonials': 'Testimonials',
    'footer.about': 'About Us',
    'footer.careers': 'Careers',
    'footer.contact': 'Contact',
    'footer.blog': 'Blog',
    'footer.helpCenter': 'Help Center',
    'footer.community': 'Community',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.cookies': 'Cookie Policy',
  },
  es: {
    // Navbar
    'nav.features': 'Características',
    'nav.howItWorks': 'Cómo Funciona',
    'nav.testimonials': 'Testimonios',
    'nav.login': 'Iniciar Sesión',
    'nav.getStarted': 'Comenzar',
    
    // Hero
    'hero.badge': 'Bright Future Education',
    'hero.title': 'El Futuro del',
    'hero.titleHighlight': 'Aprendizaje está Aquí',
    'hero.subtitle': 'Potencia tu institución con herramientas educativas impulsadas por IA que se adaptan al viaje de aprendizaje único de cada estudiante.',
    'hero.cta.primary': 'Prueba Gratuita',
    'hero.cta.secondary': 'Ver Demo',
    'hero.stats.schools': 'Escuelas Asociadas',
    'hero.stats.students': 'Estudiantes Ayudados',
    'hero.stats.satisfaction': 'Tasa de Satisfacción',
    'hero.feature.title': 'Aprendizaje Adaptativo',
    'hero.feature.desc': 'La IA se adapta a cada estudiante',
    
    // Features
    'features.badge': 'Por Qué Elegirnos',
    'features.title': 'Características Diseñadas para la Educación Moderna',
    'features.subtitle': 'Todo lo que necesitas para transformar las experiencias de aprendizaje',
    'features.adaptive.title': 'Rutas de Aprendizaje Adaptativas',
    'features.adaptive.desc': 'Currículo impulsado por IA que se ajusta al ritmo y estilo de aprendizaje de cada estudiante.',
    'features.analytics.title': 'Análisis en Tiempo Real',
    'features.analytics.desc': 'Paneles completos que proporcionan información sobre el progreso y la participación de los estudiantes.',
    'features.collab.title': 'Herramientas Colaborativas',
    'features.collab.desc': 'Fomenta el trabajo en equipo con proyectos grupales interactivos y funciones de aprendizaje entre pares.',
    'features.assessment.title': 'Evaluaciones Inteligentes',
    'features.assessment.desc': 'Calificación automatizada con retroalimentación detallada para ayudar a los estudiantes a mejorar.',
    'features.content.title': 'Biblioteca de Contenido',
    'features.content.desc': 'Accede a miles de recursos educativos curados en todas las materias.',
    'features.integration.title': 'Integración Fácil',
    'features.integration.desc': 'Conéctate sin problemas con los sistemas escolares existentes y plataformas LMS.',
    
    // How It Works
    'howItWorks.badge': 'Proceso Simple',
    'howItWorks.title': 'Cómo Funciona',
    'howItWorks.subtitle': 'Comienza en tres simples pasos',
    'howItWorks.step1.title': 'Configuración Rápida',
    'howItWorks.step1.desc': 'Nuestro equipo te ayuda a configurar la plataforma según las necesidades específicas de tu institución.',
    'howItWorks.step1.point1': 'Mapeo curricular personalizado',
    'howItWorks.step1.point2': 'Creación de cuentas de usuario',
    'howItWorks.step1.point3': 'Soporte de integración de sistemas',
    'howItWorks.step2.title': 'Capacitación Docente',
    'howItWorks.step2.desc': 'Sesiones de capacitación completas para asegurar que tus educadores estén seguros usando todas las funciones.',
    'howItWorks.step2.point1': 'Talleres de capacitación en vivo',
    'howItWorks.step2.point2': 'Tutoriales en video bajo demanda',
    'howItWorks.step2.point3': 'Acceso a soporte 24/7',
    'howItWorks.step3.title': 'Lanzamiento y Soporte',
    'howItWorks.step3.desc': 'Lanza con soporte continuo para asegurar el éxito de tu institución.',
    'howItWorks.step3.point1': 'Gerente de éxito dedicado',
    'howItWorks.step3.point2': 'Revisiones regulares',
    'howItWorks.step3.point3': 'Actualizaciones continuas',
    
    // Testimonials
    'testimonials.badge': 'Lo Que Dicen los Educadores',
    'testimonials.title': 'Confiado por Educadores en Todo el Mundo',
    'testimonials.subtitle': 'Mira cómo las escuelas están transformando la educación con nuestra plataforma',
    
    // CTA
    'cta.title': '¿Listo para Transformar tu Escuela?',
    'cta.subtitle': 'Únete a cientos de instituciones que ya usan nuestra plataforma para ofrecer educación personalizada y efectiva.',
    'cta.button': 'Comenzar Hoy',
    'cta.contact': 'Contactar Ventas',
    
    // Footer
    'footer.description': 'Empoderando a los educadores con herramientas impulsadas por IA para experiencias de aprendizaje personalizadas.',
    'footer.product': 'Producto',
    'footer.company': 'Empresa',
    'footer.resources': 'Recursos',
    'footer.legal': 'Legal',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.features': 'Características',
    'footer.howItWorks': 'Cómo Funciona',
    'footer.testimonials': 'Testimonios',
    'footer.about': 'Sobre Nosotros',
    'footer.careers': 'Carreras',
    'footer.contact': 'Contacto',
    'footer.blog': 'Blog',
    'footer.helpCenter': 'Centro de Ayuda',
    'footer.community': 'Comunidad',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.cookies': 'Política de Cookies',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
