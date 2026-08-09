import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            Product not found
          </h1>

          <Link
            to="/"
            className="inline-block mt-4 bg-black text-white px-5 py-2 rounded-lg"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="h-full">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full min-height: 450px object-cover"
            />
          </div>

          <div className="p-8 md:p-12">
            <p className="text-sm text-gray-500 uppercase tracking-wide">
              {product.category}
            </p>

            <h1 className="text-4xl font-bold mt-3">
              {product.name}
            </h1>

            <p className="text-3xl font-bold mt-6">
              ₹{product.price}
            </p>

            <p className="text-gray-600 mt-6 leading-relaxed">
              {product.description}
            </p>

            <p className="mt-6">
              <span className="font-semibold">Stock:</span>{" "}
              {product.stock}
            </p>

            <button
              onClick={() => addToCart(product)}
              className="w-full bg-black text-white py-4 rounded-xl mt-8 hover:bg-gray-800 transition"
            >
              Add to Cart
            </button>

            <Link
              to="/"
              className="block text-center mt-5 text-gray-600 hover:text-black"
            >
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetails;