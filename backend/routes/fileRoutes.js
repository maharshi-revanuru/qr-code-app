const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const File = require("../models/File");
const auth = require("../middleware/authMiddleware");

// ================================
// 📦 MULTER CONFIG (FILE UPLOAD)
// ================================
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


// ================================
// 📤 UPLOAD FILE
// ================================
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const fileUrl = `http://localhost:5000/uploads/${req.file.filename}`;

    // Dummy QR (replace later with real QR generation if needed)
    const qrCodeUrl = fileUrl;

    const newFile = await File.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      path: fileUrl,
      qrCodeUrl,
      uploadedBy: req.user.id,
    });

    res.status(201).json(newFile);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


// ================================
// 📂 GET ALL FILES
// ================================
router.get("/", auth, async (req, res) => {
  try {
    const files = await File.find()
      .populate("uploadedBy", "email name")
      .sort({ createdAt: -1 });

    res.json(files);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================================
// 🔐 CHECK ACCESS (IMPORTANT FOR UI)
// ================================
router.get("/:id/access", auth, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    // Owner always has access
    if (file.uploadedBy.toString() === req.user.id) {
      return res.json({ status: "granted" });
    }

    const hasAccess = file.permissions.some(
      (p) => p.user.toString() === req.user.id
    );

    if (hasAccess) {
      return res.json({ status: "granted" });
    }

    // Check pending request
    const Request = require("../models/Request");

    const pending = await Request.findOne({
      file: file._id,
      user: req.user.id,
      status: "pending",
    });

    if (pending) {
      return res.json({ status: "pending" });
    }

    res.json({ status: "none" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// ================================
// 🔗 MANUAL SHARE (PERMISSIONS)
// ================================
router.put("/:id/permissions", auth, async (req, res) => {
  try {
    const { userId, access } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "User ID required" });
    }

    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    // Prevent duplicate permissions
    const alreadyExists = file.permissions.some(
      (p) => p.user.toString() === userId
    );

    if (alreadyExists) {
      return res
        .status(400)
        .json({ message: "User already has access" });
    }

    file.permissions.push({
      user: userId,
      access: access || "view",
    });

    await file.save();

    res.json({ message: "Permission granted" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});


// ================================
// 🗑️ DELETE FILE
// ================================
router.delete("/:id", auth, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({ message: "File not found" });
    }

    await file.deleteOne();

    res.json({ message: "File deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;