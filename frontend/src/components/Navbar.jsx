import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          ShopEase 🛒
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="hover:text-gray-600">
            Home
          </Link>

          <Link to="/cart" className="hover:text-gray-600">
            Cart 🛒 ({totalItems})
          </Link>

          {token ? (
            <>
              <Link to="/orders" className="hover:text-gray-600 transition">
                My Orders
              </Link>
              {user?.role === "admin" && (
                <Link to="/admin" className="hover:text-gray-600 transition">
                  Admin Panel
                </Link>
              )}
              <span className="font-medium">Hi, {user?.name}</span>

              <button
                onClick={handleLogout}
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="border px-4 py-2 rounded-lg">
                Login
              </Link>

              <Link
                to="/register"
                className="bg-black text-white px-4 py-2 rounded-lg"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
