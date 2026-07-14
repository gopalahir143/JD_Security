import getConnection from '../../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT COUNT(*) as count FROM contact_messages'
      );

      return res.status(200).json({ count: rows[0].count });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch message count' });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
