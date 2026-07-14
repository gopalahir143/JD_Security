import getConnection from '../../../lib/db';

export default async function handler(req, res) {
  const { method } = req;
  const { id } = req.query;

  if (method === 'POST') {
    try {
      const { title, icon, description, category, client_name, completion_date, image_url } = req.body;

      if (!title || !icon || !description) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const connection = await getConnection();
      const [result] = await connection.execute(
        'INSERT INTO projects (title, icon, description, category, client_name, completion_date, image_url, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)',
        [title, icon, description, category || null, client_name || null, completion_date || null, image_url || null]
      );

      return res.status(201).json({
        message: 'Project created successfully',
        id: result.insertId
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to create project', details: error.message });
    }
  }

  if (method === 'PUT' && id) {
    try {
      const { title, icon, description, category, client_name, completion_date, image_url, is_active } = req.body;

      if (!title || !icon || !description) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const connection = await getConnection();
      const [result] = await connection.execute(
        'UPDATE projects SET title = ?, icon = ?, description = ?, category = ?, client_name = ?, completion_date = ?, image_url = ?, is_active = ? WHERE id = ?',
        [title, icon, description, category || null, client_name || null, completion_date || null, image_url || null, is_active !== false, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }

      return res.status(200).json({ message: 'Project updated successfully' });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to update project', details: error.message });
    }
  }

  if (method === 'DELETE' && id) {
    try {
      const connection = await getConnection();
      const [result] = await connection.execute(
        'DELETE FROM projects WHERE id = ?',
        [id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Project not found' });
      }

      return res.status(200).json({ message: 'Project deleted successfully' });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to delete project', details: error.message });
    }
  }

  if (method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute(
        'SELECT * FROM projects ORDER BY id DESC'
      );

      return res.status(200).json({ projects: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch projects', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
