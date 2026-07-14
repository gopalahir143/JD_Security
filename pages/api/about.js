import getConnection from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT section, title, content FROM about_info WHERE is_active = TRUE ORDER BY order_num'
      );

      return res.status(200).json({ about: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch about info', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
