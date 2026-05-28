import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  TbPackage, TbAlertTriangle, TbTag, TbUsers,
  TbTrendingUp, TbRefresh, TbExternalLink,
} from "react-icons/tb";
import API from "../../api/axios";

const StatCard = ({ label, value, icon, iconBg, iconColor, sub, subBg, subColor }) => (
  <div className="bg-gray-50 rounded-xl p-4">
    <div className="flex items-center justify-between mb-2">
      <p className="text-xs text-gray-500">{label}</p>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconBg} ${iconColor}`}>
        {icon}
      </div>
    </div>
    <p className="text-3xl font-semibold text-gray-800">{value ?? "—"}</p>
    {sub && (
      <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full mt-2 ${subBg} ${subColor}`}>
        {sub}
      </span>
    )}
  </div>
);

const avatarColors = {
  admin:      { bg: "bg-purple-50", text: "text-purple-700" },
  staff:      { bg: "bg-teal-50",   text: "text-teal-700"   },
  accountant: { bg: "bg-amber-50",  text: "text-amber-700"  },
};

const badgeColors = {
  admin:      "bg-purple-50 text-purple-700",
  staff:      "bg-teal-50 text-teal-700",
  accountant: "bg-amber-50 text-amber-700",
};

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [stats, setStats]           = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [teamMembers, setTeamMembers]   = useState([]);
  const [teamLoading, setTeamLoading]   = useState(true);

  const fetchStats = async () => {
    try {
      setStatsLoading(true);
      const res = await API.get("/admin/dashboard/stats");
      setStats(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchTeam = async () => {
    try {
      setTeamLoading(true);
      const res = await API.get("/admin/users");
      setTeamMembers(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setTeamLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchTeam();
  }, []);

  const getInitials = (name) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Welcome back, Admin — Electronics overview for today.</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
        <StatCard
          label="Total products"
          value={statsLoading ? "..." : stats?.total_products}
          icon={<TbPackage size={16}/>}
          iconBg="bg-blue-50" iconColor="text-blue-600"
          sub={<><TbTrendingUp size={12}/> Active products</>}
          subBg="bg-green-50" subColor="text-green-700"
        />
        <StatCard
          label="Low stock items"
          value={statsLoading ? "..." : stats?.low_stock_items}
          icon={<TbAlertTriangle size={16}/>}
          iconBg="bg-red-50" iconColor="text-red-600"
          sub={stats?.low_stock_items > 0 ? "Needs restock" : "All good"}
          subBg={stats?.low_stock_items > 0 ? "bg-red-50" : "bg-green-50"}
          subColor={stats?.low_stock_items > 0 ? "text-red-600" : "text-green-700"}
        />
        <StatCard
          label="Categories"
          value={statsLoading ? "..." : stats?.total_categories}
          icon={<TbTag size={16}/>}
          iconBg="bg-purple-50" iconColor="text-purple-700"
          sub="Product categories"
          subBg="bg-purple-50" subColor="text-purple-700"
        />
        <StatCard
          label="Active staff"
          value={statsLoading ? "..." : stats?.active_staff}
          icon={<TbUsers size={16}/>}
          iconBg="bg-teal-50" iconColor="text-teal-700"
          sub="Staff & accountants"
          subBg="bg-teal-50" subColor="text-teal-700"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-gray-800">Quick actions</h2>
            <button
              onClick={() => { fetchStats(); fetchTeam(); }}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
            >
              <TbRefresh size={13}/> Refresh
            </button>
          </div>
          <div className="space-y-2">
            <button
              onClick={() => navigate("/admin/products")}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <TbPackage size={16}/>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Manage products</p>
                <p className="text-xs text-gray-400">Add, edit or deactivate products</p>
              </div>
            </button>
            <button
              onClick={() => navigate("/admin/staff")}
              className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <TbUsers size={16}/>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">Manage staff</p>
                <p className="text-xs text-gray-400">Add or deactivate team members</p>
              </div>
            </button>
            {stats?.low_stock_items > 0 && (
              <button
                onClick={() => navigate("/admin/products")}
                className="w-full flex items-center gap-3 p-3 rounded-xl bg-red-50 hover:bg-red-100 transition text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <TbAlertTriangle size={16}/>
                </div>
                <div>
                  <p className="text-sm font-medium text-red-700">{stats.low_stock_items} items need restocking</p>
                  <p className="text-xs text-red-400">Stock is at or below 5 units</p>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold text-gray-800">Team members</h2>
            <button
              onClick={() => navigate("/admin/staff")}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"
            >
              Manage <TbExternalLink size={13}/>
            </button>
          </div>

          {teamLoading ? (
            <p className="text-sm text-gray-400 text-center py-4">Loading...</p>
          ) : teamMembers.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No team members found.</p>
          ) : (
            teamMembers.map((u, i) => {
              const role = u.role.toLowerCase();
              const av   = avatarColors[role] ?? avatarColors.staff;
              return (
                <div key={u.id} className={`flex items-center justify-between py-2.5 ${i !== teamMembers.length - 1 ? "border-b border-gray-100" : ""}`}>
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${av.bg} ${av.text}`}>
                      {getInitials(u.name)}
                    </div>
                    <span className="text-sm text-gray-700">{u.name}</span>
                  </div>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${badgeColors[role] ?? "bg-gray-100 text-gray-600"}`}>
                    {u.role}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;