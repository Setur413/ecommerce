import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Watches from "./pages/Watches";
import Deras from "./pages/deras";
import Earrings from "./pages/earrings";
import Contact from "./pages/contact";
import Footer from "./pages/footer";
import WatchDetails from "./pages/WatchDetails";
import EarringDetail from "./pages/EarringDetail";
import DeraDetail from "./pages/DeraDetail";
import Cart from "./pages/Cart";
import { CartProvider } from "./pages/CartContext";
import Checkout from "./pages/Checkout";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <CartProvider>
      <Router>
        {/* Make full height flex container */}
        <div className="flex flex-col min-h-screen">
          {/* Navigation Bar */}
          <nav className="flex justify-between items-center p-4 shadow-md bg-white">
            <div className="font-bold text-xl">Kabianga Accessories</div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-6">
              <li>
                <Link to="/" className="hover:text-pink-600">Home</Link>
              </li>
              <li>
                <Link to="/watches" className="hover:text-pink-600">Watches</Link>
              </li>
              <li>
                <Link to="/deras" className="hover:text-pink-600">Deras</Link>
              </li>
              <li>
                <Link to="/earrings" className="hover:text-pink-600">Earrings</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-pink-600">Contact / Delivery</Link>
              </li>
              <li>
                <Link to="/cart" className="text-pink-600 font-semibold">Cart</Link>
              </li>
            </ul>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-2xl focus:outline-none"
            >
              ☰
            </button>
          </nav>

          {/* Mobile Dropdown */}
          {isOpen && (
            <ul className="flex flex-col md:hidden bg-white shadow-md w-full text-center">
              <li>
                <Link to="/" className="block py-2 hover:bg-pink-100" onClick={() => setIsOpen(false)}>Home</Link>
              </li>
              <li>
                <Link to="/watches" className="block py-2 hover:bg-pink-100" onClick={() => setIsOpen(false)}>Watches</Link>
              </li>
              <li>
                <Link to="/deras" className="block py-2 hover:bg-pink-100" onClick={() => setIsOpen(false)}>Deras</Link>
              </li>
              <li>
                <Link to="/earrings" className="block py-2 hover:bg-pink-100" onClick={() => setIsOpen(false)}>Earrings</Link>
              </li>
              <li>
                <Link to="/contact" className="block py-2 hover:bg-pink-100" onClick={() => setIsOpen(false)}>Contact / Delivery</Link>
              </li>
              <li>
                <Link to="/cart" className="block py-2 hover:bg-pink-100" onClick={() => setIsOpen(false)}>Cart</Link>
              </li>
            </ul>
          )}

          {/* Page Routes */}
          <main className="flex-grow p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/watches" element={<Watches />} />
              <Route path="/deras" element={<Deras />} />
              <Route path="/earrings" element={<Earrings />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/watches/:id" element={<WatchDetails />} />
              <Route path="/earrings/:id" element={<EarringDetail />} />
              <Route path="/deras/:id" element={<DeraDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>

          {/* Sticky Footer */}
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}
