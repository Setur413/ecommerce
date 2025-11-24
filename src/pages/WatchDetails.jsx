// src/pages/WatchDetails.jsx
import { useParams, Link } from "react-router-dom";
import { useCart } from "./CartContext"; // ✅ import cart hook

// Extended product data (should match Watches.jsx)
const watches = [
  {
    id: 1,
    name: "Gold Watch",
    price: 2500,
    category: "Gold",
    image: "/images/gold-watch.jpg",
    description:
      "A premium gold-plated watch crafted with precision. Perfect for formal occasions and those who value elegance and timeless design.",
  },
  {
    id: 2,
    name: "Silver Watch",
    price: 2200,
    category: "Silver",
    image: "/images/silver-watch.jpg",
    description:
      "Classic silver wristwatch with a sleek finish. Its versatile design makes it suitable for both professional and casual looks.",
  },
  {
    id: 3,
    name: "Smartwatch Pro",
    price: 5000,
    category: "Smart",
    image: "/images/smartwatch.jpg",
    description:
      "Smartwatch Pro features advanced health tracking, instant notifications, fitness monitoring, and long-lasting battery life for everyday use.",
  },
  {
    id: 4,
    name: "Leather Strap Watch",
    price: 2800,
    category: "Leather",
    image: "/images/leather-watch.jpg",
    description:
      "An elegant leather strap watch offering maximum comfort. Its classic style makes it a timeless piece for everyday wear.",
  },
  {
    id: 5,
    name: "Black Leather Strap Watch",
    price: 2800,
    category: "Leather",
    image: "/images/leather-watch.jpg",
    description:
      "Sleek black leather strap watch with minimalistic dial design. Ideal for a refined and professional look.",
  },
  {
    id: 6,
    name: "Brown Leather Strap Watch",
    price: 2800,
    category: "Leather",
    image: "/images/leather-watch.jpg",
    description:
      "Stylish brown leather strap watch designed for comfort and durability. A versatile piece for daily wear.",
  },
];

export default function WatchDetails() {
  const { id } = useParams();
  const watch = watches.find((w) => w.id === parseInt(id));
  const { addToCart } = useCart(); // ✅ access addToCart from context

  if (!watch) {
    return (
      <div className="p-6 text-center min-h-screen flex flex-col justify-center">
        <h2 className="text-2xl font-bold">Watch not found</h2>
        <Link to="/watches" className="text-pink-600 underline mt-2">
          Back to Watches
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
            src={watch.image}
            alt={watch.name}
            className="max-h-96 object-contain"
          />
        </div>

        {/* Details Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{watch.name}</h1>
          <p className="text-gray-600 text-lg mb-4">KSh {watch.price}</p>
          <p className="mb-6">{watch.description}</p>

          <button
            onClick={() => addToCart(watch)} // ✅ add to cart
            className="px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
          >
            Add to Cart
          </button>

          <div className="mt-4">
            <Link to="/watches" className="text-pink-600 underline">
              ← Back to Watches
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
