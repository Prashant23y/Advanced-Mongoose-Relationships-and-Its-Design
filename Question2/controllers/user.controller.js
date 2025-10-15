const User = require("../models/user.model");
const Book = require("../models/book.model");

exports.addUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ message: "User added", user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getUserRentals = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).populate("rentedBooks");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user.rentedBooks);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
