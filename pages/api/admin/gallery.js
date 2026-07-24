import getConnection from '../../../lib/db';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};

const uploadDir = path.join(process.cwd(), 'public/images/gallery');

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

export default async function handler(req, res) {
  const { method } = req;
  const { id } = req.query;

  if (method === 'POST') {
    try {
      const { title, description, category, image, imageFileName } = req.body;

      if (!title || !description) {
        return res.status(400).json({ error: 'Missing required fields: title, description' });
      }

      let imagePath = null;

      // Handle image upload if provided
      if (image && imageFileName) {
        const cleanImageName = (imageFileName || 'gallery_image.jpg').split(/[/\\]/).pop();
        const hasDataPrefix = image.startsWith('data:image/');
        const base64Data = hasDataPrefix ? image.replace(/^data:image\/\w+;base64,/, '') : image;
        const buffer = Buffer.from(base64Data, 'base64');

        if (buffer.length > 0) {
          const timestamp = Date.now();
          const fileExt = cleanImageName.includes('.') ? cleanImageName.split('.').pop() : 'jpg';
          const fileName = `gallery_${timestamp}.${fileExt}`;
          const filePath = path.join(uploadDir, fileName);

          fs.writeFileSync(filePath, buffer);
          imagePath = `/images/gallery/${fileName}`;
        }
      }

      const connection = await getConnection();
      const [result] = await connection.execute(
        'INSERT INTO gallery_images (title, description, category, image, is_active) VALUES (?, ?, ?, ?, TRUE)',
        [title, description, category || null, imagePath]
      );

      return res.status(201).json({
        message: 'Gallery image created successfully',
        id: result.insertId
      });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to create gallery image', details: error.message });
    }
  }

  if (method === 'PUT' && id) {
    try {
      const { title, description, category, image, imageFileName, existingImage } = req.body;

      if (!title || !description) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      let imagePath = existingImage;

      // Handle new image upload if provided
      if (image && imageFileName && image !== existingImage) {
        // Delete old image if it exists
        if (existingImage) {
          const oldFilePath = path.join(process.cwd(), 'public' + existingImage);
          if (fs.existsSync(oldFilePath)) {
            fs.unlinkSync(oldFilePath);
          }
        }

        // Save new image
        const base64Data = image.replace(/^data:image\/\w+;base64,/, '');
        const buffer = Buffer.from(base64Data, 'base64');
        const timestamp = Date.now();
        const fileExt = imageFileName.split('.').pop();
        const fileName = `gallery_${timestamp}.${fileExt}`;
        const filePath = path.join(uploadDir, fileName);

        fs.writeFileSync(filePath, buffer);
        imagePath = `/images/gallery/${fileName}`;
      }

      const connection = await getConnection();
      const [result] = await connection.execute(
        'UPDATE gallery_images SET title = ?, description = ?, category = ?, image = ? WHERE id = ?',
        [title, description, category || null, imagePath, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Gallery image not found' });
      }

      return res.status(200).json({ message: 'Gallery image updated successfully' });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to update gallery image', details: error.message });
    }
  }

  if (method === 'DELETE' && id) {
    try {
      const connection = await getConnection();
      
      // Get image path before deleting
      const [rows] = await connection.execute('SELECT image FROM gallery_images WHERE id = ?', [id]);
      
      if (rows.length > 0 && rows[0].image) {
        const filePath = path.join(process.cwd(), 'public' + rows[0].image);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }

      const [result] = await connection.execute('DELETE FROM gallery_images WHERE id = ?', [id]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Gallery image not found' });
      }

      return res.status(200).json({ message: 'Gallery image deleted successfully' });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to delete gallery image', details: error.message });
    }
  }

  if (method === 'GET') {
    try {
      const connection = await getConnection();
      const [rows] = await connection.execute('SELECT * FROM gallery_images WHERE is_active = TRUE ORDER BY id DESC');

      return res.status(200).json({ gallery: rows });
    } catch (error) {
      console.error('Database error:', error);
      return res.status(500).json({ error: 'Failed to fetch gallery images', details: error.message });
    }
  }

  res.status(405).json({ error: 'Method Not Allowed' });
}
