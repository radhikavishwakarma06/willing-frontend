import React from "react";
import { TbSearch, TbPlus, TbMinus, TbTrash } from "react-icons/tb";

const ProductPicker = ({ products, search, setSearch, cart, onAdd, onUpdateQty, onRemove }) => {
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="lg:col-span-2 space-y-4">

      {/* Product Search */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Add Products</h2>
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 mb-4">
          <TbSearch size={16} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="bg-transparent text-sm outline-none w-full text-gray-700 placeholder-gray-400"
          />
        </div>
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No products found.</p>
          ) : (
            filtered.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition">
                <div className="flex items-center gap-3">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 text-xs font-bold">
                      {p.name[0]}
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-medium text-gray-700">{p.name}</p>
                    <p className="text-xs text-gray-400">Stock: {p.stock} | ₹{p.price.toFixed(2)}</p>
                  </div>
                </div>
                <button
                  onClick={() => onAdd(p)}
                  className="flex items-center gap-1 bg-teal-600 hover:bg-teal-700 text-white text-xs px-3 py-1.5 rounded-lg transition"
                >
                  <TbPlus size={13} /> Add
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Cart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h2 className="text-sm font-semibold text-gray-700 mb-3">
          Cart {cart.length > 0 && <span className="text-teal-600">({cart.length})</span>}
        </h2>
        {cart.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-6">No items added yet.</p>
        ) : (
          <div className="space-y-3">
            {cart.map(item => (
              <div key={item.id} className="border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-gray-700 flex-1">{item.name}</p>
                  <button onClick={() => onRemove(item.id)} className="text-red-400 hover:text-red-600 shrink-0">
                    <TbTrash size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-1.5">
                  <div className="flex items-center gap-2">
                    <button onClick={() => onUpdateQty(item.id, -1)} className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                      <TbMinus size={12} />
                    </button>
                    <span className="text-sm font-medium w-6 text-center">{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)} className="w-6 h-6 rounded-md bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition">
                      <TbPlus size={12} />
                    </button>
                  </div>
                  <p className="text-sm font-medium text-gray-700">₹{(item.price * item.qty).toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPicker;