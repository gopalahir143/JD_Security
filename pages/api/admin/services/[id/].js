import getConnection from '../../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    // Update service
    const { title, icon, description, detailed_description, price } = req.body;

    if (!title || !icon || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const connection = await getConnection();
      await connection.execute(
        'UPDATE services SET title = ?, icon = ?, description = ?, detailed_description = ?, price = ? WHERE id = ?',
        [title, icon, description, detailed_description || null, price || null, id]
      );

      return res.status(200).json({
        success: true,
        message: 'Service updated successfully'
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to update service' });
    }
  }

  if (req.method === 'DELETE') {
    // Delete service
    try {
      const connection = await getConnection();
      await connection.execute(
        'UPDATE services SET is_active = FALSE WHERE id = ?',
        [id]
      );

      return res.status(200).json({
        success: true,
        message: 'Service deleted successfully'
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to delete service' });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
