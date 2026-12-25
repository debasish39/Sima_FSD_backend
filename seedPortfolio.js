
require("dotenv").config();
const mongoose = require("mongoose");

const Gallery = require("./models/Gallery");
const Biodata = require("./models/Biodata");
const Experience = require("./models/Experience");

const gallery = Array.from({ length: 12 }, (_, i) => ({
  image: `/gallery/gallery${i + 1}.jpg`,
  title: `Acting Photo ${i + 1}`,
  caption: "",
  order: i + 1,
  isPublished: true,
}));

const biodata = [
  { label: "Full Name", value: "Simanchala Padhi" },
  { label: "Profession", value: "Actor" },
  { label: "Acting Career Since", value: "2014" },
  { label: "Date of Birth", value: "UPDATE DOB" },
  { label: "Hometown", value: "UPDATE HOMETOWN" },
  { label: "Height", value: "UPDATE HEIGHT" },
];

const experience = [
  {
    section: "television",
    title: "Tarang TV",
    description: "Television acting experience",
    order: 1,
  },
  {
    section: "television",
    title: "Zee Sarthak",
    description: "Television acting experience",
    order: 2,
  },
  {
    section: "television",
    title: "Sidharth TV",
    description: "Television acting experience",
    order: 3,
  },
];

async function seedPortfolio() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Gallery.deleteMany({});
    await Biodata.deleteMany({});
    await Experience.deleteMany({});

    await Gallery.insertMany(gallery);
    await Biodata.insertMany(biodata);
    await Experience.insertMany(experience);

    console.log("Portfolio data inserted successfully!");
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

seedPortfolio();
