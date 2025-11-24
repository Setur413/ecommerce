// src/pages/DeraDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useCart } from "./CartContext"; // ✅ import cart hook

// Dataset (must match Deras.jsx)
const deras = [
  {
    id: 1,
    name: "Elegant Silk Dera",
    price: 3500,
    category: "Silk",
    image: "/images/silk-dera1.jpg",
    description:
      "A luxurious silk dera perfect for weddings and special occasions.",
  },
  {
    id: 2,
    name: "Royal Blue Silk Dera",
    price: 3800,
    category: "Silk",
    image: "/images/silk-dera2.jpg",
    description:
      "Bold royal blue silk dera that makes you stand out with elegance.",
  },
  {
    id: 3,
    name: "Soft Cotton Dera",
    price: 1800,
    category: "Cotton",
    image: "/images/cotton-dera1.jpg",
    description: "Lightweight cotton dera for casual everyday comfort.",
  },
  {
    id: 4,
    name: "Casual Cotton Dera",
    price: 2000,
    category: "Cotton",
    image: "/images/cotton-dera2.jpg",
    description: "Perfect for relaxed occasions with breathable cotton fabric.",
  },
  {
    id: 5,
    name: "Floral Chiffon Dera",
    price: 2800,
    category: "Chiffon",
    image: "/images/chiffon-dera1.jpg",
    description: "Beautiful floral chiffon dera with a flowy and soft feel.",
  },
  {
    id: 6,
    name: "Layered Chiffon Dera",
    price: 3000,
    category: "Chiffon",
    image: "/images/chiffon-dera2.jpg",
    description: "Modern layered chiffon dera for a stylish and chic look.",
  },
  {
    id: 7,
    name: "Lace Embroidered Dera",
    price: 4500,
    category: "Lace",
    image: "/images/lace-dera1.jpg",
    description: "Hand-embroidered lace dera designed with elegance in mind.",
  },
  {
    id: 8,
    name: "Classic Lace Dera",
    price: 4200,
    category: "Lace",
    image: "/images/lace-dera2.jpg",
    description: "Classic lace pattern with timeless beauty and style.",
  },
  {
    id: 9,
    name: "Velvet Party Dera",
    price: 5000,
    category: "Velvet",
    image: "/images/velvet-dera1.jpg",
    description: "Luxurious velvet dera ideal for evening parties.",
  },
  {
    id: 10,
    name: "Luxury Velvet Dera",
    price: 5200,
    category: "Velvet",
    image: "/images/velvet-dera2.jpg",
    description: "Rich velvet texture for that premium, luxurious touch.",
  },
  {
    id: 11,
    name: "Trendy Modern Dera",
    price: 2500,
    category: "Modern",
    image: "/images/modern-dera1.jpg",
    description: "Trendy dera design for fashion-forward occasions.",
  },
  {
    id: 12,
    name: "Fashion Student Dera",
    price: 2600,
    category: "Modern",
    image: "/images/modern-dera2.jpg",
    description: "Affordable and stylish dera popular among young women.",
  },
];

export default function DeraDetail() {
  const { id } = useParams();
  const dera = deras.find((d) => d.id === parseInt(id));
  const { addToCart } = useCart(); // ✅ access addToCart

  if (!dera) {
    return (
      <div className="p-6 text-center min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-bold">Dera not found</h2>
        <Link to="/deras" className="text-pink-600 underline mt-2">
          Back to Deras
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content */}
      <div className="flex-grow p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="flex items-center justify-center bg-gray-100 rounded-lg">
          <img
            src={dera.image}
            alt={dera.name}
            className="max-h-96 object-contain"
          />
        </div>

        {/* Details Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{dera.name}</h1>
          <p className="text-gray-600 text-lg mb-4">KSh {dera.price}</p>
          <p className="mb-6">{dera.description}</p>

          {/* ✅ Add to cart button */}
          <button
            onClick={() => addToCart(dera)}
            className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
          >
            Add to Cart
          </button>

          <div className="mt-4">
            <Link to="/deras" className="text-pink-600 underline">
              ← Back to Deras
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
