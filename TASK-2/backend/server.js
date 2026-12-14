const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

const app = express();
const privateUploadDir = path.join(__dirname, "..", "uploads", "private");
fs.mkdirSync(privateUploadDir, { recursive: true });

app.use(express.static(path.join(__dirname, "..", "frontend")));

const allowedMimeTypes = new Set(["image/jpeg", "image/png"]);
const allowedExtensions = new Set([".jpg", ".jpeg", ".png"]);
const maxSize = 2 * 1024 * 1024;

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, privateUploadDir),
  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    cb(null, `${crypto.randomUUID()}${extension}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: maxSize },
  fileFilter: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();
    if (allowedMimeTypes.has(file.mimetype) && allowedExtensions.has(extension)) {
      return cb(null, true);
    }
    const error = new Error("Only JPG and PNG image files are allowed");
    error.code = "INVALID_FILE_TYPE";
    cb(error);
  }
});

app.post("/upload/profile", (req, res) => {
  upload.single("profilePicture")(req, res, (error) => {
    if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({
        success: false,
        error: "File is too large. Maximum size is 2 MB."
      });
    }
    if (error) {
      return res.status(400).json({
        success: false,
        error: error.message
      });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, error: "A profile picture is required" });
    }
    res.status(201).json({
      success: true,
      message: "Profile picture uploaded securely",
      filename: req.file.filename,
      size: req.file.size,
      downloadUrl: `/files/${encodeURIComponent(req.file.filename)}`
    });
  });
});

// Private resource route; uploads/private is never exposed by express.static.
app.get("/files/:filename", (req, res) => {
  const filename = path.basename(req.params.filename);
  if (!/^[0-9a-f-]+\.(jpg|jpeg|png)$/i.test(filename)) {
    return res.status(404).json({ error: "File not found" });
  }
  const filePath = path.join(privateUploadDir, filename);
  fs.stat(filePath, (error, stat) => {
    if (error || !stat.isFile()) {
      return res.status(404).json({ error: "File not found" });
    }
    res.sendFile(filePath);
  });
});

const port = process.env.PORT || 3002;
app.listen(port, () => {
  console.log(`Task 2 running at http://localhost:${port}`);
});
