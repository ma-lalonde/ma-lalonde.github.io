// Every visible English text of the site outside the Markdown pages (src/content/*/en/).
// Strings that hold a link are HTML. French has priority: keep this file in step with fr.ts.

import type { Strings } from '.';

const en: Strings = {
  locale: {
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  description:
    'I help small food processors and manufacturers measure their production, automate what is worth it and train their team to run it themselves.',

  ui: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    footerNav: 'Footer',
    openMenu: 'Menu',
    themeToggle: 'Appearance',
    languageSwitch: { text: 'FR', ariaLabel: 'Passer au français', lang: 'fr' },
  },
  nav: {
    links: [
      { text: 'Home', href: '/en/' },
      { text: 'Offers', href: '/en/offers' },
      { text: 'Articles', href: '/en/articles/' },
      { text: 'Grants', href: '/en/grants' },
    ],
    contact: { text: 'Contact', href: '/en/contact' },
  },
  footer: {
    privacy: { text: 'Privacy policy', href: '/en/privacy' },
  },

  home: {
    title: 'Marc-Antoine Lalonde | Measurement and automation for small manufacturers',
    name: 'Marc-Antoine Lalonde, B. Eng.',
    headline: 'Measure your production. Automate what is worth it.',
    subtitle:
      'I give small food processors and manufacturers the same access to technology tools that the big players have, by guiding them from the diagnostic to self-sufficiency.',
    keywords: ['Measurement and instrumentation', 'Automation', 'Training', 'Data security'],
    actions: [
      { text: 'Tell me about your production', href: '/en/contact' },
      { text: 'See examples of pilot projects', href: '#pilot-projects' },
    ],
    situations: {
      id: 'sound-familiar',
      title: 'Sound familiar?',
      items: [
        'Production sheets and purchase orders are still on paper.',
        'The same information is typed again from one file or program to another.',
        'A machine stops often, and nobody really knows why or what it costs.',
        'Stock piles up, or something runs out at the wrong time.',
        'Production and delivery times stretch out when demand goes up.',
        "The settings and recipes live in one person's head.",
      ],
    },
    proof: {
      id: 'what-i-have-done',
      title: 'My experience',
      items: [
        {
          icon: 'tabler:building-factory',
          title: 'I automated my own factory',
          description:
            'From 2024 to 2026, I made bean-to-bar chocolate via my business Chocolat Infini. I won back more than 10 hours a week through automated steps, errors avoided and management work eliminated. My bars won gold medals at the Craft Chocolat Challenge 2025, less than a year after opening.',
        },
        {
          icon: 'tabler:cpu',
          title: 'Integrating systems since 2015',
          description:
            'I have been building robotic systems since 2015. I designed autonomous drones, custom electronics and firmware, automated greenhouse climate control, and worked on a quantum magnetometer and the program that took it to orbit.',
        },
      ],
      more: 'Read the articles',
    },
    steps: {
      id: 'i-support-you-at-every-step',
      title: 'From the diagnostic to a self-sufficient team',
      subtitle:
        'Many firms stop at the plan or at the office. I stay until your team runs the system on its own on the shop floor, with no commission from any vendor.',
      items: [
        {
          icon: 'tabler:message-circle',
          title: 'Free discovery and feedback',
          description:
            'Tell me about your production and your day-to-day in a 20-minute call, and I will tell you what I can help with.',
        },
        {
          icon: 'tabler:zoom-check',
          title: 'Diagnostic and measurements',
          description:
            'I look at where each of your processes stands: is it protected, measured, connected, automated? Then I measure where you would get the best return on investment.',
        },
        {
          icon: 'tabler:clipboard-list',
          title: 'Plan',
          description:
            'For each process, I propose the next step, starting from the software you have. I write a specification and a test plan in plain language that we review together.',
        },
        {
          icon: 'tabler:tool',
          title: 'Implementation',
          description: 'I implement the system step by step. I test it; you approve it.',
        },
        {
          icon: 'tabler:school',
          title: 'Training',
          description: 'I teach your team to use the system and give it the documentation to keep it running.',
        },
        {
          icon: 'tabler:lifebuoy',
          title: 'Self-sufficiency and support',
          description: 'Your team takes over. I am available for updates, backups and fixes.',
        },
      ],
    },
    pilots: {
      id: 'pilot-projects',
      title: 'Pilot project',
      subtitle:
        'A pilot project covers one machine or one process and gives a measurable result. Its scope stays small so its cost does too.',
      items: [
        {
          icon: 'tabler:shield-check',
          title: 'Protect: backup and security check',
          description:
            'I test your backups, audit your networks and access, and do the most urgent fixes. If you use AI, I check that it does not expose your data or that of your customers.',
        },
        {
          icon: 'tabler:chart-bar',
          title: 'Measure: where does machine time go?',
          description:
            'I connect one to three machines to see when they are running, waiting or stopped, and why. After a few weeks, I put numbers on the three biggest time losses.',
        },
        {
          icon: 'tabler:temperature',
          title: 'Measure: temperature and humidity',
          description:
            'I measure the temperature and humidity of your cold rooms, fridges and production rooms continuously. You get alerts on your phone and records an inspector can read.',
        },
        {
          icon: 'tabler:file-text',
          title: 'Connect: a paper form that goes digital',
          description:
            'You fill in a batch, inspection or traceability sheet on a tablet, and you can search and export it.',
        },
      ],
    },
    recent: {
      title: 'Recent articles',
      all: 'All articles',
    },
    grants: 'Your projects <a href="/en/grants">may qualify for some grants</a>; let\'s talk about it!',
    callToAction: { text: 'Tell me about your production', href: '/en/contact' },
    reply: 'I reply within 2 business days.',
  },

  offers: {
    title: 'Offers',
    description:
      'Marc-Antoine Lalonde offers small food processors and manufacturers pay-as-you-go projects at $150/h, custom projects and maintenance. This page gives automation examples and answers frequently asked questions.',
    intro:
      'Everything starts with a 20-minute discovery call and written feedback. Both are free. Then you choose what fits the size of your project.',
    offers: [
      {
        id: 'a-la-carte',
        icon: 'tabler:clock-hour-4',
        title: 'Pay as you go',
        paragraphs: [
          'For small projects or when the scope is uncertain, I charge $150 an hour, in 30-minute increments. You pay for what is done, with no quote.',
        ],
      },
      {
        id: 'custom',
        icon: 'tabler:route',
        title: 'Custom projects',
        paragraphs: [
          'For larger projects, I do a diagnostic, a plan, then the implementation and the training. The price is set for each phase of the project, after the free discovery. Your project <a href="/en/grants">may qualify for grants</a>.',
        ],
      },
      {
        id: 'maintenance',
        icon: 'tabler:refresh',
        title: 'Maintenance',
        paragraphs: ['There are two ways to go:'],
        list: [
          '<strong>One price</strong> - I deliver the system, it runs daily and you operate it.',
          '<strong>Monthly subscription</strong> - I keep it running and I do the fixes. You prepay for 1 year, then pay as you go or monthly.',
        ],
      },
    ],
    examples: {
      id: 'examples',
      title: 'Examples of automations delivered',
      items: [
        'Carry orders from the online store to the accounting and the inventory, without anyone typing them again.',
        'Predict when the inventory will run out and send a notice that it is time to order or produce.',
        'See at a glance, on a dashboard, measurements taken continuously by sensors: temperature, humidity, machine status.',
        'Control a machine or the climate of a room automatically, like closed-loop roasting or a mushroom greenhouse, and monitor them remotely.',
        'Link files and software that did not talk to each other, so everyone works from the same up-to-date numbers.',
        'Run backups and updates automatically, and check that the data can really be restored.',
      ],
    },
    faq: {
      id: 'faq',
      title: 'Frequently asked questions',
      items: [
        {
          id: 'faq-code',
          title: 'Who owns the code?',
          paragraphs: ['The code and the rights to it are transferred to you on payment.'],
        },
        {
          id: 'faq-neutral',
          title: 'Are you neutral?',
          paragraphs: [
            'I receive no commission from software vendors. My goal is to find the best solution for you.',
            'I also develop the <a href="https://catena.run">Catena</a> platform, which simplifies deploying and maintaining self-hosted applications.',
          ],
        },
        {
          id: 'faq-location',
          title: 'Do you work on site or remotely?',
          paragraphs: ['I work mostly remotely and travel when the work calls for it.'],
        },
        {
          id: 'faq-limits',
          title: 'What do you not do?',
          paragraphs: [
            'I do not work inside electrical panels, do the work reserved to engineers, or bring machine safety up to code. For that work, I work with the electrician, engineer or specialist you choose, or I recommend one.',
          ],
        },
        {
          id: 'faq-after',
          title: 'What happens if you are no longer available?',
          paragraphs: [
            'Your team is trained, the documentation is handed over and everything is yours: the code, the data and the access. Someone else can pick up the system where I left it.',
          ],
        },
        {
          id: 'faq-grant',
          title: 'Is my project eligible for a grant?',
          paragraphs: [
            'Your project may be eligible. The <a href="/en/grants">grant selector</a> shows you the programs that could target your project. To know for sure, <a href="/en/contact">contact me</a>!',
          ],
        },
      ],
    },
  },

  contact: {
    title: 'Contact',
    description: 'Tell me about your business: book a 20-minute discovery call or write to me.',
    intro:
      "Tell me about your business. Pick a time that works for you for a 20-minute discovery call, and we'll talk about what you want to accomplish. You can also write to me at the address further down this page. I reply within 2 business days.",
    meeting: {
      text: 'Schedule a meeting',
      href: 'https://nextcloud.ma-lalonde.dev/apps/calendar/appointment/KYDBfebmYHg7',
    },
    write: {
      id: 'write',
      title: 'Prefer to write?',
      before: 'Write to me at ',
      after: '.',
    },
  },

  grants: {
    title: 'Grants',
    description:
      'Quebec and Canadian grants, loans and tax credits might pay part of your project. Enter your business size, industry and territory to see which ones might cover it.',
    intro:
      'Several programs can pay part of your project, including my fees. I tell you which one targets your project; the administrator decides.',
    selector: {
      id: 'which-programs-might-cover-your-project',
      title: 'Which programs might cover your project?',
      paragraphs: [
        'Every program is listed below. Answer the questions to rule out the programs whose size, industry, territory or project-type criteria do not match your business; ruled-out programs are folded at the bottom, and the reason for each is shown. Each program is a grant, a loan you repay or a tax credit, and the tool says which. Amounts and conditions change, so check them with the administrator before you commit.',
      ],
    },
    order: {
      id: 'order-matters',
      title: 'Order matters',
      paragraphs: [
        'The application is filed before anything is signed or spent. Most programs refuse expenses made before the application is filed, and some count a signed contract as an expense.',
        'Here is the order to follow: I make my proposal, you apply to the administrator, it approves, then you sign the contract, then the work starts.',
        'None of these programs is guaranteed to you: I tell you which one seems to target your project, and the administrator decides. To discuss it, <a href="/en/contact">tell me about your business</a>.',
      ],
    },
    verified: 'Verified on',
  },

  articles: {
    title: 'Articles',
    paragraphs: [
      'I have been writing software since 2013, building robotic systems since 2015, and I automated my own chocolate factory. Here are my projects, my client work and what I learned from them, sometimes the hard way.',
    ],
    filter: 'Filter by type',
    all: 'All',
    tags: { project: 'Project', client: 'Client work', lesson: 'Lesson learned', guide: 'Guide' },
  },

  notFound: {
    title: 'Page not found',
    text: "The page you're looking for doesn't exist, has been moved, or isn't available.",
    back: 'Back home',
  },
};

export default en;
