
const express = require("express");
const router = express.Router();

const {
  getBiodata,
  getAllBiodata,
  addBiodata,
  updateBiodata,
  deleteBiodata,
} = require("../controllers/biodataController");

const authMiddleware = require("../middleware/authMiddleware");

// Public API
router.get("/", getBiodata);

// Admin APIs
router.get("/admin", authMiddleware, getAllBiodata);
router.post("/", authMiddleware, addBiodata);
router.put("/:id", authMiddleware, updateBiodata);
router.delete("/:id", authMiddleware, deleteBiodata);

module.exports = router;
