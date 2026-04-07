import React, { useState, useContext, useEffect } from "react";
import {
  AlertTriangle,
  MessageSquare,
  Clock,
  CheckCircle,
  X,
  Bell,
  Check,
  Eye,
} from "lucide-react";
import AdminMasterLayout from "../../../layouts/admin/AdminMasterLayout ";
import "../../../assets/styles/admin/AdminDisputes.css";
import AppContext from "../../../context/AppContext";
import axios from "axios";

/* =============================================
   MOCK DATA — only dispute-type notifications
   ============================================= */
const MOCK_DISPUTE_NOTIFS = [
  { id: 1, title: "Escalated Dispute",        description: "A dispute from Sara Khan has been escalated to admin level",       created_at: "3 hours ago", status: "unread", category: "Dispute" },
  { id: 2, title: "New Dispute Filed",         description: "Ali Raza filed a dispute against Ahmad Dairy — wrong quantity",    created_at: "5 hours ago", status: "unread", category: "Dispute" },
  { id: 3, title: "Dispute Awaiting Review",   description: "Fatima Bibi's overcharge dispute is pending admin review",         created_at: "1 day ago",   status: "read",   category: "Dispute" },
  { id: 4, title: "Dispute Resolved",          description: "Usman Ahmed's milk quality dispute has been marked resolved",      created_at: "2 days ago",  status: "read",   category: "Dispute" },
  { id: 5, title: "Dispute Response Received", description: "Ahmad Dairy responded to the wrong quantity dispute D-1024",       created_at: "2 days ago",  status: "read",   category: "Dispute" },
  { id: 6, title: "Missed Delivery Dispute",   description: "Zainab Fatima filed a dispute — no milk delivered on Feb 11",     created_at: "3 days ago",  status: "read",   category: "Dispute" },
];

/* =============================================
   DISPUTES & TICKETS MOCK DATA
   ============================================= */
const DISPUTES = [
  { id: "D-1024", status: "open",      priority: "high",   title: "Wrong quantity recorded", customer: "Ali Raza",      against: "Ahmad Dairy",        date: "Feb 15, 2026", issue: "Wrong quantity recorded", description: "Customer claims 2L was delivered instead of 3L on Feb 14." },
  { id: "D-1023", status: "in-review", priority: "medium", title: "Overcharged for milk",    customer: "Fatima Bibi",   against: "Hassan Milk Supply", date: "Feb 14, 2026", issue: "Overcharged for milk",    description: "Customer was billed Rs 200 extra on the monthly invoice."  },
  { id: "D-1022", status: "resolved",  priority: "high",   title: "Milk quality complaint",  customer: "Usman Ahmed",   against: "Karachi Dairy Hub",  date: "Feb 13, 2026", issue: "Milk quality complaint",  description: "Customer reported sour milk delivered on Feb 12."          },
  { id: "D-1021", status: "open",      priority: "low",    title: "Missed delivery",         customer: "Zainab Fatima", against: "Bilal Fresh Milk",   date: "Feb 12, 2026", issue: "Missed delivery",         description: "No milk delivered on Feb 11 without any prior notice."     },
];

const TICKETS = [
  { id: "T-2048", status: "open",      priority: "high",   title: "Cannot scan QR codes",   customer: "Bilal Fresh Milk",  date: "Feb 15, 2026", issue: "QR scanning issue",     description: "QR code scanner is not working on distributor app after update." },
  { id: "T-2047", status: "in-review", priority: "medium", title: "Payment not reflecting", customer: "Ayesha Khan",       date: "Feb 14, 2026", issue: "Payment not reflecting", description: "Payment made 2 days ago still not showing in dashboard."          },
  { id: "T-2046", status: "open",      priority: "low",    title: "Need plan downgrade",    customer: "Punjab Dairy Farm", date: "Feb 13, 2026", issue: "Subscription change",    description: "Customer wants to downgrade from Premium to Basic plan."          },
];

/* =============================================
   HELPERS
   ============================================= */
const StatusBadge = ({ status }) => {
  const map = {
    "open":      { cls: "adminDisputes-badge-open",      label: "open"      },
    "in-review": { cls: "adminDisputes-badge-in-review", label: "in review" },
    "resolved":  { cls: "adminDisputes-badge-resolved",  label: "resolved"  },
  };
  const { cls, label } = map[status] || map["open"];
  return <span className={`adminDisputes-badge ${cls}`}>{label}</span>;
};

const PriorityTag = ({ priority, isTicket }) => {
  const cls = isTicket
    ? { high: "adminDisputes-ticket-priority-high", medium: "adminDisputes-ticket-priority-medium", low: "adminDisputes-ticket-priority-low" }[priority]
    : "";
  return <span className={`adminDisputes-priority ${cls}`}>{priority}</span>;
};

/* =============================================
   DISPUTE MODAL
   ============================================= */
const DisputeModal = ({ item, onClose, onResolve, isTicket }) => {
  const [priority, setPriority] = useState(item.priority);
  if (!item) return null;
  return (
    <div className="adminDisputes-modal-overlay" onClick={onClose}>
      <div className="adminDisputes-modal" onClick={(e) => e.stopPropagation()}>
        <div className="adminDisputes-modal-header">
          <h4>{isTicket ? "Ticket" : "Dispute"} #{item.id}</h4>
          <button className="adminDisputes-modal-close" onClick={onClose}><X size={18} /></button>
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
        <select className="adminDisputes-priority-select" value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button className="adminDisputes-resolve-btn" onClick={() => onResolve(item.id)}>Mark as Resolved</button>
      </div>
    </div>
  );
};

/* =============================================
   DISPUTE NOTIFICATION DETAIL MODAL
   ============================================= */
const NotifDetailModal = ({ notif, onClose }) => {
  if (!notif) return null;
  return (
    <div className="dn-overlay" onClick={onClose}>
      <div className="dn-modal" onClick={(e) => e.stopPropagation()}>
        <button className="dn-modal-close" onClick={onClose}><X size={16} /></button>
        <div className="dn-modal-icon-wrap">
          <AlertTriangle size={18} />
        </div>
        <h4 className="dn-modal-title">{notif.title}</h4>
        <div className="dn-modal-meta">
          <span className="dn-modal-time">{notif.created_at}</span>
          <span className="dn-modal-cat">Dispute</span>
        </div>
        <p className="dn-modal-body">{notif.description}</p>
        <div className="dn-modal-footer">
          <button className="dn-modal-close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

/* =============================================
   DISPUTE NOTIFICATIONS PANEL
   ============================================= */
const DisputeNotifPanel = ({ onClose, baseUrl }) => {
  const [notifs, setNotifs]       = useState(MOCK_DISPUTE_NOTIFS);
  const [viewNotif, setViewNotif] = useState(null);

  const getIsRead   = (n) => n.status === "read";
  const unreadCount = notifs.filter((n) => !getIsRead(n)).length;

  /* Mark single as read — optimistic UI + API call */
  const markRead = (id) => {
    setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, status: "read" } : n));
    const adminId = localStorage.getItem("adminId");
    if (!adminId || !baseUrl) return;
    const fd = new FormData();
    fd.append("mwadmin_id", adminId);
    fd.append("notification_id", id);
    axios
      .post(`${baseUrl}/admin/notification/markAsRead`, fd, { headers: { "Content-Type": "multipart/form-data" } })
      .catch(() => {});
  };

  /* Mark all as read */
  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, status: "read" })));
    const adminId = localStorage.getItem("adminId");
    if (!adminId || !baseUrl) return;
    const fd = new FormData();
    fd.append("mwadmin_id", adminId);
    axios
      .post(`${baseUrl}/admin/notification/markAllRead`, fd, { headers: { "Content-Type": "multipart/form-data" } })
      .then((res) => {
        if (res.data?.success && res.data?.notifications?.length > 0) {
          // filter only dispute type from API response
          const disputeOnly = res.data.notifications.filter((n) => n.type === "dispute");
          if (disputeOnly.length > 0) setNotifs(disputeOnly);
        }
      })
      .catch(() => {});
  };

  /* View + auto-mark as read */
  const handleView = (notif) => {
    if (!getIsRead(notif)) markRead(notif.id);
    setViewNotif(notif);
  };

  /* Fetch dispute notifications from API on mount */
  useEffect(() => {
    const adminId = localStorage.getItem("adminId");
    if (!adminId || !baseUrl) return;
    const fd = new FormData();
    fd.append("mwadmin_id", adminId);
    axios
      .post(`${baseUrl}/admin/notification/viewAllNotifications`, fd, { headers: { "Content-Type": "multipart/form-data" } })
      .then((res) => {
        if (res.data?.success && res.data?.notifications?.length > 0) {
          // Only keep dispute-type notifications
          const disputeOnly = res.data.notifications.filter((n) => n.type === "dispute");
          if (disputeOnly.length > 0) setNotifs(disputeOnly);
        }
      })
      .catch(() => {/* API unavailable — mock data remains */});
  }, []);

  return (
    <>
      {/* Backdrop */}
      <div className="dn-backdrop" onClick={onClose} />

      {/* Slide-in panel */}
      <div className="dn-panel">

        {/* Header */}
        <div className="dn-panel-header">
          <div className="dn-panel-title-row">
            <div className="dn-panel-title-left">
              <AlertTriangle size={18} />
              <h3>Dispute Notifications</h3>
              {unreadCount > 0 && <span className="dn-unread-badge">{unreadCount}</span>}
            </div>
            <button className="dn-panel-close-btn" onClick={onClose}><X size={18} /></button>
          </div>
          <p className="dn-panel-subtitle">
            {unreadCount > 0
              ? `${unreadCount} unread dispute notification${unreadCount > 1 ? "s" : ""}`
              : "All dispute notifications read"}
          </p>
        </div>

        {/* Stats */}
        <div className="dn-stats">
          <div className="dn-stat">
            <div className="dn-stat-icon red"><AlertTriangle size={15} /></div>
            <div><span>Total</span><strong>{notifs.length}</strong></div>
          </div>
          <div className="dn-stat">
            <div className="dn-stat-icon orange"><Bell size={15} /></div>
            <div><span>Unread</span><strong>{unreadCount}</strong></div>
          </div>
          <div className="dn-stat">
            <div className="dn-stat-icon green"><Check size={15} /></div>
            <div><span>Read</span><strong>{notifs.length - unreadCount}</strong></div>
          </div>
        </div>

        {/* Mark All Read */}
        <div className="dn-actions">
          <button className="dn-markall-btn" onClick={markAllRead} disabled={unreadCount === 0}>
            <Check size={13} /> Mark All as Read
          </button>
        </div>

        {/* Notifications List */}
        <div className="dn-list">
          {notifs.length === 0 ? (
            <div className="dn-empty">
              <AlertTriangle size={38} />
              <p>No dispute notifications</p>
            </div>
          ) : (
            notifs.map((notif) => {
              const isRead = getIsRead(notif);
              return (
                <div key={notif.id} className={`dn-row ${!isRead ? "unread" : ""}`}>
                  {/* Icon */}
                  <div className="dn-row-icon red">
                    <AlertTriangle size={15} />
                  </div>

                  {/* Text */}
                  <div className="dn-row-text">
                    <div className="dn-row-title">
                      {notif.title}
                      <span className="dn-row-badge red">Dispute</span>
                    </div>
                    <div className="dn-row-desc">{notif.description}</div>
                    <div className="dn-row-time">{notif.created_at}</div>
                  </div>

                  {/* Actions */}
                  <div className="dn-row-actions">
                    {!isRead && <span className="dn-dot" />}
                    {!isRead && (
                      <button className="dn-read-btn" title="Mark as read" onClick={() => markRead(notif.id)}>
                        <Check size={13} />
                      </button>
                    )}
                    <button className="dn-view-btn" title="View details" onClick={() => handleView(notif)}>
                      <Eye size={13} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Detail modal */}
      {viewNotif && (
        <NotifDetailModal notif={viewNotif} onClose={() => setViewNotif(null)} />
      )}
    </>
  );
};

/* =============================================
   MAIN COMPONENT
   ============================================= */
const AdminDisputes = () => {
  const [activeTab, setActiveTab]             = useState("disputes");
  const [disputes, setDisputes]               = useState(DISPUTES);
  const [tickets, setTickets]                 = useState(TICKETS);
  const [selectedItem, setSelectedItem]       = useState(null);
  const [showDisputeNotifs, setShowDisputeNotifs] = useState(false);

  const { baseUrl } = useContext(AppContext);

  const openDisputes  = disputes.filter((d) => d.status === "open").length;
  const openTickets   = tickets.filter((t) => t.status === "open").length;
  const inReview      = [...disputes, ...tickets].filter((i) => i.status === "in-review").length;
  const resolvedToday = [...disputes, ...tickets].filter((i) => i.status === "resolved").length;

  const handleResolve = (id) => {
    if (activeTab === "disputes") {
      setDisputes((prev) => prev.map((d) => (d.id === id ? { ...d, status: "resolved" } : d)));
    } else {
      setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: "resolved" } : t)));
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
          <div>
            <h2>Disputes &amp; Support</h2>
            <p>Manage disputes &amp; support tickets</p>
          </div>

          {/* View Dispute Notifications button */}
          <button className="dn-open-btn" onClick={() => setShowDisputeNotifs(true)}>
          {/* <button className="dn-open-btn" onClick={markAllRead}> */}
            <Bell size={15} />
            Dispute Notifications
          </button>
        </div>

        {/* Stats */}
        <div className="adminDisputes-stats-row">
          <div className="adminDisputes-stat-card">
            <div className="adminDisputes-stat-icon red"><AlertTriangle size={20} /></div>
            <div className="adminDisputes-stat-info"><span>Open Disputes</span><h4>{openDisputes}</h4></div>
          </div>
          <div className="adminDisputes-stat-card">
            <div className="adminDisputes-stat-icon blue"><MessageSquare size={20} /></div>
            <div className="adminDisputes-stat-info"><span>Open Tickets</span><h4>{openTickets}</h4></div>
          </div>
          <div className="adminDisputes-stat-card">
            <div className="adminDisputes-stat-icon yellow"><Clock size={20} /></div>
            <div className="adminDisputes-stat-info"><span>In Review</span><h4>{inReview}</h4></div>
          </div>
          <div className="adminDisputes-stat-card">
            <div className="adminDisputes-stat-icon green"><CheckCircle size={20} /></div>
            <div className="adminDisputes-stat-info"><span>Resolved Today</span><h4>{resolvedToday}</h4></div>
          </div>
        </div>

        {/* Tabs */}
        <div className="adminDisputes-tabs">
          <button className={`adminDisputes-tab-btn ${activeTab === "disputes" ? "active" : ""}`} onClick={() => setActiveTab("disputes")}>Disputes</button>
          <button className={`adminDisputes-tab-btn ${activeTab === "tickets"  ? "active" : ""}`} onClick={() => setActiveTab("tickets")}>Support Tickets</button>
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
              <button className="adminDisputes-view-btn" onClick={() => setSelectedItem(item)}>View</button>
            </div>
          ))}
        </div>

        {/* Dispute / Ticket detail modal */}
        {selectedItem && (
          <DisputeModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onResolve={handleResolve}
            isTicket={isTicket}
          />
        )}

        {/* Dispute Notifications slide-in panel */}
        {showDisputeNotifs && (
          <DisputeNotifPanel
            onClose={() => setShowDisputeNotifs(false)}
            baseUrl={baseUrl}
          />
        )}

      </div>
    </AdminMasterLayout>
  );
};

export default AdminDisputes;