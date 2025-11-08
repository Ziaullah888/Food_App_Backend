const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const {
  createFoodController,
  getAllFoodsController,
  updateFoodController,
  getSingleFoodController,
  getFoodByRestaurantController,
  deleteFoodController,
  placeOrderController,
  orderStatusController,
} = require("../controllers/foodController");
const adminMiddleware = require("../middlewares/adminMiddleware");
const router = express.Router();

// create food
router.post("/create", authMiddleware, createFoodController);

// get all foods
router.get("/getAll", getAllFoodsController);

// get single food
router.get("/get/:id", getSingleFoodController);

// get food by restaurant
router.get("/getByRestaurant/:id", getFoodByRestaurantController);

// update food
router.put("/update/:id", authMiddleware, updateFoodController);

// Delete food
router.delete("/delete/:id", authMiddleware, deleteFoodController);

// place order
router.post("/createorder", authMiddleware, placeOrderController);

// order status
router.put(
  "/orderStatus/:id",
  authMiddleware,
  adminMiddleware,
  orderStatusController
);

module.exports = router;
