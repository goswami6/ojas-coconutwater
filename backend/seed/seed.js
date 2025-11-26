require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const CMS = require("./models/CMS");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPass = process.env.ADMIN_PASSWORD;

  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const hashed = await bcrypt.hash(adminPass, 10);
    admin = await User.create({ name:"Admin", email: adminEmail, password: hashed, role: "admin" });
    console.log("Admin created:", adminEmail);
  } else {
    console.log("Admin exists");
  }

  await CMS.findOneAndUpdate({ key: "home_title" }, { title: "Welcome", text: "Fresh & Pure Coconut Water", updatedAt: new Date() }, { upsert:true });
  await CMS.findOneAndUpdate({ key: "footer_text" }, { text: "© BNatural - All rights reserved" }, { upsert:true });

  console.log("Seed done");
  process.exit();
}

seed().catch(e => { console.error(e); process.exit(1); });