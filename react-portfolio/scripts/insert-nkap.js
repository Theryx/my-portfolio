import { neon } from '@neondatabase/serverless';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const env = fs.readFileSync(path.join(__dirname, '../../.env.local'), 'utf8');
const m = env.match(/DATABASE_URL=["']?([^"'\r\n]+)["']?/);
if (!m) {
  console.error('DATABASE_URL not found in .env.local');
  process.exit(1);
}
const sql = neon(m[1]);

const clean = (s) => (s == null ? s : String(s).replace(/[\u2013\u2014]/g, '-'));
const cleanDeep = (v) =>
  typeof v === 'string'
    ? clean(v)
    : Array.isArray(v)
      ? v.map(cleanDeep)
      : v && typeof v === 'object'
        ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cleanDeep(x)]))
        : v;

const company = {
  id: 'nkap',
  slug: 'nkap',
  name: 'NKAP Sarl',
  role: 'Web & Product Design Showcase',
  job_url: null,
  job_description:
    'Client website showcase presenting ten live websites and web applications designed across energy, fintech, e-commerce, non-profit research, and productivity.',
  layout: 'nkap-vitrine-v1',
  tagline: 'Websites and web applications designed for clarity, speed, and real-world use.',
  hero_title: 'Ndouken Theryx',
  hero_subtitle:
    'A curated directory of ten websites and web applications I have designed across clean energy, fintech, e-commerce, non-profit research, and daily operations. Explore every preview below or visit each live site directly.',
  philosophy_title: 'Clear structure first, visual restraint second.',
  philosophy_text:
    'Every website starts with what a visitor needs to understand or do in the first ten seconds. I organize the pages around real customer questions, design for mobile and everyday connections, and keep the interface focused so the product or service stands out.',
  intro_expanded_text:
    'Over the past several years I have designed public websites, online stores, and interactive web applications for companies, foundations, and independent products in Cameroon and France. I work in both English and French.',
  badges: ['Web Design', 'E-commerce', 'Web Applications', 'Bilingual EN / FR'],
  social_links: {
    email: 'ndouken@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ndoukentheryx',
  },
  about_content: {
    location: 'Douala, Cameroon',
    location_label: 'Douala, Cameroon (UTC+1)',
    languages: 'English and French',
    languages_label: 'Fluent in both',
    education: [
      {
        degree: 'Masters in Engineering, Land Survey',
        school: 'National Advanced School of Public Works, Yaounde',
        period: 'Aug 2015 - Sep 2020',
      },
    ],
    skills: [
      'Responsive website design',
      'E-commerce storefronts & checkout',
      'Interactive web applications',
      'Page structure & clear copy',
      'Mobile-first layouts',
      'Bilingual websites (English & French)',
    ],
    certifications: [
      { name: 'Google Project Management Certificate', meta: 'Completed Nov 2026' },
      { name: 'Empathy in UX Design', meta: 'Issued Feb 2020' },
      { name: 'Graphic Design Foundations: Typography', meta: 'Issued Feb 2020' },
      { name: 'Human-Product Interaction Design', meta: 'Issued Feb 2020' },
    ],
    faqs: [
      {
        question: 'What types of websites do you design?',
        answer:
          'Company and organization websites, online stores with local payment and WhatsApp ordering, and web applications such as dashboards, portals, and job boards.',
      },
      {
        question: 'Do you design websites in both English and French?',
        answer:
          'Yes. Most of the websites in this showcase serve bilingual or French-speaking audiences across Cameroon, Central Africa, and France.',
      },
      {
        question: 'Can I visit the live websites?',
        answer:
          'Yes. Every project card and detail page includes a direct link to open the live website.',
      },
    ],
  },
  theme_config: {
    concept: 'vitrine',
    bg: '#FAFAF8',
    surface: '#FFFFFF',
    stone: '#F1F1EC',
    ink: '#111211',
    muted: '#555854',
    rule: '#E2E3DC',
    accent: '#14532D',
    accent_deep: '#0F3F22',
    accent_soft: '#E6F2EA',
    accent_ink: '#FFFFFF',
  },
  seo: {
    title: 'Ndouken Theryx | Selected Websites',
    description:
      'Ten live websites and web applications designed across clean energy, fintech, e-commerce, non-profit research, and productivity.',
  },
};

const now = new Date().toISOString();
const companyData = cleanDeep(company);

await sql`
  INSERT INTO companies (
    id, name, slug, is_active, role, job_description, job_url, status, layout,
    theme_config, seo, tagline, hero_title, hero_subtitle, philosophy_title,
    philosophy_text, intro_expanded_text, badges, social_links, about_content,
    created_at, updated_at
  ) VALUES (
    ${companyData.id}, ${companyData.name}, ${companyData.slug}, false, ${companyData.role},
    ${companyData.job_description}, ${companyData.job_url}, 'published', ${companyData.layout},
    ${JSON.stringify(companyData.theme_config)}, ${JSON.stringify(companyData.seo)},
    ${companyData.tagline}, ${companyData.hero_title}, ${companyData.hero_subtitle},
    ${companyData.philosophy_title}, ${companyData.philosophy_text}, ${companyData.intro_expanded_text},
    ${companyData.badges}, ${JSON.stringify(companyData.social_links)},
    ${JSON.stringify(companyData.about_content)}, ${now}, ${now}
  )
  ON CONFLICT (id) DO UPDATE SET
    name = EXCLUDED.name, slug = EXCLUDED.slug, is_active = EXCLUDED.is_active,
    role = EXCLUDED.role, job_description = EXCLUDED.job_description,
    job_url = EXCLUDED.job_url, status = EXCLUDED.status, layout = EXCLUDED.layout,
    theme_config = EXCLUDED.theme_config, seo = EXCLUDED.seo,
    tagline = EXCLUDED.tagline, hero_title = EXCLUDED.hero_title,
    hero_subtitle = EXCLUDED.hero_subtitle, philosophy_title = EXCLUDED.philosophy_title,
    philosophy_text = EXCLUDED.philosophy_text, intro_expanded_text = EXCLUDED.intro_expanded_text,
    badges = EXCLUDED.badges, social_links = EXCLUDED.social_links,
    about_content = EXCLUDED.about_content, updated_at = ${now}
`;

await sql`
  UPDATE companies
  SET application = ${JSON.stringify({ kind: 'showcase', stage: 'ready' })}::jsonb
  WHERE id = ${companyData.id}`;

const links = [
  {
    entry_id: 'project:chari-energies',
    sort_order: 0,
    metadata: {
      title: 'Chari Energies',
      tag: 'E-commerce',
      period: '2026',
      location: 'Douala, Cameroon',
      site: 'https://www.charienergies.com',
      image: 'charienergies-home.png',
      tagline:
        'Solar-hybrid backup power showcase, residential Power Box pre-order flow, and solar equipment online store for Cameroon.',
      description:
        'Chari Energies presents solar-hybrid backup power systems (Power Box and Up Power) and solar equipment for homes, businesses, and rural communities in Cameroon. The website combines product pages for residential, commercial, and community energy installations with an online shop and a guided Power Box pre-order reservation flow.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'Designed to help homeowners, businesses, and rural communities understand Chari Energies backup power systems at a glance. Visitors can explore residential Power Box units, request a commercial energy audit, reserve a unit online, or browse solar panels, air conditioners, and lighting in the shop.',
        },
      ],
    },
  },
  {
    entry_id: 'project:paysika_default',
    sort_order: 1,
    metadata: {
      title: 'PaySika',
      tag: 'Business & NGO',
      period: '2021 - 2026',
      location: 'Douala, Cameroon',
      site: 'https://www.paysika.co',
      image: 'PaySika website.PNG',
      tagline:
        'Public website for a Central African neobank offering mobile accounts and prepaid Visa cards.',
      description:
        'The PaySika website introduces mobile accounts, virtual and physical Visa cards, and everyday digital payments for customers across Cameroon and Central Africa. Pages are organized around clear product explanations, card features, fees, and quick links to download the app.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'Built as the public storefront for PaySika, helping first-time and everyday card users understand how to open an account, order a Visa card, top up with mobile money, and pay online safely.',
        },
      ],
    },
  },
  {
    entry_id: 'project:lovingtech-cx',
    sort_order: 2,
    metadata: {
      title: 'Lovingtech.shop',
      tag: 'E-commerce',
      period: '2026',
      location: 'Douala, Cameroon',
      site: 'https://lovingtech.shop/',
      image: 'lovingtech-storefront.png',
      tagline:
        'Bilingual online store for tech gadgets in Cameroon with payment-on-delivery checkout and self-serve order tracking.',
      description:
        'Lovingtech.shop is an online tech accessories store tailored to how shoppers in Cameroon buy online. Customers can browse products, choose online payment or payment on delivery in the cart and checkout, and check live order status using an order code directly on the site.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'An e-commerce storefront designed for fast browsing and clear purchasing, with straightforward cart and checkout steps, payment-on-delivery options, and built-in order tracking.',
        },
        {
          type: 'gallery',
          heading: 'Website screens',
          items: [
            {
              image: 'lovingtech-cart.png',
              title: 'Cart drawer',
              description: 'Clear item summary with delivery options and payment-on-delivery choice.',
            },
            {
              image: 'lovingtech-checkout.png',
              title: 'Checkout page',
              description: 'Simple contact details and delivery or pickup selection.',
            },
            {
              image: 'lovingtech-order-confirmation.png',
              title: 'Order confirmation',
              description: 'Immediate summary with order reference number after placing an order.',
            },
            {
              image: 'lovingtech-track-lookup.png',
              title: 'Order tracking lookup',
              description: 'Customers enter their order code to check delivery status anytime.',
            },
          ],
        },
      ],
    },
  },
  {
    entry_id: 'project:gueemshome_brand-designer',
    sort_order: 3,
    metadata: {
      title: 'GUEEMSHOME',
      tag: 'E-commerce',
      period: '2022',
      location: 'Paris, France',
      site: 'https://gueemshome.com/pages/nos-parfums',
      image: 'gueemshome_hero.jpg',
      tagline:
        'Online storefront for a Paris-based artisanal home-fragrance house featuring candles, room perfumes, and gift sets.',
      description:
        'GUEEMSHOME is an e-commerce website for a French artisanal home-fragrance house offering plant-based rechargeable candles, room sprays, and curated gift boxes. The site highlights scent notes, collections, and product photography in a calm, editorial shopping layout.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'An editorial online store built around fragrance discovery, letting visitors browse by collection or scent note and shop candles, room perfumes, and gift sets effortlessly.',
        },
        {
          type: 'gallery',
          heading: 'Website navigation',
          items: [
            {
              image: 'website-nav.jpg',
              title: 'Storefront navigation and collections',
              description: 'Clean top navigation guiding visitors directly to fragrances, candles, and gift sets.',
            },
          ],
        },
      ],
    },
  },
  {
    entry_id: 'project:gefona_brand-designer',
    sort_order: 4,
    metadata: {
      title: 'GEFONA Digital Foundation',
      tag: 'Business & NGO',
      period: '2022 - Present',
      location: 'Yaounde, Cameroon',
      site: 'https://www.gefona.org/',
      image: 'website-redesign-figma.png',
      tagline:
        'Institutional website and research publication portal for an independent non-profit focused on digital policy and cybersecurity.',
      description:
        'The GEFONA Digital Foundation website serves as the public home for an independent non-profit based in Yaounde publishing research on digital technology, the digital economy, and cybersecurity. The site organizes programs, publications, news, and partnership information cleanly across desktop, tablet, and mobile.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'A modern institutional website built to make policy research, foundation initiatives, and public reports easy to browse and read across desktop and mobile devices.',
        },
      ],
    },
  },
  {
    entry_id: 'project:matanga_fintech',
    sort_order: 5,
    metadata: {
      title: 'Matanga Agency',
      tag: 'Business & NGO',
      period: '2022 - 2024',
      location: 'Cameroon',
      site: 'https://matangaagency.com/fr/',
      image: 'Matanga agancy website.PNG',
      tagline:
        'Digital agency website presenting services and client launches for local and international brands.',
      description:
        'The Matanga Agency website showcases the agency services, selected digital projects, and contact pathways for prospective clients in Cameroon and abroad.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'A French-language agency showcase highlighting digital design and development services alongside featured client work and direct project inquiries.',
        },
      ],
    },
  },
  {
    entry_id: 'project:louci-finance',
    sort_order: 6,
    metadata: {
      title: 'Louci',
      tag: 'Web Apps',
      period: '2026',
      location: 'Cameroon',
      site: 'https://finance-os-one-eosin.vercel.app',
      image: 'louci-dashboard.png',
      tagline:
        'Personal finance web app in XAF that brings cash, mobile money, and bank accounts together with safe-to-spend forecasts.',
      description:
        'Louci is a personal finance web app built around everyday money management in XAF. It brings balances from cash, mobile money, and bank accounts into one dashboard and forecasts what is safe to spend over the next 7, 30, and 90 days.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the web app',
          text: 'A clean web application for tracking accounts, transactions, savings goals, and upcoming bills in one place, answering one practical question: how much is safe to spend today.',
        },
        {
          type: 'gallery',
          heading: 'Website screens',
          items: [
            {
              image: 'louci-accounts.png',
              title: 'Accounts overview',
              description: 'Cash, mobile money, and bank balances organized in one view.',
            },
            {
              image: 'louci-cash-flow.png',
              title: 'Cash flow forecast',
              description: 'Upcoming income and expenses projected across 7, 30, and 90 days.',
            },
            {
              image: 'louci-transactions.png',
              title: 'Transactions log',
              description: 'Searchable list of daily spending and income entries.',
            },
            {
              image: 'louci-goals.png',
              title: 'Savings goals',
              description: 'Visual progress tracking for personal financial targets.',
            },
          ],
        },
      ],
    },
  },
  {
    entry_id: 'project:cici-command-center',
    sort_order: 7,
    metadata: {
      title: 'Cici',
      tag: 'Web Apps',
      period: '2026',
      location: 'Cameroon',
      site: 'https://command-center-six-sooty.vercel.app',
      image: 'cici-01-plate.png',
      tagline:
        'Operations command center web app that gathers tasks and alerts from connected finance, property, and e-commerce tools into one action stream.',
      description:
        'Cici connects separate business and personal tools into a single daily workspace. Instead of switching between multiple dashboards, the main screen surfaces what needs attention right now and what to handle next.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the web app',
          text: 'A focused web dashboard that pulls urgent items, reminders, and follow-ups from connected finance, property, and store apps into one prioritized view.',
        },
        {
          type: 'gallery',
          heading: 'Website screens',
          items: [
            {
              image: 'cici-02-task-open-in-app.png',
              title: 'Task detail view',
              description: 'Inspect an item and jump straight to its source app.',
            },
            {
              image: 'cici-03-cici-suggestions.png',
              title: 'Suggested next actions',
              description: 'Clear recommendations queued for quick confirmation.',
            },
            {
              image: 'cici-07-sources-connected-apps.png',
              title: 'Connected sources',
              description: 'Overview of linked applications feeding the daily stream.',
            },
          ],
        },
      ],
    },
  },
  {
    entry_id: 'project:estate-manager',
    sort_order: 8,
    metadata: {
      title: 'Estate Manager',
      tag: 'Web Apps',
      period: '2026',
      location: 'Cameroon',
      site: 'https://citetsap.vercel.app',
      image: 'estate-01-dashboard.png',
      tagline:
        'Rental property management web app for tracking floors, rooms, tenants, rent payments, expenses, and arrears, with a tenant portal.',
      description:
        'Estate Manager is a French-language web app for landlords to manage buildings, rooms, tenants, rent payments, and property expenses in one place. It automatically tracks rent arrears and includes a shareable portal where tenants can check their own payment history.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the web app',
          text: 'Designed for straightforward rental management: landlords can see occupancy by floor, log payments and expenses, spot late rent immediately, and share a dedicated link with each tenant.',
        },
        {
          type: 'gallery',
          heading: 'Website screens',
          items: [
            {
              image: 'estate-02-tenants-list.png',
              title: 'Tenants directory',
              description: 'Complete tenant list with room assignments and payment status.',
            },
            {
              image: 'estate-05-payments.png',
              title: 'Rent payments',
              description: 'Monthly rent collection log and balance tracking.',
            },
            {
              image: 'estate-07-floors-and-rooms.png',
              title: 'Floors and rooms',
              description: 'Building layout showing occupied and available units.',
            },
            {
              image: 'estate-08-tenant-portal.png',
              title: 'Tenant portal',
              description: 'Dedicated link where tenants can view their rent status and receipts.',
            },
          ],
        },
      ],
    },
  },
  {
    entry_id: 'project:jobsika_design-engineer',
    sort_order: 9,
    metadata: {
      title: 'Jobsika',
      tag: 'Web Apps',
      period: '2022 - 2024',
      location: 'Cameroon',
      site: 'https://jobsika.cm/',
      image: 'Screenshot of the UI of Jobsika.PNG',
      tagline:
        'Job board website connecting Cameroonian job seekers with local opportunities.',
      description:
        'Jobsika is a community-built job portal designed to help job seekers in Cameroon browse open roles quickly, even on slower mobile connections. The website focuses on clean job listings, simple category filters, and direct application links.',
      content_blocks: [
        {
          type: 'intro',
          heading: 'About the website',
          text: 'A fast, mobile-friendly job board built for everyday browsing in Cameroon, keeping search, job details, and application steps clear and accessible on any screen.',
        },
      ],
    },
  },
];

for (const l of links) {
  await sql`
    INSERT INTO company_entries (company_id, entry_id, sort_order, override_content, override_metadata, is_visible)
    VALUES (
      ${companyData.id}, ${l.entry_id}, ${l.sort_order},
      '',
      ${JSON.stringify(cleanDeep(l.metadata))}::jsonb,
      true
    )
    ON CONFLICT (company_id, entry_id) DO UPDATE SET
      sort_order = EXCLUDED.sort_order,
      override_content = EXCLUDED.override_content,
      override_metadata = EXCLUDED.override_metadata,
      is_visible = EXCLUDED.is_visible
  `;
}

const check = await sql`SELECT id, slug, name, is_active, layout FROM companies WHERE id = ${companyData.id}`;
const linkCount = await sql`SELECT COUNT(*)::int AS n FROM company_entries WHERE company_id = ${companyData.id}`;
console.log('Company:', check[0]);
console.log(`Linked entries: ${linkCount[0].n}`);
