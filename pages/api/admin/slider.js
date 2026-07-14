import getConnection from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Add new slider image
    const { title, subtitle, image_url, color_gradient, order_num } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Missing required field: title' });
    }

    try {
      const connection = await getConnection();
      const [result] = await connection.execute(
        'INSERT INTO slider_images (title, subtitle, image_url, color_gradient, order_num, is_active) VALUES (?, ?, ?, ?, ?, TRUE)',
        [title, subtitle || null, image_url || null, color_gradient || null, order_num || 0]
      );

      return res.status(201).json({
        success: true,
        message: 'Slider image added successfully',
        id: result.insertId
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to add slider image' });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
