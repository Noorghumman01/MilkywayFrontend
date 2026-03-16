import React, { useState } from "react";
import {
  AlertTriangle,
  MessageSquare,
  Clock,
  CheckCircle,
  X,
} from "lucide-react";
import AdminMasterLayout from "../../../layouts/admin/AdminMasterLayout ";
import "../../../assets/styles/admin/AdminDisputes.css";

/* =============================================
   MOCK DATA
   ============================================= */
const DISPUTES = [
  {
    id: "D-1024",
    status: "open",
    priority: "high",
    title: "Wrong quantity recorded",
    customer: "Ali Raza",
    against: "Ahmad Dairy",
    date: "Feb 15, 2026",
    issue: "Wrong quantity recorded",
    description: "Customer claims 2L was delivered instead of 3L on Feb 14.",
  },
  {
    id: "D-1023",
    status: "in-review",
    priority: "medium",
    title: "Overcharged for milk",
    customer: "Fatima Bibi",
    against: "Hassan Milk Supply",
    date: "Feb 14, 2026",
    issue: "Overcharged for milk",
    description: "Customer was billed Rs 200 extra on the monthly invoice.",
  },
  {
    id: "D-1022",
    status: "resolved",
    priority: "high",
    title: "Milk quality complaint",
    customer: "Usman Ahmed",
    against: "Karachi Dairy Hub",
    date: "Feb 13, 2026",
    issue: "Milk quality complaint",
    description: "Customer reported sour milk delivered on Feb 12.",
  },
  {
    id: "D-1021",
    status: "open",
    priority: "low",
    title: "Missed delivery",
    customer: "Zainab Fatima",
    against: "Bilal Fresh Milk",
    date: "Feb 12, 2026",
    issue: "Missed delivery",
    description: "No milk delivered on Feb 11 without any prior notice.",
  },
];

const TICKETS = [
  {
    id: "T-2048",
    status: "open",
    priority: "high",
    title: "Cannot scan QR codes",
    customer: "Bilal Fresh Milk",
    date: "Feb 15, 2026",
    issue: "QR scanning issue",
    description: "QR code scanner is not working on distributor app after update.",
  },
  {
    id: "T-2047",
    status: "in-review",
    priority: "medium",
    title: "Payment not reflecting",
    customer: "Ayesha Khan",
    date: "Feb 14, 2026",
    issue: "Payment not reflecting",
    description: "Payment made 2 days ago still not showing in dashboard.",
  },
  {
    id: "T-2046",
    status: "open",
    priority: "low",
    title: "Need plan downgrade",
    customer: "Punjab Dairy Farm",
    date: "Feb 13, 2026",
    issue: "Subscription change",
    description: "Customer wants to downgrade from Premium to Basic plan.",
  },
];

/* =============================================
   HELPERS
   ============================================= */
const StatusBadge = ({ status }) => {
  const map = {
    "open":      { cls: "adminDisputes-badge-open",      label: "open" },
    "in-review": { cls: "adminDisputes-badge-in-review", label: "in review" },
    "resolved":  { cls: "adminDisputes-badge-resolved",  label: "resolved" },
  };
  const { cls, label } = map[status] || map["open"];
  return <span className={`adminDisputes-badge ${cls}`}>{label}</span>;
};

const PriorityTag = ({ priority, isTicket }) => {
  const cls = isTicket
    ? {
        high: "adminDisputes-ticket-priority-high",
        medium: "adminDisputes-ticket-priority-medium",
        low: "adminDisputes-ticket-priority-low",
      }[priority]
    : "";
  return (
    <span className={`adminDisputes-priority ${cls}`}>{priority}</span>
  );
};

/* =============================================
   DISPUTE MODAL
   ============================================= */
const DisputeModal = ({ item, onClose, onResolve, isTicket }) => {
  const [priority, setPriority] = useState(item.priority);

  if (!item) return null;

  const prefix = isTicket ? "T" : "D";

  return (
    <div className="adminDisputes-modal-overlay" onClick={onClose}>
      <div className="adminDisputes-modal" onClick={(e) => e.stopPropagation()}>
        <div className="adminDisputes-modal-header">
          <h4>
            {isTicket ? "Ticket" : "Dispute"} #{item.id}
          </h4>
          <button className="adminDisputes-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="adminDisputes-modal-grid">
          <div className="adminDisputes-modal-field">
            <label>{isTicket ? "Submitted by:" : "Customer:"}</label>
            <strong>{item.customer}</strong>
          </div>
          {!isTicket && (
            <div className="adminDisputes-modal-field">
              <label>Against:</label>
              <strong>{item.against}</strong>
            </div>
          )}
          <div className="adminDisputes-modal-field">
            <label>Date:</label>
            <strong>{item.date}</strong>
          </div>
          <div className="adminDisputes-modal-field">
            <label>Status:</label>
            <StatusBadge status={item.status} />
          </div>
          <div className="adminDisputes-modal-field full">
            <label>Issue:</label>
            <strong>{item.issue}</strong>
          </div>
          <div className="adminDisputes-modal-field full">
            <label>Description:</label>
            <p className="adminDisputes-modal-desc">{item.description}</p>
          </div>
        </div>

        <label className="adminDisputes-modal-label">Set Priority:</label>
        <select
          className="adminDisputes-priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>

        <button
          className="adminDisputes-resolve-btn"
          onClick={() => onResolve(item.id)}
        >
          Mark as Resolved
        </button>
      </div>
    </div>
  );
};

/* =============================================
   MAIN COMPONENT
   ============================================= */
const AdminDisputes = () => {
  const [activeTab, setActiveTab] = useState("disputes");
  const [disputes, setDisputes] = useState(DISPUTES);
  const [tickets, setTickets] = useState(TICKETS);
  const [selectedItem, setSelectedItem] = useState(null);

  const openDisputes  = disputes.filter((d) => d.status === "open").length;
  const openTickets   = tickets.filter((t) => t.status === "open").length;
  const inReview      = [...disputes, ...tickets].filter((i) => i.status === "in-review").length;
  const resolvedToday = [...disputes, ...tickets].filter((i) => i.status === "resolved").length;

  const handleResolve = (id) => {
    if (activeTab === "disputes") {
      setDisputes((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: "resolved" } : d))
      );
    } else {
      setTickets((prev) =>
        prev.map((t) => (t.id === id ? { ...t, status: "resolved" } : t))
      );
    }
    setSelectedItem(null);
  };

  const currentList = activeTab === "disputes" ? disputes : tickets;
  const isTicket    = activeTab === "tickets";

  return (
    <AdminMasterLayout>
    <div className="adminDisputes-page">

      {/* Header */}
      <div className="adminDisputes-header">
        <h2>Disputes &amp; Support</h2>
        <p>Manage disputes &amp; support tickets</p>
      </div>

      {/* Stats */}
      <div className="adminDisputes-stats-row">
        <div className="adminDisputes-stat-card">
          <div className="adminDisputes-stat-icon red">
            <AlertTriangle size={20} />
          </div>
          <div className="adminDisputes-stat-info">
            <span>Open Disputes</span>
            <h4>{openDisputes}</h4>
          </div>
        </div>
        <div className="adminDisputes-stat-card">
          <div className="adminDisputes-stat-icon blue">
            <MessageSquare size={20} />
          </div>
          <div className="adminDisputes-stat-info">
            <span>Open Tickets</span>
            <h4>{openTickets}</h4>
          </div>
        </div>
        <div className="adminDisputes-stat-card">
          <div className="adminDisputes-stat-icon yellow">
            <Clock size={20} />
          </div>
          <div className="adminDisputes-stat-info">
            <span>In Review</span>
            <h4>{inReview}</h4>
          </div>
        </div>
        <div className="adminDisputes-stat-card">
          <div className="adminDisputes-stat-icon green">
            <CheckCircle size={20} />
          </div>
          <div className="adminDisputes-stat-info">
            <span>Resolved Today</span>
            <h4>{resolvedToday}</h4>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="adminDisputes-tabs">
        <button
          className={`adminDisputes-tab-btn ${activeTab === "disputes" ? "active" : ""}`}
          onClick={() => setActiveTab("disputes")}
        >
          Disputes
        </button>
        <button
          className={`adminDisputes-tab-btn ${activeTab === "tickets" ? "active" : ""}`}
          onClick={() => setActiveTab("tickets")}
        >
          Support Tickets
        </button>
      </div>

      {/* List */}
      <div className="adminDisputes-list">
        {currentList.map((item) => (
          <div className="adminDisputes-item" key={item.id}>
            <div className="adminDisputes-item-left">
              <div className="adminDisputes-item-meta">
                <span className="adminDisputes-id">#{item.id}</span>
                <StatusBadge status={item.status} />
                <PriorityTag priority={item.priority} isTicket={isTicket} />
              </div>
              <div className="adminDisputes-item-title">{item.title}</div>
              <div className="adminDisputes-item-sub">
                {isTicket
                  ? `${item.customer} • ${item.date}`
                  : `${item.customer} vs ${item.against} • ${item.date}`}
              </div>
            </div>
            <button
              className="adminDisputes-view-btn"
              onClick={() => setSelectedItem(item)}
            >
              View
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedItem && (
        <DisputeModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onResolve={handleResolve}
          isTicket={isTicket}
        />
      )}
    </div>
    </AdminMasterLayout>
  );
};

export default AdminDisputes;