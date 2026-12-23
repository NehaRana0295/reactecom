




import { Link } from "react-router-dom";

function Cart({ cart, updateCartQuantity, removeFromCart }) {
  const getFinalPrice = product => {
    const price = Number(product.price) || 0;
    const discount = Number(product.discount) || 0;
    return price - (price * discount) / 100;
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + getFinalPrice(item) * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <main className="container py-5">
        <h2>Your cart is empty</h2>
        <Link className="btn btn-primary mt-3" to="/products">
          Browse Products
        </Link>
      </main>
    );
  }

  return (
    <main className="container py-4">
      <h2 className="mb-4">Shopping Cart</h2>

      {cart.map(item => {
        const unitPrice = getFinalPrice(item);

        return (
          <article className="card mb-3" key={item._id}>
            <div className="card-body d-flex flex-wrap align-items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                style={{ width: "100px", height: "100px", objectFit: "contain" }}
              />

              <div className="flex-grow-1">
                <h5>{item.name}</h5>
                <p>Price: ₹{unitPrice.toFixed(2)} each</p>
                <p>Line total: ₹{(unitPrice * item.quantity).toFixed(2)}</p>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() =>
                    updateCartQuantity(item._id, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  className="btn btn-outline-secondary"
                  onClick={() =>
                    updateCartQuantity(item._id, item.quantity + 1)
                  }
                  disabled={item.quantity >= item.stock}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-outline-danger"
                onClick={() => removeFromCart(item._id)}
              >
                Remove
              </button>
            </div>
          </article>
        );
      })}

      <section className="text-end border-top pt-3">
        <h4>Subtotal: ₹{subtotal.toFixed(2)}</h4>
        <p>Delivery and taxes can be added at checkout.</p>
      </section>
    </main>
  );
}

export default Cart;