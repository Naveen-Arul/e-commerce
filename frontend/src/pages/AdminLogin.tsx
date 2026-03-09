import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Shield, Eye, EyeOff } from "lucide-react";
import logo from "@/assets/logo.png";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const result = login(email, password);
    if (result.success) {
      // Check if logged-in user is admin
      // We re-check by matching the email to the admin demo account
      if (email.toLowerCase() === "admin@stylebazaar.com") {
        navigate("/admin");
      } else {
        setError("This account does not have admin access");
      }
    } else {
      setError(result.error || "Login failed");
    }
  };

  const fillDemo = () => {
    setEmail("admin@stylebazaar.com");
    setPassword("admin123");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary/30 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src={logo} alt="StyleBazaar" className="h-10 w-10" />
            <span className="text-2xl font-bold text-primary">
              Style<span className="text-accent">Bazaar</span>
            </span>
          </Link>
        </div>

        <div className="bg-card rounded-2xl card-shadow p-8">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="h-5 w-5 text-accent" />
            <h1 className="text-xl font-bold">Admin Login</h1>
          </div>

          {/* Demo Account Box */}
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
            <p className="text-xs font-semibold text-accent mb-2">Demo Admin Account</p>
            <div className="text-sm space-y-1 text-foreground/80">
              <p>Email: <span className="font-mono font-medium">admin@stylebazaar.com</span></p>
              <p>Password: <span className="font-mono font-medium">admin123</span></p>
            </div>
            <button
              type="button"
              onClick={fillDemo}
              className="mt-3 text-xs bg-accent text-accent-foreground px-3 py-1.5 rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              Use Demo Account
            </button>
          </div>

          {error && (
            <div className="bg-destructive/10 text-destructive text-sm rounded-lg p-3 mb-4">{error}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter admin email"
                className="w-full h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full h-10 rounded-lg border border-input bg-background px-3 pr-10 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button
              type="submit"
              className="w-full h-10 bg-accent text-accent-foreground rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Login as Admin
            </button>
          </form>

          <div className="text-center mt-6">
            <Link to="/login" className="text-xs text-muted-foreground hover:text-primary transition-colors">
              ← Back to Customer Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
