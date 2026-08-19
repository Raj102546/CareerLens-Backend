const multer = require("multer");
const storage = multer.memoryStorage();


const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ["application/pdf"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Only Pdf files are allowed"));
    }
    cb(null, true);
  },
});

module.exports = upload;


