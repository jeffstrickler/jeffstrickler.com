import 'dotenv/config'
import path from 'path'
import { fileURLToPath } from 'url'
import type { Payload } from 'payload'
import { getPayload } from 'payload'
import config from '../payload.config'
import { paragraphs, richText, paragraph, paragraphOf, bulletList, text, link } from './lexical'

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@jeffstrickler.com'
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ChangeMe123!'

const assetsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets')

/**
 * Upload an image from src/seed/assets into the Media collection, reusing the
 * existing doc if one with the same filename is already there (idempotent).
 * Returns the media doc id.
 */
async function upsertMedia(payload: Payload, filename: string, alt: string): Promise<number> {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0].id as number

  const doc = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: path.join(assetsDir, filename),
  })
  return doc.id as number
}

const projects = [
  {
    title: 'Work',
    slug: 'work',
    tagline: "Pimpin' ain't easy",
    date: '2020-09-15',
    cover: 'real-estate.jpg',
  },
  {
    title: 'Cats',
    slug: 'cats',
    tagline: 'Because everyone needs more Felis catus in their lives',
    date: '2020-09-14',
    cover: 'cats.jpg',
  },
  { title: 'Bats', slug: 'bats', tagline: '', date: '2020-09-14', cover: 'bats.jpg' },
  {
    title: 'Chickens',
    slug: 'chickens',
    tagline: 'Learn more about our Gallus gallus domesticus',
    date: '2020-09-13',
    cover: 'chickens.jpg',
  },
  {
    title: 'Food',
    slug: 'food',
    tagline: 'Culinary exploits and experiments',
    date: '2020-09-10',
    cover: 'food.jpg',
  },
  { title: 'Garden', slug: 'garden', tagline: 'We grow things', date: '2020-09-10', cover: 'garden.jpg' },
  {
    title: 'Bees',
    slug: 'bees',
    tagline: 'Honey, wax, and pollinated flowers coming to a yard near me.',
    date: '2019-03-21',
    cover: 'bees.jpg',
  },
]

async function seed() {
  const payload = await getPayload({ config: await config })
  payload.logger.info('— Seeding jeffstrickler.com —')

  // ---- Media (uploaded from src/seed/assets) ----
  const media = {
    home1: await upsertMedia(payload, 'jeff-1.jpg', 'Jeff Strickler'),
    home2: await upsertMedia(payload, 'jeff-2.jpg', 'Jeff Strickler'),
    community: await upsertMedia(payload, 'community.jpg', 'Jeff in the community'),
    workHero: await upsertMedia(payload, 'work-hero.jpg', 'Jeff Strickler'),
    thoughtsHero: await upsertMedia(payload, 'thoughts-hero.jpg', 'Thoughts'),
    realEstate: await upsertMedia(payload, 'real-estate.jpg', 'A home in the Walla Walla Valley'),
    tech: await upsertMedia(payload, 'tech.jpg', 'Software development'),
  }
  payload.logger.info('Uploaded / linked page media.')

  // ---- Admin user ----
  const existingUsers = await payload.count({ collection: 'users' })
  if (existingUsers.totalDocs === 0) {
    await payload.create({
      collection: 'users',
      data: { name: 'Jeff Strickler', email: ADMIN_EMAIL, password: ADMIN_PASSWORD },
    })
    payload.logger.info(`Created admin user: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`)
  } else {
    payload.logger.info('Admin user already exists — skipping.')
  }

  // ---- Site Settings ----
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteTitle: 'Jeff Strickler',
      tagline: 'Made in Cascadia',
      phone: '509.540.5027',
      email: 'contact@jeffstrickler.com',
      social: {
        linkedin: 'https://www.linkedin.com/in/jeffstrickler',
        facebook: 'https://www.facebook.com/jeffstrickler',
        threads: 'https://www.threads.com/@jeffstricklerww',
        bluesky: 'https://bsky.app/profile/jeffstrickler.bsky.social',
      },
      nav: [
        { label: 'Home', href: '/' },
        { label: 'Thoughts', href: '/thoughts' },
        { label: 'Community', href: '/community' },
        { label: 'Work', href: '/work' },
        { label: 'Connect', href: '/contact-us' },
      ],
      footerLinks: [
        { label: 'Home', href: '/' },
        { label: 'Thoughts', href: '/thoughts' },
        { label: 'Community', href: '/community' },
        { label: 'Work', href: '/work' },
      ],
    },
  })
  payload.logger.info('Updated Site Settings.')

  // ---- Home Page ----
  await payload.updateGlobal({
    slug: 'home-page',
    data: {
      heading: 'Hello Friend -',
      linksHeading: 'All the Things',
      images: [{ image: media.home1 }, { image: media.home2 }],
      intro: paragraphs([
        'I live in Walla Walla, Washington with two of my three children. My life partner Amanda lives in Pasco. We dedicate much of our time and energy to civic activities in these two communities. You’ll find I enjoy a host of projects and endeavors.',
        'Life is short, therefore we should engage in as many enriching acts and passions as our budget and calendar enables. Embrace every opportunity for new experiences and encounters. Life was not meant to be spent in long commutes or glued to media consumption. I offer this glimpse into my thoughts and world in hopes that we might mutually benefit.',
      ]),
    },
  })
  payload.logger.info('Updated Home Page.')

  // ---- Community Page ----
  await payload.updateGlobal({
    slug: 'community-page',
    data: {
      heading: 'Community',
      subheading: 'Ways I Support My Community',
      heroImage: media.community,
      groups: [
        {
          title: 'Community Leadership',
          items: [
            { role: 'Member, City of Walla Walla Planning Commission' },
            { role: 'Member, Blue Mountain Action Council Housing Committee' },
            { role: 'Member, City of Walla Walla Water/Wastewater Advisory Board' },
          ],
        },
        {
          title: 'Clubs',
          items: [{ role: 'Walla Walla Noon Rotary' }, { role: 'Tri-Cities Exchange Club' }],
        },
        {
          title: 'Washington REALTORS®',
          items: [
            { role: 'Member, Legislative Steering Committee' },
            { role: 'Member, Tri-Cities REALTORS® Government Affairs Committee' },
            { role: 'Board Member, Walla Walla Valley Association of REALTORS®' },
          ],
        },
        {
          title: 'Washington State Democratic Party',
          items: [
            { role: 'Chair, 16th Legislative District' },
            { role: 'Co-Chair, Rural Engagement Committee' },
            { role: 'Co-Chair, Platform Committee' },
            { role: 'Member, Executive Committee' },
          ],
        },
        {
          title: 'Walla Walla Property Inventory',
          description:
            'A tool for understanding the dynamics of Walla Walla County real estate.',
          link: {
            label: 'Explore the Property Inventory',
            url: 'https://www.wallawallapropertyinventory.org',
          },
        },
      ],
    },
  })
  payload.logger.info('Updated Community Page.')

  // ---- Work Page ----
  await payload.updateGlobal({
    slug: 'work-page',
    data: {
      heading: 'Work',
      heroImage: media.workHero,
      entries: [
        {
          title: 'Real Estate',
          period: '2020 - Present',
          body: richText([
            paragraph(
              'I assist people with their real estate needs in Walla Walla, Pasco, and Milton-Freewater as a licensed Realtor. If you are considering buying or selling, connect with me to learn more about the area and local market.',
            ),
            paragraph(
              'It is a joy to see people in homes that fit their lives and to see for my clients the wealth-building benefits that real estate can play as part of everyone’s financial portfolio.',
            ),
            paragraphOf([
              text('Learn more about my services at '),
              link('www.cascadianrealestate.com', 'https://www.cascadianrealestate.com'),
              text('.'),
            ]),
          ]),
          cta: { label: 'Connect with me', href: '/contact-us' },
          image: media.realEstate,
        },
        {
          title: 'Tech',
          period: '1996 - 2020',
          image: media.tech,
          body: richText([
            paragraph(
              'Beginning somewhere back in the 90s, I did just about everything you could think of in the software world, including:',
            ),
            bulletList([
              'Decades of software development spanning Java, Smalltalk, C, and Python (among others).',
              'Software Testing and QA',
              'Sales and Pre-sales Engineering, both software and services',
              'Performance Engineering',
              'DevOps / Systems Administration',
              'Project management, including overseeing internationally distributed teams',
            ]),
            paragraph(
              'Along the way, I generated revenue / saved in costs well in excess of $100MM for employers and clients. My work was seen in print and televised media on multiple occasions.',
            ),
            paragraph(
              'Over that time, in addition to the individual contributor roles, I also held various management and executive responsibilities over human resources, marketing, and business development functions both as an employee and in my own business.',
            ),
          ]),
        },
      ],
    },
  })
  payload.logger.info('Updated Work Page.')

  // ---- Thoughts Page ----
  await payload.updateGlobal({
    slug: 'thoughts-page',
    data: {
      heading: 'Thoughts',
      subtitle: 'This is the place where I share my thoughts.',
      heroImage: media.thoughtsHero,
    },
  })
  payload.logger.info('Updated Thoughts Page.')

  // ---- Contact Page ----
  await payload.updateGlobal({
    slug: 'contact-page',
    data: {
      heading: "Let's Connect",
      subheading:
        'Interested in real estate, civic issues, or one of my projects? Send me a message and let’s connect.',
      submitLabel: 'Send',
      successMessage: 'Thanks for reaching out — I’ll be in touch soon.',
    },
  })
  payload.logger.info('Updated Contact Page.')

  // ---- Projects ----
  for (const p of projects) {
    const existing = await payload.find({
      collection: 'projects',
      where: { slug: { equals: p.slug } },
      limit: 1,
    })
    const coverImage = await upsertMedia(payload, p.cover, `${p.title} project`)
    const data = {
      title: p.title,
      slug: p.slug,
      tagline: p.tagline,
      date: new Date(p.date).toISOString(),
      coverImage,
      _status: 'published' as const,
      content: paragraphs([p.tagline || `${p.title} — more coming soon.`]),
    }
    if (existing.docs[0]) {
      await payload.update({ collection: 'projects', id: existing.docs[0].id, data })
    } else {
      await payload.create({ collection: 'projects', data })
    }
  }
  payload.logger.info(`Seeded ${projects.length} projects.`)

  // ---- One welcome Thought (placeholder — delete anytime) ----
  const welcome = await payload.find({
    collection: 'posts',
    where: { slug: { equals: 'welcome' } },
    limit: 1,
  })
  if (!welcome.docs[0]) {
    await payload.create({
      collection: 'posts',
      data: {
        title: 'Welcome',
        slug: 'welcome',
        publishedDate: new Date('2024-01-01').toISOString(),
        excerpt: 'A quick hello, and what you can expect to find here.',
        _status: 'published',
        content: paragraphs([
          'This is the place where I share my thoughts. More to come — thanks for stopping by.',
        ]),
      },
    })
    payload.logger.info('Created placeholder "Welcome" thought.')
  }

  payload.logger.info('— Seed complete —')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
