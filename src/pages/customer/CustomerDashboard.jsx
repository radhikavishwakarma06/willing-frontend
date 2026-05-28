import React, { useEffect, useState } from "react";
import { TbShoppingCart, TbPackage } from "react-icons/tb";
import API from "../../api/axios";

const CustomerDashboard = () => {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(true);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await API.get("/customer/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();

    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(cart.reduce((sum, i) => sum + i.qty, 0));
  }, []);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartCount(cart.reduce((sum, i) => sum + i.qty, 0));
  };

  if (loading) return (
    <div className="flex items-center justify-center py-20 text-gray-400 text-sm">
      Loading products...
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Products</h1>
          <p className="text-sm text-gray-500 mt-0.5">Browse and add to cart</p>
        </div>
        <a
        
          href="/customer/cart"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <TbShoppingCart size={17} />
          Cart {cartCount > 0 && `(${cartCount})`}
        </a>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 text-gray-400 text-sm">
          No products available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition">
              {p.image ? (
                <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
              ) : (
                <div className="w-full h-48 bg-indigo-50 flex items-center justify-center">
                  <TbPackage size={40} className="text-indigo-300" />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-1 truncate">{p.name}</h3>
                {p.description && (
                  <p className="text-xs text-gray-400 mb-2 truncate">{p.description}</p>
                )}
                <div className="flex items-center justify-between mt-3">
                  <div>
                    <p className="text-lg font-bold text-indigo-600">₹{p.price.toFixed(2)}</p>
                    <p className={`text-xs ${p.stock <= 5 ? "text-red-500" : "text-green-600"}`}>
                      {p.stock <= 5 ? `Only ${p.stock} left` : `In stock (${p.stock})`}
                    </p>
                  </div>
                  <button
                    onClick={() => addToCart(p)}
                    disabled={p.stock === 0}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-3 py-2 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <TbShoppingCart size={14} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;