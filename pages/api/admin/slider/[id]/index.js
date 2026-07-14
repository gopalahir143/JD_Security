import getConnection from '../../../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Slider ID is required' });
  }

  if (req.method === 'PUT') {
    return updateSlider(id, req, res);
  }

  if (req.method === 'DELETE') {
    return deleteSlider(id, req, res);
  }

  res.status(405).json({ error: 'Method not allowed' });
}

async function updateSlider(id, req, res) {
  const { title, subtitle, image_url, color_gradient, order_num } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Missing required field: title' });
  }

  try {
    const connection = await getConnection();
    const [result] = await connection.execute(
      'UPDATE slider_images SET title = ?, subtitle = ?, image_url = ?, color_gradient = ?, order_num = ? WHERE id = ?',
      [title, subtitle || null, image_url || null, color_gradient || null, order_num || 0, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Slider image not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Slider image updated successfully'
    });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Failed to update slider image' });
  }
}

async function deleteSlider(id, req, res) {
  try {
    const connection = await getConnection();
    // Soft delete - set is_active to 0
    const [result] = await connection.execute(
      'UPDATE slider_images SET is_active = 0 WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Slider image not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Slider image deleted successfully'
    });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Failed to delete slider image' });
  }
}
