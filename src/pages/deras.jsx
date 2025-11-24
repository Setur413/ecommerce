// src/pages/Deras.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

// Sample Deras Data (12 products)
const deras = [
  { id: 1, name: "Elegant Silk Dera", price: 3500, category: "Silk", image: "/images/silk-dera1.jpg" },
  { id: 2, name: "Royal Blue Silk Dera", price: 3800, category: "Silk", image: "/images/silk-dera2.jpg" },
  { id: 3, name: "Soft Cotton Dera", price: 1800, category: "Cotton", image: "/images/cotton-dera1.jpg" },
  { id: 4, name: "Casual Cotton Dera", price: 2000, category: "Cotton", image: "/images/cotton-dera2.jpg" },
  { id: 5, name: "Floral Chiffon Dera", price: 2800, category: "Chiffon", image: "/images/chiffon-dera1.jpg" },
  { id: 6, name: "Layered Chiffon Dera", price: 3000, category: "Chiffon", image: "/images/chiffon-dera2.jpg" },
  { id: 7, name: "Lace Embroidered Dera", price: 4500, category: "Lace", image: "/images/lace-dera1.jpg" },
  { id: 8, name: "Classic Lace Dera", price: 4200, category: "Lace", image: "/images/lace-dera2.jpg" },
  { id: 9, name: "Velvet Party Dera", price: 5000, category: "Velvet", image: "/images/velvet-dera1.jpg" },
  { id: 10, name: "Luxury Velvet Dera", price: 5200, category: "Velvet", image: "/images/velvet-dera2.jpg" },
  { id: 11, name: "Trendy Modern Dera", price: 2500, category: "Modern", image: "/images/modern-dera1.jpg" },
  { id: 12, name: "Fashion Student Dera", price: 2600, category: "Modern", image: "/images/modern-dera2.jpg" },
];

export default function Deras() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Silk", "Cotton", "Chiffon", "Lace", "Velvet", "Modern"];

  const filteredDeras =
    selectedCategory === "All"
      ? deras
      : deras.filter((dera) => dera.category === selectedCategory);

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
        <h2 className="text-2xl font-bold mb-4">{selectedCategory} Deras</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredDeras.map((dera) => (
            <Link
              to={`/deras/${dera.id}`}
              key={dera.id}
              className="block bg-white shadow-md rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <div className="w-full h-40 flex items-center justify-center bg-gray-100">
                <img
                  src={dera.image}
                  alt={dera.name}
                  className="max-h-40 object-contain"
                />
              </div>
              <div className="p-3 text-center">
                <p className="font-semibold">{dera.name}</p>
                <p className="text-gray-600">KSh {dera.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
