const express = require("express");
const User = require("../models/user.model");
const Profile = require("../models/profile.model");

const router = express.Router();

// POST /add-user
router.post("/add-user", async (req, res) => {
  try {
    const { name, email } = req.body;
    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Email already exists" });

    const user = new User({ name, email });
    await user.save();
    res.status(201).json({ message: "User created successfully", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST /add-profile
router.post("/add-profile", async (req, res) => {
  try {
    const { bio, socialMediaLinks, user } = req.body;

    const foundUser = await User.findById(user);
    if (!foundUser)
      return res.status(404).json({ message: "Invalid user reference" });

    const existingProfile = await Profile.findOne({ user });
    if (existingProfile)
      return res
        .status(400)
        .json({ message: "Profile already exists for this user" });

    const profile = new Profile({ bio, socialMediaLinks, user });
    await profile.save();
    res.status(201).json({ message: "Profile created successfully", profile });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /profiles - fetch all profiles with user info
router.get("/profiles", async (req, res) => {
  try {
    const profiles = await Profile.find().populate("user", "name email");
    res.status(200).json(profiles);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
