// src/pages/EarringDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useCart } from "./CartContext"; // ✅ import cart hook

// Reuse the same earring data
const earrings = [
  {
    id: 1,
    name: "Gold Hoop Earrings",
    price: 15,
    category: "Gold",
    image: "/images/gold-hoop.jpg",
    description:
      "Elegant gold hoop earrings that add a classic touch to any outfit. Perfect for everyday wear or special occasions.",
  },
  {
    id: 2,
    name: "Silver Stud Earrings",
    price: 1200,
    category: "Silver",
    image: "/images/silver-stud.jpg",
    description:
      "Simple and stylish silver studs, versatile enough to match with any attire.",
  },
  {
    id: 3,
    name: "Diamond Drop Earrings",
    price: 5000,
    category: "Diamond",
    image: "/images/diamond-drop.jpg",
    description:
      "Luxurious diamond drop earrings that shimmer with elegance, designed to make a statement.",
  },
  {
    id: 4,
    name: "Pearl Earrings",
    price: 2000,
    category: "Pearl",
    image: "/images/pearl.jpg",
    description:
      "Classic pearl earrings that bring timeless beauty to your jewelry collection.",
  },
  {
    id: 5,
    name: "Rose Gold Huggie Earrings",
    price: 1800,
    category: "Gold",
    image: "/images/rose-gold-huggie.jpg",
    description: "Trendy rose gold huggies with a chic and modern appeal.",
  },
  {
    id: 6,
    name: "Silver Chandelier Earrings",
    price: 2500,
    category: "Silver",
    image: "/images/silver-chandelier.jpg",
    description:
      "Elegant chandelier earrings in silver, perfect for parties and events.",
  },
  {
    id: 7,
    name: "Diamond Stud Earrings",
    price: 4500,
    category: "Diamond",
    image: "/images/diamond-stud.jpg",
    description:
      "Classic diamond studs that are must-haves in every jewelry box.",
  },
  {
    id: 8,
    name: "Pearl Drop Earrings",
    price: 2300,
    category: "Pearl",
    image: "/images/pearl-drop.jpg",
    description: "Delicate pearl drops, ideal for weddings or elegant evenings.",
  },
  {
    id: 9,
    name: "Bohemian Tassel Earrings",
    price: 1000,
    category: "Fashion",
    image: "/images/tassel.jpg",
    description:
      "Fun and colorful bohemian tassel earrings for a casual, free-spirited look.",
  },
  {
    id: 10,
    name: "Gold Ear Cuff",
    price: 1600,
    category: "Gold",
    image: "/images/gold-earcuff.jpg",
    description:
      "Trendy gold ear cuff to add some flair without the need for piercings.",
  },
  {
    id: 11,
    name: "Silver Threader Earrings",
    price: 1400,
    category: "Silver",
    image: "/images/silver-threader.jpg",
    description:
      "Minimalist silver threader earrings with a sleek, modern look.",
  },
  {
    id: 12,
    name: "Gemstone Cluster Earrings",
    price: 3000,
    category: "Gemstone",
    image: "/images/gemstone-cluster.jpg",
    description:
      "Vibrant gemstone clusters that add a pop of color to your style.",
  },
];

export default function EarringDetail() {
  const { id } = useParams();
  const earring = earrings.find((e) => e.id === parseInt(id));
  const { addToCart } = useCart(); // ✅ access addToCart from context

  if (!earring) {
    return <p className="p-6 text-center">Earring not found.</p>;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <div className="flex items-center justify-center bg-gray-100 rounded-lg p-6">
            <img
              src={earring.image}
              alt={earring.name}
              className="max-h-96 object-contain"
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{earring.name}</h1>
            <p className="text-gray-700 mb-4 leading-relaxed">
              {earring.description}
            </p>
            <p className="text-xl font-semibold text-pink-600 mb-6">
              KSh {earring.price}
            </p>
            <button
              onClick={() => addToCart(earring)} // ✅ add item to cart
              className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-700 transition"
            >
              Add to Cart
            </button>
            <div className="mt-6">
              <Link to="/earrings" className="text-pink-600 hover:underline">
                ← Back to Earrings
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
