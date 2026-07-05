const fs = require('fs');
const path = require('path');
const multer = require('multer');

const ensureDirectory = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const createUpload = (subdir) => {
  const targetDir = path.join(process.cwd(), 'uploads', subdir);
  ensureDirectory(targetDir);

  const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, targetDir),
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname);
      const base = path.basename(file.originalname, ext).replace(/[^a-z0-9_-]/gi, '_');
      cb(null, `${Date.now()}_${base}${ext}`);
    },
  });

  return multer({ storage });
};

module.exports = { createUpload };
