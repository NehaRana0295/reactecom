
import { useEffect, useState } from "react";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import ProductListing from "./pages/ProductListing";
import ProductDetails from "./pages/ProductDetails";

import { getProducts } from "./services/productService";
import Cart from "./pages/Cart";

function App() {
  // This key names the cart data we save in the browser's LocalStorage.
  const CART_STORAGE_KEY = "shopping-cart";
  // Store all products received from backend
  const [products, setProducts] = useState([]);

  // Load the saved cart when the app starts; use an empty cart if none is saved.
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem(CART_STORAGE_KEY);

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save the cart in LocalStorage whenever its contents change.
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Fetch products when application loads
  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const data = await getProducts();

        setProducts(data);

      } catch (error) {

        console.log("API Error:", error);

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, []);

  const removeFromCart = productId => {
    setCart(currentCart =>
      currentCart.filter(item => item._id !== productId)
    );
  };

  const updateCartQuantity = (productId, newQuantity) => {
    setCart(currentCart =>
      currentCart.map(item => {
        if (item._id !== productId) return item;
        return {
          ...item,
          quantity: Math.max(1, Math.min(newQuantity, item.stock))
        };
      })
    );
  };

  const addToCart = product => {

    setCart(prevCart => {

      const existing = prevCart.find(
        item => item._id === product._id
      );

      // If product already exists, increase quantity
      if (existing) {

        return prevCart.map(item =>

          item._id === product._id

            ? {
                ...item,
                quantity: Math.min(
                  item.quantity + 1,
                  item.stock
                )
              }

            : item

        );

      }

      // Do not add out-of-stock products
      if (product.stock < 1) return prevCart;

      // Add new product with quantity 1
      return [
        ...prevCart,
        {
          ...product,
          quantity: 1
        }
      ];

    });

  };

  // Total number of cart items
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (loading) {

    return (
      <h3 className="text-center mt-5">
        Loading products...
      </h3>
    );

  }

  return (

    <BrowserRouter>

      {/* Navbar appears on every page */}
      <Navbar cartCount={cartCount} />

      {/* Different URL displays different page */}
      <Routes>

        {/* Home Page */}
        <Route
          path="/"
          element={
            <Home products={products} />
          }
        />

        {/* All Products Page */}
        <Route
          path="/products"
          element={
            <ProductListing products={products} />
          }
        />

        {/* Individual Product Details */}
        <Route
          path="/products/:id"
          element={
            <ProductDetails addToCart={addToCart} />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              updateCartQuantity={updateCartQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />

        {/* Invalid URL */}
        <Route
          path="*"
          element={
            <h2 className="text-center mt-5">
              404 - Page Not Found
            </h2>
          }
        />

      </Routes>

    </BrowserRouter>

  );

}

export default App;
