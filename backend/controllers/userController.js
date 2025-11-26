// =============================
//   USER CONTROLLER
// =============================

// Get all users
exports.listUsers = async (req, res) => {
  try {
    res.json({
      success: true,
      message: "List of all users",
      users: [
        { id: 1, name: "Akanksha", email: "example@gmail.com" },
        { id: 2, name: "John", email: "john@gmail.com" },
      ],
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create new user
exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    res.json({
      success: true,
      message: "User created successfully",
      user: { id: Date.now(), name, email },
    });
    
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    res.json({
      success: true,
      message: `User with ID ${userId} deleted successfully`
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};