import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const toggleLanguage = () => {
    const newLang = currentLang === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  return (
    <motion.button
      onClick={toggleLanguage}
      className="relative flex items-center gap-1 px-3 py-1.5 rounded-full bg-muted/30 hover:bg-muted/50 transition-colors text-sm font-medium"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className={currentLang === 'fr' ? 'text-foreground' : 'text-muted-foreground'}>
        FR
      </span>
      <span className="text-muted-foreground">/</span>
      <span className={currentLang === 'en' ? 'text-foreground' : 'text-muted-foreground'}>
        EN
      </span>
    </motion.button>
  );
};
