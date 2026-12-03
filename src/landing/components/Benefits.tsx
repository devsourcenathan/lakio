import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { WifiOff, Zap, Plus, Smartphone } from "lucide-react";

const benefitConfig = [
  { key: "offline", icon: WifiOff, color: "bg-pop text-pop-foreground" },
  { key: "simple", icon: Zap, color: "bg-primary text-primary-foreground" },
  { key: "multi", icon: Plus, color: "bg-success text-success-foreground" },
  { key: "mobile", icon: Smartphone, color: "bg-info text-info-foreground" },
];

export const Benefits = () => {
  const { t } = useTranslation();

  return (
    <section id="benefits" className="py-24 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-pop/10 text-pop text-sm font-medium mb-4">
            {t("benefits.badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("benefits.title")}{" "}
            <span className="text-pop">{t("benefits.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("benefits.subtitle")}
          </p>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {benefitConfig.map((benefit, index) => {
            const Icon = benefit.icon;
            const delays = [0, 0.15, 0.08, 0.22];
            const rotations = [-1, 1, 1, -1];
            
            return (
              <motion.div
                key={benefit.key}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30, rotate: 0 }}
                whileInView={{ opacity: 1, x: 0, rotate: rotations[index] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: delays[index] }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                className="group"
              >
                <div className="flex items-start gap-5 p-6 rounded-2xl bg-card border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                  <div className={`p-4 rounded-xl ${benefit.color} flex-shrink-0`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {t(`benefits.items.${benefit.key}.title`)}
                    </h3>
                    <p className="text-muted-foreground">
                      {t(`benefits.items.${benefit.key}.description`)}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Honest message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-muted/20 border border-dashed border-border">
            <span className="text-2xl">💡</span>
            <p className="text-muted-foreground text-sm md:text-base">
              Conçu pour les réalités africaines : coupures de courant, connexion instable, équipes variées.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
