import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/axios";
import { useAuth } from "../../App";


const CustomerLogin = () => {
  const navigate = useNavigate();
  const { setIsCustomerAuthenticated } = useAuth();

  const [formData, setFormData] = useState({ username: "", password: "" });
  const [loading, setLoading]   = useState(false);
  const [message, setMessage]   = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setMessage("");

      const data = new URLSearchParams();
      data.append("username", formData.username);
      data.append("password", formData.password);

      const response = await API.post("/auth/customer-login", data, {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      });

      // ✅ sirf customer info save karo — token cookie mein aa gaya
      localStorage.setItem("customer", JSON.stringify(response.data.customer));
      setIsCustomerAuthenticated(true);   // ✅ update React auth state
      navigate("/customer/dashboard"); 

    } catch (error) {
      setMessage(error.response?.data?.detail || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Customer Login</h1>
        <p className="text-center text-gray-500 mb-6">Login to continue</p>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Email</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="customer@example.com"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {message && (
          <p className="text-center mt-4 text-sm text-red-500">{message}</p>
        )}

        <p className="text-center mt-4 text-sm text-gray-500">
          Don't have an account?{" "}
          <a href="/customer/register" className="text-blue-600 hover:underline font-medium">
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default CustomerLogin;