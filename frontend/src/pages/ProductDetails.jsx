import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  addProductReview,
  getProductById
} from "../services/productService";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [customerName, setCustomerName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchProduct() {
      setLoading(true);
      setLoadError("");

      try {
        const data = await getProductById(id);
        if (active) setProduct(data);
      } catch (error) {
        console.error("Product error:", error);
        if (active) {
          setProduct(null);
          setLoadError("Could not load this product. Please try again.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProduct();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleReviewSubmit(event) {
    event.preventDefault();
    setReviewMessage("");
    setSubmittingReview(true);

    try {
      const updatedProduct = await addProductReview(id, {
        customerName: customerName.trim(),
        rating: Number(rating),
        comment: comment.trim()
      });

      setProduct(updatedProduct);
      setCustomerName("");
      setRating("5");
      setComment("");
      setReviewMessage("Review submitted successfully.");
    } catch (error) {
      console.error("Review error:", error);
      setReviewMessage(
        error.response?.data?.message || "Could not submit your review. Please try again."
      );
    } finally {
      setSubmittingReview(false);
    }
  }

  if (loading) {
    return <h3 className="text-center mt-5">Loading product...</h3>;
  }

  if (!product) {
    return (
      <div className="container py-5">
        <h3>{loadError || "Product not found."}</h3>
      </div>
    );
  }

  const discount = Number(product.discount) || 0;
  const price = Number(product.price) || 0;
  const finalPrice = price - (price * discount) / 100;
  const reviews = product.reviews || [];
  const averageRating = reviews.length
    ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length
    : 0;

  return (
    <main className="container py-5">
      <div className="row">
        <div className="col-md-5 mb-4">
          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded"
          />
        </div>

        <div className="col-md-7">
          <h2>{product.name}</h2>
          <p>Brand: {product.brand || "Not specified"}</p>
          <p>Category: {product.category || "Not specified"}</p>
          <h3>₹{finalPrice.toFixed(2)}</h3>
          {discount > 0 && (
            <p>
              <del>₹{price.toFixed(2)}</del>{" "}
              <span className="text-success">{discount}% off</span>
            </p>
          )}
          <p>{product.description}</p>
          <p>Stock: {product.stock ?? 0}</p>
          <p>
            {reviews.length ? `${averageRating.toFixed(1)} / 5` : "No ratings yet"}
            {reviews.length > 0 && ` (${reviews.length} reviews)`}
          </p>
          <button
            className="btn btn-primary"
            disabled={!product.stock}
            onClick={() => addToCart(product)}
          >
            {product.stock ? "Add to Cart" : "Out of Stock"}
          </button>
        </div>
      </div>

      <hr className="my-4" />

      <section aria-labelledby="reviews-heading">
        <h3 id="reviews-heading">Customer Reviews</h3>
        {reviews.length ? (
          reviews.map((review, index) => (
            <article className="border-bottom py-3" key={review._id || `${review.customerName}-${index}`}>
              <strong>{review.customerName}</strong>
              <p className="mb-1">⭐ {review.rating}/5</p>
              <p className="mb-0">{review.comment}</p>
            </article>
          ))
        ) : (
          <p>No reviews yet. Be the first to write one.</p>
        )}
      </section>

      <section className="mt-4" aria-labelledby="write-review-heading">
        <h4 id="write-review-heading">Write a Review</h4>
        <form onSubmit={handleReviewSubmit}>
          <label className="form-label" htmlFor="review-name">Your name</label>
          <input
            id="review-name"
            className="form-control mb-3"
            value={customerName}
            onChange={event => setCustomerName(event.target.value)}
            maxLength={80}
            required
          />

          <label className="form-label" htmlFor="review-rating">Rating</label>
          <select
            id="review-rating"
            className="form-select mb-3"
            value={rating}
            onChange={event => setRating(event.target.value)}
          >
            {[5, 4, 3, 2, 1].map(value => (
              <option key={value} value={value}>{value} star{value === 1 ? "" : "s"}</option>
            ))}
          </select>

          <label className="form-label" htmlFor="review-comment">Comment</label>
          <textarea
            id="review-comment"
            className="form-control mb-3"
            value={comment}
            onChange={event => setComment(event.target.value)}
            rows="4"
            maxLength={1000}
            required
          />

          <button className="btn btn-outline-primary" type="submit" disabled={submittingReview}>
            {submittingReview ? "Submitting..." : "Submit Review"}
          </button>
          {reviewMessage && <p className="mt-2" role="status">{reviewMessage}</p>}
        </form>
      </section>
    </main>
  );
}

export default ProductDetails;
