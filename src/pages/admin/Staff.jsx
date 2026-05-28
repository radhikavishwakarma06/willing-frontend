import React, { useEffect, useState } from "react";
import { TbUserPlus } from "react-icons/tb";

import AddUserModal from "../../components/staff/AddUserModal";
import EditUserModal from "../../components/staff/EditUserModal";
import StaffTable from "../../components/staff/StaffTable";

import {
  getUsers,
  deactivateUser,
} from "../../services/staffService";

const Staff = () => {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add Modal
  const [showModal, setShowModal] = useState(false);

  // Edit Modal
  const [showEditModal, setShowEditModal] = useState(false);

  // Selected User
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await getUsers();

      setUsers(res.data);

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Deactivate
  const deactivate = async (id) => {

    if (!window.confirm("Do you want to deactivate this user?")) {
      return;
    }

    try {

      await deactivateUser(id);

      fetchUsers();

    } catch (err) {

      alert(err.response?.data?.detail ?? "Error");
    }
  };

  // Open Edit Modal
  const openEditModal = (user) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">

        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Team Members
          </h1>

          <p className="text-sm text-gray-500 mt-0.5">
            Manage Staff and Accountants
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg"
        >
          <TbUserPlus size={17} />
          Add Member
        </button>

      </div>

      {/* Table */}
      <StaffTable
        users={users}
        loading={loading}
        deactivate={deactivate}
        openEditModal={openEditModal}
      />

      {/* Add User Modal */}
      {showModal && (
        <AddUserModal
          onClose={() => setShowModal(false)}
          onSuccess={fetchUsers}
        />
      )}

      {/* Edit User Modal */}
      {showEditModal && selectedUser && (
        <EditUserModal
          user={selectedUser}
          onClose={() => setShowEditModal(false)}
          onSuccess={fetchUsers}
        />
      )}

    </div>
  );
};

export default Staff;