
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

function Home({ products }) {

  // Display only the first four products
  // as featured products.
  const featuredProducts = products.slice(0, 4);

  // Get unique categories from products.
  const categories = [
    ...new Set(
      products.map(product => product.category)
    )
  ];

  return (

    <div className="container py-4">

      {/* Home page heading */}
      <div className="p-5 mb-4 bg-light rounded">

        <h1>Welcome to My MERN Store</h1>

        <p>
          Explore our latest products and best deals.
        </p>

        <Link
          to="/products"
          className="btn btn-primary"
        >
          Shop Now
        </Link>

      </div>

      {/* Product categories */}
      <h3>Shop By Category</h3>

      <div className="d-flex flex-wrap gap-2 mb-4">

        {categories.map((category, index) => (

          <Link
            key={index}
            to={`/products?category=${encodeURIComponent(category)}`}
            className="btn btn-outline-primary"
          >
            {category}
          </Link>

        ))}

      </div>

      {/* Featured products */}
      <h3 className="mb-3">Featured Products</h3>

      <div className="row">

        {featuredProducts.map(product => (

          <div
            className="col-md-3 mb-4"
            key={product._id}
          >

            <ProductCard product={product} />

          </div>

        ))}

      </div>

    </div>

  );
}

export default Home;
