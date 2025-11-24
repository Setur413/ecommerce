// src/pages/Earrings.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

// Sample data
const earrings = [
  {
    id: 1,
    name: "Gold Hoop Earrings",
    price: 15,
    category: "Gold",
    image: "/images/gold-hoop.jpg",
  },
  {
    id: 2,
    name: "Silver Stud Earrings",
    price: 1200,
    category: "Silver",
    image: "/images/silver-stud.jpg",
  },
  {
    id: 3,
    name: "Diamond Drop Earrings",
    price: 5000,
    category: "Diamond",
    image: "/images/diamond-drop.jpg",
  },
  {
    id: 4,
    name: "Pearl Earrings",
    price: 2000,
    category: "Pearl",
    image: "/images/pearl.jpg",
  },
  {
    id: 5,
    name: "Rose Gold Huggie Earrings",
    price: 1800,
    category: "Gold",
    image: "/images/rose-gold-huggie.jpg",
  },
  {
    id: 6,
    name: "Silver Chandelier Earrings",
    price: 2500,
    category: "Silver",
    image: "/images/silver-chandelier.jpg",
  },
  {
    id: 7,
    name: "Diamond Stud Earrings",
    price: 4500,
    category: "Diamond",
    image: "/images/diamond-stud.jpg",
  },
  {
    id: 8,
    name: "Pearl Drop Earrings",
    price: 2300,
    category: "Pearl",
    image: "/images/pearl-drop.jpg",
  },

 ];

export default function Earrings() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Gold", "Silver", "Diamond", "Pearl"];

  const filteredEarrings =
    selectedCategory === "All"
      ? earrings
      : earrings.filter((earring) => earring.category === selectedCategory);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      {/* Sidebar Categories */}
      <aside className="md:col-span-1 bg-white shadow-md rounded-lg p-4">
        <h2 className="font-bold text-lg mb-4">Categories</h2>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-3 py-2 rounded-md ${
                  selectedCategory === cat
                    ? "bg-pink-600 text-white"
                    : "hover:bg-gray-100"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Product Grid */}
      <section className="md:col-span-3">
        <h2 className="text-2xl font-bold mb-4">
          {selectedCategory} Earrings
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredEarrings.map((earring) => (
            <Link
              to={`/earrings/${earring.id}`}
              key={earring.id}
              className="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <div className="w-full h-40 flex items-center justify-center bg-gray-100">
                <img
                  src={earring.image}
                  alt={earring.name}
                  className="max-h-40 object-contain"
                />
              </div>
              <div className="p-3 text-center">
                <p className="font-semibold">{earring.name}</p>
                <p className="text-gray-600">KSh {earring.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
