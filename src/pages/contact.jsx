// src/pages/Contact.jsx
export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Title */}
      <h1 className="text-center text-3xl font-bold mb-8 text-pink-600">
        Contact / Delivery
      </h1>

      {/* Contact + Delivery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
          <p className="mb-2">
             <span className="font-medium">Phone:</span> +254 724 492 630
          </p>
          <p className="mb-2">
             <span className="font-medium">Email:</span>{" "}
            <a
              href="mailto:info@kabiangaaccessories.co.ke"
              className="text-pink-600 hover:underline"
            >
              info@kabiangaaccessories.co.ke
            </a>
          </p>
          <p className="mb-2">
             <span className="font-medium">Location:</span> Kabianga Market, Kericho, Kenya
          </p>
        </div>

        {/* Delivery Information */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Delivery Information</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li> Free delivery within Kabianga University</li>
            <li> Kericho town delivery fee: KSh 200</li>
            <li> Orders outside Kericho: Sent via courier (G4S / Wells Fargo)</li>
            <li> Payment: Cash on Delivery / M-Pesa</li>
          </ul>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Find Us Here</h2>
        <div className="w-full h-80 rounded-lg overflow-hidden shadow-md">
          <iframe
            title="Kabianga Market Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.34352774584!2d35.055!3d-0.196!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182cfd0dbb7d47ab%3A0x6c5b47c2e02ef0d8!2sKabianga%20Market!5e0!3m2!1sen!2ske!4v1695824812345!5m2!1sen!2ske"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Contact Form */}
      <div className="mt-10 bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Send us a Message</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-pink-500"
          ></textarea>
          <button
            type="submit"
            className="bg-pink-600 text-white px-6 py-3 rounded-md hover:bg-pink-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
