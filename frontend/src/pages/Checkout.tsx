import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", pincode: "" });

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold">No items to checkout</h2>
        <Link to="/products" className="text-primary hover:underline mt-2 inline-block">Browse Products</Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
      toast.error("Please fill all fields");
      return;
    }
    clearCart();
    navigate("/order-success");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-4">
          <div className="bg-card rounded-xl p-6 card-shadow space-y-4">
            <h3 className="font-bold text-lg">Delivery Details</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Address</label>
              <textarea
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-primary/30 min-h-[80px]"
                placeholder="House/Flat No., Street, Area"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">City</label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="City"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Pincode</label>
                <input
                  type="text"
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2.5 text-sm bg-background outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="6-digit pincode"
                />
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 card-shadow">
            <h3 className="font-bold text-lg mb-3">Payment Method</h3>
            <div className="flex items-center gap-3 border rounded-lg px-4 py-3 bg-secondary">
              <div className="w-4 h-4 rounded-full border-4 border-primary" />
              <span className="text-sm font-medium">Cash on Delivery (COD)</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full hero-gradient text-primary-foreground py-3.5 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            Place Order • ₹{totalPrice.toLocaleString("en-IN")}
          </button>
        </form>

        {/* Order Summary */}
        <div className="bg-card rounded-xl p-6 card-shadow h-fit">
          <h3 className="font-bold text-lg mb-4">Order Summary</h3>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={`${item.product.id}-${item.size}`} className="flex gap-3 text-sm">
                <img src={item.product.images[0]} alt="" className="w-12 h-12 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="line-clamp-1 font-medium">{item.product.name}</p>
                  <p className="text-muted-foreground text-xs">Size: {item.size} × {item.quantity}</p>
                </div>
                <span className="font-semibold shrink-0">
                  ₹{(item.product.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
          <div className="border-t mt-4 pt-4 flex justify-between font-bold">
            <span>Total</span>
            <span>₹{totalPrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
