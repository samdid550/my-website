import { CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const HowItWorksSection = () => {
  const { t } = useLanguage();
  
  const steps = [
    {
      number: "01",
      titleKey: "howItWorks.step1.title",
      descKey: "howItWorks.step1.desc",
      pointKeys: ["howItWorks.step1.point1", "howItWorks.step1.point2", "howItWorks.step1.point3"],
    },
    {
      number: "02",
      titleKey: "howItWorks.step2.title",
      descKey: "howItWorks.step2.desc",
      pointKeys: ["howItWorks.step2.point1", "howItWorks.step2.point2", "howItWorks.step2.point3"],
    },
    {
      number: "03",
      titleKey: "howItWorks.step3.title",
      descKey: "howItWorks.step3.desc",
      pointKeys: ["howItWorks.step3.point1", "howItWorks.step3.point2", "howItWorks.step3.point3"],
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary rounded-full text-sm font-medium mb-4">
            {t('howItWorks.badge')}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {t('howItWorks.title')}
          </h2>
          <p className="text-xl text-muted-foreground">
            {t('howItWorks.subtitle')}
          </p>
        </div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex flex-col lg:flex-row gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-6xl font-bold text-secondary/20">{step.number}</span>
                  <h3 className="text-3xl font-bold text-foreground">{t(step.titleKey)}</h3>
                </div>
                <p className="text-lg text-muted-foreground">{t(step.descKey)}</p>
                <ul className="space-y-3">
                  {step.pointKeys.map((pointKey) => (
                    <li key={pointKey} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-foreground">{t(pointKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1">
                <div className="aspect-square max-w-md mx-auto bg-card rounded-2xl shadow-card border border-border p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 gradient-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-4xl font-bold text-secondary-foreground">{step.number}</span>
                    </div>
                    <p className="text-muted-foreground">Interactive demo coming soon</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;