import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-illustration.png";
import { useLanguage } from "@/contexts/LanguageContext";
import ContactFormModal from "@/components/ContactFormModal";

const HeroSection = () => {
  const { t } = useLanguage();
  
  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float-delayed" />
      
      <div className="container mx-auto px-4 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full border border-secondary/20">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-sm font-medium text-secondary">{t('hero.badge')}</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              {t('hero.title')}
              <span className="block text-secondary">{t('hero.titleHighlight')}</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <ContactFormModal
                trigger={
                  <Button variant="hero" size="xl">
                    {t('hero.cta.primary')}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                }
              />
              <Button variant="hero-outline" size="xl">
                {t('hero.cta.secondary')}
              </Button>
            </div>
            
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground">{t('hero.stats.satisfaction')}</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">2.5x</div>
                <div className="text-sm text-muted-foreground">{t('hero.stats.students')}</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">500+</div>
                <div className="text-sm text-muted-foreground">{t('hero.stats.schools')}</div>
              </div>
            </div>
          </div>
          
          {/* Right image */}
          <div className="relative animate-fade-up-delayed">
            <div className="relative z-10">
              <img 
                src={heroImage} 
                alt="AI Education Technology helping students learn with personalized tutoring"
                className="w-full h-auto rounded-2xl shadow-elevated"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-card p-4 rounded-xl shadow-card border border-border animate-float z-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 gradient-accent rounded-full flex items-center justify-center">
                  <span className="text-secondary-foreground font-bold">AI</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground">{t('hero.feature.title')}</div>
                  <div className="text-sm text-muted-foreground">{t('hero.feature.desc')}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;