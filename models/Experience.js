
const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      enum: ["television", "theatre", "film"],
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    channel: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      default: "",
    },

    year: {
      type: String,
      default: "",
    },

    description: {
      type: String,
      default: "",
    },

    order: {
      type: Number,
      default: 0,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Experience", experienceSchema);
