// Every visible English text of the site outside the Markdown pages (src/content/*/en/).
// Strings that hold a link are HTML. French has priority: keep this file in step with fr.ts.

import type { Strings } from '.';

const en: Strings = {
  locale: {
    htmlLang: 'en',
    ogLocale: 'en_US',
  },
  description:
    'Modernization, automation and optimization for small business: time and money saved, higher productivity and yield, data kept secure and under your control.',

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
      { text: 'Projects', href: '/en/projects/' },
      { text: 'Grants', href: '/en/grants' },
    ],
    contact: { text: 'Contact', href: '/en/contact' },
  },
  footer: {
    privacy: { text: 'Privacy policy', href: '/en/privacy' },
  },

  home: {
    title: 'Marc-Antoine Lalonde | Digital services for small businesses',
    name: 'Marc-Antoine Lalonde, B. Eng.',
    role: 'Digital Transformation',
    keywords: ['Automation', 'Instrumentation', 'Data security', 'Digital sovereignty'],
    actions: [
      { text: 'Tell me about your business', href: '/en/contact' },
      { text: 'See the offers', href: '/en/offers' },
    ],
    quote:
      'Today, anyone can build and publish an app. But what about deployment, backups, updates, security? That is where an expert who can weight the pros and cons of different technologies against needs proves their worth.',
    features: [
      {
        icon: 'tabler:arrows-shuffle',
        title: 'Automate',
        description:
          'Save hours by moving off paper and spreadsheets, connecting and syncing your software, and eliminating copy-pasting and manual steps.',
      },
      {
        icon: 'tabler:adjustments-horizontal',
        title: 'Optimize',
        description:
          'Eliminate delays, improve yields and raise the quality of your services by measuring, instrumenting and tuning your processes, from the office to the production line.',
      },
      {
        icon: 'tabler:shield-lock',
        title: 'Secure your data',
        description:
          "Meet your legal obligations and protect your data and your customers' data, including when you use AI, with proven backup methods, centralized access management procedures and rigorous compliance with Quebec's Law 25 and PIPEDA.",
      },
      {
        icon: 'tabler:server-2',
        title: 'Self-host your data and applications',
        description:
          'Reduce your dependence and your costs with open-source or custom software tailored to your needs, hosted on the infrastructure of your choice.',
      },
    ],
    steps: {
      id: 'i-support-you-at-every-step',
      title: 'I support you at every step',
      items: [
        {
          icon: 'tabler:message-circle',
          title: 'Discovery and written feedback',
          description:
            'Free. Tell me about your business and your day-to-day, and I will tell you what I can help with.',
        },
        {
          icon: 'tabler:zoom-check',
          title: 'Feasibility and diagnostic',
          description: 'What is worth doing, and what it takes.',
        },
        {
          icon: 'tabler:clipboard-list',
          title: 'Plan',
          description: 'A specification and a test plan in plain language.',
        },
        {
          icon: 'tabler:tool',
          title: 'Implementation',
          description: 'Step by step, tested by me and approved by you.',
        },
        {
          icon: 'tabler:lifebuoy',
          title: 'Follow-up and support',
          description: 'Updates, backups and fixes.',
        },
      ],
    },
    grants: 'Your projects <a href="/en/grants">may qualify for some grants</a>; let\'s talk about it!',
    callToAction: { text: 'Tell me about your business', href: '/en/contact' },
    reply: 'Reply within 2 business days.',
  },

  offers: {
    title: 'Offers',
    description:
      "Marc-Antoine Lalonde's offers for small businesses: small projects at $150/h, custom projects, AI deployed safely, maintenance, automation examples and frequently asked questions.",
    intro:
      'Everything starts with a free discovery meeting and written feedback. Then you choose what fits the size of your project.',
    offers: [
      {
        id: 'a-la-carte',
        icon: 'tabler:clock-hour-4',
        title: 'Pay as you go',
        paragraphs: [
          'For small projects: $150 an hour, billed in 30-minute increments. You pay for what is done, with no quote.',
        ],
      },
      {
        id: 'custom',
        icon: 'tabler:route',
        title: 'Custom projects',
        paragraphs: [
          'For larger projects: a diagnostic, a plan, then the implementation. The price is set per project, per stage, after the free discovery. Your project <a href="/en/grants">may qualify for grants</a>.',
        ],
      },
      {
        id: 'ai',
        icon: 'tabler:sparkles',
        title: 'AI, safely',
        paragraphs: [
          'Use AI without exposing your business. I protect your data from loss and from unauthorized access, and your customers\' data from leaking. I also build full applications, with their test bench, using AI. <a href="https://catena.run">Catena</a> is the public example.',
        ],
      },
      {
        id: 'maintenance',
        icon: 'tabler:refresh',
        title: 'Maintenance',
        paragraphs: ['Two ways to go:'],
        list: [
          '<strong>One price</strong> - I deliver the system, it runs daily and you operate it.',
          '<strong>Monthly subscription</strong> - I keep it running, fixes included. Prepaid for 1 year, then pay as you go or monthly.',
        ],
      },
    ],
    examples: {
      id: 'examples',
      title: 'Examples of automations delivered',
      items: [
        'Manual data entry from a paper document, a spreadsheet or one piece of software into another',
        'Connected instruments, with data collected automatically and gathered in an intuitive dashboard',
        'Automatic monitoring and control of a climate or a machine',
        'Connecting files and databases previously isolated in silos, to make them accessible and to increase the speed, accuracy and efficiency of processes',
        'Automatic and secure backups, updates and deployments',
        'Data anonymization, separation of steps and access management, to improve efficiency with AI without risking the loss or theft of data',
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
          paragraphs: ['Both.'],
        },
        {
          id: 'faq-grant',
          title: 'Is my project eligible for a grant?',
          paragraphs: [
            'Maybe. The <a href="/en/grants">grant selector</a> shows you the programs that could target your project.',
          ],
        },
      ],
    },
  },

  contact: {
    title: 'Contact',
    description: 'Tell me about your business: book a 30-minute discovery call or write to me.',
    intro:
      "Tell me about your business. Pick a time that works for you for a 30-minute discovery call, and we'll talk about what you want to accomplish. You can also write to me at the address further down this page. Reply within 2 business days.",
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
      'Quebec and Canadian grants, loans and tax credits that might pay part of your project. Enter your business size, industry and territory to see which ones might cover it.',
    intro:
      'Several programs can pay part of your project, including my fees. I tell you which one targets your project; the administrator decides.',
    selector: {
      id: 'which-programs-might-cover-your-project',
      title: 'Which programs might cover your project?',
      paragraphs: [
        'Every program is listed below. Answer the questions to rule out the programs whose size, industry, territory or project-type criteria do not match your business; ruled-out programs are folded at the bottom with the reason. Each program is a grant, a loan you repay or a tax credit, and the tool says which. Amounts and conditions change, so check them with the administrator before you commit.',
      ],
    },
    order: {
      id: 'order-matters',
      title: 'Order matters',
      paragraphs: [
        'The application is filed before anything is signed or spent. Most programs refuse expenses made before the application is filed, and some count a signed contract as an expense.',
        'The order to follow: my proposal, your application to the administrator, its approval, then the contract, then the work.',
        'None of these programs is guaranteed to you: I tell you which one seems to target your project, and the administrator decides. To discuss it, <a href="/en/contact">tell me about your business</a>.',
      ],
    },
    verified: 'Verified on',
  },

  projects: {
    title: 'Projects',
    paragraphs: [
      'I have been writing software since 2013, building robotic systems since 2015, and running my own businesses on self-hosted software since 2021. Software, electronics, firmware, instrumentation and automated production: I cover pure software automation as well as integrated systems.',
      'Pick a project or a client from the sidebar for the full write-up.',
    ],
  },

  notFound: {
    title: 'Page not found',
    text: "The page you're looking for doesn't exist, has been moved, or isn't available.",
    back: 'Back home',
  },
};

export default en;
