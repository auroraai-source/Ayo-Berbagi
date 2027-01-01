/**
 * Vercel Serverless Function: /api/firebase-config
 * Mengambil konfigurasi Firebase dari Environment Variables Vercel
 * sehingga API Key tidak pernah tertulis di kode frontend.
 * Menggunakan format module.exports agar langsung berjalan di Vercel tanpa package.json.
 */
module.exports = function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
  };

  // Validasi bahwa Environment Variables di Vercel sudah diisi
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    return res.status(500).json({
      error: 'Konfigurasi Firebase belum lengkap di Environment Variables Vercel.',
    });
  }

  // Cache singkat di edge/browser untuk performa cepat
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
  return res.status(200).json(firebaseConfig);
};