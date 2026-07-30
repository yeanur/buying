import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import pool, { testDbConnection } from './src/lib/db.js';

const app = express();
const PORT = 3000;

// Enable JSON body parser (supports large image uploads up to 20MB)
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Local JSON storage fallback file path
const fallbackStoragePath = path.join(process.cwd(), 'data_storage.json');

function loadFallbackData() {
  if (fs.existsSync(fallbackStoragePath)) {
    try {
      return JSON.parse(fs.readFileSync(fallbackStoragePath, 'utf8'));
    } catch (e) {
      // ignore
    }
  }
  return null;
}

function saveFallbackData(data: any) {
  try {
    fs.writeFileSync(fallbackStoragePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (e) {
    console.error('Failed to save fallback data file:', e);
  }
}

// --- API ROUTES ---

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Image upload API (saves directly to server storage /public/uploads/)
app.post('/api/upload', (req, res) => {
  try {
    const { imageBase64, fileName } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'No image base64 data provided' });
    }

    // Extract mime type and base64 string
    const matches = imageBase64.match(/^data:image\/([a-zA-Z0-9]+);base64,(.+)$/);
    if (!matches) {
      return res.status(400).json({ error: 'Invalid image base64 format' });
    }

    const ext = matches[1] || 'png';
    const base64Data = matches[2];
    const cleanFileName = (fileName || `img_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '_') + `.${ext}`;
    const filePath = path.join(uploadDir, cleanFileName);

    fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));

    const publicUrl = `/uploads/${cleanFileName}`;
    res.json({ success: true, url: publicUrl });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Image upload failed' });
  }
});

// GET all site data
app.get('/api/data', async (req, res) => {
  const isDbConnected = await testDbConnection();
  if (isDbConnected) {
    try {
      const [settingsRows]: any = await pool.query('SELECT * FROM site_settings LIMIT 1');
      const [servicesRows]: any = await pool.query('SELECT * FROM services');
      const [instagramRows]: any = await pool.query('SELECT * FROM instagram_posts ORDER BY id DESC');
      const [faqsRows]: any = await pool.query('SELECT * FROM faqs');
      const [testimonialsRows]: any = await pool.query('SELECT * FROM testimonials');
      const [clientsRows]: any = await pool.query('SELECT * FROM clients');

      return res.json({
        siteSettings: settingsRows[0] || null,
        services: servicesRows || [],
        instagramPosts: instagramRows || [],
        faqs: faqsRows || [],
        testimonials: testimonialsRows || [],
        clients: clientsRows || []
      });
    } catch (err: any) {
      console.error('MySQL query error:', err);
    }
  }

  // Fallback to local storage file
  const fallback = loadFallbackData();
  res.json(fallback || {});
});

// Save site settings API
app.post('/api/site-settings', async (req, res) => {
  const settings = req.body;
  const isDbConnected = await testDbConnection();

  if (isDbConnected) {
    try {
      await pool.query('ALTER TABLE site_settings ADD COLUMN IF NOT EXISTS heroImageUrl LONGTEXT NULL').catch(() => {});
      await pool.query(
        `INSERT INTO site_settings (id, companyName, phoneNumber, phoneInt, whatsappUrl, email, logoUrl, heroImageUrl, facebookUrl, youtubeUrl, xUrl, instagramUrl, instagramHandle, instagramFollowers, instagramPostsCount, developerCredit, isMaintenanceMode, maintenanceMessage)
         VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
         companyName=?, phoneNumber=?, phoneInt=?, whatsappUrl=?, email=?, logoUrl=?, heroImageUrl=?, facebookUrl=?, youtubeUrl=?, xUrl=?, instagramUrl=?, instagramHandle=?, instagramFollowers=?, instagramPostsCount=?, developerCredit=?, isMaintenanceMode=?, maintenanceMessage=?`,
        [
          settings.companyName, settings.phoneNumber, settings.phoneInt, settings.whatsappUrl, settings.email, settings.logoUrl || '', settings.heroImageUrl || '', settings.facebookUrl || '', settings.youtubeUrl || '', settings.xUrl || '', settings.instagramUrl || '', settings.instagramHandle || '', settings.instagramFollowers || '', settings.instagramPostsCount || '', settings.developerCredit || '', settings.isMaintenanceMode ? 1 : 0, settings.maintenanceMessage || '',
          settings.companyName, settings.phoneNumber, settings.phoneInt, settings.whatsappUrl, settings.email, settings.logoUrl || '', settings.heroImageUrl || '', settings.facebookUrl || '', settings.youtubeUrl || '', settings.xUrl || '', settings.instagramUrl || '', settings.instagramHandle || '', settings.instagramFollowers || '', settings.instagramPostsCount || '', settings.developerCredit || '', settings.isMaintenanceMode ? 1 : 0, settings.maintenanceMessage || ''
        ]
      );
    } catch (err) {
      console.error('MySQL update error:', err);
    }
  }

  // Always update fallback file
  const fallback = loadFallbackData() || {};
  fallback.siteSettings = settings;
  saveFallbackData(fallback);

  res.json({ success: true, message: 'Site settings saved successfully' });
});

// Save services API
app.post('/api/save-services', async (req, res) => {
  const items = req.body;
  const isDbConnected = await testDbConnection();

  if (isDbConnected && Array.isArray(items)) {
    try {
      await pool.query('ALTER TABLE services ADD COLUMN IF NOT EXISTS extraData LONGTEXT NULL').catch(() => {});
      await pool.query('TRUNCATE TABLE services');
      for (const item of items) {
        const extraData = JSON.stringify({
          shortDesc: item.shortDesc || item.shortDescription || '',
          fullDesc: item.fullDesc || item.fullDescription || '',
          detailedDesc: item.detailedDesc || '',
          middleText: item.middleText || '',
          concludingText: item.concludingText || '',
          features: item.features || [],
          itemsList: item.itemsList || [],
          numberedPoints: item.numberedPoints || [],
          galleryImages: item.galleryImages || []
        });
        await pool.query(
          'INSERT INTO services (id, title, shortDescription, iconName, fullDescription, imageUrl, extraData) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [item.id, item.title, item.shortDesc || item.shortDescription || '', item.iconName || item.icon || 'Wind', item.fullDesc || item.fullDescription || '', item.imageUrl || '', extraData]
        );
      }
    } catch (err) {
      console.error('MySQL services save error:', err);
    }
  }

  const fallback = loadFallbackData() || {};
  fallback.services = items;
  saveFallbackData(fallback);
  res.json({ success: true, message: 'Services saved successfully' });
});

// Save FAQs API
app.post('/api/save-faqs', async (req, res) => {
  const items = req.body;
  const isDbConnected = await testDbConnection();

  if (isDbConnected && Array.isArray(items)) {
    try {
      await pool.query('TRUNCATE TABLE faqs');
      for (const item of items) {
        await pool.query(
          'INSERT INTO faqs (id, question, answer) VALUES (?, ?, ?)',
          [item.id, item.question, item.answer]
        );
      }
    } catch (err) {
      console.error('MySQL FAQs save error:', err);
    }
  }

  const fallback = loadFallbackData() || {};
  fallback.faqs = items;
  saveFallbackData(fallback);
  res.json({ success: true, message: 'FAQs saved successfully' });
});

// Save Testimonials API
app.post('/api/save-testimonials', async (req, res) => {
  const items = req.body;
  const isDbConnected = await testDbConnection();

  if (isDbConnected && Array.isArray(items)) {
    try {
      await pool.query('TRUNCATE TABLE testimonials');
      for (const item of items) {
        await pool.query(
          'INSERT INTO testimonials (id, name, location, text, rating, date) VALUES (?, ?, ?, ?, ?, ?)',
          [item.id, item.name, item.location, item.text, item.rating || 5, item.date || '']
        );
      }
    } catch (err) {
      console.error('MySQL Testimonials save error:', err);
    }
  }

  const fallback = loadFallbackData() || {};
  fallback.testimonials = items;
  saveFallbackData(fallback);
  res.json({ success: true, message: 'Testimonials saved successfully' });
});

// Save Instagram Posts API
app.post('/api/save-instagram', async (req, res) => {
  const items = req.body;
  const isDbConnected = await testDbConnection();

  if (isDbConnected && Array.isArray(items)) {
    try {
      await pool.query('TRUNCATE TABLE instagram_posts');
      for (const item of items) {
        await pool.query(
          'INSERT INTO instagram_posts (id, title, imageUrl, likes, comments, postUrl) VALUES (?, ?, ?, ?, ?, ?)',
          [item.id, item.title, item.imageUrl, String(item.likes || '0'), String(item.comments || '0'), item.postUrl || '']
        );
      }
    } catch (err) {
      console.error('MySQL Instagram save error:', err);
    }
  }

  const fallback = loadFallbackData() || {};
  fallback.instagramPosts = items;
  saveFallbackData(fallback);
  res.json({ success: true, message: 'Instagram posts saved successfully' });
});

// Save Clients API
app.post('/api/save-clients', async (req, res) => {
  const items = req.body;
  const isDbConnected = await testDbConnection();

  if (isDbConnected && Array.isArray(items)) {
    try {
      await pool.query('TRUNCATE TABLE clients');
      for (const item of items) {
        await pool.query(
          'INSERT INTO clients (id, clientName, email, password, phone, status, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?)',
          [item.id, item.clientName, item.email, item.password, item.phone || '', item.status || 'active', item.createdAt || '']
        );
      }
    } catch (err) {
      console.error('MySQL Clients save error:', err);
    }
  }

  const fallback = loadFallbackData() || {};
  fallback.clients = items;
  saveFallbackData(fallback);
  res.json({ success: true, message: 'Clients saved successfully' });
});

async function startServer() {
  // Serve static uploaded images
  app.use('/uploads', express.static(uploadDir));

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 KaysarMart Express Server running on http://localhost:${PORT}`);
  });
}

startServer();
