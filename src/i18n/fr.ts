// Every visible French text of the site outside the Markdown pages (src/content/*/fr/).
// Strings that hold a link are HTML.

const fr = {
  locale: {
    htmlLang: 'fr-CA',
    ogLocale: 'fr_CA',
  },
  description:
    "Modernisation, automatisation et optimisation pour PME : du temps et de l'argent sauvés, plus de productivité et de rendement, des données sécurisées et souveraines.",

  ui: {
    skipToContent: 'Aller au contenu',
    mainNav: 'Navigation principale',
    footerNav: 'Pied de page',
    openMenu: 'Menu',
    themeToggle: 'Apparence',
    languageSwitch: { text: 'EN', ariaLabel: 'Switch to English', lang: 'en' },
  },
  nav: {
    links: [
      { text: 'Accueil', href: '/' },
      { text: 'Offres', href: '/offres' },
      { text: 'Projets', href: '/projets/' },
      { text: 'Subventions', href: '/subventions' },
    ],
    contact: { text: 'Contact', href: '/contact' },
  },
  footer: {
    privacy: { text: 'Politique de confidentialité', href: '/confidentialite' },
  },

  home: {
    title: 'Marc-Antoine Lalonde | Services numériques pour PME',
    name: 'Marc-Antoine Lalonde, B. Ing.',
    role: 'Transformation numérique',
    keywords: [
      'Automatisation',
      'Instrumentation',
      'Sécurité des données',
      'Souveraineté numérique',
    ],
    actions: [
      { text: 'Parlez-moi de votre entreprise', href: '/contact' },
      { text: 'Voir les offres', href: '/offres' },
    ],
    quote:
      "Aujourd'hui, n'importe qui peut créer et publier une application. Mais qu'en est-il du déploiement, des sauvegardes, des mises à jour, de la sécurité? C'est là qu'un expert capable de peser les pours et les contres des différentes technologies en fonction des besoins prouve sa valeur.",
    features: [
      {
        icon: 'tabler:arrows-shuffle',
        title: 'Automatisez',
        description:
          'Économisez des heures en sortant du papier et des tableurs, en branchant et synchronisant vos logiciels entre eux et en éliminant le copier-coller et les étapes manuelles.',
      },
      {
        icon: 'tabler:adjustments-horizontal',
        title: 'Optimisez',
        description:
          'Éliminez les retards, améliorez les rendements et augmentez la qualité de vos services en mesurant, instrumentant et ajustant vos procédés, du bureau à la ligne de production.',
      },
      {
        icon: 'tabler:shield-lock',
        title: 'Sécurisez vos données',
        description:
          "Répondez à vos obligations légales et protégez vos données et celles de vos clients, y compris quand vous utilisez l'IA, avec des méthodes de sauvegarde éprouvées, des procédures de gestion d'accès centralisées et une application rigoureuse de la Loi 25 et de la LPRDE.",
      },
      {
        icon: 'tabler:server-2',
        title: 'Auto-hébergez vos données et applications',
        description:
          "Réduisez votre dépendance et vos coûts grâce à des logiciels libres ou personnalisés selon vos besoins, hébergés sur l'infrastructure de votre choix.",
      },
    ],
    steps: {
      id: 'je-vous-accompagne-a-chacune-des-etapes',
      title: 'Je vous accompagne à chacune des étapes',
      items: [
        {
          icon: 'tabler:message-circle',
          title: 'Découverte et rétroaction écrite',
          description:
            'Gratuites. Parlez-moi de vos activités et de votre quotidien, et je vous indique avec quoi je peux vous aider.',
        },
        {
          icon: 'tabler:zoom-check',
          title: 'Faisabilité et diagnostic',
          description: "Ce qui vaut la peine d'être fait, et ce que ça demande.",
        },
        {
          icon: 'tabler:clipboard-list',
          title: 'Plan',
          description: 'Une spécification et un plan de test en langage clair.',
        },
        {
          icon: 'tabler:tool',
          title: 'Implantation',
          description: 'Étape par étape, testée par moi et approuvée par vous.',
        },
        {
          icon: 'tabler:lifebuoy',
          title: 'Suivi et support',
          description: 'Mises à jour, sauvegardes et correctifs.',
        },
      ],
    },
    grants:
      'Vos projets <a href="/subventions">pourraient être admissibles à certaines subventions</a>; on en discutera!',
    callToAction: { text: 'Parlez-moi de votre entreprise', href: '/contact' },
    reply: 'Réponse en 48 h ouvrables.',
  },

  offers: {
    title: 'Offres',
    description:
      "Offres de Marc-Antoine Lalonde pour PME : petits projets à la carte à 150 $/h, projets sur mesure, IA en sécurité, maintenance, exemples d'automatisations et questions fréquentes.",
    intro:
      'Tout commence par une rencontre découverte et une rétroaction écrite, gratuites. Ensuite, vous choisissez ce qui convient à la taille de votre projet.',
    offers: [
      {
        id: 'a-la-carte',
        icon: 'tabler:clock-hour-4',
        title: 'À la carte',
        paragraphs: [
          "Pour les petits projets : 150 $ l'heure, facturé par tranches de 30 minutes. Vous payez ce qui est fait, sans soumission.",
        ],
      },
      {
        id: 'sur-mesure',
        icon: 'tabler:route',
        title: 'Projets sur mesure',
        paragraphs: [
          'Pour les projets plus grands : un diagnostic, un plan, puis l\'implantation. Le prix est établi par projet, par étape, après la découverte gratuite. Votre projet <a href="/subventions">pourrait être admissible à des subventions</a>.',
        ],
      },
      {
        id: 'ia',
        icon: 'tabler:sparkles',
        title: 'IA en sécurité',
        paragraphs: [
          "Utiliser l'IA sans exposer votre entreprise. Je protège vos données contre la perte et contre les accès non autorisés, et les données de vos clients contre les fuites. Je bâtis aussi des applications complètes, avec leur banc de test, à l'aide de l'IA. <a href=\"https://catena.run\">Catena</a> en est l'exemple public.",
        ],
      },
      {
        id: 'maintenance',
        icon: 'tabler:refresh',
        title: 'Maintenance',
        paragraphs: ['Deux façons de procéder :'],
        list: [
          "<strong>Un prix</strong> - Je vous livre le système, il roule chaque jour et c'est vous qui l'opérez.",
          "<strong>Abonnement mensuel</strong> - Je le garde en marche, correctifs inclus. Payé d'avance pour 1 an, puis à la carte ou au mois.",
        ],
      },
    ],
    examples: {
      id: 'exemples',
      title: "Exemples d'automatisations réalisées",
      items: [
        "Entrée manuelle de données d'un document papier, d'un tableur ou d'un logiciel vers un autre logiciel",
        'Instruments connectés et données collectées automatiquement et rassemblées dans un tableau de bord intuitif',
        "Surveillance et contrôle automatique de climat ou d'une machine",
        "Connexion de fichiers et de bases de données auparavant isolées en silo pour les rendre accessibles et augmenter la vitesse, la justesse et l'efficacité de procédés",
        'Sauvegardes, mises à jour et déploiements automatiques et sécuritaires',
        "Anonymisation de données, séparation des étapes et gestion des accès pour améliorer l'efficacité grâce à l'IA sans risquer la perte ou le vol de données.",
      ],
    },
    faq: {
      id: 'faq',
      title: 'Questions fréquentes',
      items: [
        {
          id: 'faq-code',
          title: 'À qui appartient le code?',
          paragraphs: ['Le code et les droits sur celui-ci vous sont transférés au paiement.'],
        },
        {
          id: 'faq-neutre',
          title: 'Êtes-vous neutre?',
          paragraphs: [
            'Je ne reçois aucune commission des fournisseurs de logiciels.',
            'Je développe aussi la plateforme <a href="https://catena.run">Catena</a>, qui simplifie le déploiement et la maintenance d\'applications auto-hébergées.',
          ],
        },
        {
          id: 'faq-lieu',
          title: 'Travaillez-vous sur place ou à distance?',
          paragraphs: ['Les deux.'],
        },
        {
          id: 'faq-subvention',
          title: 'Mon projet est-il admissible à une subvention?',
          paragraphs: [
            'Peut-être. Le <a href="/subventions">sélecteur de subventions</a> vous montre les programmes qui pourraient viser votre projet.',
          ],
        },
      ],
    },
  },

  contact: {
    title: 'Contact',
    description: 'Parlez-moi de votre entreprise : réservez un appel de découverte de 30 minutes ou écrivez-moi.',
    intro:
      "Parlez-moi de votre entreprise. Choisissez un moment qui vous convient pour un appel de découverte de 30 minutes, et on discutera de ce que vous voulez accomplir. Vous pouvez aussi m'écrire à l'adresse plus bas sur cette page. Réponse en 48 h ouvrables.",
    meeting: {
      text: 'Planifier une rencontre',
      href: 'https://nextcloud.ma-lalonde.dev/apps/calendar/appointment/KYDBfebmYHg7',
    },
    write: {
      id: 'ecrire',
      title: 'Vous préférez écrire?',
      before: 'Écrivez-moi à ',
      after: '.',
    },
  },

  grants: {
    title: 'Subventions',
    description:
      "Subventions, prêts et crédits d'impôt du Québec et du Canada qui pourraient payer une partie de votre projet. Indiquez la taille, le secteur et le territoire de votre entreprise pour voir lesquels pourraient le viser.",
    intro:
      "Plusieurs programmes peuvent payer une partie de votre projet, dont mes honoraires. Je vous dis lequel vise votre projet; c'est l'organisme qui décide.",
    selector: {
      id: 'quels-programmes-pourraient-viser-votre-projet',
      title: 'Quels programmes pourraient viser votre projet?',
      paragraphs: [
        "Tous les programmes sont listés ci-dessous. Répondez aux questions pour écarter ceux dont les critères de taille, de secteur, de territoire ou de type de projet ne correspondent pas à votre entreprise; les programmes écartés sont regroupés en bas, avec la raison. Chaque programme est une subvention, un prêt à rembourser ou un crédit d'impôt, et l'outil le précise. Les montants et les conditions changent : vérifiez-les auprès de l'organisme avant de vous engager.",
      ],
    },
    order: {
      id: 'l-ordre-compte',
      title: "L'ordre compte",
      paragraphs: [
        'La demande se dépose avant que quoi que ce soit soit signé ou dépensé. La plupart des programmes refusent les dépenses faites avant le dépôt de la demande, et certains comptent un contrat signé comme une dépense.',
        "L'ordre à suivre : ma proposition, votre demande à l'organisme, son approbation, puis le contrat, puis les travaux.",
        'Aucun de ces programmes ne vous est garanti : je vous dis lequel semble viser votre projet, et c\'est l\'organisme qui décide. Pour en discuter, <a href="/contact">parlez-moi de votre entreprise</a>.',
      ],
    },
    verified: 'Vérifié le',
  },

  projects: {
    title: 'Projets',
    paragraphs: [
      "Je programme depuis 2013, je construis des systèmes robotisés depuis 2015 et je fais rouler mes propres entreprises sur des logiciels auto-hébergés depuis 2021. Logiciel, électronique, microprogramme, instrumentation et production automatisée : je couvre autant l'automatisation purement logicielle que les systèmes intégrés.",
      'Choisissez un projet ou un client dans la barre latérale pour la version complète.',
    ],
  },

  notFound: {
    title: 'Page introuvable',
    text: "La page demandée n'existe pas, a été déplacée ou n'est pas disponible.",
    back: "Retour à l'accueil",
  },
};

export default fr;
