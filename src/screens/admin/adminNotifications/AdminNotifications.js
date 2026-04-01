import React, { useContext, useEffect, useState } from "react";
import {
  Check, Eye, X, Users, CreditCard, AlertTriangle,
  Package, UserMinus, Bell, ShieldAlert, Store, Bell as BellIcon,
} from "lucide-react";
import AdminMasterLayout from "../../../layouts/admin/AdminMasterLayout "; // ✅ trailing space hata diya
import "../../../assets/styles/admin/AdminNotifications.css";
import AppContext from "../../../context/AppContext";
import axios from "axios";

const ICON_MAP = {
  distributor:  { Icon: Store,         color: "blue"   },
  payment:      { Icon: CreditCard,    color: "green"  },
  dispute:      { Icon: AlertTriangle, color: "red"    },
  supply:       { Icon: Package,       color: "teal"   },
  cancel:       { Icon: UserMinus,     color: "orange" },
  overdue:      { Icon: CreditCard,    color: "red"    },
  subscription: { Icon: Users,         color: "purple" },
  system:       { Icon: ShieldAlert,   color: "gray"   },
};

const INITIAL_NOTIFS = [
  { id: 1, type: "distributor",  title: "New Distributor Registered",    desc: "Zain Milk Services has registered and is pending approval",           time: "1 hour ago",  read: false, detail: "Zain Milk Services from DHA Lahore has submitted a distributor registration request.", category: "Distributor"  },
  { id: 2, type: "dispute",      title: "Escalated Dispute",             desc: "A dispute from Sara Khan has been escalated to admin level",          time: "3 hours ago", read: false, detail: "Sara Khan's dispute regarding short delivery was unresolved by the distributor.",       category: "Dispute"      },
  { id: 3, type: "payment",      title: "Platform Revenue Received",     desc: "PKR 12,500 platform fee collected from 5 distributors",              time: "5 hours ago", read: true,  detail: "Monthly platform fees have been auto-collected. Total: PKR 12,500.",                    category: "Payment"      },
  { id: 4, type: "subscription", title: "Subscription Milestone",        desc: "Platform reached 500 active subscriptions across all distributors", time: "1 day ago",   read: true,  detail: "MilkyWay platform has hit 500 active milk subscriptions across all distributors.",      category: "Subscription" },
  { id: 5, type: "overdue",      title: "Distributor Fee Overdue",       desc: "Al-Noor Milk's platform fee of PKR 2,500 is 7 days overdue",        time: "2 days ago",  read: true,  detail: "Al-Noor Milk has not paid the monthly platform fee of PKR 2,500.",                     category: "Payment"      },
  { id: 6, type: "system",       title: "System Update Completed",       desc: "Platform updated to v2.4.1 — all services running normally",        time: "3 days ago",  read: true,  detail: "MilkyWay platform was updated to version 2.4.1. All services are running normally.",    category: "System"       },
];

const NotifDetailModal = ({ notif, onClose }) => {
  if (!notif) return null;
  const { Icon, color } = ICON_MAP[notif.type] || { Icon: BellIcon, color: "gray" };
  return (
    <div className="adminNotif-overlay" onClick={onClose}>
      <div className="adminNotif-modal" onClick={(e) => e.stopPropagation()}>
        <button className="adminNotif-modal-close" onClick={onClose}><X size={16} /></button>
        <div className="adminNotif-modal-header"><h4>{notif.title}</h4></div>
        <div className="adminNotif-modal-meta">
          <div className={`adminNotif-modal-meta-icon ${color}`}><Icon size={16} /></div>
          <div>
            <span className="adminNotif-modal-meta-time">{notif.created_at || notif.time}</span>
            <span className="adminNotif-modal-meta-cat">{notif.category}</span>
          </div>
        </div>
        <p className="adminNotif-modal-body">{notif.description || notif.detail}</p>
        <div className="adminNotif-modal-footer">
          <button className="adminNotif-modal-close-btn" onClick={onClose}>Close</button>
          <button className="adminNotif-modal-action-btn" onClick={onClose}>Go to Section</button>
        </div>
      </div>
    </div>
  );
};

const AdminNotificationsContent = () => {
  const [notifs, setNotifs]           = useState(INITIAL_NOTIFS);
  const [apiNotifs, setApiNotifs]     = useState([]);       // ✅ alag state — kabhi undefined nahi hogi
  const [viewNotif, setViewNotif]     = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const { baseUrl } = useContext(AppContext);

  const isApi         = apiNotifs.length > 0;
  const filteredNotifs = activeFilter === "All"
    ? notifs
    : notifs.filter((n) => n.category === activeFilter);
  const displayNotifs = isApi ? apiNotifs : filteredNotifs; // ✅ notification.length crash hata diya

  const unreadCount = displayNotifs.filter(n => !(isApi ? n.status : n.read)).length;
  const totalCount  = displayNotifs.length;

//   const FILTERS = ["All", "Distributor", "Payment", "Dispute", "Subscription", "System"];

  const markRead = (id) => {
    if (isApi) setApiNotifs(prev => prev.map(n => n.id === id ? { ...n, status: true } : n));
    else       setNotifs(prev    => prev.map(n => n.id === id ? { ...n, read:   true } : n));
  };

  const markAllRead = () => {
    if (isApi) setApiNotifs(prev => prev.map(n => ({ ...n, status: true })));
    else       setNotifs(prev    => prev.map(n => ({ ...n, read:   true })));
  };

  const handleView = (notif) => {
    markRead(notif.id);
    setViewNotif(notif);
  };

  const viewAllNotifications = (adminId) => {
    const formData = new FormData();
    formData.append("mwadmin_id", adminId); // ✅ backend expects mwadmin_id

    axios
      .post(`${baseUrl}/admin/notification/viewAllNotifications`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then((response) => {
        console.log(response.data)
        if (response.data.success === true) {
          setApiNotifs(response.data.notifications || []); // ✅ plural + crash guard
        }
      })
      .catch((error) => {
        console.log("API unavailable, using mock data:", error.message);
      });
  }
  useEffect(() => {
    const adminId = localStorage.getItem("adminId");
    if (!adminId) return;
    else{
        viewAllNotifications(adminId);
    }

    
  }, []);

  return (
    <div className="adminNotif-page">

      <div className="adminNotif-header-row">
        <div className="adminNotif-title">
          <h2>Notifications</h2>
          <p>{unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}` : "All notifications read"}</p>
        </div>
        <button className="adminNotif-markall-btn" onClick={markAllRead} disabled={unreadCount === 0}>
          <Check size={14} /> Mark All as Read
        </button>
      </div>

      <div className="adminNotif-stats-row">
        <div className="adminNotif-stat-card">
          <div className="adminNotif-stat-icon blue"><BellIcon size={22} /></div>
          <div className="adminNotif-stat-info"><span>Total</span><strong>{totalCount}</strong></div>
        </div>
        <div className="adminNotif-stat-card">
          <div className="adminNotif-stat-icon orange"><AlertTriangle size={22} /></div>
          <div className="adminNotif-stat-info"><span>Unread</span><strong>{unreadCount}</strong></div>
        </div>
        <div className="adminNotif-stat-card">
          <div className="adminNotif-stat-icon green"><Check size={22} /></div>
          <div className="adminNotif-stat-info"><span>Read</span><strong>{totalCount - unreadCount}</strong></div>
        </div>
      </div>

      <div className="adminNotif-filter-row">
        {/* {FILTERS.map((f) => (
          <button key={f} className={`adminNotif-filter-btn ${activeFilter === f ? "active" : ""}`} onClick={() => setActiveFilter(f)}>
            {f}
          </button>
        ))} */}
      </div>

      <div className="adminNotif-list-card">
        {displayNotifs.length === 0 ? (
          <div className="adminNotif-empty"><BellIcon size={48} /><p>No notifications found</p></div>
        ) : (
          displayNotifs.map((notif) => {
            const type   = notif.type  || "system";
            const title  = notif.title || "Notification";
            const desc   = notif.description || notif.desc || "";
            const time   = notif.created_at  || notif.time || "";
            const isRead = isApi ? notif.status : notif.read;
            const { Icon, color } = ICON_MAP[type] || { Icon: BellIcon, color: "gray" };

            return (
              <div key={notif.id} className={`adminNotif-row ${!isRead ? "unread" : ""}`}>
                <div className={`adminNotif-icon-wrap ${color}`}><Icon size={18} /></div>
                <div className="adminNotif-text">
                  <span className="adminNotif-type">
                    {title}
                    <span className={`adminNotif-badge ${color}`}>{notif.category || type}</span>
                  </span>
                  <span className="adminNotif-desc">{desc}</span>
                  <span className="adminNotif-time">{time}</span>
                </div>
                <div className="adminNotif-actions">
                  {!isRead && <span className="adminNotif-dot" />}
                  {!isRead && (
                    <button className="adminNotif-read-btn" title="Mark as read" onClick={() => markRead(notif.id)}>
                      <Check size={16} />
                    </button>
                  )}
                  <button className="adminNotif-view-btn" title="View details" onClick={() => handleView(notif)}>
                    <Eye size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {viewNotif && <NotifDetailModal notif={viewNotif} onClose={() => setViewNotif(null)} />}
    </div>
  );
};

const AdminNotifications = () => (
  <AdminMasterLayout>
    <AdminNotificationsContent />
  </AdminMasterLayout>
);

export default AdminNotifications;