import formidable from 'formidable';
import fs from 'fs';
import path from 'path';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const uploadDir = path.join(process.cwd(), 'public/images/slider');

    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const form = formidable({
      uploadDir,
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB
      filename: (_name, ext) => `slider_${Date.now()}${ext}`,
      filter: ({ mimetype }) => mimetype && mimetype.startsWith('image/'),
    });

    const [, files] = await form.parse(req);
    const file = Array.isArray(files.file) ? files.file[0] : files.file;

    if (!file) {
      return res.status(400).json({ error: 'No image file received' });
    }

    const relativePath = `/images/slider/${path.basename(file.filepath)}`;
    return res.status(200).json({ filepath: relativePath });
  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ error: 'Failed to upload image', details: error.message });
  }
}

