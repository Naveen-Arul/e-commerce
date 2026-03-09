import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products, categories, sizes, brands } from "@/data/products";

const priceRanges = [
  { label: "Under ₹500", min: 0, max: 500 },
  { label: "₹500 - ₹1000", min: 500, max: 1000 },
  { label: "₹1000 - ₹2000", min: 1000, max: 2000 },
  { label: "Above ₹2000", min: 2000, max: Infinity },
];

const Products = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialSearch = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedPriceRange, setSelectedPriceRange] = useState(-1);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (selectedCategory && p.category !== selectedCategory) return false;
      if (selectedSize && !p.sizes.includes(selectedSize)) return false;
      if (selectedBrand && p.brand !== selectedBrand) return false;
      if (selectedPriceRange >= 0) {
        const range = priceRanges[selectedPriceRange];
        if (p.price < range.min || p.price > range.max) return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedSize, selectedBrand, selectedPriceRange, searchQuery]);

  const clearFilters = () => {
    setSelectedCategory("");
    setSelectedSize("");
    setSelectedBrand("");
    setSelectedPriceRange(-1);
    setSearchQuery("");
  };

  const hasFilters = selectedCategory || selectedSize || selectedBrand || selectedPriceRange >= 0 || searchQuery;

  const FilterPanel = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="text-sm font-semibold mb-2 block">Search</label>
        <input
          type="text"
          placeholder="Search garments..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full border rounded-md px-3 py-2 text-sm bg-background outline-none focus:ring-2 focus:ring-primary/30"
        />
      </div>

      {/* Category */}
      <div>
        <label className="text-sm font-semibold mb-2 block">Category</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(selectedCategory === cat ? "" : cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-foreground hover:border-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <label className="text-sm font-semibold mb-2 block">Price Range</label>
        <div className="space-y-1">
          {priceRanges.map((range, i) => (
            <button
              key={i}
              onClick={() => setSelectedPriceRange(selectedPriceRange === i ? -1 : i)}
              className={`block w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${
                selectedPriceRange === i ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <label className="text-sm font-semibold mb-2 block">Size</label>
        <div className="flex gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
              className={`w-10 h-10 text-xs font-medium rounded-md border transition-colors ${
                selectedSize === size
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background hover:border-primary"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div>
        <label className="text-sm font-semibold mb-2 block">Brand</label>
        <div className="space-y-1">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(selectedBrand === brand ? "" : brand)}
              className={`block w-full text-left px-3 py-1.5 text-sm rounded-md transition-colors ${
                selectedBrand === brand ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {hasFilters && (
        <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-destructive hover:underline">
          <X className="h-3 w-3" /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">All Products</h1>
          <p className="text-sm text-muted-foreground">{filtered.length} items found</p>
        </div>
        <button
          className="lg:hidden flex items-center gap-2 bg-secondary px-4 py-2 rounded-lg text-sm font-medium"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter className="h-4 w-4" /> Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-20 bg-card p-5 rounded-xl card-shadow">
            <h3 className="font-bold mb-4">Filters</h3>
            <FilterPanel />
          </div>
        </aside>

        {/* Mobile Filters */}
        {showFilters && (
          <div className="fixed inset-0 z-50 bg-foreground/50 lg:hidden" onClick={() => setShowFilters(false)}>
            <div className="absolute right-0 top-0 h-full w-80 bg-card p-6 overflow-y-auto animate-slide-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Filters</h3>
                <button onClick={() => setShowFilters(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        {/* Grid */}
        <div className="flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
              <button onClick={clearFilters} className="mt-3 text-primary font-medium hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
