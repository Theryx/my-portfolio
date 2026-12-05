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
  id: 'project:chari-energies',
  type: 'project',
  title: 'Chari Energies',
  tags: ['E-commerce'],
  is_hidden: false,
  sort_order: 0,
  content: '',
  metadata: {
    tag: 'E-commerce',
    role: 'Web Designer',
    period: '2026',
    location: 'Douala, Cameroon',
    site: 'https://www.charienergies.com',
    image: 'charienergies-home.png',
    tagline:
      'Solar-hybrid backup power showcase, residential Power Box pre-order flow, and solar equipment online store for Cameroon.',
    description:
      'Chari Energies provides solar-hybrid backup power systems (Power Box and Up Power) and solar equipment for homes, businesses, and rural communities in Cameroon. The website combines a product showcase for residential, commercial, and community energy installations with an online shop and a multi-step Power Box pre-order reservation flow.',
    responsibilities: [],
    content_blocks: [
      {
        type: 'intro',
        heading: 'Clean energy showcase and online store',
        text: 'Built around three audiences: homeowners looking for silent backup power, businesses needing high-capacity hybrid installations, and rural communities deploying solar mini-grids and water pumping.',
      },
      {
        type: 'steps',
        heading: 'Key website journeys',
        items: [
          {
            title: 'Residential Power Box showcase and pre-order',
            text: 'Presents the Up Power home backup range with a guided reservation flow and clear launch offer terms.',
          },
          {
            title: 'Commercial and industrial solutions',
            text: 'Highlights high-capacity three-phase installations for clinics, hotels, banks, and factories with a direct technical audit request.',
          },
          {
            title: 'Online solar equipment shop',
            text: 'Catalog of hybrid solar air conditioners, solar panels, lighting, and power banks with cart checkout, quote requests, and restock alerts.',
          },
        ],
      },
    ],
    source_project_id: 'chari-energies',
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

const asset = {
  id: 'asset:charienergies-home',
  filename: 'charienergies-home.png',
  mime: 'image/png',
  description: 'Desktop homepage of charienergies.com showing the Power Box residential backup hero.',
  tags: ['chari-energies', 'website', 'ecommerce', 'solar'],
};

await sql`
  INSERT INTO assets (id, filename, url, mime_type, description, tags, created_at)
  VALUES (${asset.id}, ${asset.filename}, ${asset.filename}, ${asset.mime}, ${asset.description}, ${asset.tags}, ${now})
  ON CONFLICT (id) DO UPDATE SET
    filename = EXCLUDED.filename, url = EXCLUDED.url, mime_type = EXCLUDED.mime_type,
    description = EXCLUDED.description, tags = EXCLUDED.tags`;

const check = await sql`SELECT id, title FROM warehouse_entries WHERE id = ${entry.id}`;
console.log('Entry:', check[0]);
console.log('Upserted asset:', asset.id);
