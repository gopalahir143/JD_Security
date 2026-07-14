import getConnection from '../../../../lib/db';

export default function handler(req, res) {
  const { id } = req.query;

  if (req.method === 'PUT') {
    return updateMessage(id, req, res);
  }

  if (req.method === 'DELETE') {
    return deleteMessage(id, req, res);
  }

  res.status(405).json({ error: 'Method not allowed' });
}

async function updateMessage(id, req, res) {
  if (!id) {
    return res.status(400).json({ error: 'Message ID is required' });
  }

  try {
    const connection = await getConnection();
    const query = 'UPDATE contact_messages SET status = ? WHERE id = ?';
    await connection.execute(query, ['read', id]);

    res.status(200).json({
      success: true,
      message: 'Message updated successfully'
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to update message' });
  }
}

async function deleteMessage(id, req, res) {
  if (!id) {
    return res.status(400).json({ error: 'Message ID is required' });
  }

  try {
    const connection = await getConnection();
    const query = 'DELETE FROM contact_messages WHERE id = ?';
    await connection.execute(query, [id]);

    res.status(200).json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to delete message' });
  }
}
