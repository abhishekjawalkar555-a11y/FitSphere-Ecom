
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../../services/api";
import getSampleRating from "../../utils/ProductRatings";
import "../../styles/public/Products.css";

function CategoryProducts() {
    const { id } = useParams();

    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState(null);
    const [categories, setCategories] = useState([]);

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [appliedMinPrice, setAppliedMinPrice] = useState("");
    const [appliedMaxPrice, setAppliedMaxPrice] = useState("");
    const [rating, setRating] = useState(0);

    const [showFilters, setShowFilters] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch Categories and Products
    useEffect(() => {
        const fetchCategoryProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const params = {
                    category: id,
                    isActive: true
                };

                if (appliedMinPrice !== "") {
                    params.minPrice = appliedMinPrice;
                }

                if (appliedMaxPrice !== "") {
                    params.maxPrice = appliedMaxPrice;
                }

                const [categoryResponse, productResponse] = await Promise.all([
                    API.get("/categories/active"),
                    API.get("/products", { params })
                ]);

                const fetchedCategories =
                    categoryResponse.data.data || categoryResponse.data;

                setCategories(fetchedCategories);

                const selectedCategory = fetchedCategories.find(
                    (item) => item._id === id
                );

                setCategory(selectedCategory || null);

                const fetchedProducts =
                    productResponse.data.data || productResponse.data;

                setProducts(
                    fetchedProducts.map((product) => ({
                        ...product,
                        customerRating: getSampleRating(product._id)
                    }))
                );

            } catch (error) {
                console.error("Error fetching category products:", error);
                setError("Unable to load products. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryProducts();
    }, [id, appliedMinPrice, appliedMaxPrice]);

    // Apply Price Filters
    const handleApplyFilters = (event) => {
        event.preventDefault();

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

    // Clear Filters (Keep Selected Category)
    const handleClearFilters = () => {
        setMinPrice("");
        setMaxPrice("");
        setAppliedMinPrice("");
        setAppliedMaxPrice("");
        setRating(0);
    };

    // Filter Products by Sample Rating
    const filteredProducts = products.filter((product) => {
        return product.customerRating >= rating;
    });

    return (
        <div className="products-page category-products-page">

            <section className="products-header">
                <h1>
                    {category ? category.name : "Category Products"}
                </h1>

                <p>
                    {category?.description ||
                        "Explore products in this category."}
                </p>
            </section>

            <section className="products-section">

                <div className="category-filter-layout">

                    {/* Mobile Filter Button */}
                    <button
                        className="mobile-filter-button"
                        onClick={() => setShowFilters(!showFilters)}
                        aria-expanded={showFilters}
                    >
                        {showFilters ? "Hide Filters" : "Filters"}
                    </button>

                    {/* Filter Sidebar */}
                    <aside
                        className={`filter-sidebar ${
                            showFilters ? "show-filters" : ""
                        }`}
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

                        {/* Category Filter */}
                        <div className="filter-group">
                            <h3>Category</h3>

                            <nav
                                className="category-filter-list"
                                aria-label="Product categories"
                            >
                                {categories.map((item) => (
                                    <Link
                                        className={`category-filter-option${
                                            item._id === id ? " is-selected" : ""
                                        }`}
                                        key={item._id}
                                        to={`/categories/${item._id}`}
                                        aria-current={
                                            item._id === id ? "page" : undefined
                                        }
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </nav>
                        </div>

                        {/* Price Filter */}
                        <form
                            className="filter-group"
                            onSubmit={handleApplyFilters}
                        >
                            <h3>Price Range</h3>

                            <input
                                type="number"
                                min="0"
                                placeholder="Minimum price"
                                value={minPrice}
                                onChange={(event) =>
                                    setMinPrice(event.target.value)
                                }
                            />

                            <input
                                type="number"
                                min="0"
                                placeholder="Maximum price"
                                value={maxPrice}
                                onChange={(event) =>
                                    setMaxPrice(event.target.value)
                                }
                            />

                            <button type="submit" className="apply-filter-button">
                                Apply Price
                            </button>
                        </form>

                        {/* Rating Filter */}
                        <div className="filter-group">
                            <h3>Customer Reviews</h3>

                            <label className="rating-filter-option">
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={rating === 4}
                                    onChange={() => setRating(4)}
                                />
                                <span className="rating-filter-stars" aria-hidden="true">
                                    ★★★★☆
                                </span>
                                <span>&amp; Up</span>
                            </label>

                            <label className="rating-filter-option">
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={rating === 3}
                                    onChange={() => setRating(3)}
                                />
                                <span className="rating-filter-stars" aria-hidden="true">
                                    ★★★☆☆
                                </span>
                                <span>&amp; Up</span>
                            </label>

                            <label className="rating-filter-option">
                                <input
                                    type="radio"
                                    name="rating"
                                    checked={rating === 0}
                                    onChange={() => setRating(0)}
                                />
                                <span>All ratings</span>
                            </label>

                            <p className="sample-rating-note">
                                Ratings are sample/demo values, not verified
                                customer reviews.
                            </p>
                        </div>
                    </aside>

                    {/* Product Results */}
                    <div className="category-products-content">

                        <div className="category-results-header">
                            <h2>
                                {category?.name || "Products"}
                            </h2>

                            <p>
                                {filteredProducts.length} products found
                            </p>
                        </div>

                        {loading && (
                            <p className="no-products">
                                Loading products...
                            </p>
                        )}

                        {!loading && error && (
                            <p className="no-products">
                                {error}
                            </p>
                        )}

                        {!loading && !error && (
                            <>
                                <div className="products-container">

                                    {filteredProducts.map((product) => (
                                        <Link
                                            to={`/products/${product._id}`}
                                            className="product-card"
                                            key={product._id}
                                        >
                                            {(product.images?.[0] ||
                                                product.image) && (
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
                                                        {Array.from(
                                                            { length: 5 },
                                                            (_, index) => {
                                                                const fill =
                                                                    Math.max(
                                                                        0,
                                                                        Math.min(
                                                                            1,
                                                                            product.customerRating -
                                                                                index
                                                                        )
                                                                    );

                                                                return (
                                                                    <span
                                                                        className="product-rating-star"
                                                                        key={index}
                                                                        style={{
                                                                            "--star-fill": `${fill * 100}%`
                                                                        }}
                                                                    >
                                                                        ★
                                                                    </span>
                                                                );
                                                            }
                                                        )}
                                                    </span>

                                                    <span className="product-rating-value">
                                                        {product.customerRating.toFixed(1)}
                                                    </span>

                                                    <span className="product-rating-label">
                                                        Sample
                                                    </span>
                                                </div>

                                                <p>{product.description}</p>

                                                {product.specifications?.length > 0 && (
                                                    <ul className="product-specifications">
                                                        {product.specifications.map(
                                                            (spec, index) => (
                                                                <li
                                                                    key={`${spec.label}-${index}`}
                                                                >
                                                                    <strong>
                                                                        {spec.label}:
                                                                    </strong>{" "}
                                                                    {spec.value}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                )}

                                            </div>
                                        </Link>
                                    ))}

                                </div>

                                {filteredProducts.length === 0 && (
                                    <p className="no-products">
                                        No products match your selected filters.
                                    </p>
                                )}
                            </>
                        )}

                    </div>
                </div>
            </section>
        </div>
    );
}

export default CategoryProducts;
