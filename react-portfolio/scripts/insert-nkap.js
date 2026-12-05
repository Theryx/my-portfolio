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
    'Every website starts with what a visitor needs to understand or do in the first ten seconds. I organize the pages around real customer questions, design for mobile and low-bandwidth connections, and keep the interface focused so the product or service stands out.',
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
      'E-commerce storefronts & checkout flows',
      'Interactive web applications & dashboards',
      'Information architecture & copy structure',
      'Design systems & reusable UI libraries',
      'Low-bandwidth & mobile-first optimization',
      'Bilingual interfaces (English & French)',
      'Brand identity & visual direction',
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
          'Corporate and institutional websites, e-commerce storefronts with local payment and WhatsApp workflows, and interactive web applications such as dashboards, portals, and job boards.',
      },
      {
        question: 'Do you design for both English and French audiences?',
        answer:
          'Yes. Most of the websites in this showcase serve bilingual or French-speaking audiences across Cameroon, Central Africa, and France.',
      },
      {
        question: 'Can you handle both design and implementation?',
        answer:
          'I design complete responsive systems in Figma and also ship production front-end web applications directly when needed.',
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
      site: 'https://www.charienergies.com',
      image: 'charienergies-home.png',
      tagline:
        'Solar-hybrid backup power showcase, residential Power Box pre-order flow, and solar equipment online store for Cameroon.',
    },
  },
  {
    entry_id: 'project:paysika_default',
    sort_order: 1,
    metadata: {
      title: 'PaySika',
      tag: 'Business & NGO',
      period: '2021 - 2026',
      site: 'https://www.paysika.co',
      image: 'PaySika website.PNG',
      tagline:
        'Public website and digital banking platform for a Central African neobank offering mobile accounts and prepaid Visa cards.',
    },
  },
  {
    entry_id: 'project:lovingtech-cx',
    sort_order: 2,
    metadata: {
      title: 'Lovingtech.shop',
      tag: 'E-commerce',
      period: '2026',
      site: 'https://lovingtech.shop/',
      image: 'lovingtech-storefront.png',
      tagline:
        'Bilingual online store for tech gadgets in Cameroon with payment-on-delivery checkout, self-serve order tracking, and WhatsApp support.',
    },
  },
  {
    entry_id: 'project:gueemshome_brand-designer',
    sort_order: 3,
    metadata: {
      title: 'GUEEMSHOME',
      tag: 'E-commerce',
      period: '2022',
      site: 'https://gueemshome.com/pages/nos-parfums',
      image: 'gueemshome_hero.jpg',
      tagline:
        'E-commerce storefront for a Paris-based artisanal home-fragrance house featuring plant-based candles, room perfumes, and gift sets.',
    },
  },
  {
    entry_id: 'project:gefona_brand-designer',
    sort_order: 4,
    metadata: {
      title: 'GEFONA Digital Foundation',
      tag: 'Business & NGO',
      period: '2022 - Present',
      site: 'https://www.gefona.org/',
      image: 'website-redesign-figma.png',
      tagline:
        'Institutional website and research publication portal for an independent non-profit focused on digital policy, the digital economy, and cybersecurity.',
    },
  },
  {
    entry_id: 'project:matanga_fintech',
    sort_order: 5,
    metadata: {
      title: 'Matanga Agency',
      tag: 'Business & NGO',
      period: '2022 - 2024',
      site: 'https://matangaagency.com/fr/',
      image: 'Matanga agancy website.PNG',
      tagline:
        'Digital agency website and portfolio showcase presenting web, mobile, and dashboard launches for local and international brands.',
    },
  },
  {
    entry_id: 'project:louci-finance',
    sort_order: 6,
    metadata: {
      title: 'Louci',
      tag: 'Web Apps',
      period: '2026',
      site: 'https://finance-os-one-eosin.vercel.app',
      image: 'louci-dashboard.png',
      tagline:
        'Personal finance web app in XAF that unifies cash, mobile money, and bank accounts with 7-, 30-, and 90-day safe-to-spend forecasts.',
    },
  },
  {
    entry_id: 'project:cici-command-center',
    sort_order: 7,
    metadata: {
      title: 'Cici',
      tag: 'Web Apps',
      period: '2026',
      site: 'https://command-center-six-sooty.vercel.app',
      image: 'cici-01-plate.png',
      tagline:
        'Personal operations command center web app that gathers tasks and alerts from connected finance, property, and e-commerce tools into one action stream.',
    },
  },
  {
    entry_id: 'project:estate-manager',
    sort_order: 8,
    metadata: {
      title: 'Estate Manager',
      tag: 'Web Apps',
      period: '2026',
      site: 'https://citetsap.vercel.app',
      image: 'estate-01-dashboard.png',
      tagline:
        'Rental property management web app for tracking floors, rooms, tenants, rent payments, expenses, and arrears, with a shareable tenant portal.',
    },
  },
  {
    entry_id: 'project:jobsika_design-engineer',
    sort_order: 9,
    metadata: {
      title: 'Jobsika',
      tag: 'Web Apps',
      period: '2022 - 2024',
      site: 'https://jobsika.cm/',
      image: 'Screenshot of the UI of Jobsika.PNG',
      tagline:
        'Open-source, low-bandwidth job board web application built with OSS Cameroon to connect Cameroonian job seekers with local opportunities.',
    },
  },
];

for (const l of links) {
  await sql`
    INSERT INTO company_entries (company_id, entry_id, sort_order, override_content, override_metadata, is_visible)
    VALUES (
      ${companyData.id}, ${l.entry_id}, ${l.sort_order},
      null,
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
