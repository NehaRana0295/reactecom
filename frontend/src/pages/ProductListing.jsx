import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function ProductListing({ products }) {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [sort, setSort] = useState("");

  // Read and update the selected category in the URL.
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";

  const categories = [
    ...new Set(products.map(product => product.category).filter(Boolean))
  ];

  const brands = [
    ...new Set(products.map(product => product.brand).filter(Boolean))
  ];

  // Keep products whose names contain the search text.
  let filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  // Keep products in the selected category.
  if (category) {
    filteredProducts = filteredProducts.filter(
      product => product.category === category
    );
  }

  // Keep products from the selected brand.
  if (brand) {
    filteredProducts = filteredProducts.filter(
      product => product.brand === brand
    );
  }

  // Sort a copy by price so the original products array stays unchanged.
  if (sort === "low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sort === "high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  function handleCategoryChange(event) {
    const selectedCategory = event.target.value;
    const nextParams = new URLSearchParams(searchParams);

    if (selectedCategory) {
      nextParams.set("category", selectedCategory);
    } else {
      nextParams.delete("category");
    }

    setSearchParams(nextParams);
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">All Products</h2>

      <div className="row mb-4">
        {/* Search by product name */}
        <div className="col-md-3 mb-2">
          <input
            type="text"
            className="form-control"
            placeholder="Search product..."
            value={search}
            onChange={event => setSearch(event.target.value)}
          />
        </div>

        {/* Filter by category; selection is kept in the URL */}
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={category}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            {categories.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by brand */}
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={brand}
            onChange={event => setBrand(event.target.value)}
          >
            <option value="">All Brands</option>
            {brands.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* Sort by price */}
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={sort}
            onChange={event => setSort(event.target.value)}
          >
            <option value="">Default Sorting</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <p>Showing {filteredProducts.length} products</p>

      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div className="col-md-3 mb-4" key={product._id}>
              <ProductCard product={product} />
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default ProductListing;