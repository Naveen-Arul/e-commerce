import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Search, Menu, X, User, LogOut, Shield } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const { totalItems } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop", path: "/products" },
    { label: "Men", path: "/products?category=Men" },
    { label: "Women", path: "/products?category=Women" },
    { label: "Kids", path: "/products?category=Kids" },
  ];

  // Admin links
  const adminNavLinks = [
    { label: "Dashboard", path: "/admin" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Use different nav links based on user role
  const currentNavLinks = isAdmin ? adminNavLinks : navLinks;

  return (
    <nav className="sticky top-0 z-50 bg-card border-b shadow-sm">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="StyleBazaar" className="h-9 w-9" />
          <span className="text-xl font-bold text-primary hidden sm:block">
            Style<span className="text-accent">Bazaar</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {currentNavLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.path ? "text-primary" : "text-foreground/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Search - Only show for customers */}
        {!isAdmin && (
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-secondary rounded-lg px-3 py-1.5 gap-2 w-72">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for clothing..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm outline-none w-full placeholder:text-muted-foreground"
            />
          </form>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              {isAdmin && (
                <span className="hidden sm:block text-xs bg-accent/10 text-accent px-2 py-1 rounded-md font-medium">
                  Admin Mode
                </span>
              )}
              <span className="hidden sm:block text-xs text-muted-foreground truncate max-w-[100px]">
                {user.name}
              </span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive transition-colors p-2"
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                <User className="h-4 w-4" />
                <span>Login</span>
              </Link>
              <Link to="/admin-login" className="hidden sm:flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors">
                <Shield className="h-4 w-4" />
                <span>Admin</span>
              </Link>
            </>
          )}
          {!isAdmin && (
            <Link to="/cart" className="relative p-2 hover:bg-secondary rounded-lg transition-colors">
              <ShoppingCart className="h-5 w-5 text-foreground" />
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-accent-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          )}
          <button
            className="md:hidden p-2 hover:bg-secondary rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t bg-card animate-slide-in">
          {!isAdmin && (
            <form onSubmit={handleSearch} className="flex items-center bg-secondary mx-4 mt-3 rounded-lg px-3 py-2 gap-2">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm outline-none w-full"
              />
            </form>
          )}
          <div className="flex flex-col p-4 gap-2">
            {currentNavLinks.map((link) => (
              <Link
                key={link.label}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-lg text-sm font-medium hover:bg-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <>
                {isAdmin && (
                  <div className="py-2 px-3 text-xs bg-accent/10 text-accent rounded-md font-medium">
                    Admin Mode
                  </div>
                )}
                <button
                  onClick={() => { handleLogout(); setMobileOpen(false); }}
                  className="py-2 px-3 rounded-lg text-sm font-medium hover:bg-secondary transition-colors text-left text-destructive"
                >
                  Logout ({user.name})
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                  Customer Login
                </Link>
                <Link to="/admin-login" onClick={() => setMobileOpen(false)} className="py-2 px-3 rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                  Admin Login
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
