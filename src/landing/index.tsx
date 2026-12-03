import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Roles } from "./components/Roles";
import { Benefits } from "./components/Benefits";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
/**
 * Landing Page - Page principale publique de StockFlow
 * 
 * Structure:
 * - Navbar: Navigation sticky avec liens et CTAs
 * - Hero: Section principale avec 3 piliers (Stock, Ventes, Abonnements)
 * - Features: Grille des 9 fonctionnalités principales
 * - Roles: Les 3 niveaux de rôles (Propriétaire, Gérant, Vendeur)
 * - Benefits: Statistiques et avantages clés avec animation compteur
 * - Footer: Liens, réseaux sociaux et informations légales
 * 
 * Configuration:
 * Le contenu est géré via landing.config.json pour faciliter les mises à jour
 * sans modification du code. Prêt pour intégration API backend.
 * 
 * SEO:
 * - Structure sémantique HTML5
 * - Meta tags gérés au niveau du document
 * - Titres hiérarchiques (h1, h2, h3)
 */
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Roles />
        <Benefits />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default LandingPage;
