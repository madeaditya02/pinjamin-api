const multer = require('multer');

const createUpload = () => {
  const storage = multer.memoryStorage();
  return multer({ storage });
};

module.exports = { createUpload };
