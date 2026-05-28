import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { TbReceipt, TbHistory, TbLogout, TbMenu2, TbX } from "react-icons/tb";
import API from "../api/axios";

const NAV_ITEMS = [
  { label: "New Bill", path: "/staff/new-bill", icon: <TbReceipt size={20} /> },
  { label: "Bills",    path: "/staff/bills",    icon: <TbHistory size={20} /> },
];

const StaffLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const staff = JSON.parse(localStorage.getItem("staff") || "{}");
  const initials = staff?.name?.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) ?? "S";

  const handleLogout = async () => {
    try { await API.post("/auth/logout"); } catch (_) {}
    localStorage.removeItem("staff");
    window.location.href = "/staff/login";
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* Backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full z-30 flex flex-col bg-[#0f172a] text-white w-64 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0 md:static md:z-auto`}>

        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center font-black text-sm">S</span>
            <span className="font-bold text-lg tracking-tight">Staff Panel</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-white/60 hover:text-white">
            <TbX size={22} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-white/30 px-3 mb-3">Menu</p>
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all
                ${isActive ? "bg-teal-600 text-white" : "text-white/60 hover:text-white hover:bg-white/10"}`
              }
            >
              {item.icon}{item.label}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-3 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 mb-2">
            <div className="w-8 h-8 rounded-full bg-teal-400 flex items-center justify-center font-bold text-sm shrink-0">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{staff?.name ?? "Staff"}</p>
              <p className="text-xs text-white/40 truncate">{staff?.email ?? ""}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-white/5 rounded-lg transition"
          >
            <TbLogout size={17} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100">
            <TbMenu2 size={22} />
          </button>
          <p className="text-sm font-medium text-gray-600">
            Welcome, <span className="text-gray-800 font-semibold">{staff?.name ?? "Staff"}</span>
          </p>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StaffLayout;