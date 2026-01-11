const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  try {
    const { name, price, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image wajib diupload" });
    }

    const product = await Product.create({
      name,
      price,
      description,
      image: `uploads/products/${req.file.filename}`,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.getProducts = async (req, res) => {
  const products = await Product.find();

    const result = products.map(product => ({
      ...product.toObject(),
      image: product.image
        ? `http://localhost:5000/${product.image}`
        : null
    }));
  res.json(result);
};

exports.getProductById = async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const result = {
      ...product.toObject(),
      image: product.image
        ? `http://localhost:5000/${product.image}`
        : null,
    };

    res.json(result);
};

exports.updateProduct = async (req, res) => {
  const updateData = {
    name: req.body.name,
    price: req.body.price,
    description: req.body.description,
  };

  if (req.file) {
    updateData.image = `uploads/products/${req.file.filename}`;
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    updateData,
    { new: true }
  );

  res.json(product);
};


// DELETE
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
};
