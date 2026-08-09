
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useCart } from "../context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const { cart, totalPrice, clearCart } = useCart();

  const [form, setForm] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Razorpay");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;

      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      // =========================
      // COD
      // =========================
      if (paymentMethod === "COD") {
        const orderItems = cart.map((item) => ({
          product: item._id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        }));

        await api.post(
          "/orders",
          {
            items: orderItems,
            totalPrice,
            shippingAddress: form,
            paymentMethod: "COD",
            paymentStatus: "Pending",
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        clearCart();
        navigate("/orders");
        return;
      }

      // =========================
      // RAZORPAY SCRIPT
      // =========================
      const razorpayLoaded = await loadRazorpay();

      if (!razorpayLoaded) {
        setError("Razorpay failed to load. Please try again.");
        setLoading(false);
        return;
      }

      // =========================
      // RAZORPAY KEY CHECK
      // =========================
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;

      console.log("Razorpay Key:", razorpayKey);

      if (!razorpayKey) {
        setError(
          "Razorpay Key ID is missing. Please check Vercel Environment Variables."
        );
        setLoading(false);
        return;
      }

      // =========================
      // CREATE RAZORPAY ORDER
      // =========================
      const paymentResponse = await api.post(
        "/payment/create-order",
        {
          amount: totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const razorpayOrder = paymentResponse.data.order;

      console.log("Razorpay Order:", razorpayOrder);

      // =========================
      // RAZORPAY OPTIONS
      // =========================
      const options = {
        key: razorpayKey,

        amount: razorpayOrder.amount,

        currency: razorpayOrder.currency,

        name: "ShopEase",

        description: "E-Commerce Purchase",

        order_id: razorpayOrder.id,

        prefill: {
          name: form.fullName,
          contact: form.phone,
        },

        theme: {
          color: "#000000",
        },

        handler: async function (response) {
          try {
            // =========================
            // VERIFY PAYMENT
            // =========================
            const verifyResponse = await api.post(
              "/payment/verify",
              {
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            if (!verifyResponse.data.success) {
              setError("Payment verification failed.");
              setLoading(false);
              return;
            }

            // =========================
            // CREATE APPLICATION ORDER
            // =========================
            const orderItems = cart.map((item) => ({
              product: item._id,
              name: item.name,
              image: item.image,
              price: item.price,
              quantity: item.quantity,
            }));

            await api.post(
              "/orders",
              {
                items: orderItems,
                totalPrice,
                shippingAddress: form,
                paymentMethod: "Razorpay",
                paymentStatus: "Paid",
                razorpayPaymentId:
                  response.razorpay_payment_id,
                razorpayOrderId:
                  response.razorpay_order_id,
              },
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              }
            );

            clearCart();

            navigate("/orders");
          } catch (error) {
            console.error(
              "Payment/Order Error:",
              error.response?.data || error.message
            );

            setError(
              error.response?.data?.message ||
                "Payment verification or order creation failed."
            );
          } finally {
            setLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      // =========================
      // OPEN RAZORPAY
      // =========================
      const razorpay = new window.Razorpay(options);

      razorpay.on("payment.failed", function (response) {
        console.error("Payment Failed:", response);

        setError(
          response.error?.description ||
            "Payment failed. Please try again."
        );

        setLoading(false);
      });

      razorpay.open();
    } catch (error) {
      console.error(
        "Payment Start Error:",
        error.response?.data || error.message
      );

      setError(
        error.response?.data?.message ||
          "Failed to start payment."
      );

      setLoading(false);
    }
  };

  // =========================
  // EMPTY CART
  // =========================
  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-gray-100 py-10 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-10 text-center">
          <h1 className="text-3xl font-bold mb-6">
            Your cart is empty
          </h1>

          <button
            onClick={() => navigate("/")}
            className="bg-black text-white px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">
          Checkout
        </h1>

        {error && (
          <div className="bg-red-100 text-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* =========================
              SHIPPING FORM
          ========================= */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow">
            <h2 className="text-xl font-bold mb-6">
              Shipping Information
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input
                type="text"
                name="fullName"
                placeholder="Full Name"
                value={form.fullName}
                onChange={handleChange}
                required
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                name="address"
                placeholder="Full Address"
                value={form.address}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border p-3 rounded-lg"
              />

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={form.city}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={form.state}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />

                <input
                  type="text"
                  name="pincode"
                  placeholder="Pincode"
                  value={form.pincode}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />

                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full border p-3 rounded-lg"
                />
              </div>

              {/* =========================
                  PAYMENT METHOD
              ========================= */}
              <div className="border-t pt-6">
                <h3 className="font-bold text-lg mb-4">
                  Payment Method
                </h3>

                <div className="space-y-3">
                  <label className="flex items-center gap-3 border p-4 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Razorpay"
                      checked={
                        paymentMethod === "Razorpay"
                      }
                      onChange={(e) =>
                        setPaymentMethod(
                          e.target.value
                        )
                      }
                    />

                    <div>
                      <p className="font-semibold">
                        Razorpay
                      </p>

                      <p className="text-sm text-gray-500">
                        Pay securely online
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 border p-4 rounded-lg cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="COD"
                      checked={
                        paymentMethod === "COD"
                      }
                      onChange={(e) =>
                        setPaymentMethod(
                          e.target.value
                        )
                      }
                    />

                    <div>
                      <p className="font-semibold">
                        Cash on Delivery
                      </p>

                      <p className="text-sm text-gray-500">
                        Pay when your order arrives
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-4 rounded-xl hover:bg-gray-800 transition disabled:opacity-50"
              >
                {loading
                  ? "Processing..."
                  : paymentMethod === "COD"
                  ? "Place Order"
                  : `Pay ₹${totalPrice}`}
              </button>
            </form>
          </div>

          {/* =========================
              ORDER SUMMARY
          ========================= */}
          <div className="bg-white p-6 rounded-2xl shadow h-fit">
            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="flex gap-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />

                  <div className="flex-1">
                    <p className="font-semibold">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t mt-6 pt-6 flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>₹{totalPrice}</span>
            </div>

            <p className="text-sm text-gray-500 mt-4">
              Secure payment powered by Razorpay
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;

