
require("dotenv").config();

const mongoose = require("mongoose");
const Serial = require("./models/Serial");

const serials = [
  {
    title: "କେଦାର ଗୌରୀ",
    role: "Supporting Role (Raju)",
    year: "2024–2025",
    thumbnail: "",
    video: "",
    order: 1,
    isPublished: true,
  },
  {
    title: "ସାଥିରେ",
    role: "Lead Role (Laxmi Kanta Babu)",
    year: "2023–2024",
    thumbnail: "",
    video: "",
    order: 2,
    isPublished: true,
  },
  {
    title: "ଫକିର ମୋହନ (FM)",
    role: "Main Comedian",
    year: "2020–2021",
    thumbnail: "",
    video: "",
    order: 3,
    isPublished: true,
  },
  {
    title: "ତାରିଣୀ ଆଖିର ତାରା",
    role: "Guest Appearance",
    year: "2020",
    thumbnail: "",
    video: "",
    order: 4,
    isPublished: true,
  },
  {
    title: "ରହିଚି ରହିବି ତୋରି ପାଇଁ",
    role: "Lead Role (Gittu)",
    year: "2018–2019",
    thumbnail: "",
    video: "",
    order: 5,
    isPublished: true,
  },
  {
    title: "All Rounder",
    role: "Guest Roles – Tarang Channel",
    year: "Various",
    thumbnail: "",
    video: "",
    order: 6,
    isPublished: true,
  },
];

const seedSerials = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Serial.deleteMany({});

    await Serial.insertMany(serials);

    console.log("Six serial records inserted successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedSerials();
