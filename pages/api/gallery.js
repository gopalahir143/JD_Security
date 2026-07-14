import getConnection from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT id, title, description, category, image FROM gallery_images WHERE is_active = TRUE ORDER BY id DESC'
      );

      return res.status(200).json({ images: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch gallery images', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
