import React, { useEffect, useState } from "react";
import { Vendor, VendorCategory, VendorCreatePayload } from "./types";
import { getVendors, addVendor, approveVendor } from "./api";

const CATEGORIES: VendorCategory[] = [
  "Staffing Agency",
  "Freelance Platform",
  "Consultant",
];

const DEFAULT_FORM: VendorCreatePayload = {
  name: "",
  category: "Staffing Agency",
  contact_email: "",
};

const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

function App() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [form, setForm] = useState<VendorCreatePayload>(DEFAULT_FORM);
  const [filterCategory, setFilterCategory] = useState<"All" | VendorCategory>(
    "All"
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const data = await getVendors();
      setVendors(data);
      setError("");
    } catch {
      setError("Could not load vendors. Please check backend server.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.contact_email.trim()) {
      setError("Name and email are required.");
      return;
    }
    if (!isValidEmail(form.contact_email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const created = await addVendor({
        ...form,
        name: form.name.trim(),
        contact_email: form.contact_email.trim(),
      });
      setVendors((prev) => [...prev, created]);
      setForm(DEFAULT_FORM);
    } catch {
      setError("Failed to add vendor. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const updated = await approveVendor(id);
      setVendors((prev) =>
        prev.map((vendor) => (vendor.id === id ? updated : vendor))
      );
    } catch {
      setError("Failed to approve vendor.");
    }
  };

  const filteredVendors =
    filterCategory === "All"
      ? vendors
      : vendors.filter((vendor) => vendor.category === filterCategory);

  const isFormSubmittable =
    form.name.trim().length > 0 &&
    form.contact_email.trim().length > 0 &&
    isValidEmail(form.contact_email);

  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "Arial, sans-serif",
        maxWidth: "960px",
        margin: "0 auto",
      }}
    >
      <h2 style={{ marginBottom: "16px" }}>Vendor Onboarding Portal</h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          style={{ padding: "8px", flex: "1 1 220px" }}
        />

        <select
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value as VendorCategory })
          }
          style={{ padding: "8px", flex: "0 0 220px" }}
        >
          {CATEGORIES.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>

        <input
          placeholder="Email"
          type="email"
          value={form.contact_email}
          onChange={(e) =>
            setForm({ ...form, contact_email: e.target.value })
          }
          required
          style={{ padding: "8px", flex: "1 1 240px" }}
        />

        <button
          type="submit"
          disabled={loading || !isFormSubmittable}
          style={{
            padding: "8px 12px",
            flex: "0 0 auto",
            minWidth: "140px",
            marginLeft: "auto",
          }}
        >
          {loading ? "Submitting..." : "Submit Vendor"}
        </button>
      </form>

      {error ? (
        <p style={{ color: "#b00020", marginBottom: "12px" }}>{error}</p>
      ) : null}

      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="category-filter" style={{ marginRight: "8px" }}>
          Filter by category:
        </label>
        <select
          id="category-filter"
          value={filterCategory}
          onChange={(e) =>
            setFilterCategory(e.target.value as "All" | VendorCategory)
          }
          style={{ padding: "6px" }}
        >
          <option value="All">All</option>
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <table
        border={1}
        cellPadding={10}
        style={{ borderCollapse: "collapse", width: "100%" }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredVendors.map((v) => (
            <tr key={v.id}>
              <td>{v.name}</td>
              <td>{v.category}</td>
              <td>{v.contact_email}</td>
              <td>{v.status}</td>
              <td>
                <button
                  onClick={() => handleApprove(v.id)}
                  disabled={v.status === "Approved"}
                >
                  {v.status === "Approved" ? "Approved" : "Approve"}
                </button>
              </td>
            </tr>
          ))}
          {filteredVendors.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center" }}>
                No vendors found.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}

export default App;
