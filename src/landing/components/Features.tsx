import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Shield,
  Store,
  Package,
  ShoppingCart,
  RefreshCw,
  Truck,
  WifiOff,
  BarChart3,
  Cloud,
  LucideIcon,
  Zap,
} from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const featureConfig: { 
  id: string; 
  icon: LucideIcon; 
  color: string; 
  highlight?: boolean;
  rotation?: number;
}[] = [
  { id: "auth", icon: Shield, color: "text-primary bg-primary/10", rotation: -1 },
  { id: "multi-shop", icon: Store, color: "text-pop bg-pop/10", highlight: true },
  { id: "stock", icon: Package, color: "text-success bg-success/10", rotation: 1 },
  { id: "sales", icon: ShoppingCart, color: "text-info bg-info/10" },
  { id: "subscriptions", icon: RefreshCw, color: "text-primary bg-primary/10", rotation: -1 },
  { id: "suppliers", icon: Truck, color: "text-pop bg-pop/10" },
  { id: "offline", icon: WifiOff, color: "text-success bg-success/10", highlight: true, rotation: 1 },
  { id: "reports", icon: BarChart3, color: "text-info bg-info/10" },
  { id: "cloud", icon: Cloud, color: "text-primary bg-primary/10", rotation: -1 },
];

export const Features = () => {
  const { t } = useTranslation();

  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-20 h-20 rounded-full bg-pop/10" />
      <div className="absolute bottom-40 left-10 w-16 h-16 rounded-full bg-success/10" />
      
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-info/10 text-info text-sm font-medium mb-4">
            {t("features.badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("features.title")}{" "}
            <span className="text-pop">{t("features.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("features.subtitle")}
          </p>
        </motion.div>

        {/* Feature grid - asymmetric */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureConfig.map((feature, index) => {
            const Icon = feature.icon;
            const delays = [0, 0.1, 0.15, 0.05, 0.2, 0.12, 0.08, 0.18, 0.25];
            
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: feature.rotation || 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: delays[index] }}
                whileHover={{ rotate: 0, scale: 1.02 }}
                className={feature.highlight ? "md:col-span-1 lg:row-span-1" : ""}
              >
                <Card className={`h-full transition-all duration-300 hover:shadow-xl border-2 ${
                  feature.highlight ? "border-pop/30 bg-gradient-to-br from-card to-pop/5" : "border-border hover:border-primary/30"
                }`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className={`p-3 rounded-xl ${feature.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      {feature.highlight && (
                        <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-pop/20 text-pop text-xs font-medium">
                          <Zap className="w-3 h-3" />
                          Populaire
                        </span>
                      )}
                    </div>
                    <CardTitle className="text-xl mt-4">
                      {t(`features.items.${feature.id}.title`)}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {t(`features.items.${feature.id}.description`)}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
