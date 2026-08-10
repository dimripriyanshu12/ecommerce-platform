import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();
  const { totalItems } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setMenuOpen(false);
    navigate("/login");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

        {/* Main Navbar */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="text-2xl sm:text-3xl font-bold text-black"
          >
            ShopEase 🛒
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">

            <Link
              to="/"
              className="hover:text-gray-600 transition"
            >
              Home
            </Link>

            <Link
              to="/cart"
              className="hover:text-gray-600 transition"
            >
              Cart 🛒 ({totalItems})
            </Link>

            {token ? (
              <>
                <Link
                  to="/orders"
                  className="hover:text-gray-600 transition"
                >
                  My Orders
                </Link>

                {user?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="hover:text-gray-600 transition"
                  >
                    Admin Panel
                  </Link>
                )}

                <span className="font-medium">
                  Hi, {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="border border-black px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className="block w-6 h-0.5 bg-black"></span>
              <span className="block w-6 h-0.5 bg-black"></span>
              <span className="block w-6 h-0.5 bg-black"></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t">
            <div className="flex flex-col gap-2">

              <Link
                to="/"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg hover:bg-gray-100"
              >
                Home
              </Link>

              <Link
                to="/cart"
                onClick={closeMenu}
                className="px-4 py-3 rounded-lg hover:bg-gray-100"
              >
                Cart 🛒 ({totalItems})
              </Link>

              {token ? (
                <>
                  <Link
                    to="/orders"
                    onClick={closeMenu}
                    className="px-4 py-3 rounded-lg hover:bg-gray-100"
                  >
                    My Orders
                  </Link>

                  {user?.role === "admin" && (
                    <Link
                      to="/admin"
                      onClick={closeMenu}
                      className="px-4 py-3 rounded-lg hover:bg-gray-100"
                    >
                      Admin Panel
                    </Link>
                  )}

                  <div className="px-4 py-2 text-gray-600">
                    Hi, {user?.name}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="bg-black text-white px-4 py-3 rounded-lg"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="border border-black px-4 py-3 rounded-lg text-center"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="bg-black text-white px-4 py-3 rounded-lg text-center"
                  >
                    Register
                  </Link>
                </>
              )}

            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;