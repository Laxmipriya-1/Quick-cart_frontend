import React, { useEffect, useState, useId } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaStar, FaHeart, FaRegHeart } from "react-icons/fa";
import axios from "axios";
import { useCart, useWishlist, useUser } from "../../Context/AppContext";

const API_BASE = "https://quickcart-backend-1-ns7p.onrender.com/api";

const ProductSection = () => {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { user } = useUser();

  const baseId = useId();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await axios.get(`${API_BASE}/products`);
        // console.log(res.data.items);
        const normalized = (res.data.items || []).map((p) => ({
          id: p._id,
          name: p.name,
          desc: p.details,
          price: p.price,
          rating: p.rating ?? 0,
          image: p.image,
        }));

        setProducts(normalized);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = async (e, product) => {
    e.preventDefault();
    await addToCart(product, 1);
    navigate("/cart");
  };

  const handleWishlistClick = async (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleWishlist(productId);
    navigate("/wishlist");
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-8">
          Popular Products
        </h2>

        {loading && <p>Loading products...</p>}
        {error && !loading && <p className="text-red-500">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((p) => {
            const wished = !!user && wishlist.includes(p.id);
            const titleId = `${baseId}-title-${p.id}`;
            const descId = `${baseId}-desc-${p.id}`;

            return (
              <div
                key={p.id}
                className="relative bg-white rounded-2xl shadow p-4 flex flex-col"
                aria-labelledby={titleId}
                aria-describedby={descId}
              >
                {/* Wishlist Button */}
                <button
                  onClick={(e) => handleWishlistClick(e, p.id)}
                  className="absolute top-4 right-4"
                  aria-pressed={wished}
                  aria-label={
                    wished ? "Remove from wishlist" : "Add to wishlist"
                  }
                  title={wished ? "Remove from wishlist" : "Add to wishlist"}
                >
                  {wished ? (
                    <FaHeart className="text-red-500 text-xl" />
                  ) : (
                    <FaRegHeart className="text-gray-400 text-xl" />
                  )}
                </button>

                {/* Clickable Content */}
                <Link to={`/products/${p.id}`}>
                  <img
                    src={p.image}
                    alt={p.name}
                    className="rounded-lg w-full h-60 object-contain mb-4"
                  />

                  <h3 id={titleId} className="font-semibold truncate">
                    {p.name}
                  </h3>

                  <p id={descId} className="text-sm text-gray-500">
                    {p.desc}
                  </p>

                  <div className="flex items-center gap-1 mt-2 mb-1">
                    <span className="text-sm text-gray-700">{p.rating}</span>
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`${
                          i < Math.floor(p.rating)
                            ? "text-orange-500"
                            : "text-gray-300"
                        }`}
                        size={14}
                      />
                    ))}
                  </div>

                  <p className="text-lg font-semibold mt-1">₹{p.price}</p>
                </Link>

                {/* Buttons */}
                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={(e) => handleAddToCart(e, p)}
                    className="flex-1 border border-orange-600 text-orange-600 rounded-full py-2 hover:bg-orange-600 hover:text-white transition"
                  >
                    Add to Cart
                  </button>

                  <Link
                    to={`/products/${p.id}`}
                    className="flex-1 bg-orange-600 text-white rounded-full py-2 text-center hover:bg-orange-700 transition"
                  >
                    Buy Now
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;