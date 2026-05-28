import React, { useEffect, useState } from "react";
import { TbPlus, TbEdit, TbPackage } from "react-icons/tb";
import API from "../../api/axios";
import AddProductModal  from "../../components/admin/AddProductModal";
import EditProductModal from "../../components/admin/EditProductModal";

const Products = () => {
  const [products, setProducts]       = useState([]);
  const [categoryId, setCategoryId]   = useState(null);
  const [loading, setLoading]         = useState(true);
  const [showAdd, setShowAdd]         = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/products/");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategory = async () => {
    try {
      const res = await API.get("/category/");
      if (res.data.length > 0) setCategoryId(res.data[0].id);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategory();
  }, []);

  const deactivate = async (id) => {
    if (!window.confirm("Are you sure you want to deactivate this product?")) return;
    try {
      await API.delete(`/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.detail ?? "Failed to deactivate product.");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Products</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage your product inventory</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <TbPlus size={17} /> Add Product
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-gray-400">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-400">No products found.</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Product</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Price</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Stock</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Status</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p, i) => (
                <tr key={p.id} className={i !== products.length - 1 ? "border-b border-gray-50" : ""}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-8 h-8 rounded-lg object-cover shrink-0"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                          <TbPackage size={14} />
                        </div>
                      )}
                      <div>
                        <p className="font-medium text-gray-700">{p.name}</p>
                        {p.description && (
                          <p className="text-xs text-gray-400 truncate max-w-[200px]">{p.description}</p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-medium text-gray-700">₹{p.price.toFixed(2)}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${p.stock <= 5 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-700"}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${p.is_active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                      {p.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setEditProduct(p)}
                        className="text-indigo-500 hover:text-indigo-700 transition"
                      >
                        <TbEdit size={16} />
                      </button>
                      {p.is_active && (
                        <button
                          onClick={() => deactivate(p.id)}
                          className="text-xs text-red-500 hover:text-red-700 hover:underline transition"
                        >
                          Deactivate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showAdd && (
        <AddProductModal
          categoryId={categoryId}
          onClose={() => setShowAdd(false)}
          onSuccess={fetchProducts}
        />
      )}

      {editProduct && (
        <EditProductModal
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSuccess={fetchProducts}
        />
      )}
    </div>
  );
};

export default Products;