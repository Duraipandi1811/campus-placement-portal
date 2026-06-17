const User = require("../models/User");

exports.uploadResume = async (req, res) => {
  try {

    console.log(req.body);
    console.log(req.file);

    const userId = req.body?.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "userId is required"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required"
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.resume = req.file.originalname;

    await user.save();

    res.json({
      success: true,
      message: "Resume uploaded successfully",
      resume: user.resume
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};