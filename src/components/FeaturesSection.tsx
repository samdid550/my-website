import { Brain, Users, BarChart3, MessageSquare, Shield, Zap } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const FeaturesSection = () => {
  const { t } = useLanguage();
  
  const features = [
    {
      icon: Brain,
      titleKey: "features.adaptive.title",
      descKey: "features.adaptive.desc",
    },
    {
      icon: Users,
      titleKey: "features.analytics.title",
      descKey: "features.analytics.desc",
    },
    {
      icon: BarChart3,
      titleKey: "features.collab.title",
      descKey: "features.collab.desc",
    },
    {
      icon: MessageSquare,
      titleKey: "features.assessment.title",
      descKey: "features.assessment.desc",
    },
    {
      icon: Shield,
      titleKey: "features.content.title",
      descKey: "features.content.desc",
    },
    {
      icon: Zap,
      titleKey: "features.integration.title",
      descKey: "features.integration.desc",
    },
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            {t('features.badge')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('features.title')}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t('features.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.titleKey}
              className="group p-8 rounded-2xl gradient-card border border-border hover:border-secondary/30 shadow-soft hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 gradient-accent rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{t(feature.titleKey)}</h3>
              <p className="text-muted-foreground leading-relaxed">{t(feature.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;