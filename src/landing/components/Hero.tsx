import { motion } from "framer-motion";
import { Package, ShoppingCart, RefreshCw, WifiOff, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

const pillarConfig = [
  { key: "stock", icon: Package, color: "bg-pop text-pop-foreground", delay: 0.1 },
  { key: "sales", icon: ShoppingCart, color: "bg-primary text-primary-foreground", delay: 0.2 },
  { key: "subscriptions", icon: RefreshCw, color: "bg-success text-success-foreground", delay: 0.35 },
];

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-2">
      {/* Decorative shapes - asymmetric and colorful */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Top right blob */}
        <motion.div
          className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-pop/20"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 5, 0]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Bottom left geometric */}
        <motion.div
          className="absolute -bottom-32 -left-32 w-80 h-80 bg-success/15 rotate-45"
          style={{ borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%" }}
          animate={{ 
            rotate: [45, 50, 45],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Center accent */}
        <div className="absolute top-1/3 left-1/4 w-4 h-4 rounded-full bg-info" />
        <div className="absolute top-1/2 right-1/3 w-3 h-3 rounded-full bg-pop" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 rounded-full bg-primary" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge - quirky style */}
        

          {/* Title with highlight */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight"
          >
            {t("hero.title")}{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-primary">{t("hero.titleHighlight")}</span>
              <motion.span 
                className="absolute -bottom-2 left-0 right-0 h-4 bg-pop/30 -z-0 -rotate-1"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.7 }}
              />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            {t("hero.subtitle")}
          </motion.p>

          {/* Pillars - varied sizes and rotations */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 md:gap-6 mb-12"
          >
            {pillarConfig.map((pillar, index) => {
              const Icon = pillar.icon;
              const rotation = index === 1 ? 0 : index === 0 ? -2 : 2;
              return (
                <motion.div
                  key={pillar.key}
                  initial={{ opacity: 0, y: 20, rotate: 0 }}
                  animate={{ opacity: 1, y: 0, rotate: rotation }}
                  transition={{ duration: 0.4, delay: pillar.delay }}
                  whileHover={{ scale: 1.05, rotate: 0 }}
                  className={`flex items-center gap-3 px-5 py-3 rounded-2xl ${pillar.color} shadow-lg`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-semibold">{t(`hero.pillars.${pillar.key}`)}</span>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="text-lg px-8 py-6 rounded-2xl shadow-lg" asChild>
                <a href="https://stock.sekuu.com/register?from=landing">{t("hero.ctaPrimary")}</a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                asChild 
                className="text-lg px-8 py-6 rounded-2xl border-2"
              >
                <a href="https://stock.sekuu.com/login?from=landing">{t("hero.ctaSecondary")}</a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{t("hero.ctaDisclaimer")}</p>
          </motion.div>

          {/* Fun fact banner */}
          {/* <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="mt-16 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-muted/20 border border-border"
          >
            <span className="text-2xl">🚀</span>
            <span className="text-sm text-muted-foreground">
              En développement actif — rejoignez les premiers utilisateurs
            </span>
          </motion.div> */}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-3 rounded-full bg-muted-foreground/50" />
        </motion.div>
      </motion.div>
    </section>
  );
};
