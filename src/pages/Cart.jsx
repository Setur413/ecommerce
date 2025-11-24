// src/pages/Cart.jsx
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";

export default function Cart() {
  const { cart, removeFromCart, clearCart } = useCart();

  // Calculate total price
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty 🛒</h2>
        <Link to="/watches" className="text-pink-600 hover:underline">
          Browse Watches
        </Link>
        <span> | </span>
        <Link to="/earrings" className="text-pink-600 hover:underline">
          Browse Earrings
        </Link>
        <span> | </span>
        <Link to="/deras" className="text-pink-600 hover:underline">
          Browse Deras
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      <div className="space-y-4">
        {cart.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-white shadow rounded-lg p-4"
          >
            <div className="flex items-center space-x-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 object-contain rounded"
              />
              <div>
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-gray-600">KSh {item.price}</p>
                <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <p className="font-semibold text-pink-600">
                KSh {item.price * item.quantity}
              </p>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-600 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Total */}
      <div className="mt-8 flex justify-between items-center">
        <h3 className="text-xl font-bold">Total: KSh {total}</h3>
        <div className="space-x-4">
          <button
            onClick={clearCart}
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
          >
            Clear Cart
          </button>
          <button className="px-6 py-2 bg-pink-600 text-white rounded-md hover:bg-pink-700">
            <Link to="/checkout">Checkout</Link>
</button>
        </div>
      </div>
    </div>
  );
}
