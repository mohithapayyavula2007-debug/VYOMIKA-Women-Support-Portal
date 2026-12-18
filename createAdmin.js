
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/Admin");
const connectDB = require("./config/db");

const createAdmin = async () => {
  try {
    await connectDB();

    const hashedPassword = await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      10
    );

    const existingAdmin = await Admin.findOne({
      email: process.env.ADMIN_EMAIL
    });

    if (existingAdmin) {
      existingAdmin.password = hashedPassword;
      await existingAdmin.save();

      console.log("Admin password updated successfully!");
    } else {
      await Admin.create({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin"
      });

      console.log("Admin account created successfully!");
    }

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.log("Error:", error.message);
    process.exit(1);
  }
};

createAdmin();
