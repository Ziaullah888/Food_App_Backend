const categoryModel = require("../models/categoryModel");

const createCategoryController = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;

    // validation
    if (!title) {
      return res.status(400).send({
        success: false,
        message: "Category title is required",
      });
    }

    const newCategory = new categoryModel({
      title,
      imageUrl,
    });
    await newCategory.save();

    res.status(201).send({
      success: true,
      messsage: "Category created successfully",
      newCategory,
    });
  } catch (error) {
    console.log("Error in createCategoryController:", error);
    res.status(500).send({
      success: false,
      message: "Error creating category",
      error: error.message,
    });
  }
};

const getAllCategoriesController = async (req, res) => {
    try {
        const categories = await categoryModel.find();
        if (!categories) {
            return res.status(404).send({
                success: false,
                message: "No categories found",
            });
        }

        res.status(200).send({
            success: true,
            totalCat: categories.length,
            message: "Categories fetched successfully",
            categories,
        });
    } catch (error) {
        console.log("Error in getAllCategoriesController:", error);
        res.status(500).send({
          success: false,
          message: "Error fetching categories",
          error: error.message,
        });
    }
};

const updateCategoryController = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, imageUrl } = req.body;
        const updatedCategory = await categoryModel.findByIdAndUpdate(
            id,
            { title, imageUrl },
            { new: true }
        ); 
        if (!updatedCategory) {
            return res.status(404).send({
                success: false,
                message: "Category not found",
            });
        }
        res.status(200).send({
            success: true,
            message: "Category updated successfully",
            updatedCategory,
        });
    } 
    catch (error) {
        console.log("Error in updateCategoryController:", error);
        res.status(500).send({
          success: false,
          message: "Error updating category",
          error: error.message,
        });
    }
};

const deleteCategoryController = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).send({
                success: false,
                message: "Category ID is required",
            });
        }
        
        const deletedCategory = await categoryModel.findByIdAndDelete(id);
        if (!deletedCategory) {
            return res.status(404).send({
                success: false,
                message: "Category not found",
            });
        }

        res.status(200).send({
            success: true,
            message: "Category deleted successfully",
            deletedCategory,
        });
    } catch (error) {
        console.log("Error in deleteCategoryController:", error);
        res.status(500).send({
          success: false,
          message: "Error deleting category",
          error: error.message,
        });
    }
};

module.exports = {
  createCategoryController,
  getAllCategoriesController,
  updateCategoryController,
  deleteCategoryController,
};
