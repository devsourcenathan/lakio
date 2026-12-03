import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Check, X, Sparkles, Building2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const planConfig = [
  { 
    key: "free", 
    icon: Rocket, 
    color: "bg-muted text-muted-foreground",
    borderColor: "border-border",
    popular: false 
  },
  { 
    key: "pro", 
    icon: Sparkles, 
    color: "bg-primary text-primary-foreground",
    borderColor: "border-primary",
    popular: true 
  },
  { 
    key: "enterprise", 
    icon: Building2, 
    color: "bg-pop text-pop-foreground",
    borderColor: "border-pop",
    popular: false 
  },
];

const featureKeys = [
  "shops",
  "users",
  "products",
  "offline",
  "reports",
  "support",
  "api",
  "custom",
];

export const Pricing = () => {
  const { t } = useTranslation();

  const getFeatureValue = (planKey: string, featureKey: string) => {
    return t(`pricing.plans.${planKey}.features.${featureKey}`);
  };

  const renderFeatureValue = (value: string) => {
    if (value === "true") {
      return <Check className="w-5 h-5 text-success" />;
    }
    if (value === "false") {
      return <X className="w-5 h-5 text-muted-foreground/50" />;
    }
    return <span className="text-foreground font-medium">{value}</span>;
  };

  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-1/4 w-64 h-64 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-pop/30 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            {t("pricing.badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("pricing.title")}{" "}
            <span className="text-primary">{t("pricing.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("pricing.subtitle")}
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {planConfig.map((plan, index) => {
            const Icon = plan.icon;
            const delays = [0, 0.1, 0.2];
            const rotations = [-1, 0, 1];

            return (
              <motion.div
                key={plan.key}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: rotations[index] }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: delays[index] }}
                whileHover={{ rotate: 0, scale: 1.02, y: -5 }}
                className={`relative group ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full">
                      {t("pricing.popular")}
                    </span>
                  </div>
                )}
                <div className={`h-full flex flex-col p-6 rounded-2xl bg-card border-2 ${plan.borderColor} transition-all duration-300 hover:shadow-xl ${plan.popular ? 'shadow-lg' : ''}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-xl ${plan.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {t(`pricing.plans.${plan.key}.name`)}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {t(`pricing.plans.${plan.key}.description`)}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold text-foreground">
                        {t(`pricing.plans.${plan.key}.price`)}
                      </span>
                      <span className="text-muted-foreground">
                        {t(`pricing.plans.${plan.key}.period`)}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6 flex-grow">
                    {featureKeys.slice(0, 5).map((featureKey) => {
                      const value = getFeatureValue(plan.key, featureKey);
                      if (value === "false") return null;
                      return (
                        <li key={featureKey} className="flex items-center gap-3">
                          <Check className="w-5 h-5 text-success flex-shrink-0" />
                          <span className="text-muted-foreground text-sm">
                            {t(`pricing.featureLabels.${featureKey}`)}: {value === "true" ? "" : value}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <Button 
                    variant={plan.popular ? "default" : "outline"} 
                    className="w-full"
                    asChild
                  >
                    <a href="https://stock.sekuu.com/login?from=landing">
                      {t(`pricing.plans.${plan.key}.cta`)}
                    </a>
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">
            {t("pricing.comparison.title")}
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 text-muted-foreground font-medium">
                    {t("pricing.comparison.feature")}
                  </th>
                  {planConfig.map((plan) => (
                    <th key={plan.key} className="text-center py-4 px-4">
                      <span className={`font-bold ${plan.popular ? 'text-primary' : 'text-foreground'}`}>
                        {t(`pricing.plans.${plan.key}.name`)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {featureKeys.map((featureKey, index) => (
                  <motion.tr
                    key={featureKey}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border/50 hover:bg-muted/20 transition-colors"
                  >
                    <td className="py-4 px-4 text-foreground">
                      {t(`pricing.featureLabels.${featureKey}`)}
                    </td>
                    {planConfig.map((plan) => (
                      <td key={plan.key} className="text-center py-4 px-4">
                        {renderFeatureValue(getFeatureValue(plan.key, featureKey))}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-muted/20 border border-dashed border-border">
            <span className="text-2xl">🎯</span>
            <p className="text-muted-foreground text-sm md:text-base">
              {t("pricing.hint")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
