import getConnection from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    // Add new service
    const { title, icon, description, detailed_description, price } = req.body;

    if (!title || !icon || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const connection = await getConnection();
      const [result] = await connection.execute(
        'INSERT INTO services (title, icon, description, detailed_description, price, is_active) VALUES (?, ?, ?, ?, ?, TRUE)',
        [title, icon, description, detailed_description || null, price || null]
      );

      return res.status(201).json({
        success: true,
        message: 'Service added successfully',
        id: result.insertId
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to add service' });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
