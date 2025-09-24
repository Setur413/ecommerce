import heroImg from "../assets/hero.jpg";

export default function Home() {
  return (
    <div className="px-6 py-10 space-y-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Placeholder for Image */}
        <div className="w-full h-64 md:h-96">
    <img 
      src={heroImg} 
      alt="Stylish accessories" 
      className="w-full h-full object-cover rounded-lg"
    />
  </div>

        {/* Hero Text */}
        <div>
          <h1 className="text-3xl font-bold mb-4">
            Stylish & Affordable Accessories for Students in Kabianga
          </h1>
          <p className="text-gray-600 mb-4">
            Watches, Deras, Necklaces & Earrings delivered to University of
            Kabianga, Kapsoit KMTC, Belgut TTI & Kapkatet UoK Campus
          </p>

          <ul className="space-y-2 text-gray-700 mb-6">
            <li>✔ Free delivery inside campus</li>
            <li>✔ Student-friendly prices</li>
            <li>✔ Trendy designs every semester</li>
          </ul>

          <div className="flex flex-wrap gap-4">
            <button className="px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700">
              Shop Now
            </button>
            <button className="px-6 py-2 border border-gray-800 rounded-md hover:bg-gray-100">
              Order on WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Popular Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {/* Product 1 */}
          <div className="text-center">
        <div className="w-full h-60 md:h-80">
  <img 
    src="/images/golden.jpg" 
    alt="Wewe"
    className="w-full h-full object-cover rounded-lg shadow-md"
  />
</div>

            <p className="font-semibold">Gold Watch</p>
            <p className="text-gray-600">KSh 2500</p>
          </div>
          {/* Product 2 */}
          <div className="text-center">
            <div className="w-full h-60 md:h-80">
                <img src="/images/silk.jpg" alt="wewe" 
                className="w-full h-full object-cover rounded-lg shadow-md" />
            </div>
            <p className="font-semibold">Silk Dera</p>
            <p className="text-gray-600">KSh 2000</p>
          </div>
          {/* Product 3 */}
          <div className="text-center">
            <div className="w-full h-60 md:h-80">
                <img src="/images/pearl.webp" alt="wewe" 
                className="w-full h-full object-cover rounded-lg shadow-md" />
            </div>
            <p className="font-semibold">Pearl Necklace</p>
            <p className="text-gray-600">KSh 1500</p>
          </div>
          {/* Product 4 */}
          <div className="text-center">
            <div className="w-full h-60 md:h-80">
                <img src="/images/silver.jpg" alt="wewe" 
                className="w-full h-full object-cover rounded-lg shadow-md " />
            </div>
            <p className="font-semibold">Silver Earrings</p>
            <p className="text-gray-600">KSh 800</p>
          </div>
        </div>
      </section>

      {/* Request Delivery Form */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-2xl font-bold mb-6">Request a Delivery</h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 border rounded-md"
            />
            <input
              type="text"
              placeholder="Phone Number"
              className="w-full p-2 border rounded-md"
            />
            <select className="w-full p-2 border rounded-md">
              <option>Sorrounding areas</option>
              <option>University of Kabianga</option>
              <option>Kapsoit KMTC</option>
              <option>Belgut TTI</option>
              <option>Kapkatet UoK Campus</option>
            </select>
            <textarea
              placeholder="Order Details"
              className="w-full p-2 border rounded-md"
            ></textarea>
            <button className="w-full px-6 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700">
              Send via WhatsApp
            </button>
          </form>
        </div>

        {/* Placeholder for Image or Map */}
        {/* Map (Google Maps Embed) */}
<div className="w-full h-64 md:h-96 rounded-lg overflow-hidden shadow-md">
  <iframe
    title="Kabianga Map"
    src="https://www.google.com/maps?q=University%20of%20Kabianga&output=embed"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
  />
</div>

      </section>
    </div>
  );
}
