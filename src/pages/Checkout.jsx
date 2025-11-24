// src/pages/Checkout.jsx
import { useState } from "react";
import { useCart } from "./CartContext";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    billingAddress: "",
    shippingAddress: "",
    createAccount: false,
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Checkout data:", form);
    console.log("Cart items:", cart);

    // Later: add Mpesa payment integration here
    alert("Order placed successfully!");
    clearCart();
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Full Name */}
        <div>
          <label className="block mb-2 font-medium">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full border rounded p-3"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-medium">Email Address</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border rounded p-3"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-medium">Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full border rounded p-3"
          />
        </div>

        {/* Billing Address */}
        <div>
          <label className="block mb-2 font-medium">Billing Address</label>
          <textarea
            name="billingAddress"
            value={form.billingAddress}
            onChange={handleChange}
            required
            className="w-full border rounded p-3"
          />
        </div>

        {/* Shipping Address */}
        <div>
          <label className="block mb-2 font-medium">Shipping Address</label>
          <textarea
            name="shippingAddress"
            value={form.shippingAddress}
            onChange={handleChange}
            required
            className="w-full border rounded p-3"
          />
        </div>

        {/* Create Account Checkbox */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="createAccount"
            checked={form.createAccount}
            onChange={handleChange}
            className="mr-2"
          />
          <label>Create an account with these details</label>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-pink-600 text-white py-3 rounded-lg hover:bg-pink-700"
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
}
