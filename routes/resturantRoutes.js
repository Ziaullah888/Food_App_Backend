const express = require("express");
const router = express.Router();
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createResturantController,
  getAllResturantsController,
  getResturantByIdController,
  deleteResturantController,
} = require("../controllers/resturantController");

// create resturant
router.post("/create", authMiddleware, createResturantController);

// get all restaurants
router.get("/getAll", getAllResturantsController);

// get single restaurant
router.get("/get/:id", getResturantByIdController);

// Delete restaurant by ID
router.delete('/delete/:id', authMiddleware, deleteResturantController )

module.exports = router;
