
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getSerials,
  getAllSerials,
  addSerial,
  updateSerial,
  deleteSerial,
} = require("../controllers/serialController");

// Public
router.get("/", getSerials);

// Admin protected
router.get("/admin", authMiddleware, getAllSerials);
router.post("/", authMiddleware, addSerial);
router.put("/:id", authMiddleware, updateSerial);
router.delete("/:id", authMiddleware, deleteSerial);

module.exports = router;
