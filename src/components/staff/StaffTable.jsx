import React from "react";
import { TbUser, TbEdit, TbTrash } from "react-icons/tb";

import Badge from "./Badge";

const StaffTable = ({
  users,
  loading,
  deactivate,
  openEditModal,
}) => {

  // Loading
  if (loading) {
    return (
      <div className="p-10 text-center text-sm text-gray-400">
        Loading...
      </div>
    );
  }

  // No Users
  if (users.length === 0) {
    return (
      <div className="p-10 text-center text-sm text-gray-400">
        Koi member nahi mila
      </div>
    );
  }

  return (

    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">

      <table className="w-full text-sm">

        {/* Table Head */}
        <thead>

          <tr className="border-b border-gray-100 text-left">

            <th className="px-5 py-3 text-xs text-gray-400 font-medium">
              Name
            </th>

            <th className="px-5 py-3 text-xs text-gray-400 font-medium">
              Email
            </th>

            <th className="px-5 py-3 text-xs text-gray-400 font-medium">
              Role
            </th>

            <th className="px-5 py-3 text-xs text-gray-400 font-medium">
              Status
            </th>

            <th className="px-5 py-3 text-xs text-gray-400 font-medium">
              Action
            </th>

          </tr>

        </thead>

        {/* Table Body */}
        <tbody>

          {users.map((u, i) => (

            <tr
              key={u.id}
              className={
                i !== users.length - 1
                  ? "border-b border-gray-50"
                  : ""
              }
            >

              {/* Name */}
              <td className="px-5 py-3">

                <div className="flex items-center gap-2.5">

                  <div className="w-7 h-7 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                    <TbUser size={14} />
                  </div>

                  <span className="font-medium text-gray-700">
                    {u.name}
                  </span>

                </div>

              </td>

              {/* Email */}
              <td className="px-5 py-3 text-gray-500">
                {u.email}
              </td>

              {/* Role */}
              <td className="px-5 py-3">
                <Badge role={u.role} />
              </td>

              {/* Status */}
              <td className="px-5 py-3">

                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                    u.is_active
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-600"
                  }`}
                >
                  {u.is_active ? "Active" : "Inactive"}
                </span>

              </td>

              {/* Actions */}
              <td className="px-5 py-3">

                <div className="flex items-center gap-3">

                  {/* Edit */}
                  <button
                    onClick={() => openEditModal(u)}
                    className="text-indigo-500 hover:text-indigo-700 transition"
                  >
                    <TbEdit size={18} />
                  </button>

                  {/* Deactivate */}
                  {u.is_active && (

                    <button
                      onClick={() => deactivate(u.id)}
                      className="text-red-500 hover:text-red-700 transition"
                    >
                      <TbTrash size={18} />
                    </button>

                  )}

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default StaffTable;