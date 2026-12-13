import { Mail, Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  
  const footerLinks = {
    [t('footer.product')]: [t('footer.features'), t('footer.howItWorks'), t('footer.testimonials')],
    [t('footer.company')]: [t('footer.about'), t('footer.careers'), t('footer.contact')],
    [t('footer.resources')]: [t('footer.blog'), t('footer.helpCenter'), t('footer.community')],
    [t('footer.legal')]: [t('footer.privacy'), t('footer.terms'), t('footer.cookies')],
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="/" className="flex items-center gap-2 mb-6">
              <img 
                src="https://bf-education.com/wp-content/uploads/2021/06/BFE-Logo-header-1.png" 
                alt="Bright Future Education Logo"
                className="h-10 w-auto brightness-0 invert"
              />
            </a>
            <p className="text-primary-foreground/70 mb-6 max-w-xs">
              {t('footer.description')}
            </p>
            <div className="space-y-3">
              <a href="mailto:info@bf-education.com" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Mail className="w-5 h-5" />
                info@bf-education.com
              </a>
              <a href="tel:+524461351355" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone className="w-5 h-5" />
                +52 446 135 1355
              </a>
              <a href="tel:+12896913728" className="flex items-center gap-3 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                <Phone className="w-5 h-5" />
                +1 289 691 3728
              </a>
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-semibold mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} Bright Future Education. {t('footer.rights')}
          </p>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/bf_education.s.c/" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-primary-foreground transition-colors">
              Instagram
            </a>
            <a href="https://www.linkedin.com/company/bf-education" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-primary-foreground transition-colors">
              LinkedIn
            </a>
            <a href="https://www.facebook.com/profile.php?id=100068202829967" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/50 hover:text-primary-foreground transition-colors">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;