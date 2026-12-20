import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products from our own API
  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  // Calculate discounted price
  const getPrice = (product) => {
    return product.price -
      (product.price * product.discount / 100);
  };

  // Add product to cart
  const addToCart = (product) => {
    setCart(prevCart => {
      const existing = prevCart.find(
        item => item._id === product._id
      );

      if (existing) {
        return prevCart.map(item =>
          item._id === product._id
            ? {
                ...item,
                quantity: Math.min(item.quantity + 1, product.stock)
              }
            : item
        );
      }

      if (product.stock < 1) return prevCart;

      return [
        ...prevCart,
        { ...product, quantity: 1 }
      ];
    });
  };

  // Increase or decrease quantity
  const updateQuantity = (id, change) => {
    setCart(prevCart =>
      prevCart.map(item =>
        item._id === id
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(item.quantity + change, item.stock)
              )
            }
          : item
      )
    );
  };

  // Remove product
  const removeFromCart = (id) => {
    setCart(prevCart =>
      prevCart.filter(item => item._id !== id)
    );
  };

  // Calculate total
  const total = cart.reduce(
    (sum, item) => sum + getPrice(item) * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  if (loading) return <h3 className="text-center mt-5">Loading products...</h3>;

  return (
    <div className="container py-4">

      <h2 className="text-center mb-4">
        My MERN Shopping Store
      </h2>

      <div className="alert alert-primary">
        Shopping Cart: {cartCount} Items
      </div>

      <h3 className="mb-3">Our Products</h3>

      <div className="row">

        {products.map(product => (
          <div className="col-md-4 col-lg-3 mb-4" key={product._id}>

            <div className="card h-100 shadow-sm">

              <img
                src={product.image}
                className="card-img-top product-image"
                alt={product.name}
              />

              <div className="card-body">

                <h5>{product.name}</h5>

                <p className="text-muted">
                  {product.brand} | {product.category}
                </p>

                <p>
                  <strong>₹{getPrice(product).toFixed(2)}</strong>
                  <del className="text-muted ms-2">
                    ₹{product.price}
                  </del>
                </p>


              <p className="small">
                {product.description}
              </p>

              <h6>Customer Reviews</h6>

              {product.reviews?.map((review, index) => (
                <div key={index} className="small border-bottom py-1">
                  <strong>{review.customerName}</strong>
                  <span> ⭐ {review.rating}/5</span>
                  <p className="mb-1">{review.comment}</p>
                </div>
              ))}



                <span className="badge bg-success">
                  {product.discount}% OFF
                </span>

                <p className="mt-2">
                  ⭐ {product.reviews?.length
                    ? (
                        product.reviews.reduce(
                          (sum, r) => sum + r.rating, 0
                        ) / product.reviews.length
                      ).toFixed(1)
                    : "No ratings"}
                  ({product.reviews?.length || 0} reviews)
                </p>

                <p className="small">
                  Location: {product.location}
                </p>

                <p className="small">
                  Stock: {product.stock}
                </p>

                <button
                  className="btn btn-primary w-100"
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                >
                  Add to Cart
                </button>

              </div>
            </div>

          </div>
        ))}

      </div>

      <hr />

      <h3 className="mb-3">Shopping Cart</h3>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div
              className="card mb-3 p-3"
              key={item._id}
            >

              <div className="row align-items-center">

                <div className="col-md-2">
                  <img
                    src={item.image}
                    className="cart-image"
                    alt={item.name}
                  />
                </div>

                <div className="col-md-3">
                  <h5>{item.name}</h5>
                  ₹{getPrice(item).toFixed(2)}
                </div>

                <div className="col-md-3">

                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => updateQuantity(item._id, -1)}
                  >
                    -
                  </button>

                  <span className="mx-3">
                    {item.quantity}
                  </span>

                  <button
                    className="btn btn-secondary btn-sm"
                    disabled={item.quantity >= item.stock}
                    onClick={() => updateQuantity(item._id, 1)}
                  >
                    +
                  </button>

                </div>

                <div className="col-md-2">
                  ₹{(getPrice(item) * item.quantity).toFixed(2)}
                </div>

                <div className="col-md-2">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => removeFromCart(item._id)}
                  >
                    Remove
                  </button>
                </div>

              </div>

            </div>
          ))}

          <h4 className="text-end">
            Total: ₹{total.toFixed(2)}
          </h4>
        </>
      )}

    </div>
  );
}

export default App;