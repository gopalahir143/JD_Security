import getConnection from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT id, title, icon, description, category, client_name FROM projects WHERE is_active = TRUE ORDER BY id'
      );

      return res.status(200).json({ projects: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch projects', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
