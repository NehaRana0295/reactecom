require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const products = [
  {
    name: "Wireless Headphones",
    description: "Bluetooth headphones with clear sound",
    category: "Electronics",
    brand: "Sony",
    price: 3000,
    discount: 15,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    location: "Chandigarh",
    stock: 20,
    reviews: [
      { customerName: "Rahul", rating: 5, comment: "Excellent sound" }
    ]
  },
  {
    name: "Smart Watch",
    description: "Smart watch with fitness tracking",
    category: "Electronics",
    brand: "Samsung",
    price: 5000,
    discount: 10,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    location: "Mohali",
    stock: 15,
    reviews: [
      { customerName: "Amit", rating: 4, comment: "Good product" }
    ]
  },
  {
    name: "Running Shoes",
    description: "Comfortable sports running shoes",
    category: "Fashion",
    brand: "Nike",
    price: 4000,
    discount: 20,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    location: "Delhi",
    stock: 30,
    reviews: [
      { customerName: "Simran", rating: 5, comment: "Very comfortable" }
    ]
  }
];

// Create more sample products from these base products
const extraProducts = [
  ["Laptop", "Electronics", "HP", 55000],
  ["Mobile Phone", "Electronics", "Samsung", 25000],
  ["Backpack", "Fashion", "Puma", 2000],
  ["Sunglasses", "Fashion", "Ray-Ban", 3500],
  ["Coffee Maker", "Home", "Philips", 4500],
  ["Desk Lamp", "Home", "Ikea", 1500],
  ["Keyboard", "Electronics", "Logitech", 2500],
  ["Gaming Mouse", "Electronics", "Logitech", 1800],
  ["Water Bottle", "Lifestyle", "Milton", 800]
];

extraProducts.forEach(([name, category, brand, price]) => {
  products.push({
    name,
    description: `${name} - quality ${category.toLowerCase()} product`,
    category,
    brand,
    price,
    discount: 10,
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500",
    location: "Chandigarh",
    stock: 20,
    reviews: [
      { customerName: "Customer", rating: 4, comment: "Good quality" }
    ]
  });
});

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log("12 Products Inserted Successfully");

    await mongoose.disconnect();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
}

seedProducts();