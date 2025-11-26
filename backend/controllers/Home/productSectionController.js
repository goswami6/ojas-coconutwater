const ProductSection = require("../../models/Home/productSectionModel");

// ================= GET PRODUCT SECTION =================
exports.getProductSection = async (req, res) => {
  try {
    let section = await ProductSection.findOne();

    // Create empty section if none exists
    if (!section) {
      section = await ProductSection.create({});
    }

    res.json(section);
  } catch (err) {
    res.status(500).json({ message: "Error fetching product section", error: err.message });
  }
};


// ================= UPDATE PRODUCT SECTION =================
exports.updateProductSection = async (req, res) => {
  try {
    let product = await ProductSection.findOne();

    // If not exists → create new
    if (!product) {
      product = new ProductSection();
    }

    // Only update if value is provided (prevents overwriting with undefined)
    const updateFields = [
      "headingTop",
      "headingSmall",
      "headingLarge",
      "description",
      "btn1Text",
      "btn1Link",
      "btn2Text",
      "btn2Link",
      "backImage",
      "frontImage",
    ];

    updateFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    await product.save();

    res.json({
      success: true,
      message: "Product section updated successfully!",
      data: product,
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error while updating product section",
      error: err.message,
    });
  }
};
