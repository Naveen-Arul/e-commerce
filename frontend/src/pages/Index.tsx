import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import heroBanner from "@/assets/hero-banner.jpg";
import categoryMen from "@/assets/category-men.jpg";
import categoryWomen from "@/assets/category-women.jpg";
import categoryKids from "@/assets/category-kids.jpg";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Index = () => {
  const featured = products.slice(0, 8);

  const categories = [
    { name: "Men's Wear", image: categoryMen, link: "/products?category=Men" },
    { name: "Women's Wear", image: categoryWomen, link: "/products?category=Women" },
    { name: "Kids Wear", image: categoryKids, link: "/products?category=Kids" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img src={heroBanner} alt="Fashion Sale" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-lg animate-fade-in">
            <span className="inline-block bg-accent text-accent-foreground text-sm font-bold px-3 py-1 rounded mb-4">
              NEW ARRIVALS
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-background leading-tight">
              Trending Fashion for Everyone
            </h1>
            <p className="mt-3 text-background/80 text-lg">
              Explore the latest collection at unbeatable prices. Starting at just ₹499.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 mt-6 hero-gradient text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.link}
              className="relative group rounded-xl overflow-hidden aspect-[4/3] card-shadow hover:card-shadow-hover transition-all"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h3 className="text-xl font-bold text-background">{cat.name}</h3>
                <span className="text-sm text-background/80 flex items-center gap-1">
                  Explore <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Products</h2>
          <Link to="/products" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="hero-gradient py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary-foreground">Mega Fashion Sale</h2>
          <p className="text-primary-foreground/80 mt-2 text-lg">Up to 60% off on all categories. Limited time offer!</p>
          <Link
            to="/products"
            className="inline-block mt-4 bg-background text-foreground px-6 py-3 rounded-lg font-semibold hover:bg-background/90 transition-colors"
          >
            Shop the Sale
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
