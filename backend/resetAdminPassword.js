
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");
const Admin = require("./models/Admin");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function resetPassword() {
  try {
    const password = await new Promise((resolve) => {
      rl.question("Enter NEW admin password: ", resolve);
    });

    if (password.length < 8) {
      throw new Error("Password must contain at least 8 characters.");
    }

    await mongoose.connect(process.env.MONGO_URI);

    const admin = await Admin.findOne({
      email: "admin@votesphere.com"
    });

    if (!admin) {
      throw new Error("Admin account not found.");
    }

    admin.password = await bcrypt.hash(password, 12);
    await admin.save();

    console.log("Password reset SUCCESSFUL!");
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  }
}

resetPassword();
