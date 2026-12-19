// Every visible French text of the site outside the Markdown pages (src/content/*/fr/).
// Strings that hold a link are HTML.

const fr = {
  locale: {
    htmlLang: 'fr-CA',
    ogLocale: 'fr_CA',
  },
  description:
    "J'aide les petits transformateurs alimentaires et manufacturiers à mesurer leur production, à automatiser ce qui en vaut la peine et à former leur équipe pour qu'elle s'en occupe elle-même.",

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
      { text: 'Articles', href: '/articles/' },
      { text: 'Subventions', href: '/subventions' },
    ],
    contact: { text: 'Contact', href: '/contact' },
  },
  footer: {
    privacy: { text: 'Politique de confidentialité', href: '/confidentialite' },
  },

  home: {
    title: 'Marc-Antoine Lalonde | Mesure et automatisation pour petits manufacturiers',
    name: 'Marc-Antoine Lalonde, B. Ing.',
    headline: 'Mesurez votre production. Automatisez ce qui en vaut la peine.',
    subtitle:
      "Je donne aux petites entreprises transformatrices et manufacturières le même accès aux outils technologiques que les grands joueurs possèdent, en les accompagnant du diagnostic à l'autonomie.",
    keywords: ['Mesure et instrumentation', 'Automatisation', 'Formation', 'Sécurité des données'],
    actions: [
      { text: 'Parlez-moi de votre production', href: '/contact' },
      { text: 'Voir des exemples de projets pilotes', href: '#projets-pilotes' },
    ],
    situations: {
      id: 'ca-vous-dit-quelque-chose',
      title: 'Ça vous dit quelque chose?',
      items: [
        'Les feuilles de production et les bons de commande sont encore sur papier.',
        "Les mêmes informations sont recopiées d'un fichier ou d'un logiciel à l'autre.",
        "Une machine s'arrête souvent, sans qu'on sache vraiment pourquoi ni combien ça coûte.",
        "L'inventaire déborde, ou il manque quelque chose au mauvais moment.",
        "Les délais de production et de livraison s'allongent quand la demande monte.",
        "Les réglages et les recettes sont dans la tête d'une seule personne.",
      ],
    },
    proof: {
      id: 'ce-que-j-ai-deja-fait',
      title: 'Mon expérience',
      items: [
        {
          icon: 'tabler:building-factory',
          title: "J'ai automatisé ma propre fabrique",
          description:
            "De 2024 à 2026, j'ai fabriqué du chocolat bean-to-bar via mon entreprise Chocolat Infini. J'ai récupéré plus de 10 heures par semaine en étapes automatisées, en erreurs évitées et en gestion éliminée. Mes tablettes ont remporté des médailles d'or au Craft Chocolat Challenge 2025, moins d'un an après l'ouverture.",
        },
        {
          icon: 'tabler:cpu',
          title: 'Intégrateur de systèmes depuis 2015',
          description:
            "Je construis des systèmes robotisés depuis 2015. J'ai conçu des drones autonomes, des cartes électroniques et des microprogrammes sur mesure, automatisé le contrôle du climat en serre, et j'ai travaillé sur un magnétomètre quantique et son programme qui l'ont mené en orbite.",
        },
      ],
      more: 'Lire les articles',
    },
    steps: {
      id: 'je-vous-accompagne-a-chacune-des-etapes',
      title: "Du diagnostic jusqu'à une équipe autonome",
      subtitle:
        "Plusieurs firmes s'arrêtent au plan ou au bureau. Je reste jusqu'à ce que votre équipe fasse rouler le système elle-même sur le plancher, sans commission d'aucun fournisseur.",
      items: [
        {
          icon: 'tabler:message-circle',
          title: 'Découverte et rétroaction gratuites',
          description:
            "Parlez-moi de votre production et de votre quotidien lors d'un appel de 20 minutes, et je vous indique avec quoi je peux vous aider.",
        },
        {
          icon: 'tabler:zoom-check',
          title: 'Diagnostic et mesures',
          description:
            'Je regarde où en est chacun de vos processus : est-il protégé, mesuré, connecté, automatisé? Je mesure ensuite où vous obtiendriez le meilleur retour sur investissement.',
        },
        {
          icon: 'tabler:clipboard-list',
          title: 'Plan',
          description:
            'Pour chaque processus, je propose la prochaine étape en partant des logiciels que vous avez. Je rédige une spécification et un plan de test en langage clair que nous révisons ensemble.',
        },
        {
          icon: 'tabler:tool',
          title: 'Implantation',
          description: "J'implante le système étape par étape. Je le teste; vous l'approuvez.",
        },
        {
          icon: 'tabler:school',
          title: 'Formation',
          description:
            "J'apprends à votre équipe à utiliser le système et je lui fournis la documentation pour le garder en marche.",
        },
        {
          icon: 'tabler:lifebuoy',
          title: 'Autonomie et soutien',
          description:
            'Votre équipe prend le relais. Je suis disponible pour les mises à jour, les sauvegardes et les correctifs.',
        },
      ],
    },
    pilots: {
      id: 'projets-pilotes',
      title: 'Projet pilote',
      subtitle:
        'Un projet pilote porte sur une machine ou un procédé et donne un résultat mesurable. Sa portée reste petite pour que son coût le reste aussi.',
      items: [
        {
          icon: 'tabler:shield-check',
          title: 'Protéger : vérification des sauvegardes et de la sécurité',
          description:
            "Je teste vos sauvegardes, j'audite vos réseaux et vos accès et je fais les correctifs les plus urgents. Si vous utilisez l'IA, je vérifie qu'elle n'expose pas vos données ni celles de vos clients.",
        },
        {
          icon: 'tabler:chart-bar',
          title: 'Mesurer : où va le temps machine?',
          description:
            'Je branche une à trois machines pour savoir quand elles sont en marche, en attente ou arrêtées, et pourquoi. Après quelques semaines, je chiffre les trois plus grandes pertes de temps.',
        },
        {
          icon: 'tabler:temperature',
          title: "Mesurer : la température et l'humidité",
          description:
            "Je mesure en continu la température et l'humidité de vos chambres froides, de vos réfrigérateurs et de vos salles de production. Vous recevez des alertes sur votre téléphone et des registres qu'un inspecteur peut lire.",
        },
        {
          icon: 'tabler:file-text',
          title: 'Connecter : un formulaire papier qui devient numérique',
          description:
            "Vous remplissez sur tablette une feuille de lot, d'inspection ou de traçabilité, et vous pouvez la chercher et l'exporter.",
        },
      ],
    },
    recent: {
      title: 'Articles récents',
      all: 'Tous les articles',
    },
    grants:
      'Vos projets <a href="/subventions">pourraient être admissibles à certaines subventions</a>; on en discutera!',
    callToAction: { text: 'Parlez-moi de votre production', href: '/contact' },
    reply: 'Je réponds en 48 h ouvrables.',
  },

  offers: {
    title: 'Offres',
    description:
      "Marc-Antoine Lalonde propose aux petits transformateurs et manufacturiers des projets à la carte à 150 $/h, des projets sur mesure et de la maintenance. Cette page donne des exemples d'automatisations et répond aux questions fréquentes.",
    intro:
      'Tout commence par un appel découverte de 20 minutes et une rétroaction écrite. Les deux sont gratuits. Ensuite, vous choisissez ce qui convient à la taille de votre projet.',
    offers: [
      {
        id: 'a-la-carte',
        icon: 'tabler:clock-hour-4',
        title: 'À la carte',
        paragraphs: [
          "Pour les petits projets ou lorsque la portée est incertaine, je facture 150 $ l'heure, par tranches de 30 minutes. Vous payez ce qui est fait, sans soumission.",
        ],
      },
      {
        id: 'sur-mesure',
        icon: 'tabler:route',
        title: 'Projets sur mesure',
        paragraphs: [
          'Pour les projets plus grands, je fais un diagnostic, un plan, puis l\'implantation et la formation. Le prix est établi pour chaque phase du projet, après la découverte gratuite. Votre projet <a href="/subventions">pourrait être admissible à des subventions</a>.',
        ],
      },
      {
        id: 'maintenance',
        icon: 'tabler:refresh',
        title: 'Maintenance',
        paragraphs: ['Il y a deux façons de procéder :'],
        list: [
          "<strong>Un prix</strong> - Je vous livre le système, il roule chaque jour et c'est vous qui l'opérez.",
          "<strong>Abonnement mensuel</strong> - Je le garde en marche et je fais les correctifs. Vous payez d'avance pour 1 an, puis à la carte ou au mois.",
        ],
      },
    ],
    examples: {
      id: 'exemples',
      title: "Exemples d'automatisations réalisées",
      items: [
        "Faire passer les commandes de la boutique en ligne jusqu'à la comptabilité et à l'inventaire, sans que personne ne les retape.",
        "Prédire le moment où l'inventaire sera vide et aviser qu'il faut commander ou produire.",
        "Voir d'un coup d'œil, sur un tableau de bord, des mesures prises en continu par des capteurs : température, humidité, état des machines.",
        "Contrôler automatiquement une machine ou le climat d'une salle, comme une torréfaction en boucle fermée ou une serre de champignons, et les surveiller à distance.",
        'Relier des fichiers et des logiciels qui ne se parlaient pas, pour que chacun travaille avec les mêmes chiffres à jour.',
        "Faire les sauvegardes et les mises à jour automatiquement, et vérifier qu'on peut vraiment restaurer ses données.",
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
            "Je ne reçois aucune commission de fournisseurs de logiciels. Mon objectif, c'est de trouver la meilleure solution pour vous.",
            'Je développe aussi la plateforme <a href="https://catena.run">Catena</a>, qui simplifie le déploiement et la maintenance d\'applications auto-hébergées.',
          ],
        },
        {
          id: 'faq-limites',
          title: "Qu'est-ce que vous ne faites pas?",
          paragraphs: [
            "Je ne fais pas de travaux dans les panneaux électriques, ni les travaux réservés aux ingénieurs, ni la mise en conformité de la sécurité des machines. Pour ces travaux, je travaille avec l'électricien, l'ingénieur ou le spécialiste que vous choisissez, ou je vous en recommande un.",
          ],
        },
        {
          id: 'faq-apres',
          title: "Qu'arrive-t-il si vous n'êtes plus disponible?",
          paragraphs: [
            "Votre équipe est formée, la documentation vous est remise et tout vous appartient : le code, les données et les accès. Une autre personne peut reprendre le système là où je l'ai laissé.",
          ],
        },
        {
          id: 'faq-subvention',
          title: 'Mon projet est-il admissible à une subvention?',
          paragraphs: [
            'Votre projet est peut-être admissible. Le <a href="/subventions">sélecteur de subventions</a> vous montre les programmes qui pourraient viser votre projet. Pour en avoir le coeur net, <a href="/contact">contactez-moi</a>!',
          ],
        },
      ],
    },
  },

  contact: {
    title: 'Contact',
    description: 'Parlez-moi de votre entreprise : réservez un appel de découverte de 20 minutes ou écrivez-moi.',
    intro:
      "Parlez-moi de votre entreprise. Choisissez un moment qui vous convient pour un appel de découverte de 20 minutes, et on discutera de ce que vous voulez accomplir. Vous pouvez aussi m'écrire à l'adresse plus bas sur cette page. Je réponds en 48 h ouvrables.",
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
      "Des subventions, des prêts et des crédits d'impôt du Québec et du Canada pourraient payer une partie de votre projet. Indiquez la taille, le secteur et le territoire de votre entreprise pour voir lesquels pourraient le viser.",
    intro:
      "Plusieurs programmes peuvent payer une partie de votre projet, dont mes honoraires. Je vous dis lequel vise votre projet; c'est l'organisme qui décide.",
    selector: {
      id: 'quels-programmes-pourraient-viser-votre-projet',
      title: 'Quels programmes pourraient viser votre projet?',
      paragraphs: [
        "Tous les programmes sont listés ci-dessous. Répondez aux questions pour écarter ceux dont les critères de taille, de secteur, de territoire ou de type de projet ne correspondent pas à votre entreprise; les programmes écartés sont regroupés en bas, et la raison de chacun est indiquée. Chaque programme est une subvention, un prêt à rembourser ou un crédit d'impôt, et l'outil le précise. Les montants et les conditions changent : vérifiez-les auprès de l'organisme avant de vous engager.",
      ],
    },
    order: {
      id: 'l-ordre-compte',
      title: "L'ordre compte",
      paragraphs: [
        'La demande se dépose avant que quoi que ce soit soit signé ou dépensé. La plupart des programmes refusent les dépenses faites avant le dépôt de la demande, et certains comptent un contrat signé comme une dépense.',
        "Voici l'ordre à suivre : je fais ma proposition, vous faites votre demande à l'organisme, il l'approuve, puis vous signez le contrat, puis les travaux commencent.",
        'Aucun de ces programmes ne vous est garanti : je vous dis lequel semble viser votre projet, et c\'est l\'organisme qui décide. Pour en discuter, <a href="/contact">parlez-moi de votre entreprise</a>.',
      ],
    },
    verified: 'Vérifié le',
  },

  articles: {
    title: 'Articles',
    paragraphs: [
      "Je programme depuis 2013, je construis des systèmes robotisés depuis 2015 et j'ai automatisé ma propre fabrique de chocolat. Voici mes projets, mes mandats clients et ce que j'en ai appris, parfois à mes dépens.",
    ],
    filter: 'Filtrer par type',
    all: 'Tous',
    tags: { project: 'Projet', client: 'Mandat client', lesson: 'Leçon apprise', guide: 'Guide' },
  },

  notFound: {
    title: 'Page introuvable',
    text: "La page demandée n'existe pas, a été déplacée ou n'est pas disponible.",
    back: "Retour à l'accueil",
  },
};

export default fr;
