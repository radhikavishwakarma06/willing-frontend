import React, { useState } from "react";
import { TbX, TbUpload } from "react-icons/tb";
import API from "../../api/axios";

const AddProductModal = ({ categoryId, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name:        "",
    description: "",
    price:       "",
    stock:       "",
    is_active:   true,
  });
  const [imageFile, setImageFile]       = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading]       = useState(false);
  const [loading, setLoading]           = useState(false);
  const [error, setError]               = useState("");

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.stock) {
      setError("Product name, price and stock are required.");
      return;
    }
    if (!categoryId) {
      setError("No category found. Please create a category first.");
      return;
    }
    try {
      setLoading(true);
      setError("");

      // image upload
      let imageUrl = null;
      if (imageFile) {
        setUploading(true);
        const formData = new FormData();
        formData.append("file", imageFile);
        const uploadRes = await API.post("/upload/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        imageUrl = uploadRes.data.url;
        setUploading(false);
      }

      await API.post("/products/", {
        name:        form.name,
        description: form.description,
        price:       parseFloat(form.price),
        stock:       parseInt(form.stock),
        category_id: parseInt(categoryId),
        image:       imageUrl,
        is_active:   true,
      });

      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail ?? "Something went wrong.");
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-gray-800">Add Product</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <TbX size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Product Name *</label>
            <input
              type="text"
              placeholder="e.g. Samsung 65 inch QLED TV"
              value={form.name}
              onChange={set("name")}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Price (₹) *</label>
              <input
                type="number"
                placeholder="0.00"
                value={form.price}
                onChange={set("price")}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Stock *</label>
              <input
                type="number"
                placeholder="0"
                value={form.stock}
                onChange={set("stock")}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-gray-500 mb-1 block">Description</label>
            <textarea
              placeholder="Enter a brief product description..."
              value={form.description}
              onChange={set("description")}
              rows={3}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
            />
          </div>

          {/* Image Upload */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Product Image</label>
            {imagePreview && (
              <img
                src={imagePreview}
                alt="preview"
                className="w-full h-36 object-cover rounded-lg border border-gray-200 mb-2"
              />
            )}
            <label className="flex items-center gap-2 cursor-pointer border border-dashed border-gray-300 rounded-lg px-3 py-3 hover:bg-gray-50 transition">
              <TbUpload size={16} className="text-gray-400" />
              <span className="text-sm text-gray-500">
                {imageFile ? imageFile.name : "Click to upload image"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}
        </div>

        <div className="flex gap-2 mt-5">
          <button
            onClick={onClose}
            className="flex-1 border border-gray-200 text-gray-600 text-sm rounded-lg py-2 hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || uploading}
            className="flex-1 bg-indigo-600 text-white text-sm rounded-lg py-2 hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {uploading ? "Uploading..." : loading ? "Saving..." : "Add Product"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;