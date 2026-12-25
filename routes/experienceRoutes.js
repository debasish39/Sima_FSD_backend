
const express = require("express");
const router = express.Router();

const {
  getExperience,
  getAllExperience,
  addExperience,
  updateExperience,
  deleteExperience,
} = require("../controllers/experienceController");

const authMiddleware = require("../middleware/authMiddleware");

// Public route
router.get("/", getExperience);

// Protected admin routes
router.get("/admin", authMiddleware, getAllExperience);
router.post("/", authMiddleware, addExperience);
router.put("/:id", authMiddleware, updateExperience);
router.delete("/:id", authMiddleware, deleteExperience);

module.exports = router;
