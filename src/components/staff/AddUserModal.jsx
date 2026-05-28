import React, { useState } from "react";
import { TbX } from "react-icons/tb";

import { createUser } from "../../services/staffService";

const AddUserModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "staff",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      setError("Sabhi fields bharo");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await createUser(form);

      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.detail ?? "Kuch galat hua");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">

        <div className="flex items-center justify-between mb-5">
          <h2 className="text-base font-semibold text-gray-800">
            New Team Member
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <TbX size={20} />
          </button>
        </div>

        <div className="space-y-3">

          {/* Role */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Role
            </label>

            <select
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value="staff">Staff</option>
              <option value="accountant">Accountant</option>
            </select>
          </div>

          {/* Name */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Full Name
            </label>

            <input
              type="text"
              placeholder="Mohan Sharma"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Email
            </label>

            <input
              type="email"
              placeholder="mohan@example.com"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {error && (
            <p className="text-xs text-red-500">{error}</p>
          )}
        </div>

        <div className="flex gap-2 mt-5">

          <button
            onClick={onClose}
            className="flex-1 border border-gray-200 text-gray-600 text-sm rounded-lg py-2"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex-1 bg-indigo-600 text-white text-sm rounded-lg py-2"
          >
            {loading ? "Adding..." : "Add Member"}
          </button>

        </div>
      </div>
    </div>
  );
};

export default AddUserModal;