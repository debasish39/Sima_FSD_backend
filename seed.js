
require("dotenv").config();

const mongoose = require("mongoose");
const Profile = require("./models/Profile");

const seedProfile = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Profile.deleteMany({});

    await Profile.create({
      name: "Simanchala Padhi",
      profession: "Actor",
      description: "Professional actor with experience in television, theatre and films.",
      email: "simanchala.padhi@example.com",
      phone: "91 9876543210",
      profileImage: "",
      actingSince: 2014,
    });

    console.log("Profile data inserted successfully!");

  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedProfile();
