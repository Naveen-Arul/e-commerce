import menTshirt1 from "@/assets/products/men-tshirt-1.jpg";
import menJeans1 from "@/assets/products/men-jeans-1.jpg";
import menHoodie1 from "@/assets/products/men-hoodie-1.jpg";
import womenDress1 from "@/assets/products/women-dress-1.jpg";
import womenTop1 from "@/assets/products/women-top-1.jpg";
import womenKurti1 from "@/assets/products/women-kurti-1.jpg";
import kidsTshirt1 from "@/assets/products/kids-tshirt-1.jpg";
import kidsOutfit1 from "@/assets/products/kids-outfit-1.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: "Men" | "Women" | "Kids";
  description: string;
  sizes: string[];
  images: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  brand: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Navy Cotton T-Shirt",
    price: 799,
    originalPrice: 1299,
    category: "Men",
    description: "Premium cotton crew-neck t-shirt in navy blue. Soft, breathable fabric perfect for everyday wear. Features a relaxed fit with reinforced stitching for durability.",
    sizes: ["S", "M", "L", "XL"],
    images: [menTshirt1],
    stock: 50,
    rating: 4.3,
    reviewCount: 128,
    brand: "StyleBazaar Essentials",
  },
  {
    id: "2",
    name: "Slim Fit Dark Denim Jeans",
    price: 1499,
    originalPrice: 2499,
    category: "Men",
    description: "Modern slim-fit dark wash denim jeans. Crafted from premium stretch denim for comfort and style. Features five-pocket design with branded hardware.",
    sizes: ["S", "M", "L", "XL"],
    images: [menJeans1],
    stock: 35,
    rating: 4.5,
    reviewCount: 89,
    brand: "DenimCraft",
  },
  {
    id: "3",
    name: "Premium Zip-Up Hoodie",
    price: 1299,
    originalPrice: 1999,
    category: "Men",
    description: "Cozy premium zip-up hoodie in heather grey. Made from soft fleece-lined cotton blend. Features kangaroo pockets and adjustable drawstring hood.",
    sizes: ["M", "L", "XL"],
    images: [menHoodie1],
    stock: 42,
    rating: 4.6,
    reviewCount: 204,
    brand: "UrbanEdge",
  },
  {
    id: "4",
    name: "Floral Summer Dress",
    price: 1899,
    originalPrice: 2999,
    category: "Women",
    description: "Elegant V-neck floral summer dress with beautiful rose print. Lightweight chiffon fabric with an elastic waistband for a flattering silhouette. Perfect for brunches and outings.",
    sizes: ["S", "M", "L"],
    images: [womenDress1],
    stock: 25,
    rating: 4.7,
    reviewCount: 156,
    brand: "Floriana",
  },
  {
    id: "5",
    name: "Off-Shoulder Burgundy Top",
    price: 999,
    originalPrice: 1599,
    category: "Women",
    description: "Stylish off-shoulder crop top in rich burgundy. Features balloon sleeves and elasticated neckline. Made from premium polyester blend fabric.",
    sizes: ["S", "M", "L", "XL"],
    images: [womenTop1],
    stock: 38,
    rating: 4.2,
    reviewCount: 72,
    brand: "ChicVibe",
  },
  {
    id: "6",
    name: "Embroidered Floral Kurti",
    price: 1599,
    originalPrice: 2499,
    category: "Women",
    description: "Beautiful hand-embroidered cotton kurti with intricate floral patterns. Perfect for festive occasions and everyday elegance. Features three-quarter sleeves and a relaxed fit.",
    sizes: ["S", "M", "L", "XL"],
    images: [womenKurti1],
    stock: 30,
    rating: 4.8,
    reviewCount: 312,
    brand: "EthnicWeaves",
  },
  {
    id: "7",
    name: "Fun Graphic Kids T-Shirt",
    price: 499,
    originalPrice: 799,
    category: "Kids",
    description: "Vibrant pink cotton t-shirt with fun graphic print. Soft and comfortable for all-day play. Machine washable and color-fast.",
    sizes: ["S", "M", "L"],
    images: [kidsTshirt1],
    stock: 60,
    rating: 4.4,
    reviewCount: 95,
    brand: "KiddoStyle",
  },
  {
    id: "8",
    name: "Classic Denim Overalls",
    price: 899,
    originalPrice: 1399,
    category: "Kids",
    description: "Adorable classic denim overalls for toddlers. Durable cotton denim with adjustable straps. Features snap closures for easy dressing.",
    sizes: ["S", "M", "L"],
    images: [kidsOutfit1],
    stock: 45,
    rating: 4.6,
    reviewCount: 67,
    brand: "TinyTrends",
  },
];

export const categories = ["Men", "Women", "Kids"] as const;
export const sizes = ["S", "M", "L", "XL"] as const;
export const brands = [...new Set(products.map((p) => p.brand))];
