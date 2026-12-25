
const mongoose = require("mongoose");

const serialSchema = new mongoose.Schema(
  {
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

    video: {
      type: String,
      default: "",
    },

    thumbnail: {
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

module.exports = mongoose.model("Serial", serialSchema);
