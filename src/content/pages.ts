// Page content. Text fields marked "Markdown" accept Markdown: blank line
// between paragraphs, `- item` for bullets, [text](https://link) for links.
// Images live in public/media/ and are referenced as /media/<file>.
import type { Image } from './site'

const img = (file: string, alt: string): Image => ({ src: `/media/${file}`, alt })

export const home = {
  heading: 'Hello Friend -',
  /** Full-width banner, then the photo beside the intro. */
  banner: img('jeff-1.jpg', 'Jeff Strickler'),
  sidePhoto: img('jeff-2.jpg', 'Jeff Strickler'),
  // Markdown
  intro: `
I live in Walla Walla, Washington with two of my three children. My life partner Amanda lives in Pasco. We dedicate much of our time and energy to civic activities in these two communities. You’ll find I enjoy a host of projects and endeavors.

Life is short, therefore we should engage in as many enriching acts and passions as our budget and calendar enables. Embrace every opportunity for new experiences and encounters. Life was not meant to be spent in long commutes or glued to media consumption. I offer this glimpse into my thoughts and world in hopes that we might mutually benefit.
`,
}

export const work = {
  heading: 'Work',
  hero: img('work-hero.jpg', 'Jeff Strickler'),
  entries: [
    {
      title: 'Real Estate',
      period: '2020 - Present',
      image: img('real-estate.jpg', 'A home in the Walla Walla Valley'),
      cta: { label: 'Connect with me', href: '/contact-us' },
      // Markdown
      body: `
I assist people with their real estate needs in Walla Walla, Pasco, and Milton-Freewater as a licensed Realtor. If you are considering buying or selling, connect with me to learn more about the area and local market.

It is a joy to see people in homes that fit their lives and to see for my clients the wealth-building benefits that real estate can play as part of everyone’s financial portfolio.

Learn more about my services at [www.cascadianrealestate.com](https://www.cascadianrealestate.com).
`,
    },
    {
      title: 'Tech',
      period: '1996 - 2020',
      image: img('tech.jpg', 'Software development'),
      cta: null,
      // Markdown
      body: `
Beginning somewhere back in the 90s, I did just about everything you could think of in the software world, including:

- Decades of software development spanning Java, Smalltalk, C, and Python (among others).
- Software Testing and QA
- Sales and Pre-sales Engineering, both software and services
- Performance Engineering
- DevOps / Systems Administration
- Project management, including overseeing internationally distributed teams

Along the way, I generated revenue / saved in costs well in excess of $100MM for employers and clients. My work was seen in print and televised media on multiple occasions.

Over that time, in addition to the individual contributor roles, I also held various management and executive responsibilities over human resources, marketing, and business development functions both as an employee and in my own business.
`,
    },
  ],
}

export const community = {
  heading: 'Community',
  subheading: 'Ways I Support My Community',
  hero: img('community.jpg', 'Jeff in the community'),
  groups: [
    {
      title: 'Community Leadership',
      items: [
        'Member, City of Walla Walla Planning Commission',
        'Member, Blue Mountain Action Council Housing Committee',
        'Member, City of Walla Walla Water/Wastewater Advisory Board',
      ],
    },
    {
      title: 'Clubs',
      items: ['Walla Walla Noon Rotary', 'Tri-Cities Exchange Club'],
    },
    {
      title: 'Washington REALTORS®',
      items: [
        'Member, Legislative Steering Committee',
        'Member, Tri-Cities REALTORS® Government Affairs Committee',
        'Board Member, Walla Walla Valley Association of REALTORS®',
      ],
    },
    {
      title: 'Washington State Democratic Party',
      items: [
        'Chair, 16th Legislative District',
        'Co-Chair, Rural Engagement Committee',
        'Co-Chair, Platform Committee',
        'Member, Executive Committee',
      ],
    },
    {
      title: 'Walla Walla Property Inventory',
      description: 'A tool for understanding the dynamics of Walla Walla County real estate.',
      items: [],
      link: {
        label: 'Explore the Property Inventory',
        url: 'https://www.wallawallapropertyinventory.org',
      },
    },
  ] as {
    title: string
    description?: string
    items: string[]
    link?: { label: string; url: string }
  }[],
}

export const thoughts = {
  heading: 'Thoughts',
  subtitle: 'This is the place where I share my thoughts.',
  hero: img('thoughts-hero.jpg', 'Thoughts'),
}

export const contact = {
  heading: "Let's Connect",
  subheading:
    'Interested in real estate, civic issues, or one of my projects? Send me a message and let’s connect.',
  submitLabel: 'Send',
  successMessage: 'Thanks for reaching out — I’ll be in touch soon.',
}
