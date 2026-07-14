import getConnection from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, company, email, phone, subject, message } = req.body;

    // Validate the data
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    try {
      const connection = await getConnection();
      
      const [result] = await connection.execute(
        'INSERT INTO contact_messages (name, company, email, phone, subject, message, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, company || null, email, phone || null, subject, message, 'new']
      );

      console.log('✅ Contact message saved:', {
        id: result.insertId,
        name,
        email,
        subject,
        timestamp: new Date().toISOString()
      });

      return res.status(200).json({ 
        success: true, 
        message: 'Your message has been received',
        messageId: result.insertId
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to save message', details: error.message });
    }
  }

  if (req.method === 'GET') {
    return res.status(200).json({ message: 'Contact API is working' });
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
