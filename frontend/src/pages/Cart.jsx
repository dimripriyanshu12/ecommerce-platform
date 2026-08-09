import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    totalPrice,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Your Cart is Empty 🛒
          </h1>

          <Link
            to="/"
            className="inline-block mt-5 bg-black text-white px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Shopping Cart
        </h1>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="bg-white p-5 rounded-xl shadow flex items-center gap-5"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h2 className="font-bold text-lg">
                  {item.name}
                </h2>

                <p className="text-gray-500">
                  ₹{item.price}
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => decreaseQuantity(item._id)}
                    className="border px-3 py-1 rounded"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQuantity(item._id)}
                    className="border px-3 py-1 rounded"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold">
                  ₹{item.price * item.quantity}
                </p>

                <button
                  onClick={() => removeFromCart(item._id)}
                  className="text-red-500 mt-3"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-xl shadow mt-8">
          <div className="flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>₹{totalPrice}</span>
          </div>

          <Link
  to="/checkout"
  className="block text-center w-full bg-black text-white py-3 rounded-lg mt-5 hover:bg-gray-800 transition"
>
  Proceed to Checkout
</Link>
        </div>
      </div>
    </main>
  );
}

export default Cart;