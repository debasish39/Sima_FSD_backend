
const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    profession: {
      type: String,
      default: "Actor",
    },

    description: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    actingSince: {
      type: Number,
      default: 2014,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
