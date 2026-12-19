import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import getSampleRating from "../../utils/ProductRatings";
import "../../styles/public/Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [visibleProductIds, setVisibleProductIds] = useState(() => new Set());
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [appliedMinPrice, setAppliedMinPrice] = useState("");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
  const [rating, setRating] = useState(4);
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const productGridRef = useRef(null);

  const supportsIntersectionObserver =
    typeof window !== "undefined" && "IntersectionObserver" in window;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const params = { isActive: true };

        if (appliedMinPrice !== "") {
          params.minPrice = appliedMinPrice;
        }

        if (appliedMaxPrice !== "") {
          params.maxPrice = appliedMaxPrice;
        }

        const [categoryResponse, productResponse] = await Promise.all([
          API.get("/categories/active"),
          API.get("/products", { params }),
        ]);

        const fetchedCategories =
          categoryResponse.data.data || categoryResponse.data;
        const fetchedProducts =
          productResponse.data.data || productResponse.data;

        setCategories(fetchedCategories);
        setProducts(
          fetchedProducts.map((product) => ({
            ...product,
            customerRating: getSampleRating(product._id),
          })),
        );
      } catch (error) {
        console.error("Error fetching products:", error);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [appliedMinPrice, appliedMaxPrice]);

  const filteredProducts = products
    .filter(
      (product) =>
        product.isActive !== false && product.customerRating >= rating,
    )
    .sort((first, second) => second.customerRating - first.customerRating);
  const featuredProducts = filteredProducts.slice(0, 6);

  // Product Card Animation
  useEffect(() => {
    const grid = productGridRef.current;
    const cards = grid?.querySelectorAll("[data-product-id]");

    if (!cards?.length || !supportsIntersectionObserver) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const newlyVisibleIds = [];

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            newlyVisibleIds.push(entry.target.dataset.productId);
            observer.unobserve(entry.target);
          }
        });

        if (newlyVisibleIds.length > 0) {
          setVisibleProductIds((currentIds) => {
            const nextIds = new Set(currentIds);

            newlyVisibleIds.forEach((id) => nextIds.add(id));

            return nextIds;
          });
        }
      },
      { threshold: 0.15 },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [products, rating, supportsIntersectionObserver]);

  const handleApplyFilters = (event) => {
    event.preventDefault();

    if (
      (minPrice !== "" && !Number.isFinite(Number(minPrice))) ||
      (maxPrice !== "" && !Number.isFinite(Number(maxPrice)))
    ) {
      alert("Enter valid prices.");
      return;
    }

    if (minPrice !== "" && Number(minPrice) < 0) {
      alert("Minimum price cannot be negative.");
      return;
    }

    if (maxPrice !== "" && Number(maxPrice) < 0) {
      alert("Maximum price cannot be negative.");
      return;
    }

    if (
      minPrice !== "" &&
      maxPrice !== "" &&
      Number(minPrice) > Number(maxPrice)
    ) {
      alert("Minimum price cannot be greater than maximum price.");
      return;
    }

    setAppliedMinPrice(minPrice);
    setAppliedMaxPrice(maxPrice);
  };

  const handleClearFilters = () => {
    setMinPrice("");
    setMaxPrice("");
    setAppliedMinPrice("");
    setAppliedMaxPrice("");
    setRating(4);
  };

  return (
    <div className="products-page product-catalog-page">
      <section className="products-header">
        <h1>
          Top Rated <span>Products</span>
        </h1>

        <p>Discover a selection of our highest-rated equipment.</p>
      </section>

      <section className="products-section">
        <div className="category-filter-layout">
          <button
            className="mobile-filter-button"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
          >
            {showFilters ? "Hide Filters" : "Filters"}
          </button>

          <aside
            className={`filter-sidebar${showFilters ? " show-filters" : ""}`}
          >
            <div className="filter-heading">
              <h2>Filters</h2>
              <button
                type="button"
                onClick={handleClearFilters}
                className="clear-filters-button"
              >
                Clear All
              </button>
            </div>

            <div className="filter-group">
              <h3>Category</h3>
              <nav
                className="category-filter-list"
                aria-label="Product categories"
              >
                <Link
                  className="category-filter-option is-selected"
                  to="/products"
                  aria-current="page"
                >
                  All Products
                </Link>
                {categories.map((category) => (
                  <Link
                    className="category-filter-option"
                    key={category._id}
                    to={`/categories/${category._id}`}
                  >
                    {category.name}
                  </Link>
                ))}
              </nav>
            </div>

            <form className="filter-group" onSubmit={handleApplyFilters}>
              <h3>Price Range</h3>
              <input
                type="number"
                min="0"
                placeholder="Minimum price"
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
              />
              <input
                type="number"
                min="0"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
              />
              <button type="submit" className="apply-filter-button">
                Apply Price
              </button>
            </form>

            <div className="filter-group">
              <h3>Customer Reviews</h3>
              <label className="rating-filter-option">
                <input
                  type="radio"
                  name="catalog-rating"
                  checked={rating === 4.5}
                  onChange={() => setRating(4.5)}
                />
                <span className="rating-filter-stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>&amp; Up</span>
              </label>
              <label className="rating-filter-option">
                <input
                  type="radio"
                  name="catalog-rating"
                  checked={rating === 3}
                  onChange={() => setRating(3)}
                />
                <span className="rating-filter-stars" aria-hidden="true">
                  ★★★☆☆
                </span>
                <span>&amp; Up</span>
              </label>
              <p className="sample-rating-note">
                Ratings are sample/demo values, not verified customer reviews.
              </p>
            </div>
          </aside>

          <div className="category-products-content">
            <div className="category-results-header">
              <h2>Top Rated Products</h2>
              <p>
                Showing {featuredProducts.length} of {filteredProducts.length}{" "}
                products rated {rating}★ and up
              </p>
            </div>

            {loading && <p className="no-products">Loading products...</p>}

            {!loading && error && <p className="no-products">{error}</p>}

            {!loading && !error && (
              <div className="products-container" ref={productGridRef}>
                {featuredProducts.map((product) => (
                  <Link
                    to={`/products/${product._id}`}
                    className={`product-card${
                      visibleProductIds.has(String(product._id)) ||
                      !supportsIntersectionObserver
                        ? " is-visible"
                        : ""
                    }`}
                    key={product._id}
                    data-product-id={product._id}
                  >
                    {(product.images?.[0] || product.image) && (
                      <img
                        src={`http://localhost:5000${product.images?.[0] || product.image}`}
                        alt={product.name}
                      />
                    )}

                    <div className="product-info">
                      <h3>{product.name}</h3>

                      <p className="product-card-price">
                        ₹{Number(product.price).toLocaleString("en-IN")}
                      </p>

                      <div
                        className="product-rating"
                        aria-label={`Sample rating: ${product.customerRating} out of 5`}
                      >
                        <span
                          className="product-rating-stars"
                          aria-hidden="true"
                        >
                          {Array.from({ length: 5 }, (_, index) => {
                            const fill = Math.max(
                              0,
                              Math.min(1, product.customerRating - index),
                            );

                            return (
                              <span
                                className="product-rating-star"
                                key={index}
                                style={{
                                  "--star-fill": `${fill * 100}%`,
                                }}
                              >
                                ★
                              </span>
                            );
                          })}
                        </span>

                        <span className="product-rating-value">
                          {product.customerRating.toFixed(1)}
                        </span>

                        <span className="product-rating-label">Sample</span>
                      </div>

                      <p>{product.description}</p>

                      {product.specifications?.length > 0 && (
                        <ul className="product-specifications">
                          {product.specifications.map((spec, index) => (
                            <li key={`${spec.label}-${index}`}>
                              <strong>{spec.label}:</strong> {spec.value}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}

            {!loading && !error && featuredProducts.length === 0 && (
              <p className="no-products">
                No highly rated products match your selected filters.
              </p>
            )}

            {!loading && !error && categories.length > 0 && (
              <section className="more-products-section">
                <h2>Many more products to explore</h2>
                <p>Browse a category to discover more products.</p>
                <div className="more-products-links">
                  {categories.map((category) => (
                    <Link key={category._id} to={`/categories/${category._id}`}>
                      {category.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
