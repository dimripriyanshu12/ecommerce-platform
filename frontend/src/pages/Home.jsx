import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const { addToCart } = useCart();

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data.products);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* ================= HERO ================= */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-20 sm:py-24 md:py-28">

          <p className="text-gray-400 text-base sm:text-lg mb-4">
            Welcome to ShopEase
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-3xl">
            Everything you need, all in one place.
          </h1>

          <p className="text-gray-400 text-base sm:text-lg mt-5 max-w-xl leading-relaxed">
            Discover quality products at great prices.
          </p>

        </div>
      </section>

      {/* ================= PRODUCTS ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-12">

        {/* Heading */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Featured Products
          </h2>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Explore our latest products
          </p>
        </div>

        {/* ================= FILTERS ================= */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8">

          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:flex-1 border border-gray-300 rounded-xl px-4 py-3.5 bg-white outline-none focus:ring-2 focus:ring-black focus:border-black transition"
          />

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full sm:w-56 border border-gray-300 rounded-xl px-4 py-3.5 bg-white outline-none focus:ring-2 focus:ring-black"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Shoes">Shoes</option>
            <option value="Accessories">Accessories</option>
          </select>

        </div>

        {/* ================= RESULTS COUNT ================= */}
        {!loading && (
          <div className="mb-5 text-sm text-gray-500">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"} found
          </div>
        )}

        {/* ================= LOADING ================= */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <p className="text-gray-500">
              Loading products...
            </p>
          </div>
        ) : filteredProducts.length === 0 ? (
          
          /* ================= NO PRODUCTS ================= */
          <div className="bg-white rounded-2xl border border-gray-200 text-center py-16 px-5">
            <h3 className="text-xl font-semibold">
              No products found
            </h3>

            <p className="text-gray-500 mt-2">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="mt-5 bg-black text-white px-5 py-2.5 rounded-lg"
            >
              Clear Filters
            </button>
          </div>

        ) : (

          /* ================= PRODUCT GRID ================= */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

            {filteredProducts.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-xl transition duration-300"
              >

                {/* Product Image */}
                <Link to={`/product/${product._id}`}>
                  <div className="overflow-hidden bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-52 sm:h-56 object-cover hover:scale-105 transition duration-300"
                    />
                  </div>
                </Link>

                {/* Product Info */}
                <div className="p-4 sm:p-5">

                  <p className="text-xs sm:text-sm text-gray-500">
                    {product.category}
                  </p>

                  <Link
                    to={`/product/${product._id}`}
                    className="font-semibold text-lg mt-1 block hover:underline line-clamp-1"
                  >
                    {product.name}
                  </Link>

                  <p className="text-gray-500 text-sm mt-2 line-clamp-2 min-h-[40px]">
                    {product.description}
                  </p>

                  {/* Price + Cart */}
                  <div className="flex items-center justify-between gap-3 mt-5">

                    <span className="text-xl font-bold whitespace-nowrap">
                      ₹{product.price}
                    </span>

                    <button
                      onClick={() => addToCart(product)}
                      className="bg-black text-white px-3 sm:px-4 py-2.5 rounded-lg text-sm sm:text-base hover:bg-gray-800 transition whitespace-nowrap"
                    >
                      Add to Cart
                    </button>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}
      </section>
    </main>
  );
}

export default Home;