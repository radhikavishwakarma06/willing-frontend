import React, { useState } from "react";
import { TbX } from "react-icons/tb";

import { updateUser } from "../../services/staffService";

const EditUserModal = ({
  user,
  onClose,
  onSuccess,
}) => {

  const [form, setForm] = useState({
    name: user.name || "",
    email: user.email || "",
    role: user.role || "staff",
    is_active: user.is_active,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {

    if (!form.name || !form.email) {
      setError("Name aur email required hai");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await updateUser(user.id, form);

      onSuccess();
      onClose();

    } catch (err) {
      setError(
        err.response?.data?.detail ??
        "Kuch galat hua"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">

      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">

          <h2 className="text-base font-semibold text-gray-800">
            Edit User
          </h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <TbX size={20} />
          </button>

        </div>

        {/* Form */}
        <div className="space-y-3">

          {/* Role */}
          <div>

            <label className="text-xs text-gray-500 mb-1 block">
              Role
            </label>

            <select
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value,
                })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value="staff">
                Staff
              </option>

              <option value="accountant">
                Accountant
              </option>

            </select>

          </div>

          {/* Name */}
          <div>

            <label className="text-xs text-gray-500 mb-1 block">
              Full Name
            </label>

            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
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
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />

          </div>

          {/* Status */}
          <div>

            <label className="text-xs text-gray-500 mb-1 block">
              Status
            </label>

            <select
              value={form.is_active ? "active" : "inactive"}
              onChange={(e) =>
                setForm({
                  ...form,
                  is_active:
                    e.target.value === "active",
                })
              }
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value="active">
                Active
              </option>

              <option value="inactive">
                Inactive
              </option>

            </select>

          </div>

          {/* Error */}
          {error && (
            <p className="text-xs text-red-500">
              {error}
            </p>
          )}

        </div>

        {/* Footer */}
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
            {loading ? "Updating..." : "Update User"}
          </button>

        </div>

      </div>
    </div>
  );
};

export default EditUserModal;