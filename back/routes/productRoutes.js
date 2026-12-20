const express = require("express");

const router = express.Router();

const {
  getProducts,
  getProductById,
  addReview
} = require("../controllers/productController");

router.get("/", getProducts);

router.get("/:id", getProductById);

router.post("/:id/reviews", addReview);

module.exports = router;