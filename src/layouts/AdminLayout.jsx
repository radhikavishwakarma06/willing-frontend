import React, { useState } from "react";

import {
  Outlet,
  NavLink,
} from "react-router-dom";

import {
  MdDashboard,
  MdInventory2,
  MdPeople,
  MdManageAccounts,
  MdHistory,
  MdMenu,
  MdClose,
  MdLogout,
  MdSearch,
  MdChevronRight,
} from "react-icons/md";

import API from "../api/axios";

/* ─── Nav Items ─────────────────────────────────────────────── */
const NAV_ITEMS = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: <MdDashboard size={20} />,
    end: true,
  },
  {
    label: "Products",
    path: "/admin/products",
    icon: <MdInventory2 size={20} />,
  },
  {
    label: "Bills",
    path: "/admin/bills",
    icon: <MdHistory size={20} />,
  },
  {
    label: "Staff",
    path: "/admin/staff",
    icon: <MdPeople size={20} />,
  },
  {
    label: "Accounts",
    path: "/admin/accounts",
    icon: <MdManageAccounts size={20} />,
  },
];

/* ─── Sidebar ───────────────────────────────────────────────── */
const Sidebar = ({ open, onClose }) => {

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const initials =
    user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) ?? "A";

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-30 flex flex-col
          bg-[#0f172a] text-white w-64
          transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:static md:z-auto
        `}
      >

        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">

          <div className="flex items-center gap-2">

            <span className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center font-black text-sm">
              A
            </span>

            <span className="font-bold text-lg tracking-tight">
              AdminPanel
            </span>

          </div>

          <button
            onClick={onClose}
            className="md:hidden text-white/60 hover:text-white transition"
          >
            <MdClose size={22} />
          </button>

        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">

          <p className="text-[11px] font-semibold uppercase tracking-widest text-white/30 px-3 mb-3">
            Main Menu
          </p>

          {NAV_ITEMS.map((item) => (

            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    {item.icon}
                    {item.label}
                  </span>

                  {isActive && (
                    <MdChevronRight size={16} />
                  )}
                </>
              )}
            </NavLink>

          ))}

        </nav>

        {/* User Info */}
        <div className="px-3 py-4 border-t border-white/10">

          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5">

            <div className="w-8 h-8 rounded-full bg-indigo-400 flex items-center justify-center font-bold text-sm">
              {initials}
            </div>

            <div className="flex-1 min-w-0">

              <p className="text-sm font-semibold truncate">
                {user?.name ?? "Admin"}
              </p>

              <p className="text-xs text-white/40 truncate">
                {user?.email ?? ""}
              </p>

            </div>

          </div>

        </div>

      </aside>
    </>
  );
};

/* ─── Topbar ────────────────────────────────────────────────── */
const Topbar = ({
  onMenuClick,
  onLogout,
}) => (

  <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-gray-200 px-4 py-3 flex items-center justify-between gap-4">

    {/* Left Side */}
    <div className="flex items-center gap-3 flex-1">

      {/* Mobile Menu */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition"
      >
        <MdMenu size={22} />
      </button>

      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5 w-full max-w-xs">

        <MdSearch
          size={18}
          className="text-gray-400 shrink-0"
        />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm outline-none text-gray-700 placeholder-gray-400 w-full"
        />

      </div>

    </div>

    {/* Right Side */}
    <div className="flex items-center gap-2">

      {/* Logout */}
      <button
        onClick={onLogout}
        className="p-2 rounded-lg text-red-500 hover:bg-red-50 hover:text-red-600 transition"
      >
        <MdLogout size={22} />
      </button>

    </div>

  </header>
);

/* ─── Layout ────────────────────────────────────────────────── */
const AdminLayout = () => {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const handleLogout = async () => {

    try {

      await API.post("/auth/logout");

    } catch (_) {

      // ignore errors

    } finally {

      setAccessToken(null);

      localStorage.removeItem("user");

      window.location.href = "/";
    }
  };

  return (

    <div className="flex h-screen bg-gray-50 overflow-hidden">

      {/* Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Topbar */}
        <Topbar
          onMenuClick={() =>
            setSidebarOpen(true)
          }
          onLogout={handleLogout}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">

          <Outlet />

        </main>

      </div>

    </div>
  );
};

export default AdminLayout;