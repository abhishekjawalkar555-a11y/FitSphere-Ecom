const Category = require("./category.model");
const Product = require("../products/product.model");

//create Category
const createCategory = async (categoryData) => {
  const existingCategory = await Category.findOne({
    name: categoryData.name,
  });

  if (existingCategory) {
    throw new Error("category already exists!");
  }
  return await Category.create(categoryData);
};

//get all categories
const getAllCategories = async () => {
  return await Category.find().sort({
    createdAt: -1,
  });
};

//getActive categories
const getActiveCategories = async () => {
  return await Category.find({ isActive: true }).sort({ name: 1 });
};

//get Category by id
const getCategoryById = async (id) => {
  return await Category.findById(id);
};

//const update category
const updateCategory = async (id, categoryData) => {
  return await Category.findByIdAndUpdate(id, categoryData, {
    new: true,
    runValidators: true,
  });
};

//delete category
const deleteCategory = async (id) => {
  const existingProducts = await Product.exists({
    category: id,
  });

  if (existingProducts) {
    throw new Error(
      "Cannot delete category because products are assigned to it."
    );
  }

  return await Category.findByIdAndDelete(id);
};

module.exports = {
  createCategory,
  getAllCategories,
  getActiveCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
};
