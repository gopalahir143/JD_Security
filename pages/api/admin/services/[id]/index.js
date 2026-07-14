import getConnection from '../../../../../lib/db';

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).json({ error: 'Service ID is required' });
  }

  if (req.method === 'PUT') {
    return updateService(id, req, res);
  }

  if (req.method === 'DELETE') {
    return deleteService(id, req, res);
  }

  res.status(405).json({ error: 'Method not allowed' });
}

async function updateService(id, req, res) {
  const { title, icon, description, detailed_description, price } = req.body;

  if (!title || !icon) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const connection = await getConnection();
    const [result] = await connection.execute(
      'UPDATE services SET title = ?, icon = ?, description = ?, detailed_description = ?, price = ? WHERE id = ?',
      [title, icon, description || null, detailed_description || null, price || null, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Service not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Service updated successfully'
    });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Failed to update service' });
  }
}

async function deleteService(id, req, res) {
  try {
    const connection = await getConnection();
    // Soft delete - set is_active to 0
    const [result] = await connection.execute(
      'UPDATE services SET is_active = 0 WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Service not found' });
    }

    return res.status(200).json({
      success: true,
      message: 'Service deleted successfully'
    });
  } catch (error) {
    console.error('Database error:', error);
    return res.status(500).json({ error: 'Failed to delete service' });
  }
}
