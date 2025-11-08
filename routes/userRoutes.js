var express = require("express");
const {
  getUserController,
  updateUserController,
  resetPasswordController,
  updatePasswordController,
  deleteProfileController,
} = require("../controllers/userController");
const authMiddleware = require("../middlewares/authMiddleware");
var router = express.Router();

// Get user data
router.get("/getUser", authMiddleware, getUserController);

// Update user data
router.put("/updateUser", authMiddleware, updateUserController);

// Update password
router.put("/updatePassword", authMiddleware, updatePasswordController);

// reset password
router.post("/resetPassword", authMiddleware, resetPasswordController);

// Delete user 
router.delete('/deleteUser/:id', authMiddleware, deleteProfileController)

module.exports = router;
