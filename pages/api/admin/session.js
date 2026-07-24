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
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const cookies = parseCookieHeader(req.headers.cookie || '');
    const sessionCookie = cookies.admin_session;

    if (!sessionCookie) {
      return res.status(401).json({ loggedIn: false });
    }

    const decoded = Buffer.from(sessionCookie, 'base64').toString('utf-8');
    const [id, username] = decoded.split(':');

    if (!id || !username) {
      return res.status(401).json({ loggedIn: false });
    }

    const connection = await getConnection();
    const [rows] = await connection.execute(
      'SELECT id, username FROM admin_users WHERE id = ? AND username = ? LIMIT 1',
      [id, username]
    );

    if (!rows.length) {
      return res.status(401).json({ loggedIn: false });
    }

    return res.status(200).json({
      loggedIn: true,
      id: rows[0].id,
      username: rows[0].username
    });
  } catch (error) {
    console.error('Admin session error:', error);
    return res.status(401).json({ loggedIn: false });
  }
}
