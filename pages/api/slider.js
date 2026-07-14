import getConnection from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT id, title, subtitle, icon, image_url, color_gradient FROM slider_images WHERE is_active = TRUE ORDER BY order_num'
      );

      return res.status(200).json({ sliders: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch slider images', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
