import {Route, Routes ,Navigate} from "react-router-dom"
import Navbar from "../src/components/ui/Navbar"
import Footer from "../src/components/ui/Footer"
import { Toaster } from "react-hot-toast";
import { isAdmin } from "./utils/auth";

import HomePage from "./pages/main_pages/HomePage";
import CartPage from './pages/main_pages/CartPage';
import CheckoutPage from './pages/main_pages/CheckoutPage';
import OrderDetailPage from './pages/main_pages/OrderDetailPage';
import ShopPage from "./pages/main_pages/ShopPage";
import ProductDetail from "./pages/main_pages/ProductDetail";
import WishlistPage from "./pages/main_pages/WishlistPage";
import AccountPage from "./pages/main_pages/AccountPage";
import ContactUsPage from "./pages/main_pages/ContactUsPage";

import LoginPage from "./pages/sub_pages/LoginPage";
import SignUpPage from "./pages/sub_pages/SignUpPage";

import AdminDashboard from "./pages/admin/pages/AdminDashboard";
import Settings from "./pages/admin/pages/Settings";
import Product from "./pages/admin/pages/Product";
import Categories from "./pages/admin/pages/Categories";
import Promotions from "./pages/admin/pages/Promotions";
import Customer from "./pages/admin/pages/Customer";
import CustomerProfile from "./pages/admin/components/CustomerProfile";
import Orders from "./pages/admin/pages/Orders";

import Payment from "./pages/admin/pages/Payment";
import Shipping from "./pages/admin/pages/Shipping";
import OrderDetails from "./pages/admin/components/OrderDetails";

import { useLocation } from "react-router-dom";
import ProductForm from "./pages/admin/components/ProductForm";
import { useEffect } from "react";

// Admin route wrapper
function AdminRoute({ children }) {
  return isAdmin() ? children : <Navigate to="/login" replace />;
}

function App() {
  const location = useLocation();
  const hideNavFooter = location.pathname.startsWith("/admin") ||
    ["/login", "/signup"].includes(location.pathname);
  
  // Conditionally load admin.css only for admin routes

  useEffect(() => {
    if (location.pathname.startsWith("/admin")) {
      import("./admin.css");
    } else {
      // Restore main site theme variables from index.css
      const mainTheme = document.createElement('style');
      mainTheme.setAttribute('data-theme-fix', 'true');
      mainTheme.innerHTML = `
        :root {
          --background: #faf8f6;
          --foreground: #2a2620;
          --card-bg: #ffffff;
          --card-foreground: #2a2620;
          --popover: #ffffff;
          --popover-foreground: #2a2620;
          --primary: #c9a87a;
          --primary-foreground: #ffffff;
          --secondary: #e8dcc8;
          --secondary-foreground: #2a2620;
          --muted: #f0ece3;
          --muted-foreground: #8b8276;
          --accent: #d4a574;
          --accent-foreground: #ffffff;
          --destructive: #dc2626;
          --destructive-foreground: #ffffff;
          --border: #e8dcc8;
          --input: #f9f7f4;
          --ring: #c9a87a;
          --chart-1: #c9a87a;
          --chart-2: #d4a574;
          --chart-3: #e8dcc8;
          --chart-4: #f0ece3;
          --chart-5: #dcc6ae;
          --radius: 0.625rem;
          --text-muted: #8b8276;
          --accent-light: #f5ede2;
          --sidebar: oklch(0.985 0 0);
          --sidebar-foreground: oklch(0.145 0 0);
          --sidebar-primary: oklch(0.205 0 0);
          --sidebar-primary-foreground: oklch(0.985 0 0);
          --sidebar-accent: oklch(0.97 0 0);
          --sidebar-accent-foreground: oklch(0.205 0 0);
          --sidebar-border: oklch(0.922 0 0);
          --sidebar-ring: oklch(0.708 0 0);
        }
      `;
      // Remove any previous theme fix
      document.querySelectorAll('style[data-theme-fix="true"]').forEach(e => e.remove());
      document.head.appendChild(mainTheme);
    }
  }, [location.pathname]);

  return (
    <>
      <Toaster position="top-right" />
      {!hideNavFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/contact" element={<ContactUsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders/:id" element={<OrderDetailPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />

        
        <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/admin/settings" element={<AdminRoute><Settings /></AdminRoute>} />
        <Route path="/admin/products" element={<AdminRoute><Product /></AdminRoute>} />
        <Route path="/admin/products/add" element={<AdminRoute><ProductForm /></AdminRoute>} />
        <Route path="/admin/products/edit/:id" element={<AdminRoute><ProductForm /></AdminRoute>} />
        <Route path="/admin/categories" element={<AdminRoute><Categories /></AdminRoute>} />
        <Route path="/admin/promotions" element={<AdminRoute><Promotions /></AdminRoute>} />
        <Route path="/admin/customers" element={<AdminRoute><Customer /></AdminRoute>} />
        <Route path="/admin/customers/:id" element={<AdminRoute><CustomerProfile /></AdminRoute>} />
        <Route path="/admin/orders" element={<AdminRoute><Orders /></AdminRoute>} />
        <Route path="/admin/orders/:id" element={<AdminRoute><OrderDetails /></AdminRoute>} />
        <Route path="/admin/payments" element={<AdminRoute><Payment /></AdminRoute>} />
        <Route path="/admin/shipping" element={<AdminRoute><Shipping /></AdminRoute>} />
      </Routes>
      {!hideNavFooter && <Footer />}
    </>
  );
}

export default App;