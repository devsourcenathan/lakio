import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Crown, UserCog, User, Check, LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const roleConfig: {
  id: string;
  icon: LucideIcon;
  gradient: string;
  iconBg: string;
  rotation: number;
}[] = [
  { 
    id: "owner", 
    icon: Crown, 
    gradient: "from-pop/20 to-pop/5",
    iconBg: "bg-pop text-pop-foreground",
    rotation: -2
  },
  { 
    id: "manager", 
    icon: UserCog, 
    gradient: "from-primary/20 to-primary/5",
    iconBg: "bg-primary text-primary-foreground",
    rotation: 0
  },
  { 
    id: "staff", 
    icon: User, 
    gradient: "from-success/20 to-success/5",
    iconBg: "bg-success text-success-foreground",
    rotation: 2
  },
];

export const Roles = () => {
  const { t } = useTranslation();

  return (
    <section id="roles" className="py-24 bg-muted/10 relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-10 left-1/4 w-32 h-32 rounded-full bg-primary/5" />
      <div className="absolute bottom-20 right-1/4 w-24 h-24 rounded-full bg-pop/5" />
      
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-medium mb-4">
            {t("roles.badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t("roles.title")}{" "}
            <span className="text-success">{t("roles.titleHighlight")}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("roles.subtitle")}
          </p>
        </motion.div>

        {/* Role cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {roleConfig.map((role, index) => {
            const Icon = role.icon;
            const permissions = t(`roles.items.${role.id}.permissions`, { returnObjects: true }) as string[];
            
            return (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0, rotate: role.rotation }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ rotate: 0, y: -8 }}
                className="group"
              >
                <Card className={`h-full bg-gradient-to-br ${role.gradient} border-2 border-transparent hover:border-primary/20 transition-all duration-300 hover:shadow-xl`}>
                  <CardHeader className="text-center pb-2">
                    {/* Avatar style icon */}
                    <motion.div 
                      className={`mx-auto w-20 h-20 rounded-2xl ${role.iconBg} flex items-center justify-center shadow-lg mb-4`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className="w-10 h-10" />
                    </motion.div>
                    <CardTitle className="text-2xl">{t(`roles.items.${role.id}.title`)}</CardTitle>
                    <p className="text-muted-foreground text-sm">{t(`roles.items.${role.id}.subtitle`)}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {permissions.map((permission, permIndex) => (
                        <motion.li
                          key={permIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + permIndex * 0.1 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 text-success" />
                          </div>
                          <span className="text-foreground text-sm">{permission}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
