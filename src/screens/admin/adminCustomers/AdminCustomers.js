import React, { useState, useRef, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  Search,
  Users,
  CheckCircle,
  Ban,
  MoreHorizontal,
  Eye,
  X,
  AlertTriangle,
} from "lucide-react";
import AdminMasterLayout from '../../../layouts/admin/AdminMasterLayout ';
import "../../../assets/styles/admin/AdminCustomers.css";

/* =============================================
   MOCK DATA
   ============================================= */
const INITIAL_CUSTOMERS = [
  {
    id: 1,
    name: "Fatima Bibi",
    email: "fatima@gmail.com",
    phone: "0300-1112233",
    city: "Lahore",
    area: "Gulberg",
    distributor: "Ahmad Dairy",
    plan: "Basic",
    status: "active",
  },
  {
    id: 2,
    name: "Ali Raza",
    email: "ali.raza@gmail.com",
    phone: "0301-2345678",
    city: "Lahore",
    area: "DHA",
    distributor: "Ahmad Dairy",
    plan: "Basic",
    status: "active",
  },
  {
    id: 3,
    name: "Zainab Fatima",
    email: "zainab@gmail.com",
    phone: "0312-9988776",
    city: "Islamabad",
    area: "F-8",
    distributor: "Bilal Fresh Milk",
    plan: "Premium",
    status: "active",
  },
  {
    id: 4,
    name: "Usman Ahmed",
    email: "usman@gmail.com",
    phone: "0321-5544332",
    city: "Karachi",
    area: "Clifton",
    distributor: "Karachi Dairy Hub",
    plan: "Basic",
    status: "suspended",
  },
  {
    id: 5,
    name: "Ayesha Khan",
    email: "ayesha@gmail.com",
    phone: "0333-6677889",
    city: "Multan",
    area: "Cantt",
    distributor: "Multan Pure Milk",
    plan: "Basic",
    status: "active",
  },
  {
    id: 6,
    name: "Hassan Ali",
    email: "hassan@gmail.com",
    phone: "0345-1122334",
    city: "Faisalabad",
    area: "Peoples Colony",
    distributor: "Faisal Dairy",
    plan: "Free",
    status: "active",
  },
  {
    id: 7,
    name: "Sana Malik",
    email: "sana@gmail.com",
    phone: "0311-4433221",
    city: "Gujranwala",
    area: "GT Road",
    distributor: "Punjab Dairy",
    plan: "Basic",
    status: "suspended",
  },
];

/* =============================================
   DOTS DROPDOWN MENU
   ============================================= */
const DotsMenu = ({ customer, onViewDetails, onToggleSuspend }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleView = () => {
    setOpen(false);
    onViewDetails(customer);
  };

  const handleSuspend = () => {
    setOpen(false);
    onToggleSuspend(customer);
  };

  return (
    <div className="adminCust-dots-wrap" ref={ref}>
      <button
        className="adminCust-dots-btn"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Actions"
      >
        <MoreHorizontal size={18} />
      </button>

      {open && (
        <div className="adminCust-dropdown">
          <button className="adminCust-dropdown-item" onClick={handleView}>
            <Eye size={15} />
            View Details
          </button>
          <div className="adminCust-dropdown-divider" />
          <button className="adminCust-dropdown-item danger" onClick={handleSuspend}>
            <Ban size={15} />
            {customer.status === "suspended" ? "Activate" : "Suspend"}
          </button>
        </div>
      )}
    </div>
  );
};

/* =============================================
   VIEW DETAILS MODAL
   ============================================= */
const ViewDetailsModal = ({ customer, onClose }) => {
  if (!customer) return null;

  return (
    <div className="adminCust-modal-overlay" onClick={onClose}>
      <div
        className="adminCust-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="adminCust-modal-header">
          <h4>{customer.name} — Details</h4>
          <button className="adminCust-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="adminCust-modal-grid">
          <div className="adminCust-modal-field">
            <label>Email:</label>
            <strong>{customer.email}</strong>
          </div>
          <div className="adminCust-modal-field">
            <label>Phone:</label>
            <strong>{customer.phone}</strong>
          </div>
          <div className="adminCust-modal-field">
            <label>Location:</label>
            <strong>{customer.city}, {customer.area}</strong>
          </div>
          <div className="adminCust-modal-field">
            <label>Distributor:</label>
            <strong>{customer.distributor}</strong>
          </div>
          <div className="adminCust-modal-field">
            <label>Plan:</label>
            <strong>{customer.plan}</strong>
          </div>
          <div className="adminCust-modal-field">
            <label>Status:</label>
            <span
              className={`adminCust-badge ${
                customer.status === "active"
                  ? "adminCust-badge-active"
                  : "adminCust-badge-suspended"
              }`}
            >
              {customer.status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* =============================================
   SUSPEND / ACTIVATE CONFIRM MODAL
   ============================================= */
const SuspendModal = ({ customer, onConfirm, onClose }) => {
  if (!customer) return null;

  const isSuspended = customer.status === "suspended";

  return (
    <div className="adminCust-modal-overlay" onClick={onClose}>
      <div
        className="adminCust-modal adminCust-suspend-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="adminCust-suspend-icon">
          <AlertTriangle size={28} />
        </div>
        <h4>
          {isSuspended ? "Activate Account?" : "Suspend Account?"}
        </h4>
        <p>
          {isSuspended
            ? `Are you sure you want to activate ${customer.name}'s account? They will regain full access.`
            : `Are you sure you want to suspend ${customer.name}'s account? They will lose access to the platform.`}
        </p>
        <div className="adminCust-suspend-actions">
          <button className="adminCust-btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button
            className="adminCust-btn-suspend"
            style={
              isSuspended
                ? { background: "#22c55e", boxShadow: "0 4px 12px rgba(34,197,94,0.3)" }
                : {}
            }
            onClick={() => onConfirm(customer.id)}
          >
            {isSuspended ? "Yes, Activate" : "Yes, Suspend"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =============================================
   MAIN COMPONENT
   ============================================= */
const AdminCustomers = () => {
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [search, setSearch] = useState("");
  const [viewCustomer, setViewCustomer] = useState(null);
  const [suspendCustomer, setSuspendCustomer] = useState(null);
  

  /* Filtered list */
  const filtered = customers.filter((c) => {
    const q = search.toLowerCase();
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.distributor.toLowerCase().includes(q)
    );
  });

  /* Stats */
  const total = customers.length;
  const active = customers.filter((c) => c.status === "active").length;
  const suspended = customers.filter((c) => c.status === "suspended").length;

  /* Handlers */
  const handleToggleSuspend = (id) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "suspended" ? "active" : "suspended" }
          : c
      )
    );
    setSuspendCustomer(null);
  };




  return (
    <AdminMasterLayout>
    <div className="adminCust-page">
      {/* Header Row */}
      <div className="adminCust-header-row">
        <div className="adminCust-title">
          <h2>Customers</h2>
          <p>Manage all registered customers</p>
        </div>
        <div className="adminCust-search-wrap">
          <Search size={16} />
          <input
            className="adminCust-search-input"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Stats Row */}
      <div className="adminCust-stats-row">
        <div className="adminCust-stat-item">
          <div className="adminCust-stat-icon-wrap blue">
            <Users size={22} />
          </div>
          <div className="adminCust-stat-text">
            <span>Total Customers</span>
            <h3>{total.toLocaleString()}</h3>
          </div>
        </div>

        <div className="adminCust-stat-item">
          <div className="adminCust-stat-icon-wrap green">
            <CheckCircle size={22} />
          </div>
          <div className="adminCust-stat-text">
            <span>Active</span>
            <h3>{active.toLocaleString()}</h3>
          </div>
        </div>

        <div className="adminCust-stat-item">
          <div className="adminCust-stat-icon-wrap red">
            <Ban size={22} />
          </div>
          <div className="adminCust-stat-text">
            <span>Suspended</span>
            <h3>{suspended.toLocaleString()}</h3>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="adminCust-table-card">
        <div className="adminCust-table-wrap" style={{ overflowX: "auto" }}>
          <table className="adminCust-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>City / Area</th>
                <th>Distributor</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{ textAlign: "center", padding: "40px", opacity: 0.4 }}
                  >
                    No customers found
                  </td>
                </tr>
              ) : (
                filtered.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="adminCust-name-cell">
                        <strong>{customer.name}</strong>
                        <span>{customer.email}</span>
                      </div>
                    </td>
                    <td>
                      {customer.city}, {customer.area}
                    </td>
                    <td>{customer.distributor}</td>
                    <td>
                      <span
                        className={`adminCust-badge ${
                          customer.status === "active"
                            ? "adminCust-badge-active"
                            : "adminCust-badge-suspended"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td>
                      <DotsMenu
                        customer={customer}
                        onViewDetails={(c) => setViewCustomer(c)}
                        onToggleSuspend={(c) => setSuspendCustomer(c)}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Details Modal */}
      {viewCustomer && (
        <ViewDetailsModal
          customer={viewCustomer}
          onClose={() => setViewCustomer(null)}
        />
      )}

      {/* Suspend / Activate Modal */}
      {suspendCustomer && (
        <SuspendModal
          customer={suspendCustomer}
          onConfirm={handleToggleSuspend}
          onClose={() => setSuspendCustomer(null)}
        />
      )}
    </div>
    </AdminMasterLayout>
  );
};

export default AdminCustomers;