const bcrypt = require("bcryptjs");
const User = require("../models/User");

const createSuperAdmin = async () => {
  const count = await User.countDocuments();

  if (count === 0) {
    const hashedPassword = await bcrypt.hash("superadmin123", 10);

    await User.create({
      name: "Super Admin",
      email: "superadmin@mail.com",
      password: hashedPassword,
      role: "superAdmin",
    });

    console.log("✅ SuperAdmin created");
    console.log("📧 Email: superadmin@mail.com");
    console.log("🔑 Password: superadmin123");
  }
};

module.exports = createSuperAdmin;
