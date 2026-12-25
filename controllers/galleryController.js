
const Gallery = require("../models/Gallery");

// Public: only published gallery images
exports.getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find({ isPublished: true })
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: gallery,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Admin: all gallery images, including drafts
exports.getAllGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find()
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      data: gallery,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.addGallery = async (req, res) => {
  try {
    const gallery = await Gallery.create(req.body);

    res.status(201).json({
      success: true,
      message: "Gallery image added successfully",
      data: gallery,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery image updated successfully",
      data: gallery,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteGallery = async (req, res) => {
  try {
    const gallery = await Gallery.findByIdAndDelete(req.params.id);

    if (!gallery) {
      return res.status(404).json({
        success: false,
        message: "Gallery image not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Gallery image deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
