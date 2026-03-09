import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Admin from "./pages/Admin";
import CustomerLogin from "./pages/CustomerLogin";
import AdminLogin from "./pages/AdminLogin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ProtectedAdmin = () => {
  const { user, isAdmin } = useAuth();
  if (!user) return <Navigate to="/admin-login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;
  return <Admin />;
};

const ProtectedCheckout = () => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Checkout />;
};

const CustomerRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin } = useAuth();
  if (isAdmin) return <Navigate to="/admin" replace />;
  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Auth pages without layout */}
              <Route path="/login" element={<CustomerLogin />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              {/* Customer routes - admins redirected to admin panel */}
              <Route path="/" element={<Layout><CustomerRoute><Index /></CustomerRoute></Layout>} />
              <Route path="/products" element={<Layout><CustomerRoute><Products /></CustomerRoute></Layout>} />
              <Route path="/product/:id" element={<Layout><CustomerRoute><ProductDetail /></CustomerRoute></Layout>} />
              <Route path="/cart" element={<Layout><CustomerRoute><Cart /></CustomerRoute></Layout>} />
              <Route path="/checkout" element={<Layout><CustomerRoute><ProtectedCheckout /></CustomerRoute></Layout>} />
              <Route path="/order-success" element={<Layout><CustomerRoute><OrderSuccess /></CustomerRoute></Layout>} />
              {/* Admin route */}
              <Route path="/admin" element={<Layout><ProtectedAdmin /></Layout>} />
              <Route path="*" element={<Layout><NotFound /></Layout>} />
            </Routes>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
