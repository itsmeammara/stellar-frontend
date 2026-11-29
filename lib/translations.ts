export type Language = 'en' | 'fr';

export const translations = {
  en: {
    navbar: {
      brand: 'ARTISANS',
      menu: 'Menu',
      close: 'Close',
      soundOn: 'Sound On',
      soundOff: 'Sound Off',
    },
    menu: {
      home: 'Home',
      work: 'Work',
      about: 'About',
      tagline: 'Independent Creative Studio — Paris & Worldwide',
    },
    home: {
      eyebrow: 'Creative & Digital Studio',
      headlineLines: [
        'We craft refined',
        'digital experiences',
        '& enduring brands.',
      ],
      subtitle:
        'Artisans partners with ambitious brands to design tactile interfaces, editorial storytelling, and bespoke web platforms.',
      ctaWork: 'View Selected Work',
      ctaAbout: 'About the Studio',
      marquee: [
        'BRANDING',
        'DIGITAL EXPERIENCE',
        'ART DIRECTION',
        'MOTION',
      ],
      featuredEyebrow: 'Selected Work',
      featuredTitle: 'Recent Commissions',
      featuredAll: 'All Projects',
    },
    about: {
      eyebrow: 'About Us',
      title: 'Precision, restraint, and craft in every detail.',
      intro:
        'Founded as an independent creative practice, Artisans brings together design directors, strategists, and engineers to build thoughtful digital products.',
      quote:
        '“True digital luxury lies in the quiet space between intention, typography, and motion.”',
      disciplinesTitle: 'Disciplines',
      disciplines: [
        'Brand Identity & Art Direction',
        'Digital Flagships & E-Commerce',
        'Interactive Experiences & Motion',
        'Full-Stack Web Engineering',
      ],
      locationLabel: 'Studio',
      locationValue: 'Paris — Working Globally',
    },
    work: {
      eyebrow: 'Selected Work',
      title: 'Projects crafted with clarity and intent.',
      empty: 'No projects available yet.',
      error: 'Unable to load projects. Make sure the backend server is running.',
      viewProject: 'Explore Project',
      backToWork: 'Back to Work',
      categoryLabel: 'Category',
      publishedLabel: 'Published',
    },
    footer: {
      tagline: 'Crafted with precision in Paris.',
      rights: 'All rights reserved.',
    },
  },
  fr: {
    navbar: {
      brand: 'ARTISANS',
      menu: 'Menu',
      close: 'Fermer',
      soundOn: 'Son Activé',
      soundOff: 'Son Coupé',
    },
    menu: {
      home: 'Accueil',
      work: 'Projets',
      about: 'À propos',
      tagline: 'Studio Créatif Indépendant — Paris & International',
    },
    home: {
      eyebrow: 'Studio Créatif & Digital',
      headlineLines: [
        'Nous façonnons des',
        'expériences digitales',
        'et marques durables.',
      ],
      subtitle:
        'Artisans accompagne les marques ambitieuses dans la création d’interfaces tactiles, de récits éditoriaux et de plateformes web sur mesure.',
      ctaWork: 'Découvrir les Projets',
      ctaAbout: 'À propos du Studio',
      marquee: [
        'IDENTITÉ',
        'EXPÉRIENCE DIGITALE',
        'DIRECTION ARTISTIQUE',
        'MOTION',
      ],
      featuredEyebrow: 'Sélection',
      featuredTitle: 'Projets Récents',
      featuredAll: 'Tous les Projets',
    },
    about: {
      eyebrow: 'À propos',
      title: 'Précision, retenue et savoir-faire dans chaque détail.',
      intro:
        'Fondé comme un studio créatif indépendant, Artisans réunit directeurs artistiques, stratèges et ingénieurs pour concevoir des produits numériques exigeants.',
      quote:
        '« Le véritable luxe digital réside dans l’équilibre silencieux entre intention, typographie et mouvement. »',
      disciplinesTitle: 'Expertises',
      disciplines: [
        'Identité de Marque & Direction Artistique',
        'Flagships Digitaux & E-Commerce',
        'Expériences Interactives & Motion',
        'Ingénierie Web Full-Stack',
      ],
      locationLabel: 'Studio',
      locationValue: 'Paris — Projets Internationaux',
    },
    work: {
      eyebrow: 'Projets Sélectionnés',
      title: 'Des projets conçus avec clarté et intention.',
      empty: 'Aucun projet disponible pour le moment.',
      error: 'Impossible de charger les projets. Vérifiez que le serveur backend est démarré.',
      viewProject: 'Voir le Projet',
      backToWork: 'Retour aux Projets',
      categoryLabel: 'Catégorie',
      publishedLabel: 'Publié',
    },
    footer: {
      tagline: 'Façonné avec précision à Paris.',
      rights: 'Tous droits réservés.',
    },
  },
} as const;
