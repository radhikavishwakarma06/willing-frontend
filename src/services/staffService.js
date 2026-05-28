import API from "../api/axios";

export const getUsers = () => {
  return API.get("/admin/users");
};

export const createUser = (data) => {
  return API.post("/admin/users", data);
};

export const updateUser = (id, data) => {
  return API.put(`/admin/users/${id}`, data);
};

export const deactivateUser = (id) => {
  return API.delete(`/admin/users/${id}`);
};