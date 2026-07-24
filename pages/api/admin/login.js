import getConnection from '../../../lib/db';

function parseCookieHeader(cookieHeader = '') {
  return cookieHeader
    .split(';')
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce((acc, item) => {
      const [key, ...valueParts] = item.split('=');
      acc[key] = valueParts.join('=');
      return acc;
    }, {});
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { username, password } = req.body || {};

  if (!username?.trim() || !password?.trim()) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    const connection = await getConnection();
    const [rows] = await connection.execute(
      'SELECT id, username, password FROM admin_users WHERE username = ? LIMIT 1',
      [username.trim()]
    );

    if (!rows.length) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const admin = rows[0];

    if (admin.password !== password) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const cookieValue = Buffer.from(`${admin.id}:${admin.username}`).toString('base64');

    res.setHeader('Set-Cookie', [
      `admin_session=${cookieValue}; HttpOnly; Path=/; Max-Age=3600; SameSite=Lax`
    ]);

    return res.status(200).json({
      success: true,
      id: admin.id,
      username: admin.username,
      loggedIn: true
    });
  } catch (error) {
    console.error('Admin login error:', error);
    return res.status(500).json({ error: 'Failed to login' });
  }
}
