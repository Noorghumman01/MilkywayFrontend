import React, { useState, useRef, useEffect } from "react";
import { Container } from "react-bootstrap";
import {
  Search,
  Plus,
  Eye,
  QrCode,
  X,
  Users,
  Droplets,
  BadgeDollarSign,
  TrendingUp,
} from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout"
import "../../../assets/styles/distributor/DistributorMySuppliers.css"

/* =============================================
   MOCK DATA
   ============================================= */
const INITIAL_SUPPLIERS = [
  {
    id: 1,
    name: "Farmer Abdul",
    phone: "0321-1112222",
    city: "Lahore",
    area: "Rural Lahore",
    pricePerLiter: 80,
    dailySupply: 50,
    receivedMonth: 1500,
    amountDue: 35000,
    status: "active",
    qrCode: "QR-S001",
    recentDeliveries: [
      "Today — 50L received",
      "Yesterday — 48L received",
      "2 days ago — 50L received",
    ],
  },
  {
    id: 2,
    name: "Green Valley Dairy",
    phone: "0333-3334444",
    city: "Sheikhupura",
    area: "Sheikhupura",
    pricePerLiter: 85,
    dailySupply: 30,
    receivedMonth: 900,
    amountDue: 0,
    status: "active",
    qrCode: "QR-S002",
    recentDeliveries: [
      "Today — 30L received",
      "Yesterday — 30L received",
      "2 days ago — 28L received",
    ],
  },
  {
    id: 3,
    name: "Punjab Milk Farm",
    phone: "0300-5556666",
    city: "Kasur",
    area: "Kasur",
    pricePerLiter: 78,
    dailySupply: 20,
    receivedMonth: 600,
    amountDue: 16000,
    status: "active",
    qrCode: "QR-S003",
    recentDeliveries: [
      "Today — 20L received",
      "Yesterday — 20L received",
      "2 days ago — 18L received",
    ],
  },
];

const CITIES = ["Lahore", "Sheikhupura", "Kasur", "Gujranwala", "Faisalabad", "Multan", "Karachi"];
const AREAS  = {
  Lahore:       ["Gulberg", "DHA", "Model Town", "Rural Lahore", "Johar Town"],
  Sheikhupura:  ["Sheikhupura City", "Farooqabad"],
  Kasur:        ["Kasur City", "Chunian", "Pattoki"],
  Gujranwala:   ["GT Road", "Satellite Town", "Civil Lines"],
  Faisalabad:   ["Peoples Colony", "Madina Town", "Jinnah Colony"],
  Multan:       ["Cantt", "Gulgasht", "Shah Rukn-e-Alam"],
  Karachi:      ["Clifton", "DHA", "Gulshan"],
};

/* =============================================
   QR SVG PLACEHOLDER
   ============================================= */
const QRPlaceholder = () => (
  <svg className="distSuppliers-qr-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* top-left block */}
    <rect x="10" y="10" width="30" height="30" rx="4" stroke="#4caf50" strokeWidth="4" fill="none"/>
    <rect x="18" y="18" width="14" height="14" rx="2" fill="#4caf50"/>
    {/* top-right block */}
    <rect x="60" y="10" width="30" height="30" rx="4" stroke="#4caf50" strokeWidth="4" fill="none"/>
    <rect x="68" y="18" width="14" height="14" rx="2" fill="#4caf50"/>
    {/* bottom-left block */}
    <rect x="10" y="60" width="30" height="30" rx="4" stroke="#4caf50" strokeWidth="4" fill="none"/>
    <rect x="18" y="68" width="14" height="14" rx="2" fill="#4caf50"/>
    {/* data dots */}
    <rect x="50" y="50" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="60" y="50" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="70" y="50" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="80" y="50" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="50" y="60" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="70" y="60" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="50" y="70" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="60" y="70" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="80" y="70" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="60" y="80" width="6" height="6" rx="1" fill="#4caf50"/>
    <rect x="80" y="80" width="6" height="6" rx="1" fill="#4caf50"/>
  </svg>
);

/* =============================================
   ADD / EDIT SUPPLIER MODAL
   ============================================= */
const SupplierFormModal = ({ supplier, onClose, onSave }) => {
  const isEdit = !!supplier;
  const [form, setForm] = useState(
    isEdit
      ? {
          name: supplier.name,
          phone: supplier.phone,
          email: "",
          password: "",
          city: supplier.city,
          area: supplier.area,
        }
      : { name: "", phone: "", email: "", password: "", city: "Lahore", area: "" }
  );

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleCityChange = (e) => {
    setForm((prev) => ({ ...prev, city: e.target.value, area: "" }));
  };

  return (
    <div className="distSuppliers-overlay" onClick={onClose}>
      <div className="distSuppliers-modal" onClick={(e) => e.stopPropagation()}>
        <button className="distSuppliers-modal-close" onClick={onClose}>
          <X size={18} />
        </button>
        <div className="distSuppliers-modal-header">
          <h4>{isEdit ? "Edit Supplier" : "Add New Supplier"}</h4>
          <p>
            {isEdit
              ? "Update supplier information below."
              : "Add a supplier and create their account so they can manage it later."}
          </p>
        </div>

        <div className="distSuppliers-form-field">
          <label>Full Name</label>
          <input
            className="distSuppliers-form-input"
            name="name"
            placeholder="Supplier name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="distSuppliers-form-field">
          <label>Phone Number</label>
          <input
            className="distSuppliers-form-input"
            name="phone"
            placeholder="03XX-XXXXXXX"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="distSuppliers-form-field">
          <label>Email (Optional)</label>
          <input
            className="distSuppliers-form-input"
            name="email"
            type="email"
            placeholder="supplier@email.com"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {!isEdit && (
          <div className="distSuppliers-form-field">
            <label>Password</label>
            <input
              className="distSuppliers-form-input"
              name="password"
              type="password"
              placeholder="Account password"
              value={form.password}
              onChange={handleChange}
            />
          </div>
        )}

        <div className="distSuppliers-form-row">
          <div className="distSuppliers-form-field" style={{ marginBottom: 0 }}>
            <label>City</label>
            <select
              className="distSuppliers-form-select"
              name="city"
              value={form.city}
              onChange={handleCityChange}
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="distSuppliers-form-field" style={{ marginBottom: 0 }}>
            <label>Area</label>
            <select
              className="distSuppliers-form-select"
              name="area"
              value={form.area}
              onChange={handleChange}
            >
              <option value="">Select area</option>
              {(AREAS[form.city] || []).map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="distSuppliers-modal-footer">
          <button className="distSuppliers-btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="distSuppliers-btn-submit"
            onClick={() => { onSave(form); onClose(); }}
          >
            {isEdit ? "Save Changes" : "Add Supplier"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =============================================
   SUPPLIER DETAILS MODAL
   ============================================= */
const SupplierDetailsModal = ({ supplier, onClose }) => {
  if (!supplier) return null;
  return (
    
    <div className="distSuppliers-overlay" onClick={onClose}>
      <div className="distSuppliers-modal" onClick={(e) => e.stopPropagation()}>
        <button className="distSuppliers-modal-close" onClick={onClose}>
          <X size={18} />
        </button>
        <div className="distSuppliers-modal-header">
          <h4>Supplier Details</h4>
        </div>

        <div className="distSuppliers-details-grid">
          <div className="distSuppliers-detail-field">
            <label>Name:</label>
            <strong>{supplier.name}</strong>
          </div>
          <div className="distSuppliers-detail-field">
            <label>Phone:</label>
            <strong>{supplier.phone}</strong>
          </div>
          <div className="distSuppliers-detail-field">
            <label>City:</label>
            <strong>{supplier.city}</strong>
          </div>
          <div className="distSuppliers-detail-field">
            <label>Area:</label>
            <strong>{supplier.area}</strong>
          </div>
          <div className="distSuppliers-detail-field">
            <label>Price/L:</label>
            <strong>PKR {supplier.pricePerLiter}</strong>
          </div>
          <div className="distSuppliers-detail-field">
            <label>Daily Supply:</label>
            <strong>{supplier.dailySupply}L</strong>
          </div>
          <div className="distSuppliers-detail-field">
            <label>Received (Month):</label>
            <strong>{supplier.receivedMonth.toLocaleString()}L</strong>
          </div>
          <div className={`distSuppliers-detail-field ${supplier.amountDue > 0 ? "amount-due" : ""}`}>
            <label>Amount Due:</label>
            <strong>
              {supplier.amountDue > 0
                ? `PKR ${supplier.amountDue.toLocaleString()}`
                : "PKR 0"}
            </strong>
          </div>
          <div className="distSuppliers-detail-field full-col">
            <label>Status:</label>
            <span className="distSuppliers-badge-active">{supplier.status.charAt(0).toUpperCase() + supplier.status.slice(1)}</span>
          </div>
        </div>

        <div className="distSuppliers-recent-deliveries">
          <h6>Recent Deliveries</h6>
          {supplier.recentDeliveries.map((d, i) => (
            <div className="distSuppliers-delivery-row" key={i}>{d}</div>
          ))}
        </div>

        <button className="distSuppliers-btn-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

/* =============================================
   QR CODE MODAL
   ============================================= */
const SupplierQRModal = ({ supplier, onClose }) => {
  if (!supplier) return null;
  return (
    <div className="distSuppliers-overlay" onClick={onClose}>
      <div
        className="distSuppliers-modal distSuppliers-qr-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="distSuppliers-modal-close" onClick={onClose}>
          <X size={18} />
        </button>
        <div className="distSuppliers-modal-header" style={{ textAlign: "center" }}>
          <h4>Supplier QR Code</h4>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div className="distSuppliers-qr-box">
            <QRPlaceholder />
          </div>
          <div className="distSuppliers-qr-name">{supplier.name}</div>
          <div className="distSuppliers-qr-code">{supplier.qrCode}</div>
          <p className="distSuppliers-qr-hint">
            Scan this QR when receiving milk from this supplier to record the entry.
          </p>
        </div>

        <button className="distSuppliers-btn-close" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

/* =============================================
   MAIN COMPONENT
   ============================================= */
const DistributorMySuppliers = () => {
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [search, setSearch]       = useState("");
  const [showAdd, setShowAdd]     = useState(false);
  const [editSupplier, setEditSupplier]     = useState(null);
  const [viewSupplier, setViewSupplier]     = useState(null);
  const [qrSupplier, setQrSupplier]         = useState(null);

  /* Derived stats */
  const totalSuppliers = suppliers.length;
  const dailySupply    = suppliers.reduce((s, x) => s + x.dailySupply, 0);
  const totalDue       = suppliers.reduce((s, x) => s + x.amountDue, 0);
  const avgPrice       = suppliers.length
    ? Math.round(suppliers.reduce((s, x) => s + x.pricePerLiter, 0) / suppliers.length)
    : 0;

  /* Filtered list */
  const filtered = suppliers.filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.area.toLowerCase().includes(q) ||
      s.phone.includes(q)
    );
  });

  /* Handlers */
  const handleAddSave = (form) => {
    const newSupplier = {
      id: Date.now(),
      name: form.name || "New Supplier",
      phone: form.phone,
      city: form.city,
      area: form.area,
      pricePerLiter: 80,
      dailySupply: 0,
      receivedMonth: 0,
      amountDue: 0,
      status: "active",
      qrCode: `QR-S${String(suppliers.length + 1).padStart(3, "0")}`,
      recentDeliveries: ["No deliveries yet"],
    };
    setSuppliers((prev) => [...prev, newSupplier]);
  };

  const handleEditSave = (form) => {
    setSuppliers((prev) =>
      prev.map((s) =>
        s.id === editSupplier.id
          ? { ...s, name: form.name, phone: form.phone, city: form.city, area: form.area }
          : s
      )
    );
    setEditSupplier(null);
  };

  return (
    <DistributorMasterLayout>
    <div className="distSuppliers-page">

      {/* Header */}
      <div className="distSuppliers-header-row">
        <div className="distSuppliers-title">
          <h2>My Suppliers</h2>
          <p>Track your milk supply and supplier payments</p>
        </div>
        <button className="distSuppliers-add-btn" onClick={() => setShowAdd(true)}>
          <Plus size={16} />
          Add Supplier
        </button>
      </div>

      {/* Stats */}
      <div className="distSuppliers-stats-row">
        <div className="distSuppliers-stat-item">
          <div className="distSuppliers-stat-icon green"><Users size={20} /></div>
          <div className="distSuppliers-stat-text">
            <span>Total Suppliers</span>
            <h4>{totalSuppliers}</h4>
          </div>
        </div>
        <div className="distSuppliers-stat-item">
          <div className="distSuppliers-stat-icon blue"><Droplets size={20} /></div>
          <div className="distSuppliers-stat-text">
            <span>Daily Supply</span>
            <h4>{dailySupply}L</h4>
          </div>
        </div>
        <div className="distSuppliers-stat-item">
          <div className="distSuppliers-stat-icon red"><BadgeDollarSign size={20} /></div>
          <div className="distSuppliers-stat-text">
            <span>Total Due</span>
            <h4>PKR {totalDue.toLocaleString()}</h4>
          </div>
        </div>
        <div className="distSuppliers-stat-item">
          <div className="distSuppliers-stat-icon teal"><TrendingUp size={20} /></div>
          <div className="distSuppliers-stat-text">
            <span>Avg Price/L</span>
            <h4>PKR {avgPrice}</h4>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="distSuppliers-search-wrap">
        <Search size={16} />
        <input
          className="distSuppliers-search-input"
          placeholder="Search suppliers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="distSuppliers-table-card">
        <div className="distSuppliers-table-wrap">
          <table className="distSuppliers-table">
            <thead>
              <tr>
                <th>Supplier</th>
                <th>Phone</th>
                <th>Area</th>
                <th>Price/Liter</th>
                <th>Daily Supply</th>
                <th>Received (This Month)</th>
                <th>Amount Due</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} style={{ textAlign: "center", padding: "40px", opacity: 0.4 }}>
                    No suppliers found
                  </td>
                </tr>
              ) : (
                filtered.map((supplier) => (
                  <tr key={supplier.id}>
                    <td>
                      <div className="distSuppliers-name-cell">
                        <strong>{supplier.name}</strong>
                      </div>
                    </td>
                    <td>{supplier.phone}</td>
                    <td>{supplier.area}</td>
                    <td>PKR {supplier.pricePerLiter}</td>
                    <td>{supplier.dailySupply}L</td>
                    <td>{supplier.receivedMonth.toLocaleString()}L</td>
                    <td>
                      {supplier.amountDue > 0 ? (
                        <span className="distSuppliers-amount-due">
                          PKR {supplier.amountDue.toLocaleString()}
                        </span>
                      ) : (
                        <span className="distSuppliers-amount-zero">PKR 0</span>
                      )}
                    </td>
                    <td>
                      <span className="distSuppliers-badge-active">
                        {supplier.status.charAt(0).toUpperCase() + supplier.status.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="distSuppliers-actions">
                        {/* View Details */}
                        <button
                          className="distSuppliers-action-btn"
                          title="View Details"
                          onClick={() => setViewSupplier(supplier)}
                        >
                          <Eye size={15} />
                        </button>
                        {/* QR Code */}
                        <button
                          className="distSuppliers-action-btn"
                          title="Supplier QR Code"
                          onClick={() => setQrSupplier(supplier)}
                        >
                          <QrCode size={15} />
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

      {/* Add Modal */}
      {showAdd && (
        <SupplierFormModal
          supplier={null}
          onClose={() => setShowAdd(false)}
          onSave={handleAddSave}
        />
      )}

      {/* Edit Modal */}
      {editSupplier && (
        <SupplierFormModal
          supplier={editSupplier}
          onClose={() => setEditSupplier(null)}
          onSave={handleEditSave}
        />
      )}

      {/* View Details Modal */}
      {viewSupplier && (
        <SupplierDetailsModal
          supplier={viewSupplier}
          onClose={() => setViewSupplier(null)}
        />
      )}

      {/* QR Modal */}
      {qrSupplier && (
        <SupplierQRModal
          supplier={qrSupplier}
          onClose={() => setQrSupplier(null)}
        />
      )}
    </div>
    </DistributorMasterLayout>
  );
};

export default DistributorMySuppliers;