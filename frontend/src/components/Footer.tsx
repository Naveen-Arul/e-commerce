import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background/80 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="StyleBazaar" className="h-8 w-8" />
              <span className="text-lg font-bold text-background">
                Style<span className="text-accent">Bazaar</span>
              </span>
            </div>
            <p className="text-sm text-background/60">
              Your one-stop destination for trendy and affordable fashion. Quality garments for Men, Women & Kids.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Shop</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/products?category=Men" className="hover:text-accent transition-colors">Men's Wear</Link>
              <Link to="/products?category=Women" className="hover:text-accent transition-colors">Women's Wear</Link>
              <Link to="/products?category=Kids" className="hover:text-accent transition-colors">Kids Wear</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Help</h4>
            <div className="flex flex-col gap-2 text-sm">
              <span className="cursor-pointer hover:text-accent transition-colors">Track Order</span>
              <span className="cursor-pointer hover:text-accent transition-colors">Returns & Exchange</span>
              <span className="cursor-pointer hover:text-accent transition-colors">Contact Us</span>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3">Company</h4>
            <div className="flex flex-col gap-2 text-sm">
              <span className="cursor-pointer hover:text-accent transition-colors">About Us</span>
              <span className="cursor-pointer hover:text-accent transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-accent transition-colors">Terms & Conditions</span>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 mt-8 pt-6 text-center text-sm text-background/40">
          © 2026 StyleBazaar. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
