import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import ContactFormModal from "@/components/ContactFormModal";

const CTASection = () => {
  const { t } = useLanguage();
  
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-12 md:p-20">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />
          
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
              {t('cta.title')}
            </h2>
            <p className="text-xl text-primary-foreground/80 mb-10">
              {t('cta.subtitle')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <ContactFormModal
                trigger={
                  <Button variant="hero" size="xl">
                    {t('cta.button')}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                }
              />
              <ContactFormModal
                trigger={
                  <Button 
                    size="xl"
                    className="bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/20 hover:bg-primary-foreground/20"
                  >
                    {t('cta.contact')}
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;