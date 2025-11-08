const userModel = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Register Controller
const registerController = async (req, res) => {
  try {
    const { username, email, password, phone, address, answer } = req.body;
    if (!username || !email || !password || !phone || !address || !answer) {
      return res.status(400).send({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // check user
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(200).send({
        success: false,
        message: "User already registered, please login",
      });
    }

    // hashing password
    const hashedPassword = await bcrypt.hash(password, 10);

    // new user
    const newUser = await userModel.create({
      username,
      email,
      password: hashedPassword,
      phone,
      address,
      answer
    });
    res.status(201).send({
      success: true,
      message: "User registered successfully",
      newUser,
    });
  }
   catch (error) {
    console.log("Error in registerController:", error);
    res.status(500).send({
      success: false,
      message: "Error in registration",
      error: error.message,
    });
  }
};


// login controller
const loginController = async (req, res) => {
    try {
         const { email, password } = req.body;
    if ( !email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please provide email and password",
      });
    }

    // check user
    const user = await userModel.findOne({ email });
    if(!user){
        return res.status(200).send({
            success: false,
            message: "user not found or password is incorrect",
        });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(500).send({
            success: false,
            message: "user not found or password is incorrect",
        });
    }

    // JWT Token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    user.password = undefined; // hide password

    res.status(200).send({
        success: true,
        message: "login successful",
        token,
        user,
    });
  } 
  catch (error) {
    console.log("Error in loginController:", error);
    res.status(500).send({
      success: false,
      message: "Error in login",
      error
   }); 
  }
};
module.exports = { registerController, loginController };
