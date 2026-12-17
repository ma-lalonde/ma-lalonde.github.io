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
      'I work with small food processors and manufacturers, from the diagnostic until your team runs things on its own.',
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
      title: 'What I have done',
      items: [
        {
          icon: 'tabler:building-factory',
          title: 'My own bean-to-bar chocolate factory',
          description:
            'I founded and ran Chocolat Infini from 2024 to 2026. I modified every machine to control it remotely, I won back 3 to 5 hours a week on roasting and I eliminated badly tempered batches. Chocolat Infini won gold medals at the Craft Chocolat Challenge 2025.',
        },
        {
          icon: 'tabler:plant-2',
          title: 'A production greenhouse',
          description:
            'For West Coast Fungi, I designed and deployed a system that measures, controls and monitors the humidity and CO2 of a mushroom greenhouse.',
        },
        {
          icon: 'tabler:cpu',
          title: 'Robotics and instrumentation',
          description:
            'I have been building robotic systems since 2015. I designed autonomous drones, custom electronics and firmware, and I worked on a magnetometer whose sensor line is in orbit.',
        },
      ],
      more: 'Read the articles',
    },
    steps: {
      id: 'i-support-you-at-every-step',
      title: 'From the diagnostic to a self-sufficient team',
      subtitle:
        'Many firms stop at the plan. I stay until your team runs the system on its own, with no commission from any vendor.',
      items: [
        {
          icon: 'tabler:message-circle',
          title: 'Discovery and written feedback',
          description:
            'Discovery and written feedback are free. Tell me about your production and your day-to-day, and I will tell you what I can help with.',
        },
        {
          icon: 'tabler:zoom-check',
          title: 'Diagnostic and measurements',
          description:
            'I measure what really happens before proposing anything. Then I tell you what is worth doing and what it takes.',
        },
        {
          icon: 'tabler:clipboard-list',
          title: 'Plan',
          description: 'I write a specification and a test plan in plain language.',
        },
        {
          icon: 'tabler:tool',
          title: 'Implementation',
          description: 'I implement the system step by step. I test it and you approve it.',
        },
        {
          icon: 'tabler:school',
          title: 'Training',
          description: 'Your team learns to use and maintain the system, and I provide the documentation.',
        },
        {
          icon: 'tabler:lifebuoy',
          title: 'Self-sufficiency and support',
          description: 'Your team takes over. If you want, I do the updates, backups and fixes.',
        },
      ],
    },
    pilots: {
      id: 'pilot-projects',
      title: 'Where to start? A pilot project',
      subtitle:
        'A pilot project is a small fixed-price project that covers one machine or one process and gives a measurable result. Here are a few examples.',
      items: [
        {
          icon: 'tabler:chart-bar',
          title: 'Where does machine time go?',
          description:
            'I connect one to three machines to see whether they are running, waiting or stopped, and the operator notes the reason for each stop. After a few weeks, I put numbers on the three biggest time losses.',
        },
        {
          icon: 'tabler:temperature',
          title: 'Temperature and humidity under watch',
          description:
            'I measure the temperature and humidity of your cold rooms, fridges and production rooms continuously. You get alerts on your phone and records an inspector can read.',
        },
        {
          icon: 'tabler:file-text',
          title: 'A paper form made digital',
          description:
            'You fill in a batch, inspection or traceability sheet on a tablet, and you can search and export it.',
        },
        {
          icon: 'tabler:shield-check',
          title: 'Backups and security checked',
          description:
            'I check the connected devices, separate the machine network from the office network and check the remote access. I restore a backup for real and do the three most urgent fixes.',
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
      'Marc-Antoine Lalonde offers small projects at $150/h, custom projects, AI deployed safely and maintenance to small businesses. This page gives automation examples and answers frequently asked questions.',
    intro:
      'Everything starts with a free discovery meeting and written feedback. Then you choose what fits the size of your project.',
    offers: [
      {
        id: 'a-la-carte',
        icon: 'tabler:clock-hour-4',
        title: 'Pay as you go',
        paragraphs: [
          'For small projects, I charge $150 an hour, in 30-minute increments. You pay for what is done, with no quote.',
        ],
      },
      {
        id: 'custom',
        icon: 'tabler:route',
        title: 'Custom projects',
        paragraphs: [
          'For larger projects, I do a diagnostic, a plan, then the implementation. The price is set for each stage of the project, after the free discovery. Your project <a href="/en/grants">may qualify for grants</a>.',
        ],
      },
      {
        id: 'ai',
        icon: 'tabler:sparkles',
        title: 'AI, safely',
        paragraphs: [
          'You use AI without exposing your business. I protect your data from loss and from unauthorized access, and your customers\' data from leaking. I also build full applications, with their test bench, using AI. <a href="https://catena.run">Catena</a> is the public example.',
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
        'Data from a paper document, a spreadsheet or one piece of software is entered automatically into another.',
        'Connected instruments collect data automatically and gather it in an intuitive dashboard.',
        'A system monitors and controls a climate or a machine automatically.',
        'I connect files and databases previously isolated in silos, to make them accessible and to increase the speed, accuracy and efficiency of processes.',
        'Backups, updates and deployments run automatically and securely.',
        'I anonymize data, separate steps and manage access to improve efficiency with AI without risking the loss or theft of data.',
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
            'I receive no commission from software vendors.',
            'I also develop the <a href="https://catena.run">Catena</a> platform, which simplifies deploying and maintaining self-hosted applications.',
          ],
        },
        {
          id: 'faq-location',
          title: 'Do you work on site or remotely?',
          paragraphs: ['I work both on site and remotely.'],
        },
        {
          id: 'faq-grant',
          title: 'Is my project eligible for a grant?',
          paragraphs: [
            'Your project may be eligible. The <a href="/en/grants">grant selector</a> shows you the programs that could target your project.',
          ],
        },
      ],
    },
  },

  contact: {
    title: 'Contact',
    description: 'Tell me about your business: book a 30-minute discovery call or write to me.',
    intro:
      "Tell me about your business. Pick a time that works for you for a 30-minute discovery call, and we'll talk about what you want to accomplish. You can also write to me at the address further down this page. I reply within 2 business days.",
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
