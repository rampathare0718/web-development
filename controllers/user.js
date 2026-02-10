const User = require("../models/User");

async function handleGetAllUsers(req, res) {
  try {
    const users = await User.find();
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch users",
      error: error.message,
    });
  }
}

module.exports = {
  handleGetAllUsers,
};
