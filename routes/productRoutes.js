const express = require("express");
const router = express.Router();

const productController = require("../controllers/productController");
const upload = require("../middlewares/uploadProductImage");
const { auth } = require("../middlewares/auth");
const { isAdmin } = require("../middlewares/isAdmin");

router.post(
  "/",
  auth,
  isAdmin,
  upload.single("image"),
  productController.createProduct
);

router.get("/", productController.getProducts);
router.get("/:id", productController.getProductById);

router.put("/:id",  
  auth,
  isAdmin,
  upload.single("image"),
  productController.updateProduct);

router.delete("/:id", auth, isAdmin, productController.deleteProduct);

module.exports = router;
