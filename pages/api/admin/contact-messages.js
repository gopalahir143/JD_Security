import getConnection from '../../../lib/db';

export default function handler(req, res) {
  if (req.method === 'GET') {
    return getMessages(req, res);
  }
  res.status(405).json({ error: 'Method not allowed' });
}

async function getMessages(req, res) {
  try {
    const connection = await getConnection();
    const query = 'SELECT * FROM contact_messages ORDER BY created_at DESC';
    const [results] = await connection.execute(query);

    res.status(200).json({
      success: true,
      messages: results
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
}
