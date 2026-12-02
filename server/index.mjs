import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(__dirname, 'data');

fs.mkdirSync(DATA_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'aneesh-leads.db'));
db.exec('PRAGMA journal_mode = WAL;');

db.exec(`
  CREATE TABLE IF NOT EXISTS enquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    business_name TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    category TEXT NOT NULL,
    requirements TEXT NOT NULL,
    addons TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );
`);

const app = express();
app.use(express.json({ limit: '1mb' }));

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'aneesh-leads-api', timestamp: new Date().toISOString() });
});

app.post('/api/enquiries', (req, res) => {
  const { name, businessName, whatsapp, category, requirements, addons } = req.body || {};

  const cleanName = String(name || '').trim();
  const cleanBusiness = String(businessName || '').trim();
  const cleanWhatsapp = String(whatsapp || '').trim();
  const cleanCategory = String(category || '').trim();
  const cleanRequirements = String(requirements || '').trim();
  const cleanAddons = Array.isArray(addons)
    ? addons.map((a) => String(a).trim()).filter(Boolean).join(', ')
    : String(addons || '').trim();

  if (cleanName.length < 2) {
    return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
  }
  if (cleanBusiness.length < 2) {
    return res.status(400).json({ error: 'Please enter your business name.' });
  }
  const digits = cleanWhatsapp.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return res.status(400).json({ error: 'Please enter a valid WhatsApp phone number.' });
  }
  if (!cleanCategory) {
    return res.status(400).json({ error: 'Please select your business category.' });
  }
  if (cleanRequirements.length < 8) {
    return res.status(400).json({ error: 'Please briefly describe your website requirements.' });
  }

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  db.prepare(
    `INSERT INTO enquiries (id, name, business_name, whatsapp, category, requirements, addons, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    cleanName.slice(0, 120),
    cleanBusiness.slice(0, 160),
    cleanWhatsapp.slice(0, 32),
    cleanCategory.slice(0, 100),
    cleanRequirements.slice(0, 3000),
    cleanAddons.slice(0, 600),
    createdAt
  );

  res.status(201).json({
    ok: true,
    id,
    createdAt,
    message: 'Enquiry saved successfully.',
  });
});

// Serve built production frontend when dist/ exists
const DIST_DIR = path.join(ROOT_DIR, 'dist');
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const PORT = Number(process.env.PORT || 3001);
app.listen(PORT, () => {
  console.log(`ANEESH LEADS API listening on http://localhost:${PORT}`);
});
