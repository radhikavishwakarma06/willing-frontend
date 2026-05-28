import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { TbShoppingCart, TbFileInvoice, TbArrowLeft, TbCheck } from "react-icons/tb";
import API from "../../api/axios";
import CartItem from "../../components/customer/CartItem";

const CustomerCart = () => {
  const navigate = useNavigate();
  const [cart, setCart]       = useState([]);
  const [placing, setPlacing] = useState(false);
  const [order, setOrder]     = useState(null);
  const [error, setError]     = useState("");

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const saveCart = (updated) => {
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const increment = (id) => saveCart(cart.map(i => i.id === id ? { ...i, qty: i.qty + 1 } : i));
  const decrement = (id) => {
    const item = cart.find(i => i.id === id);
    if (item.qty === 1) return saveCart(cart.filter(i => i.id !== id));
    saveCart(cart.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i));
  };
  const remove = (id) => saveCart(cart.filter(i => i.id !== id));

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax      = subtotal * 0.18;
  const total    = subtotal + tax;

  const placeOrder = async () => {
    if (cart.length === 0) return;
    setPlacing(true);
    setError("");
    try {
      const res = await API.post("/orders/", {
        items: cart.map(i => ({
          product_id: i.id,
          quantity:   i.qty,
          unit_price: i.price,
        })),
      });
      setOrder(res.data);
      localStorage.removeItem("cart");
      setCart([]);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(Array.isArray(detail) ? detail.map(e => e.msg).join(", ") : detail || "Order failed.");
    } finally {
      setPlacing(false);
    }
  };

  // ── Order Confirmation ───────────────────────────────────
  if (order) return (
    <div className="max-w-md mx-auto mt-10">
      <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">

        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <TbCheck size={32} className="text-green-600" />
        </div>

        <h2 className="text-xl font-semibold text-gray-800 mb-1">Order Placed!</h2>
        <p className="text-sm text-gray-500 mb-6">Your order has been confirmed successfully.</p>

        <div className="bg-gray-50 rounded-xl p-4 text-left space-y-2 mb-6">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Order ID</span>
            <span className="font-medium text-gray-800">#{order.id}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Total Amount</span>
            <span className="font-medium text-gray-800">₹{order.total_amount?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Status</span>
            <span className="text-green-600 font-medium capitalize">{order.status ?? "Confirmed"}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            onClick={() => navigate("/customer/orders")}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-xl transition"
          >
            View My Orders
          </button>
          <button
            onClick={() => navigate("/customer/dashboard")}
            className="w-full border border-gray-200 text-gray-600 text-sm font-medium py-2.5 rounded-xl hover:bg-gray-50 transition"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );

  // ── Cart View ────────────────────────────────────────────
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Your Cart</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {cart.length === 0 ? "No items" : `${cart.reduce((s, i) => s + i.qty, 0)} items`}
          </p>
        </div>
        <button
          onClick={() => navigate("/customer/dashboard")}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition"
        >
          <TbArrowLeft size={16} /> Continue shopping
        </button>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-gray-400">
          <TbShoppingCart size={48} className="mb-4 opacity-40" />
          <p className="text-sm">Your cart is empty</p>
          <button
            onClick={() => navigate("/customer/dashboard")}
            className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm px-4 py-2 rounded-lg transition"
          >
            Browse Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="px-5 py-3 border-b border-gray-100">
              <h2 className="text-sm font-semibold text-gray-700">
                Items ({cart.reduce((s, i) => s + i.qty, 0)})
              </h2>
            </div>
            {cart.map(item => (
              <CartItem
                key={item.id}
                item={item}
                onIncrement={increment}
                onDecrement={decrement}
                onRemove={remove}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>GST (18%)</span><span>₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-gray-800 text-base border-t border-gray-100 pt-3 mt-2">
                  <span>Total</span><span>₹{total.toFixed(2)}</span>
                </div>
              </div>

              {error && <p className="text-xs text-red-500 mt-3 text-center">{error}</p>}

              <button
                onClick={placeOrder}
                disabled={placing}
                className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-3 rounded-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <TbFileInvoice size={17} />
                {placing ? "Placing order..." : "Place Order"}
              </button>
            </div>

            <div className="bg-indigo-50 rounded-2xl p-4 text-xs text-indigo-700">
              <p className="font-medium mb-1">What happens next?</p>
              <ul className="space-y-1 text-indigo-600">
                <li>✓ Order will be confirmed instantly</li>
                <li>✓ Track your order in My Orders</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerCart;