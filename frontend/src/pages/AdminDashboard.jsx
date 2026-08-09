import { useEffect, useState } from "react";
import api from "../services/api";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    stock: "",
  });

  // =========================
  // FETCH PRODUCTS
  // =========================

  const fetchProducts = async () => {
    try {
      const response = await api.get("/products");

      setProducts(response.data.products || []);
    } catch (error) {
      console.error("Products Error:", error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FETCH ORDERS
  // =========================

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/orders/admin/all", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("ORDERS RESPONSE:", response.data);

      setOrders(response.data.orders || []);
    } catch (error) {
      console.error("Orders Error:", error.response?.data || error.message);

      setOrders([]);
    } finally {
      setOrdersLoading(false);
    }
  };

  // =========================
  // LOAD DATA
  // =========================

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // =========================
  // FORM CHANGE
  // =========================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // ADD / UPDATE PRODUCT
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, productData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessage("Product updated successfully!");
      } else {
        await api.post("/products", productData, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setMessage("Product added successfully!");
      }

      setForm({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
        stock: "",
      });

      setEditingProduct(null);
      setShowForm(false);

      fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to save product");
    }
  };

  // =========================
  // DELETE PRODUCT
  // =========================

  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmed) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/products/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage("Product deleted successfully!");

      fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to delete product");
    }
  };

  // =========================
  // EDIT PRODUCT
  // =========================

  const handleEdit = (product) => {
    setEditingProduct(product);

    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock,
    });

    setShowForm(true);
  };

  // =========================
  // UPDATE ORDER STATUS
  // =========================

  const updateOrderStatus = async (orderId, status) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/orders/admin/${orderId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setMessage("Order status updated successfully!");

      fetchOrders();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to update order status",
      );
    }
  };

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      stock: "",
    });

    setEditingProduct(null);
  };
  const totalProducts = products.length;

  const totalOrders = orders.length;

  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.totalPrice || 0),
    0,
  );

  const lowStockProducts = products.filter(
    (product) => Number(product.stock) <= 5,
  ).length;
  return (
    <main className="min-h-screen bg-gray-100 py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}

        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-8">
          <div>
            <p className="text-sm text-gray-500">Admin Panel</p>

            <h1 className="text-4xl font-extrabold tracking-tight">
              Admin Dashboard
            </h1>
            <p className="text-gray-500 mt-2">
              Manage products, orders and store performance.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition">
              <p className="text-sm text-gray-500">Total Products</p>

              <h2 className="text-3xl font-bold mt-2">{totalProducts}</h2>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition">
              <p className="text-sm text-gray-500">Total Orders</p>

              <h2 className="text-3xl font-bold mt-2">{totalOrders}</h2>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition">
              <p className="text-sm text-gray-500">Total Revenue</p>

              <h2 className="text-3xl font-bold mt-2">
                ₹{totalRevenue.toLocaleString()}
              </h2>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border p-6 hover:shadow-md transition">
              <p className="text-sm text-gray-500">Low Stock</p>

              <h2
                className={`text-3xl font-bold mt-2 ${
                  lowStockProducts > 0 ? "text-red-600" : "text-green-600"
                }`}
              >
                {lowStockProducts}
              </h2>
            </div>
          </div>
          <button
            onClick={() => {
              setShowForm(!showForm);
              resetForm();
            }}
            className="bg-black text-white px-5 py-3 rounded-lg"
          >
            {showForm ? "Close Form" : "+ Add Product"}
          </button>
        </div>

        {/* MESSAGE */}

        {message && (
          <div className="bg-white border p-4 rounded-lg mb-6">{message}</div>
        )}

        {/* =========================
            PRODUCT FORM
        ========================= */}

        {showForm && (
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-6">
              {editingProduct ? "Edit Product" : "Add New Product"}
            </h2>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product Name"
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Category"
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="Price"
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                placeholder="Stock"
                required
                className="border p-3 rounded-lg"
              />

              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="Image URL"
                required
                className="border p-3 rounded-lg md:col-span-2"
              />

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Product Description"
                required
                rows="4"
                className="border p-3 rounded-lg md:col-span-2"
              />

              <button
                type="submit"
                className="bg-black text-white py-3 rounded-lg md:col-span-2 hover:bg-gray-800"
              >
                {editingProduct ? "Update Product" : "Add Product"}
              </button>
            </form>
          </div>
        )}

        {/* =========================
            PRODUCTS
        ========================= */}

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Products</h2>
          </div>

          {loading ? (
            <div className="p-6">Loading products...</div>
          ) : products.length === 0 ? (
            <div className="p-6">No products found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4">Product</th>

                    <th className="text-left p-4">Category</th>

                    <th className="text-left p-4">Price</th>

                    <th className="text-left p-4">Stock</th>

                    <th className="text-left p-4">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="border-t">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-14 h-14 object-cover rounded-lg"
                          />

                          <span className="font-medium">{product.name}</span>
                        </div>
                      </td>

                      <td className="p-4">{product.category}</td>

                      <td className="p-4 font-semibold">₹{product.price}</td>

                      <td className="p-4">{product.stock}</td>

                      <td className="p-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="border px-3 py-1 rounded-lg hover:bg-gray-100"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(product._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* =========================
            CUSTOMER ORDERS
        ========================= */}

        <div className="bg-white rounded-2xl shadow overflow-hidden mt-10">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Customer Orders</h2>
          </div>

          {ordersLoading ? (
            <div className="p-6">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="p-6 text-gray-500">No orders found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left p-4">Customer</th>

                    <th className="text-left p-4">Items</th>

                    <th className="text-left p-4">Total</th>

                    <th className="text-left p-4">Date</th>

                    <th className="text-left p-4">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order._id} className="border-t">
                      <td className="p-4">
                        <p className="font-semibold">
                          {order.user?.name || "Unknown"}
                        </p>

                        <p className="text-sm text-gray-500">
                          {order.user?.email || "No email"}
                        </p>
                      </td>

                      <td className="p-4">
                        {order.items?.length || 0} item(s)
                      </td>

                      <td className="p-4 font-bold">
                        ₹{order.totalPrice || 0}
                      </td>

                      <td className="p-4">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleDateString()
                          : "-"}
                      </td>

                      <td className="p-4">
                        <select
                          value={order.status || "Pending"}
                          onChange={(e) =>
                            updateOrderStatus(order._id, e.target.value)
                          }
                          className="border border-gray-300 rounded-lg px-3 py-2 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
                        >
                          <option value="Pending">Pending</option>

                          <option value="Processing">Processing</option>

                          <option value="Shipped">Shipped</option>

                          <option value="Delivered">Delivered</option>

                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default AdminDashboard;
