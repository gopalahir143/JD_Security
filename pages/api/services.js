import getConnection from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT id, title, icon, description, detailed_description, price FROM services WHERE is_active = TRUE ORDER BY id'
      );

      return res.status(200).json({ services: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch services', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
