
# Plan : Ajouter une section FAQ

## Apercu

Ajout d'une section FAQ interactive entre les sections Benefits et Footer, utilisant le composant Accordion existant de Radix UI pour une experience utilisateur fluide avec animations.

---

## Contenu de la FAQ (6 questions)

| Question | Reponse |
|----------|---------|
| StockFlow est-il vraiment gratuit ? | Oui, l'offre de base est gratuite. Vous pouvez gerer une boutique sans frais. Des options premium seront disponibles pour les besoins avances. |
| Comment ca marche sans internet ? | L'app stocke vos donnees localement. Quand vous vendez hors-ligne, tout est enregistre et synchronise automatiquement des que la connexion revient. |
| Puis-je gerer plusieurs boutiques ? | Absolument. Ajoutez autant de points de vente que necessaire depuis un seul compte. Chaque boutique a son propre stock et ses propres stats. |
| Mes donnees sont-elles securisees ? | Vos donnees sont chiffrees et sauvegardees dans le cloud. Vous gardez aussi une copie locale sur votre appareil. |
| Faut-il former mon equipe ? | Non, l'interface est intuitive. La plupart des utilisateurs sont autonomes en moins de 5 minutes. |
| Comment contacter le support ? | Envoyez-nous un message via le formulaire de contact ou par email. Notre equipe repond sous 24h. |

---

## Fichiers a modifier/creer

| Fichier | Action | Description |
|---------|--------|-------------|
| `src/landing/components/FAQ.tsx` | Creer | Nouveau composant FAQ avec accordion |
| `src/landing/index.tsx` | Modifier | Importer et ajouter la section FAQ |
| `src/i18n/locales/fr.json` | Modifier | Ajouter les traductions FR |
| `src/i18n/locales/en.json` | Modifier | Ajouter les traductions EN |
| `src/landing/components/Navbar.tsx` | Modifier | Ajouter lien FAQ dans la navigation |

---

## Details techniques

### 1. Composant FAQ.tsx

Structure du composant :
- Header avec badge, titre et sous-titre (meme style que les autres sections)
- Accordion Radix UI avec animations
- 6 items de FAQ
- Style coherent avec le design "illustratif colore"

```text
+------------------------------------------+
|           [?] Questions frequentes        |
|     Vous avez des questions ?             |
|         On a les reponses.                |
+------------------------------------------+
|  [v] StockFlow est-il gratuit ?          |
|      Oui, l'offre de base...             |
+------------------------------------------+
|  [>] Comment ca marche sans internet ?   |
+------------------------------------------+
|  [>] Puis-je gerer plusieurs boutiques ? |
+------------------------------------------+
```

### 2. Structure des traductions

```json
{
  "faq": {
    "badge": "Questions frequentes",
    "title": "Vous avez des",
    "titleHighlight": "questions ?",
    "subtitle": "On a les reponses.",
    "items": {
      "free": { "question": "...", "answer": "..." },
      "offline": { "question": "...", "answer": "..." },
      "multiShop": { "question": "...", "answer": "..." },
      "security": { "question": "...", "answer": "..." },
      "training": { "question": "...", "answer": "..." },
      "support": { "question": "...", "answer": "..." }
    }
  }
}
```

### 3. Navigation

Ajouter un lien "FAQ" dans la navbar :
- Desktop : entre "Avantages" et "Contact"
- Mobile : meme position
- Scroll smooth vers `#faq`

### 4. Animations

- Fade-in au scroll (viewport once)
- Rotation legere des items (-1deg / +1deg) pour le style asymetrique
- Animation d'ouverture/fermeture native de l'accordion

---

## Ordre d'execution

1. Ajouter les traductions dans `fr.json` et `en.json`
2. Creer le composant `FAQ.tsx`
3. Integrer dans `index.tsx` (entre Benefits et Footer)
4. Mettre a jour la Navbar avec le lien FAQ
