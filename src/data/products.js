import image1 from "../assets/Óculos moldura quadrada.jpg";
import image2 from "../assets/Square Frame Eyeglasses.jpg";
import image3 from "../assets/Care Kids Eyeglasses Anti-blue Light Glasses Children Goggles Silicone Eyewear.jpg";
import image4 from "../assets/Kids Anti-blue Light Glasses.jpg";
import image5 from "../assets/Ralferty Flexible Anti-slip Round Kids Glasses For Blue Light Girl Boys Eyeglasses Black Frame Far.jpg";
import image6 from "../assets/téléchargement (2).jpg";
import image7 from "../assets/Toddler Kids Minimalist Eyeglasses.jpg";

export const PRODUCTS = {
  homme: [
    {
      id: 1,
      name: "Milano Executive",
      brand: "OptiVision Pro",
      price: 100,
      oldPrice: 200,
      image:
        "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=500&q=80",
      badge: "Bestseller",
      category: "homme",
    },
    {
      id: 2,
      name: "Urban Shield",
      brand: "OptiVision Edge",
      price: 100,
      oldPrice: 200,
      image: image1,
      badge: "Nouveau",
      category: "homme",
    },
    {
      id: 3,
      name: "Classic Diplomat",
      brand: "OptiVision Heritage",
      price: 100,
      oldPrice: 200,
      image: image2,
      badge: null,
      category: "homme",
    },
    {
      id: 4,
      name: "Sport Fusion",
      brand: "OptiVision Active",
      price: 100,
      oldPrice: 200,
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&q=80",
      badge: "Promo",
      category: "homme",
    },
  ],
  femme: [
    {
      id: 5,
      name: "Paris Élégance",
      brand: "OptiVision Luxe",
      price: 100,
      oldPrice: 200,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80",
      badge: "Édition Limitée",
      category: "femme",
    },
    {
      id: 6,
      name: "Rose Butterfly",
      brand: "OptiVision Chic",
      price: 100,
      oldPrice: 200,
      image:
        "https://images.unsplash.com/photo-1577803645773-f96470509666?w=500&q=80",
      badge: "Nouveau",
      category: "femme",
    },
    {
      id: 7,
      name: "Cat Eye Premium",
      brand: "OptiVision Mode",
      price: 100,
      oldPrice: 200,
      image:
        "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=500&q=80",
      badge: "Bestseller",
      category: "femme",
    },
    {
      id: 8,
      name: "Golden Oval",
      brand: "OptiVision Or",
      price: 100,
      oldPrice: 200,
      image:
        "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500&q=80",
      badge: "Premium",
      category: "femme",
    },
  ],
  enfants: [
    {
      id: 9,
      name: "Junior Fun",
      brand: "OptiVision Kids",
      price: 150,
      oldPrice: 250,
      image: image3,
      badge: "Flexible",
      category: "enfants",
    },
    {
      id: 10,
      name: "Sport Junior",
      brand: "OptiVision Active Kids",
      price: 150,
      oldPrice: 250,
      image: image4,
      badge: "Résistant",
      category: "enfants",
    },
    {
      id: 11,
      name: "Académie",
      brand: "OptiVision School",
      price: 150,
      oldPrice: 250,
      image: image6,
      badge: "Confort",
      category: "enfants",
    },
    {
      id: 12,
      name: "Rainbow Explorer",
      brand: "OptiVision Fun",
      price: 150,
      oldPrice: 250,
      image: image7,
      badge: "Nouveau",
      category: "enfants",
    },
  ],
};

export const LENS_OPTIONS = [
  {
    id: "antilumiere",
    name: "Anti-Lumière Bleue",
    desc: "Protection contre les écrans et la fatigue oculaire",
    price: 100,
    icon: "💙",
  },
  {
    id: "antireflet",
    name: "Anti-Reflet",
    desc: "Élimination des reflets pour une vision cristalline",
    price: 80,
    icon: "✨",
  },
  {
    id: "photochromic",
    name: "Photochromique",
    desc: "Verres qui s'adaptent automatiquement à la luminosité",
    price: 120,
    icon: "🌓",
  },
];

export const CATEGORIES = [
  { key: "homme", label: "👔 Homme" },
  { key: "femme", label: "👗 Femme" },
  { key: "enfants", label: "🧒 Enfants" },
];
