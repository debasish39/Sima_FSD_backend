
const mongoose = require("mongoose");

const biodataSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
    },

    value: {
      type: String,
      required: true,
    },

    icon: {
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

module.exports = mongoose.model("Biodata", biodataSchema);
