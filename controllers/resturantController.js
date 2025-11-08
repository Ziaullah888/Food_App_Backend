const resturantModel = require("../models/resturantModel");

const createResturantController = async (req, res) => {
  try {
    const {
      title,
      imageUrl,
      time,
      foods,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    } = req.body;

    // validation
    if (!title || !coords) {
      return res.status(400).send({
        success: false,
        message: "Title and Coords are required",
      });
    }

    const newResturant = new resturantModel({
      title,
      imageUrl,
      time,
      foods,
      pickup,
      delivery,
      isOpen,
      logoUrl,
      rating,
      ratingCount,
      code,
      coords,
    });
    await newResturant.save();

    res.status(201).send({
      success: true,
      message: "Restaurant created successfully",
      data: newResturant,
    });
  } catch (error) {
    console.log("Error in createResturantController:", error);
    res.status(500).send({
      success: false,
      message: "Error creating restaurant",
      error: error.message,
    });
  }
};

const getAllResturantsController = async (req, res) => {
  try {
    const resturants = await resturantModel.find({});
    if (!resturants) {
      return res.status(404).send({
        success: false,
        message: "No restaurants found",
      });
    }

    res.status(200).send({
      success: true,
      totalCount: resturants.length,
      message: "Restaurants fetched successfully",
      resturants,
    });
  } catch (error) {
    console.log("Error in getAllResturantsController:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching restaurants",
      error: error.message,
    });
  }
};

const getResturantByIdController = async (req, res) => {
  try {
    const resturantId = req.params.id;
    if (!resturantId) {
      return res.status(400).send({
        success: false,
        message: "Restaurant ID is required",
      });
    }

    const resturant = await resturantModel.findById(resturantId);
    if (!resturant) {
      return res.status(404).send({
        success: false,
        message: "Restaurant not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Restaurant fetched successfully",
      resturant,
    });
  }
   catch (error) {
    console.log("Error in getResturantByIdController:", error);
    res.status(500).send({
      success: false,
      message: "Error fetching restaurant by ID",
      error: error.message,
    });
  }
};

const deleteResturantController = async (req, res) => {
    try {
        const resturantId = req.params.id;
        if (!resturantId) {
            return res.status(400).send({
                success: false,
                message: "Restaurant ID is required",
            });
        }

        await resturantModel.findByIdAndDelete(resturantId);

        res.status(200).send({
            success: true,
            message: "Restaurant deleted successfully",
        });
    } catch (error) {
        console.log("Error in deleteResturantController:", error);
        res.status(500).send({
          success: false,
          message: "Error deleting restaurant",
          error: error.message,
        });
    }
};

module.exports = {
  createResturantController,
  getAllResturantsController,
  getResturantByIdController,
  deleteResturantController,
};
