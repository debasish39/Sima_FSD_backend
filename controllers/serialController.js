
const Serial = require("../models/Serial");

// Public: only published serials
exports.getSerials = async (req, res) => {
  try {
    const serials = await Serial.find({ isPublished: true })
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: serials,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Admin: all serials, including drafts
exports.getAllSerials = async (req, res) => {
  try {
    const serials = await Serial.find()
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: serials,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADD serial
exports.addSerial = async (req, res) => {
  try {
    const serial = await Serial.create(req.body);

    res.status(201).json({
      success: true,
      message: "Serial added successfully",
      data: serial,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE serial
exports.updateSerial = async (req, res) => {
  try {
    const serial = await Serial.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!serial) {
      return res.status(404).json({
        success: false,
        message: "Serial not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Serial updated successfully",
      data: serial,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE serial
exports.deleteSerial = async (req, res) => {
  try {
    const serial = await Serial.findByIdAndDelete(req.params.id);

    if (!serial) {
      return res.status(404).json({
        success: false,
        message: "Serial not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Serial deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
