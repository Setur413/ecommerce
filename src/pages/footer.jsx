export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Info */}
        <div>
          <h2 className="text-lg font-bold">Kabianga Accessories</h2>
          <p className="text-sm text-gray-400 mt-2">
            Stylish & Affordable Watches, Deras, Necklaces & Earrings for
            University of Kabianga, Kapsoit KMTC, Belgut TTI & Kapkatet UoK Campus.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-md font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li><a href="/" className="hover:text-pink-400">Home</a></li>
            <li><a href="/watches" className="hover:text-pink-400">Watches</a></li>
            <li><a href="/deras" className="hover:text-pink-400">Deras</a></li>
            <li><a href="/necklaces" className="hover:text-pink-400">Necklaces</a></li>
            <li><a href="/earrings" className="hover:text-pink-400">Earrings</a></li>
            <li><a href="/contact" className="hover:text-pink-400">Contact / Delivery</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-md font-semibold mb-3">Contact Us</h3>
          <p className="text-gray-300 text-sm"> +254 724 492 630</p>
          <p className="text-gray-300 text-sm"> Kabianga, Kericho, Kenya</p>
          <a
            href="https://wa.me/254724492630"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 px-4 py-2 bg-pink-500 rounded-md hover:bg-pink-600"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="text-center text-gray-400 text-sm mt-6 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Kabianga Accessories. All rights reserved.
      </div>
    </footer>
  );
}
