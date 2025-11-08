const foodModels = require("../models/foodModels");
const orderModel = require("../models/orderModel");

const createFoodController = (req, res) => {
  try {
    const {
      title,
      imageUrl,
      price,
      description,
      foodTags,
      category,
      code,
      isAvailable,
      rating,
      restaurant,
    } = req.body;

    if (!title || !price || !description || !restaurant) {
      return res.status(400).send({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Create food item
    const newFood = new foodModels({
      title,
      imageUrl,
      price,
      description,
      foodTags,
      category,
      code,
      isAvailable,
      rating,
      restaurant,
    });
    newFood.save();

    res.status(201).send({
      success: true,
      message: "Food item created successfully",
      newFood,
    });
  } catch (error) {
    console.log("Error in createFoodController:", error);
    res.status(500).send({
      success: false,
      message: "Error creating food item",
      error: error.message,
    });
  }
};

const getAllFoodsController = async (req, res) => {
  try {
    const foods = await foodModels.find({});
    if (!foods || foods.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No food items found",
      });
    }

    res.status(200).send({
      success: true,
      foodCount: foods.length,
      message: "Food items fetched successfully",
      foods,
    });
  } catch (error) {
    console.log("Error in getAllFoodsController:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching food items",
      error: error.message,
    });
  }
};

const getSingleFoodController = async (req, res) => {
  try {
    const foodId = await req.params.id;
    if (!foodId) {
      return res.status(400).send({
        success: false,
        message: "Food ID is required",
      });
    }

    const foodItem = await foodModels.findById(foodId);
    if (!foodItem) {
      return res.status(404).send({
        success: false,
        message: "Food item not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Food item fetched successfully",
      foodItem,
    });
  } catch (error) {
    console.log("Error in getSingleFoodController:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching food item",
      error: error.message,
    });
  }
};

const getFoodByRestaurantController = async (req, res) => {
  try {
    const restaurantId = req.params.id;
    if (!restaurantId) {
      return res.status(400).send({
        success: false,
        message: "Restaurant ID is required",
      });
    }

    const foodItems = await foodModels.find({ restaurant: restaurantId });
    if (!foodItems || foodItems.length === 0) {
      return res.status(404).send({
        success: false,
        message: "No food items found for this restaurant",
      });
    }
    res.status(200).send({
      success: true,
      message: "Food items fetched successfully",
      foodItems,
    });
  } catch (error) {
    console.log("Error in getFoodByRestaurantController:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching food items by restaurant",
      error: error.message,
    });
  }
};

const updateFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(400).send({
        success: false,
        message: "Food ID is required",
      });
    }

    const food = await foodModels.findById(foodId);
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food item not found",
      });
    }

    const {
      title,
      imageUrl,
      price,
      description,
      foodTags,
      category,
      code,
      isAvailable,
      rating,
      restaurant,
    } = req.body;

    const updatedFood = await foodModels.findByIdAndUpdate(
      foodId,
      {
        title,
        imageUrl,
        price,
        description,
        foodTags,
        category,
        code,
        isAvailable,
        rating,
        restaurant,
      },
      { new: true }
    );

    res.status(200).send({
      success: true,
      message: "Food item updated successfully",
      updatedFood,
    });
  } catch (error) {
    console.log("Error in updateFoodController:", error);
    res.status(500).send({
      success: false,
      message: "Error updating food item",
      error: error.message,
    });
  }
};

const deleteFoodController = async (req, res) => {
  try {
    const foodId = req.params.id;
    if (!foodId) {
      return res.status(400).send({
        success: false,
        message: "Food ID is required",
      });
    }

    const food = await foodModels.findByIdAndDelete(foodId);
    if (!food) {
      return res.status(404).send({
        success: false,
        message: "Food item not found",
      });
    }
    res.status(200).send({
      success: true,
      message: "Food item deleted successfully",
    });
  } catch (error) {
    console.log("Error in deleteFoodController:", error);
    res.status(500).send({
      success: false,
      message: "Error deleting food item",
      error: error.message,
    });
  }
};

const placeOrderController = async (req, res) => {
  try {
    const { cart } = req.body;
    if (!cart) {
      return res.status(500).send({
        success: false,
        message: "Add food cart",
        error,
      });
    }

    // calculation
    let total = 0;
    cart.map((i) => {
      total += i.price;
    });

    const newOrder = new orderModel({
      foods: cart,
      payment: total,
      buyer: req.body.id,
    });

    await newOrder.save();
    res.status(201).send({
      success: true,
      message: "Order created successfully",
      newOrder,
    });
  } catch (error) {
    console.log("Error in placing order", error);
    res.status(500).send({
      success: false,
      message: "Error in placing order",
      error: error.message,
    });
  }
};

const orderStatusController = async (req, res) => {
  try {
    const orderId = req.params.id;

    if (!orderId) {
      return res.status(400).send({
        success: false,
        message: "Order ID is required",
      });
    }

    const { status } = req.body;

    if (!status) {
      return res.status(400).send({
        success: false,
        message: "Order status is required",
      });
    }

    const order = await orderModel.findByIdAndUpdate(orderId, { status }, { new: true });

    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Order Status Error:", error);
    res.status(500).send({
      success: false,
      message: "Error in orderStatus API",
      error: error.message,
    });
  }
};


module.exports = {
  createFoodController,
  getAllFoodsController,
  updateFoodController,
  getSingleFoodController,
  getFoodByRestaurantController,
  deleteFoodController,
  placeOrderController,
  orderStatusController,
};
