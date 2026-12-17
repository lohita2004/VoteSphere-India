
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");
const Admin = require("./models/Admin");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

async function checkLogin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const admin = await Admin.findOne({
      email: "admin@votesphere.com"
    });

    if (!admin) {
      console.log("RESULT: ADMIN NOT FOUND");
      return;
    }

    console.log("RESULT: ADMIN FOUND");
    console.log("Password hash exists:", !!admin.password);

    const password = await new Promise(resolve => {
      rl.question("Enter the password you just reset: ", resolve);
    });

    const match = await bcrypt.compare(password, admin.password);

    console.log("PASSWORD MATCH:", match);
  } catch (error) {
    console.log("ERROR:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect().catch(() => {});
  }
}

checkLogin();
