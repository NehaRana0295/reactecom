import { Link } from "react-router-dom";
function ProductCard({ product }) {

  // Calculate discounted price.
  // If discount is missing, use 0.
  const discount = product.discount || 0;

  const finalPrice =
    product.price -
    (product.price * discount / 100);

  return (

    <div className="card h-100 shadow-sm">

      <img
        src={product.image}
        className="card-img-top product-image"
        alt={product.name}
      />

      <div className="card-body">

        <h5 className="card-title">
          {product.name}
        </h5>

        <p className="text-muted">
          {product.brand} | {product.category}
        </p>

        <h5>
          ₹{finalPrice.toFixed(2)}
        </h5>

        <del className="text-muted">
          ₹{product.price}
        </del>

        {/* Show discount only if discount exists */}
        {discount > 0 && (
          <span className="badge bg-success ms-2">
            {discount}% OFF
          </span>
        )}

        <p className="mt-2 small">
          {product.description}
        </p>

        <p className="small">
          Stock: {product.stock}
        </p>

        <Link
            to={`/products/${product._id}`}
            className="btn btn-primary w-100"
          >
            View Details
          </Link>

      </div>

    </div>
  );
}

export default ProductCard;
