import getConnection from '../../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    // Update slider image
    const { title, subtitle, icon, color_gradient, order_num } = req.body;

    if (!title || !icon) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const connection = await getConnection();
      await connection.execute(
        'UPDATE slider_images SET title = ?, subtitle = ?, icon = ?, color_gradient = ?, order_num = ? WHERE id = ?',
        [title, subtitle || null, icon, color_gradient || null, order_num || 0, id]
      );

      return res.status(200).json({
        success: true,
        message: 'Slider image updated successfully'
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to update slider image' });
    }
  }

  if (req.method === 'DELETE') {
    // Delete slider image
    try {
      const connection = await getConnection();
      await connection.execute(
        'UPDATE slider_images SET is_active = FALSE WHERE id = ?',
        [id]
      );

      return res.status(200).json({
        success: true,
        message: 'Slider image deleted successfully'
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to delete slider image' });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
