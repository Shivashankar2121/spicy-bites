// src/components/admin/Users.jsx

import React, { useMemo, useState } from "react";
import {
  Search,
  Eye,
  Edit,
  Trash2,
  Users as UsersIcon,
  Mail,
  Phone,
  X,
} from "lucide-react";

const initialUsers = [
  { id: 1, name: "Rahul Sharma",  email: "rahul@gmail.com",  phone: "9876543210", orders: 12, status: "Active"   },
  { id: 2, name: "Priya Verma",   email: "priya@gmail.com",  phone: "9876543211", orders: 8,  status: "Active"   },
  { id: 3, name: "Arjun Patel",   email: "arjun@gmail.com",  phone: "9876543212", orders: 15, status: "Blocked"  },
  { id: 4, name: "Sneha Reddy",   email: "sneha@gmail.com",  phone: "9876543213", orders: 5,  status: "Active"   },
  { id: 5, name: "Kiran Kumar",   email: "kiran@gmail.com",  phone: "9876543214", orders: 3,  status: "Inactive" },
];

// ── Validation ────────────────────────────────────────────────────────────────
const validate = (form) => {
  const errors = {};

  if (!form.name.trim())
    errors.name = "Name is required.";
  else if (form.name.trim().length < 2)
    errors.name = "Name must be at least 2 characters.";

  if (!form.email.trim())
    errors.email = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";

  if (!form.phone.trim())
    errors.phone = "Phone number is required.";
  else if (!/^\d{10}$/.test(form.phone.trim()))
    errors.phone = "Phone must be exactly 10 digits.";

  if (!form.status)
    errors.status = "Please select a status.";

  return errors;
};

// ── Edit Modal ────────────────────────────────────────────────────────────────
const EditUserModal = ({ user, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    name:   user.name,
    email:  user.email,
    phone:  user.phone,
    status: user.status,
  });
  const [errors,  setErrors]  = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate({ ...form }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, phone: true, status: true };
    setTouched(allTouched);
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = { ...user, ...form };
    console.log("[Users] Edit User:", payload);
    onSubmit(payload);
  };

  const Field = ({ name, label, type = "text", placeholder }) => (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        placeholder={placeholder}
        className={`rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
          touched[name] && errors[name]
            ? "border-red-400 focus:ring-red-200"
            : "border-gray-300 focus:ring-blue-100"
        }`}
      />
      {touched[name] && errors[name] && (
        <p className="text-xs text-red-500">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-xl font-bold text-gray-900">Edit User</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          <div className="space-y-4 px-6 py-6">
            <Field name="name"  label="Full Name"     placeholder="e.g. Rahul Sharma" />
            <Field name="email" label="Email Address" type="email" placeholder="e.g. rahul@gmail.com" />
            <Field name="phone" label="Phone Number"  type="tel"   placeholder="10-digit number" />

            {/* Status */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                  touched.status && errors.status
                    ? "border-red-400 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-100"
                }`}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>
              {touched.status && errors.status && (
                <p className="text-xs text-red-500">{errors.status}</p>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 border-t px-6 py-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-yellow-500 px-5 py-2.5 font-semibold text-white transition hover:bg-yellow-600"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── View Modal ────────────────────────────────────────────────────────────────
const ViewUserModal = ({ user, onClose }) => {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":   return "bg-green-100 text-green-600";
      case "Blocked":  return "bg-red-100 text-red-600";
      case "Inactive": return "bg-yellow-100 text-yellow-600";
      default:         return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-xl font-bold text-gray-900">User Details</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={20} />
          </button>
        </div>
        <div className="space-y-3 px-6 py-6">
          {[
            ["ID",     `#${user.id}`],
            ["Name",   user.name],
            ["Email",  user.email],
            ["Phone",  user.phone],
            ["Orders", user.orders],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
              <span className="text-sm font-semibold text-gray-500">{label}</span>
              <span className="font-medium text-gray-800">{value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
            <span className="text-sm font-semibold text-gray-500">Status</span>
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(user.status)}`}>
              {user.status}
            </span>
          </div>
        </div>
        <div className="flex justify-end border-t px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-xl border border-gray-300 px-5 py-2.5 font-semibold text-gray-700 transition hover:bg-gray-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────────────────────────
const Users = () => {
  const [users,  setUsers]  = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [modal,  setModal]  = useState(null); // { type: "view" | "edit", user }

  const filteredUsers = useMemo(
    () =>
      users.filter(
        (u) =>
          u.name.toLowerCase().includes(search.toLowerCase()) ||
          u.email.toLowerCase().includes(search.toLowerCase())
      ),
    [users, search]
  );

  const closeModal = () => setModal(null);

  const handleEditSubmit = (updated) => {
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    closeModal();
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    console.log("[Users] Deleted user id:", id);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":   return "bg-green-100 text-green-600";
      case "Blocked":  return "bg-red-100 text-red-600";
      case "Inactive": return "bg-yellow-100 text-yellow-600";
      default:         return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="space-y-8">
      {/* Modals */}
      {modal?.type === "view" && (
        <ViewUserModal user={modal.user} onClose={closeModal} />
      )}
      {modal?.type === "edit" && (
        <EditUserModal user={modal.user} onClose={closeModal} onSubmit={handleEditSubmit} />
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Users</h1>
        <p className="mt-2 text-gray-600">Manage registered customers.</p>
      </div>

      {/* Search */}
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center rounded-xl border border-gray-300 px-4">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-4 outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-3xl bg-white shadow-sm">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              {["ID", "Customer", "Contact", "Orders", "Status", "Actions"].map((h) => (
                <th key={h} className={`px-6 py-4 text-left ${h === "Actions" ? "text-center" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-16 text-center">
                  <UsersIcon size={60} className="mx-auto text-gray-300" />
                  <p className="mt-4 text-lg text-gray-500">No users found.</p>
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-5 font-semibold">#{user.id}</td>

                  <td className="px-6 py-5">
                    <div>
                      <h3 className="font-semibold text-gray-900">{user.name}</h3>
                      <div className="mt-1 flex items-center gap-2 text-sm text-gray-500">
                        <Mail size={14} />
                        {user.email}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2">
                      <Phone size={16} />
                      {user.phone}
                    </div>
                  </td>

                  <td className="px-6 py-5 font-semibold">{user.orders}</td>

                  <td className="px-6 py-5">
                    <span className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(user.status)}`}>
                      {user.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setModal({ type: "view", user })}
                        className="rounded-lg bg-blue-100 p-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => setModal({ type: "edit", user })}
                        className="rounded-lg bg-yellow-100 p-2 text-yellow-600 transition hover:bg-yellow-500 hover:text-white"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="rounded-lg bg-red-100 p-2 text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
