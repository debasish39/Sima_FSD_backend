
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getGallery,
  getAllGallery,
  addGallery,
  updateGallery,
  deleteGallery,
} = require("../controllers/galleryController");

// Public
router.get("/", getGallery);

// Admin protected
router.get("/admin", authMiddleware, getAllGallery);
router.post("/", authMiddleware, addGallery);
router.put("/:id", authMiddleware, updateGallery);
router.delete("/:id", authMiddleware, deleteGallery);

module.exports = router;
