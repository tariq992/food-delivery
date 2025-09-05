// src/App.jsx
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import DishesPage from "./pages/DishesPage";
import ProductDetail from "./components/ProductDetail";
import FavoritesPage from "./pages/FavoritesPage";
import CartPage from "./pages/CartPage";
import OrderPage from "./pages/OrderPage";
import ContactPage from "./pages/ContactPage";

import AdminDashboard from "./admin/AdminDashboard";
import AdminProducts from "./admin/AdminProducts";
import ProtectedAdminRoute from "./routes/ProtectedAdminRoute";

import { ToastContainer } from "react-toastify";
import ScrollToTopButton from "./components/ScrollToTopButton";

function App() {
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminPage && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dishes" element={<DishesPage />} />
        <Route path="/dishes/:id" element={<ProductDetail />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/orders" element={<OrderPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Route */}
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/admin/products"
          element={
            <ProtectedAdminRoute>
              <AdminProducts />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
      {!isAdminPage && <Footer />}
      <ToastContainer />
      <ScrollToTopButton />
    </>
  );
}

export default App;
