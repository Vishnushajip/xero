export interface Card {
  title: string
  text?: string
  note?: string
  path?: string
  image?: string
  category?: string
}
export interface Collection {
  eyebrow: string
  heading: string
  intro?: string
  numbered?: boolean
  actions?: boolean
  items: Card[]
}

export const stats = [
  ['100%', 'of your budget accounted for'],
  ['24h', 'to get back to you'],
  ['0', 'long-term commitments'],
  ['7 days', 'to publish a package website after receiving your details'],
]

export const collections: Collection[] = [
  {
    eyebrow: 'The problem',
    heading: 'Where the leads go missing',
    numbered: true,
    items: [
      {
        title: '“Website looks great but doesn’t convert”',
        text: 'People visit your pages and leave without getting in touch. We look for the places where the path to a call or booking breaks down.',
      },
      {
        title: '“Invisible on Google and AI search”',
        text: 'When someone looks for a local provider, the same few names keep coming up. We help your business show up in those results and AI answers.',
      },
      {
        title: '“Running ads but not getting leads”',
        text: 'A click only gets a buyer to your page. We check the audience, the offer, the landing page and how quickly each enquiry gets a reply.',
      },
    ],
  },
  {
    eyebrow: 'What we do',
    heading: 'The website and the search come first',
    actions: true,
    intro:
      'Build a site that makes it easy to enquire. Help people find it when they search. Add Google or Meta campaigns when you want to reach buyers sooner.',
    items: [
      {
        title: 'Web development & landing pages',
        text: 'Fast, custom pages with a clear offer and a way to contact you on the first screen.',
        path: '/web-design-south-africa',
        note: 'Explore Web Development',
      },
      {
        title: 'AI & traditional SEO',
        text: 'Help customers find you through Google results, AI Overviews and conversational search.',
        path: '/seo',
        note: 'Explore SEO',
      },
      {
        title: 'LLM SEO',
        text: 'Give AI assistants the facts they need to include your company when buyers ask for recommendations.',
        path: '/seo',
        note: 'Explore LLM SEO',
      },
      {
        title: 'Something bigger',
        text: 'Brief us on your online store, multi-location business or interactive 3D experience.',
        path: '/packages#more',
        note: 'Tell us what you need',
      },
      {
        title: 'Google Ads',
        text: 'Reach people through Search, Shopping, Display and YouTube, then send them to a page built for the offer.',
        path: '/packages#more',
        note: 'Priced on your brief',
      },
      {
        title: 'Meta Ads',
        text: 'Reach potential customers on Facebook and Instagram and open a conversation on WhatsApp.',
        path: '/packages#more',
        note: 'Priced on your brief',
      },
    ],
  },
  {
    eyebrow: 'Why Position Xero',
    heading: 'Why businesses work with us',
    items: [
      {
        title: 'Measured in leads and revenue',
        text: 'See what you paid for each enquiry and how much business came from your advertising.',
        note: 'No vanity metrics',
      },
      {
        title: 'No lock-in contracts',
        text: 'You can review the work each month and decide whether to continue. We earn the next month by showing results.',
        note: 'No lock-in',
      },
      {
        title: 'Full transparency',
        text: 'Each report sets out the work completed, where your money went and what we recommend doing next.',
        note: 'Open-book reporting',
      },
    ],
  },
  {
    eyebrow: 'Our process',
    heading: 'Up and running in 3 steps',
    numbered: true,
    intro:
      'From your first message to launch, you’ll know who’s handling the work and what happens next.',
    items: [
      {
        title: 'Say hello on WhatsApp',
        text: 'Tell us what your business does and what you’d like to achieve. We’ll suggest a package or quote for a custom build.',
        note: 'Expect a reply within 24 hours',
      },
      {
        title: 'Your plan, in writing',
        text: 'We’ll send you the scope, price and timeline so you can review the details before giving the go-ahead.',
        note: 'Work starts with your approval',
      },
      {
        title: 'Live, then looked after',
        text: 'We publish your site, then take care of the updates, articles and reporting included in your plan.',
        note: 'Package sites go live in seven days',
      },
    ],
  },
  {
    eyebrow: 'Industries',
    heading: 'Industries we serve',
    intro: 'Some of the businesses you’ll find in our portfolio.',
    items: [
      'Service businesses & trades',
      'Healthcare practices',
      'Online stores',
      'Industrial & engineering',
    ].map((title) => ({ title })),
  },
  {
    eyebrow: 'Markets',
    heading: 'Where we work',
    intro:
      'Our team is based in Centurion and works with businesses throughout South Africa. We meet online and use WhatsApp to keep in touch between calls.',
    items: [
      {
        title: 'SEO, South Africa',
        text: 'Learn how local search works, what to look for in a quote and how your business can appear in AI answers.',
        path: '/seo-south-africa',
        note: 'See SA SEO',
      },
      {
        title: 'Web developers, South Africa',
        text: 'Choose a custom-coded site with hosting and ongoing care from R499 per month.',
        path: '/web-design-south-africa',
        note: 'See the South Africa page',
      },
      {
        title: 'Click-to-WhatsApp ads',
        text: 'Let potential customers open a chat directly from a Facebook or Instagram ad.',
        path: '/packages#more',
        note: 'Priced on your brief',
      },
      {
        title: 'Pretoria & Centurion',
        text: 'Website packages and local search for businesses around Pretoria and Centurion.',
        path: '/web-design-pretoria',
        note: 'See Pretoria',
      },
      {
        title: 'Johannesburg & East Rand',
        text: 'Website design for businesses across Johannesburg, Sandton and the East Rand.',
        path: '/web-design-johannesburg',
        note: 'See Johannesburg',
      },
      {
        title: 'AI SEO, South Africa',
        text: 'See how your business can get cited in AI Overviews and answers from ChatGPT.',
        path: '/ai-seo-south-africa',
        note: 'See AI SEO',
      },
    ],
  },
  {
    eyebrow: 'From the blog',
    heading: 'Latest posts',
    intro: 'Practical answers to common questions about website costs, traffic and search.',
    items: [
      {
        category: 'Web design',
        image: '/media/article0.jpg',
        title: 'Visitors but No Enquiries? Where to Look',
        text: 'Check who visits, how easy it is to get in touch on a phone and whether your tracking covers every contact.',
        path: '/blog/website-visitors-no-enquiries',
        note: 'Read the guide',
      },
      {
        category: 'Guide',
        image: '/media/article1.jpg',
        title: 'What a Website Costs in South Africa',
        text: 'Compare monthly packages and once-off quotes over three years, including hosting and support.',
        path: '/web-design-prices-south-africa',
        note: 'Read the breakdown',
      },
      {
        category: 'AI SEO',
        image: '/media/article2.jpg',
        title: 'What Is AI SEO? A Plain Guide',
        text: 'How search engines and AI tools find information, and what that means for a small business website.',
        path: '/blog/what-is-ai-seo',
        note: 'Read the analysis',
      },
    ],
  },
]
