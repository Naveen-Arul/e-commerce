import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Package, ShoppingBag, Users, IndianRupee, Plus, Edit, Trash2, Eye, X } from "lucide-react";
import { products, Product } from "@/data/products";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const stats = [
  { label: "Total Products", value: products.length, icon: Package, color: "bg-primary/10 text-primary" },
  { label: "Total Orders", value: 24, icon: ShoppingBag, color: "bg-accent/10 text-accent" },
  { label: "Total Customers", value: 156, icon: Users, color: "bg-success/10 text-success" },
  { label: "Total Revenue", value: "₹1,25,400", icon: IndianRupee, color: "bg-warning/10 text-warning" },
];

type Tab = "dashboard" | "products" | "orders" | "users";

interface Order {
  id: string;
  customer: string;
  products: string;
  total: number;
  status: "Pending" | "Shipped" | "Delivered";
  date: string;
}

const mockOrders: Order[] = [
  { id: "SB001", customer: "Rahul Sharma", products: "Classic Navy T-Shirt × 2", total: 1598, status: "Pending", date: "2026-03-08" },
  { id: "SB002", customer: "Priya Singh", products: "Floral Summer Dress", total: 1899, status: "Shipped", date: "2026-03-07" },
  { id: "SB003", customer: "Amit Patel", products: "Premium Zip-Up Hoodie", total: 1299, status: "Delivered", date: "2026-03-06" },
  { id: "SB004", customer: "Sneha Reddy", products: "Embroidered Kurti", total: 1599, status: "Delivered", date: "2026-03-05" },
];

const mockUsers = [
  { id: "1", name: "Rahul Sharma", email: "rahul@example.com", orders: 3 },
  { id: "2", name: "Priya Singh", email: "priya@example.com", orders: 5 },
  { id: "3", name: "Amit Patel", email: "amit@example.com", orders: 1 },
  { id: "4", name: "Sneha Reddy", email: "sneha@example.com", orders: 7 },
];

const Admin = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [orders, setOrders] = useState(mockOrders);
  const [productList, setProductList] = useState<Product[]>(products);
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null);
  const [viewProduct, setViewProduct] = useState<Product | null>(null);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);

  const tabs: { key: Tab; label: string }[] = [
    { key: "dashboard", label: "Dashboard" },
    { key: "products", label: "Products" },
    { key: "orders", label: "Orders" },
    { key: "users", label: "Users" },
  ];

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const statusColor = (s: string) => {
    if (s === "Delivered") return "bg-success/10 text-success";
    if (s === "Shipped") return "bg-primary/10 text-primary";
    return "bg-warning/10 text-warning";
  };

  // Product CRUD handlers
  const handleViewProduct = (product: Product) => {
    setViewProduct(product);
  };

  const handleEditProduct = (product: Product) => {
    setEditProduct(product);
  };

  const handleSaveEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editProduct) return;
    
    const formData = new FormData(e.currentTarget);
    const updatedProduct: Product = {
      ...editProduct,
      name: formData.get("name") as string,
      price: Number(formData.get("price")),
      stock: Number(formData.get("stock")),
      description: formData.get("description") as string,
    };

    setProductList((prev) => prev.map((p) => (p.id === editProduct.id ? updatedProduct : p)));
    setEditProduct(null);
    toast.success("Product updated successfully!");
  };

  const handleDeleteProduct = (productId: string) => {
    setProductList((prev) => prev.filter((p) => p.id !== productId));
    setDeleteProductId(null);
    toast.success("Product deleted successfully!");
  };

  const handleAddProduct = () => {
    setShowAddDialog(true);
  };

  const handleSaveNewProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: formData.get("name") as string,
      price: Number(formData.get("price")),
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      images: [formData.get("image") as string || "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400"],
      sizes: ["S", "M", "L", "XL"],
      colors: ["Black", "White", "Blue"],
      brand: formData.get("brand") as string || "Generic",
      stock: Number(formData.get("stock")),
      rating: 4.0,
      reviews: 0,
    };

    setProductList((prev) => [newProduct, ...prev]);
    setShowAddDialog(false);
    toast.success("Product added successfully!");
  };

  const stats = [
    { label: "Total Products", value: productList.length, icon: Package, color: "bg-primary/10 text-primary" },
    { label: "Total Orders", value: orders.length, icon: ShoppingBag, color: "bg-accent/10 text-accent" },
    { label: "Total Customers", value: mockUsers.length, icon: Users, color: "bg-success/10 text-success" },
    { label: "Total Revenue", value: "₹1,25,400", icon: IndianRupee, color: "bg-warning/10 text-warning" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">Admin Dashboard</h1>
      <p className="text-muted-foreground text-sm mb-6">Manage your store products, orders and customers.</p>

      {/* Tabs */}
      <div className="flex gap-1 bg-secondary rounded-lg p-1 mb-8 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
              activeTab === tab.key ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dashboard */}
      {activeTab === "dashboard" && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl p-5 card-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color} mb-3`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Products */}
      {activeTab === "products" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">All Products</h2>
            <button 
              onClick={handleAddProduct}
              className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Plus className="h-4 w-4" /> Add Product
            </button>
          </div>
          <div className="bg-card rounded-xl card-shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary">
                  <tr>
                    <th className="text-left px-4 py-3 font-semibold">Product</th>
                    <th className="text-left px-4 py-3 font-semibold">Category</th>
                    <th className="text-left px-4 py-3 font-semibold">Price</th>
                    <th className="text-left px-4 py-3 font-semibold">Stock</th>
                    <th className="text-left px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {productList.map((p) => (
                    <tr key={p.id} className="border-t hover:bg-secondary/50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded object-cover" />
                          <span className="font-medium line-clamp-1">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">{p.category}</td>
                      <td className="px-4 py-3 font-semibold">₹{p.price.toLocaleString("en-IN")}</td>
                      <td className="px-4 py-3">{p.stock}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button 
                            onClick={() => handleViewProduct(p)}
                            className="p-1.5 hover:bg-secondary rounded"
                            title="View Product"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleEditProduct(p)}
                            className="p-1.5 hover:bg-secondary rounded"
                            title="Edit Product"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => setDeleteProductId(p.id)}
                            className="p-1.5 hover:bg-destructive/10 rounded text-destructive"
                            title="Delete Product"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Orders */}
      {activeTab === "orders" && (
        <div className="bg-card rounded-xl card-shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Order ID</th>
                  <th className="text-left px-4 py-3 font-semibold">Customer</th>
                  <th className="text-left px-4 py-3 font-semibold">Products</th>
                  <th className="text-left px-4 py-3 font-semibold">Total</th>
                  <th className="text-left px-4 py-3 font-semibold">Status</th>
                  <th className="text-left px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t">
                    <td className="px-4 py-3 font-medium">#{order.id}</td>
                    <td className="px-4 py-3">{order.customer}</td>
                    <td className="px-4 py-3 text-muted-foreground">{order.products}</td>
                    <td className="px-4 py-3 font-semibold">₹{order.total.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as Order["status"])}
                        className="text-xs border rounded px-2 py-1 bg-background"
                      >
                        <option>Pending</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users */}
      {activeTab === "users" && (
        <div className="bg-card rounded-xl card-shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-secondary">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Name</th>
                  <th className="text-left px-4 py-3 font-semibold">Email</th>
                  <th className="text-left px-4 py-3 font-semibold">Orders</th>
                </tr>
              </thead>
              <tbody>
                {mockUsers.map((user) => (
                  <tr key={user.id} className="border-t">
                    <td className="px-4 py-3 font-medium">{user.name}</td>
                    <td className="px-4 py-3 text-muted-foreground">{user.email}</td>
                    <td className="px-4 py-3">{user.orders}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Product Confirmation Dialog */}
      <AlertDialog open={deleteProductId !== null} onOpenChange={() => setDeleteProductId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product from the store.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteProductId && handleDeleteProduct(deleteProductId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Edit Product Dialog */}
      <Dialog open={editProduct !== null} onOpenChange={() => setEditProduct(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          {editProduct && (
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Product Name</label>
                <input
                  type="text"
                  name="name"
                  defaultValue={editProduct.name}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    defaultValue={editProduct.price}
                    required
                    min="0"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Stock</label>
                  <input
                    type="number"
                    name="stock"
                    defaultValue={editProduct.stock}
                    required
                    min="0"
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <input
                  type="text"
                  name="category"
                  defaultValue={editProduct.category}
                  disabled
                  className="w-full px-3 py-2 border rounded-lg bg-secondary cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  name="description"
                  defaultValue={editProduct.description}
                  rows={4}
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Product Image</label>
                <img 
                  src={editProduct.images[0]} 
                  alt={editProduct.name} 
                  className="w-32 h-32 object-cover rounded-lg border"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setEditProduct(null)}
                  className="flex-1 px-4 py-2 border rounded-lg hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* View Product Dialog */}
      <Dialog open={viewProduct !== null} onOpenChange={() => setViewProduct(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Product Details</DialogTitle>
          </DialogHeader>
          {viewProduct && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src={viewProduct.images[0]} 
                  alt={viewProduct.name} 
                  className="w-full h-64 object-cover rounded-lg border"
                />
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-muted-foreground">Product Name</label>
                    <p className="font-semibold text-lg">{viewProduct.name}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Category</label>
                    <p className="font-medium">{viewProduct.category}</p>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Brand</label>
                    <p className="font-medium">{viewProduct.brand}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-muted-foreground">Price</label>
                      <p className="font-bold text-xl text-primary">₹{viewProduct.price.toLocaleString("en-IN")}</p>
                    </div>
                    <div>
                      <label className="text-sm text-muted-foreground">Stock</label>
                      <p className="font-semibold text-lg">{viewProduct.stock}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground">Rating</label>
                    <p className="font-medium">⭐ {viewProduct.rating} ({viewProduct.reviews} reviews)</p>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm text-muted-foreground">Description</label>
                <p className="mt-1 text-sm leading-relaxed">{viewProduct.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-muted-foreground">Available Sizes</label>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {viewProduct.sizes.map((size) => (
                      <span key={size} className="px-3 py-1 bg-secondary rounded-md text-sm font-medium">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm text-muted-foreground">Available Colors</label>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {viewProduct.colors.map((color) => (
                      <span key={color} className="px-3 py-1 bg-secondary rounded-md text-sm font-medium">
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setViewProduct(null)}
                className="w-full mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
              >
                Close
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Product Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSaveNewProduct} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Product Name *</label>
              <input
                type="text"
                name="name"
                required
                placeholder="e.g., Cotton T-Shirt"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Category *</label>
                <select
                  name="category"
                  required
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">Select category</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Kids">Kids</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Brand</label>
                <input
                  type="text"
                  name="brand"
                  placeholder="e.g., Nike, Adidas"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  required
                  min="0"
                  placeholder="999"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Stock *</label>
                <input
                  type="number"
                  name="stock"
                  required
                  min="0"
                  placeholder="50"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Image URL</label>
              <input
                type="url"
                name="image"
                placeholder="https://example.com/image.jpg"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <p className="text-xs text-muted-foreground mt-1">Leave empty for default image</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description *</label>
              <textarea
                name="description"
                required
                rows={4}
                placeholder="Enter product description..."
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowAddDialog(false)}
                className="flex-1 px-4 py-2 border rounded-lg hover:bg-secondary transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
              >
                Add Product
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Admin;
