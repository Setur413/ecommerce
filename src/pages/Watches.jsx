// src/pages/Watches.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

// Sample data
const watches = [
  {
    id: 1,
    name: "Gold Watch",
    price: 2500,
    category: "Gold",
    image: "/images/gold-watch.jpg",
  },
  {
    id: 2,
    name: "Silver Watch",
    price: 2200,
    category: "Silver",
    image: "/images/silver-watch.jpg",
  },
  {
    id: 3,
    name: "Smartwatch Pro",
    price: 5000,
    category: "Smart",
    image: "/images/smartwatch.jpg",
  },
  {
    id: 4,
    name: "Leather Strap Watch",
    price: 2800,
    category: "Leather",
    image: "/images/leather-watch.jpg",
  },
  {
    id: 5,
    name: "Leather Strap Watch",
    price: 2800,
    category: "Leather",
    image: "/images/leather-watch.jpg",
  },
  {
    id: 6,
    name: "Leather Strap Watch",
    price: 2800,
    category: "Leather",
    image: "/images/leather-watch.jpg",
  },
 
];

export default function Watches() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isOpen, setIsOpen] = useState(false);

  const categories = ["All", "Gold", "Silver", "Smart", "Leather"];

  const filteredWatches =
    selectedCategory === "All"
      ? watches
      : watches.filter((watch) => watch.category === selectedCategory);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
      {/* Sidebar Categories */}
      <aside className="md:col-span-1">
        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden mb-4 px-4 py-2 bg-pink-600 text-white rounded-lg"
        >
          {isOpen ? "Hide Categories" : "Show Categories"}
        </button>

        {/* Categories List */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } md:block bg-white shadow-md rounded-lg p-4`}
        >
          <h2 className="font-bold text-lg mb-4">Categories</h2>
          <ul className="space-y-2">
            {categories.map((cat) => (
              <li key={cat}>
                <button
                  onClick={() => {
                    setSelectedCategory(cat);
                    setIsOpen(false); // auto-close on mobile
                  }}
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
        </div>
      </aside>

      {/* Product Grid */}
      <section className="md:col-span-3">
        <h2 className="text-2xl font-bold mb-4">{selectedCategory} Watches</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredWatches.map((watch) => (
            <Link
              to={`/watches/${watch.id}`}
              key={watch.id}
              className="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <div className="w-full h-56 flex items-center justify-center bg-gray-100">
                <img
                  src={watch.image}
                  alt={watch.name}
                  className="max-h-48 object-contain"
                />
              </div>
              <div className="p-4 text-center">
                <p className="font-semibold text-lg">{watch.name}</p>
                <p className="text-gray-600">KSh {watch.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
