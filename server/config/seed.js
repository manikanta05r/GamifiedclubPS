const User = require("../models/User");
const bcrypt = require("bcryptjs");

module.exports = async () => {
  const admin = await User.findOne({ email: "admin@gmail.com" });

  if (!admin) {
    const hashed = await bcrypt.hash("admin123", 10);

    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      password: hashed,
      role: "admin"
    });

    console.log("Admin Created");
  }
};