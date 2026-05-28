// src/pages/admin/Accounts.jsx
import React, { useEffect, useState } from "react";
import { TbUserPlus, TbX, TbUser } from "react-icons/tb";
import API from "../../api/axios";

/* ─── Add Accountant Modal ───────────────────────────────────── */
const AddAccountantModal = ({ onClose, onSuccess }) => {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "accountant" });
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
      await API.post("/admin/users", form);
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
          <h2 className="text-base font-semibold text-gray-800">New Accountant</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <TbX size={20} />
          </button>
        </div>

        <div className="space-y-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Full Name</label>
            <input
              type="text"
              placeholder="Priya Kulkarni"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Email</label>
            <input
              type="email"
              placeholder="priya@example.com"
              value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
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
            disabled={loading}
            className="flex-1 bg-indigo-600 text-white text-sm rounded-lg py-2 hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Accountant"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─── Page ───────────────────────────────────────────────────── */
const Accounts = () => {
  const [accountants, setAccountants] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [showModal, setShowModal]     = useState(false);

  const fetchAccountants = async () => {
    try {
      setLoading(true);
      const res = await API.get("/admin/users");
      // only accountants
      setAccountants(res.data.filter(u => u.role === "accountant"));
    } catch (err) {
      console.error(err.response?.data|| err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAccountants(); }, []);

  const deactivate = async (id) => {
    if (!window.confirm("Is accountant ko deactivate karna chahte ho?")) return;
    try {
      await API.delete(`/admin/users/${id}`);
      fetchAccountants();
    } catch (err) {
      alert(err.response?.data?.detail ?? "Error");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Accountants</h1>
          <p className="text-sm text-gray-500 mt-0.5">Manage Accountants </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          <TbUserPlus size={17} /> Add Accountant
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-sm text-gray-400">Loading...</div>
        ) : accountants.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-400">Koi accountant nahi mila</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left">
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Name</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Email</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Status</th>
                <th className="px-5 py-3 text-xs text-gray-400 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {accountants.map((u, i) => (
                <tr key={u.id} className={i !== accountants.length - 1 ? "border-b border-gray-50" : ""}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
                        <TbUser size={14} />
                      </div>
                      <span className="font-medium text-gray-700">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-gray-500">{u.email}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${u.is_active ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                      {u.is_active ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {u.is_active && (
                      <button
                        onClick={() => deactivate(u.id)}
                        className="text-xs text-red-500 hover:text-red-700 hover:underline transition"
                      >
                        Deactivate
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <AddAccountantModal
          onClose={() => setShowModal(false)}
          onSuccess={fetchAccountants}
        />
      )}
    </div>
  );
};

export default Accounts;