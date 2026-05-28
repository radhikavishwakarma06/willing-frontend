import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import { TbShoppingCart, TbPackage, TbReceipt, TbLogout } from "react-icons/tb";
import API from "../api/axios";

const CustomerLayout = () => {
  const customer = JSON.parse(localStorage.getItem("customer") || "{}");

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
    } catch (_) {}
    localStorage.removeItem("customer");
    window.location.href = "/customer/login";
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        
        {/* Left — Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <span className="text-white font-black text-sm">E</span>
          </div>
          <span className="font-bold text-gray-800 text-lg">ElectroMart</span>
        </div>

        {/* Center — Nav Links */}
        <div className="flex items-center gap-1">
          <NavLink
            to="/customer/dashboard"
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition
              ${isActive ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`
            }
          >
            <TbPackage size={17} /> Products
          </NavLink>

          <NavLink
            to="/customer/cart"
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition
              ${isActive ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`
            }
          >
            <TbShoppingCart size={17} /> Cart
          </NavLink>

          <NavLink
            to="/customer/orders"
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition
              ${isActive ? "bg-indigo-50 text-indigo-600" : "text-gray-600 hover:bg-gray-100"}`
            }
          >
            <TbReceipt size={17} /> Orders
          </NavLink>
        </div>

        {/* Right — Customer name + Logout */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-600 font-medium">
            {customer?.name ?? "Customer"}
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 transition"
          >
            <TbLogout size={17} /> Logout
          </button>
        </div>
      </nav>

      {/* Page Content */}
      <main className="p-4 md:p-6 max-w-6xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default CustomerLayout;