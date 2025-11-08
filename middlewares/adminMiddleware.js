const userModel = require("../models/userModel");

module.exports = async (req, res, next) => {
  try {
    const user = await userModel.findById(req.params.id);
    console.log("User: ", user)
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User not found",
       
      });
    }
    if (!user.userType == "admin") {
      return res.status(401).send({
        success: false,
        message: "Only Admin access",
       
      });
    } else {
      next();
    }
  } catch (error) {
    console.log("Auth Middleware Error:", error);
    res.status(401).send({
      success: false,
      message: "Un-Authorized ACCESS",
      error: error.message,
    });
  }
};
