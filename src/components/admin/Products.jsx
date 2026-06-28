// src/components/admin/Products.jsx

import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Eye,
  Package,
  X,
} from "lucide-react";

const CATEGORIES = ["Burger", "Pizza", "Chicken", "Dessert", "Beverage", "Sides", "Other"];

const initialProducts = [
  { id: 1, name: "Classic Chicken Burger", category: "Burger", price: 249, stock: 35, status: "Active" },
  { id: 2, name: "Pepperoni Pizza", category: "Pizza", price: 499, stock: 20, status: "Active" },
  { id: 3, name: "Fried Chicken Bucket", category: "Chicken", price: 699, stock: 12, status: "Active" },
  { id: 4, name: "Chocolate Brownie", category: "Dessert", price: 199, stock: 0, status: "Out of Stock" },
  { id: 5, name: "Cold Coffee", category: "Beverage", price: 149, stock: 18, status: "Active" },
];

const emptyForm = { name: "", category: "", price: "", stock: "", status: "Active" };

const validate = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = "Product name is required.";
  else if (form.name.trim().length < 3) errors.name = "Name must be at least 3 characters.";

  if (!form.category) errors.category = "Please select a category.";

  if (form.price === "" || form.price === null) errors.price = "Price is required.";
  else if (isNaN(form.price) || Number(form.price) <= 0) errors.price = "Price must be a positive number.";

  if (form.stock === "" || form.stock === null) errors.stock = "Stock is required.";
  else if (isNaN(form.stock) || Number(form.stock) < 0 || !Number.isInteger(Number(form.stock)))
    errors.stock = "Stock must be a non-negative whole number.";

  return errors;
};

// ── Modal Form ────────────────────────────────────────────────────────────────
const ProductModal = ({ mode, initial, onClose, onSubmit }) => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      // Auto-set status when stock changes
      ...(name === "stock"
        ? { status: Number(value) === 0 ? "Out of Stock" : "Active" }
        : {}),
    }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const newErrors = validate({ ...form });
    setErrors(newErrors);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.fromEntries(Object.keys(emptyForm).map((k) => [k, true]));
    setTouched(allTouched);
    const newErrors = validate(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };
    console.log(`[Products] ${mode === "add" ? "Add" : "Edit"} Product:`, payload);
    onSubmit(payload);
  };

  const field = (name, label, type = "text", extraProps = {}) => (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-semibold text-gray-700">{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        onBlur={handleBlur}
        className={`rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
          touched[name] && errors[name]
            ? "border-red-400 focus:ring-red-200"
            : "border-gray-300 focus:ring-red-100"
        }`}
        {...extraProps}
      />
      {touched[name] && errors[name] && (
        <p className="text-xs text-red-500">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white shadow-2xl">
        {/* Modal header */}
        <div className="flex items-center justify-between border-b px-6 py-5">
          <h2 className="text-xl font-bold text-gray-900">
            {mode === "add" ? "Add New Product" : "Edit Product"}
          </h2>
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
            {field("name", "Product Name", "text", { placeholder: "e.g. Spicy Chicken Burger" })}

            {/* Category select */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                  touched.category && errors.category
                    ? "border-red-400 focus:ring-red-200"
                    : "border-gray-300 focus:ring-red-100"
                }`}
              >
                <option value="">Select a category</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {touched.category && errors.category && (
                <p className="text-xs text-red-500">{errors.category}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {field("price", "Price (₹)", "number", { placeholder: "0", min: 1 })}
              {field("stock", "Stock", "number", { placeholder: "0", min: 0 })}
            </div>

            {/* Status (auto-derived but editable) */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-semibold text-gray-700">Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:ring-2 focus:ring-red-100"
              >
                <option value="Active">Active</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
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
              className="rounded-xl bg-red-600 px-5 py-2.5 font-semibold text-white transition hover:bg-red-700"
            >
              {mode === "add" ? "Add Product" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ── View Modal ────────────────────────────────────────────────────────────────
const ViewModal = ({ product, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="w-full max-w-md rounded-3xl bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b px-6 py-5">
        <h2 className="text-xl font-bold text-gray-900">Product Details</h2>
        <button
          onClick={onClose}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={20} />
        </button>
      </div>
      <div className="space-y-3 px-6 py-6">
        {[
          ["ID", `#${product.id}`],
          ["Name", product.name],
          ["Category", product.category],
          ["Price", `₹${product.price}`],
          ["Stock", product.stock],
          ["Status", product.status],
        ].map(([label, value]) => (
          <div key={label} className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3">
            <span className="text-sm font-semibold text-gray-500">{label}</span>
            <span
              className={`font-medium ${
                label === "Status"
                  ? product.status === "Active"
                    ? "text-green-600"
                    : "text-red-600"
                  : label === "Price"
                  ? "font-semibold text-red-600"
                  : "text-gray-800"
              }`}
            >
              {value}
            </span>
          </div>
        ))}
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

// ── Main Component ────────────────────────────────────────────────────────────
const Products = () => {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null); // { type: "add" | "edit" | "view", product? }

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase())
      ),
    [products, search]
  );

  const closeModal = () => setModal(null);

  const handleAddSubmit = (data) => {
    const newProduct = { ...data, id: Date.now() };
    setProducts((prev) => [...prev, newProduct]);
    closeModal();
  };

  const handleEditSubmit = (data) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === modal.product.id ? { ...p, ...data } : p))
    );
    closeModal();
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    console.log("[Products] Deleted product id:", id);
  };

  return (
    <div className="space-y-8">
      {/* Modals */}
      {modal?.type === "view" && (
        <ViewModal product={modal.product} onClose={closeModal} />
      )}
      {modal?.type === "add" && (
        <ProductModal
          mode="add"
          initial={{ ...emptyForm }}
          onClose={closeModal}
          onSubmit={handleAddSubmit}
        />
      )}
      {modal?.type === "edit" && (
        <ProductModal
          mode="edit"
          initial={{
            name: modal.product.name,
            category: modal.product.category,
            price: modal.product.price,
            stock: modal.product.stock,
            status: modal.product.status,
          }}
          onClose={closeModal}
          onSubmit={handleEditSubmit}
        />
      )}

      {/* Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          <p className="mt-2 text-gray-600">Manage your restaurant products.</p>
        </div>
        <button
          onClick={() => setModal({ type: "add" })}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      {/* Search */}
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center rounded-xl border border-gray-300 px-4">
          <Search size={20} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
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
              {["ID", "Product", "Category", "Price", "Stock", "Status", "Actions"].map((h) => (
                <th
                  key={h}
                  className={`px-6 py-4 text-left ${h === "Actions" ? "text-center" : ""}`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length === 0 ? (
              <tr>
                <td colSpan="7" className="py-16 text-center">
                  <Package size={60} className="mx-auto text-gray-300" />
                  <p className="mt-4 text-lg text-gray-500">No products found.</p>
                </td>
              </tr>
            ) : (
              filteredProducts.map((product) => (
                <tr key={product.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-5 font-semibold">#{product.id}</td>
                  <td className="px-6 py-5 font-medium">{product.name}</td>
                  <td className="px-6 py-5">{product.category}</td>
                  <td className="px-6 py-5 font-semibold text-red-600">₹{product.price}</td>
                  <td className="px-6 py-5">{product.stock}</td>
                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        product.status === "Active"
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setModal({ type: "view", product })}
                        className="rounded-lg bg-blue-100 p-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => setModal({ type: "edit", product })}
                        className="rounded-lg bg-yellow-100 p-2 text-yellow-600 transition hover:bg-yellow-500 hover:text-white"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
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

export default Products;
