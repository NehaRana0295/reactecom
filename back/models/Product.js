const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  description: String,
  category: String,
  brand: String,

  price: Number,
  discount: Number,
  image: String,

  location: String,
  stock: Number,

  reviews: [
    {
      customerName: String,
      rating: Number,
      comment: String
    }
  ]

}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);