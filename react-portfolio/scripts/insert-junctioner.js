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

const now = new Date().toISOString();

const entry = {
  id: 'project:junctioner-construction',
  type: 'project',
  title: 'Junctioner Construction Engineering',
  tags: ['Business & NGO'],
  is_hidden: false,
  sort_order: 0,
  content: '',
  metadata: {
    tag: 'Business & NGO',
    role: 'Web Designer',
    period: '',
    location: 'Cameroon',
    site: 'https://www.junctioneren.com/fr',
    image: 'nkap-junctioner-home.png',
    tagline:
      'Bilingual corporate website for a Cameroonian construction and engineering firm showcasing services, infrastructure projects, and direct inquiries.',
    description:
      'Junctioner Construction Engineering is a construction and engineering company in Cameroon specializing in project management, architectural design, infrastructure delivery, interior and exterior design, and smart homes. The bilingual website presents completed projects, core engineering services, and direct contact pathways.',
    responsibilities: [],
    content_blocks: [
      {
        type: 'intro',
        heading: 'About the website',
        text: 'A bilingual French and English corporate website built to present Junctioner Construction Engineering services, showcase completed residential and agro-industrial projects, and let prospective clients get in touch directly.',
      },
      {
        type: 'gallery',
        heading: 'Website screens',
        items: [
          {
            image: 'nkap-junctioner-services.png',
            title: 'Services overview',
            description: 'Construction management, architectural design, interior/exterior design, and smart home solutions.',
          },
        ],
      },
    ],
    source_project_id: 'junctioner-construction',
  },
};

await sql`
  INSERT INTO warehouse_entries (id, type, title, content, metadata, tags, is_hidden, sort_order, created_at, updated_at)
  VALUES (
    ${entry.id}, ${entry.type}, ${entry.title}, ${entry.content},
    ${JSON.stringify(cleanDeep(entry.metadata))}::jsonb, ${entry.tags}, ${entry.is_hidden}, ${entry.sort_order}, ${now}, ${now}
  )
  ON CONFLICT (id) DO UPDATE SET
    type = EXCLUDED.type, title = EXCLUDED.title, content = EXCLUDED.content,
    metadata = EXCLUDED.metadata, tags = EXCLUDED.tags,
    is_hidden = EXCLUDED.is_hidden, sort_order = EXCLUDED.sort_order, updated_at = ${now}`;

const assets = [
  {
    id: 'asset:nkap-junctioner-home',
    filename: 'nkap-junctioner-home.png',
    mime: 'image/png',
    description: 'Desktop homepage of junctioneren.com/fr.',
    tags: ['junctioner', 'website', 'construction'],
  },
  {
    id: 'asset:nkap-junctioner-services',
    filename: 'nkap-junctioner-services.png',
    mime: 'image/png',
    description: 'Services page of junctioneren.com/fr.',
    tags: ['junctioner', 'website', 'services'],
  },
];

for (const a of assets) {
  await sql`
    INSERT INTO assets (id, filename, url, mime_type, description, tags, created_at)
    VALUES (${a.id}, ${a.filename}, ${a.filename}, ${a.mime}, ${a.description}, ${a.tags}, ${now})
    ON CONFLICT (id) DO UPDATE SET
      filename = EXCLUDED.filename, url = EXCLUDED.url, mime_type = EXCLUDED.mime_type,
      description = EXCLUDED.description, tags = EXCLUDED.tags`;
}

const check = await sql`SELECT id, title FROM warehouse_entries WHERE id = ${entry.id}`;
console.log('Entry:', check[0]);
console.log(`Upserted ${assets.length} assets.`);
