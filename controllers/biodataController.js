
const Biodata = require("../models/Biodata");

// PUBLIC: Get published biodata
exports.getBiodata = async (req, res) => {
  try {
    const biodata = await Biodata.find({ isPublished: true })
      .sort({ order: 1 });

    res.status(200).json({
      success: true,
      data: biodata,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: Get all biodata
exports.getAllBiodata = async (req, res) => {
  try {
    const biodata = await Biodata.find().sort({ order: 1 });

    res.status(200).json({
      success: true,
      data: biodata,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: Add biodata
exports.addBiodata = async (req, res) => {
  try {
    const biodata = await Biodata.create(req.body);

    res.status(201).json({
      success: true,
      message: "Biodata added successfully",
      data: biodata,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: Update biodata
exports.updateBiodata = async (req, res) => {
  try {
    const biodata = await Biodata.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!biodata) {
      return res.status(404).json({
        success: false,
        message: "Biodata not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Biodata updated successfully",
      data: biodata,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// ADMIN: Delete biodata
exports.deleteBiodata = async (req, res) => {
  try {
    const biodata = await Biodata.findByIdAndDelete(req.params.id);

    if (!biodata) {
      return res.status(404).json({
        success: false,
        message: "Biodata not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Biodata deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
