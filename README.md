# 🛒 ShopEase – Full Stack E-Commerce Platform

ShopEase is a full-stack e-commerce web application built with **React.js, Node.js, Express.js, and MongoDB**. It includes authentication, product management, shopping cart, checkout, COD, Razorpay payments, and an admin dashboard for managing products and customer orders.

## 🚀 Live Demo

**Frontend:**
https://ecommerce-platform-rho-one.vercel.app

**Backend:**
https://shopease-backend-lgdh.onrender.com

## ✨ Features

### 👤 User Features

* User registration and login
* JWT-based authentication
* Browse products
* Product details
* Add/remove products from cart
* Update cart quantities
* Checkout with shipping information
* Cash on Delivery
* Razorpay online payment
* Payment verification
* View personal orders

### 🔐 Admin Features

* Admin authentication
* Admin dashboard
* Add products
* Edit products
* Delete products
* View customer orders
* Update order status
* View customer information

### 💳 Payment

* Razorpay integration
* Razorpay order creation
* Payment verification
* Cash on Delivery support
* Payment status tracking

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Tailwind CSS
* Axios
* Vite

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* Razorpay API

### Deployment

* Frontend: Vercel
* Backend: Render
* Database: MongoDB Atlas

## 📁 Project Structure

```text
ecommerce-platform/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🔑 Environment Variables

### Backend

Create:

```text
backend/.env
```

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### Frontend

Create:

```text
frontend/.env
```

```env
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

> Never commit `.env` files or Razorpay secret keys to GitHub.

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/dimripriyanshu12/ecommerce-platform.git
cd ecommerce-platform
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

Start backend:

```bash
npm start
```

### 3. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

Start frontend:

```bash
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```

## 🔐 Authentication

ShopEase uses:

* JWT for authentication
* bcryptjs for password hashing
* Protected routes for authenticated users
* Admin middleware for admin-only operations

## 📦 Order Flow

```text
Product
   ↓
Add to Cart
   ↓
Checkout
   ↓
Shipping Information
   ↓
COD / Razorpay
   ↓
Payment Verification
   ↓
Order Created
   ↓
My Orders
   ↓
Admin Order Management
```

## 👨‍💻 Author

**Priyanshu Dimri**

B.Tech Computer Science

GitHub:
https://github.com/dimripriyanshu12

## 📌 Project Highlights

* Full-stack MERN-style architecture
* REST API development
* JWT authentication and authorization
* Role-based admin access
* MongoDB database integration
* Payment gateway integration
* Responsive React UI
* Production deployment
* Admin order management

---

⭐ If you find this project useful, consider giving the repository a star!
