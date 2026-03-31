import React, { useContext, useEffect, useState } from "react";
import {
  Check, Eye, X, Users, CreditCard,
  AlertTriangle, Package, UserMinus, Bell,
} from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout";
import "../../../assets/styles/distributor/DistributorNotifications.css";
import AppContext from "../../../context/AppContext";
import axios from "axios";

/* =============================================
   ICON MAP per type
   ============================================= */
const ICON_MAP = {
  subscription: { Icon: Users,      color: "green"  },
  payment:      { Icon: CreditCard,  color: "blue"   },
  dispute:      { Icon: AlertTriangle, color: "red"  },
  supply:       { Icon: Package,     color: "teal"   },
  cancel:       { Icon: UserMinus,   color: "orange" },
  overdue:      { Icon: CreditCard,  color: "red"    },
};

/* =============================================
   MOCK DATA
   ============================================= */
const INITIAL_NOTIFS = [
  {
    id: 1,
    type: "subscription",
    title: "New Subscription Request",
    desc: "Hassan Ali has requested a milk subscription in DHA Phase 5",
    time: "2 hours ago",
    read: false,
    detail: "Hassan Ali from House 45, DHA Phase 5 has submitted a new milk subscription request. Requested daily quantity: 2L. Please review and approve or reject this request from the Customers section.",
    category: "Subscription",
  },
  {
    id: 2,
    type: "payment",
    title: "Payment Received",
    desc: "Ali Ahmed has paid PKR 3,600 for March billing",
    time: "5 hours ago",
    read: true,
    detail: "Ali Ahmed paid PKR 3,600 via Cash for March 2024 billing. Payment recorded at 2:30 PM today. Transaction ref: TXN-20240315-001.",
    category: "Payment",
  },
  {
    id: 3,
    type: "dispute",
    title: "New Dispute Filed",
    desc: "Sara Khan filed a dispute about short delivery",
    time: "1 day ago",
    read: true,
    detail: "Sara Khan (Gulberg III) has filed a dispute regarding short delivery on March 14, 2024. Reported: received 1L instead of 1.5L. Please review the dispute from the Disputes & Support section.",
    category: "Dispute",
  },
  {
    id: 4,
    type: "supply",
    title: "Supply Received",
    desc: "Farmer Abdul delivered 50L of milk this morning",
    time: "1 day ago",
    read: true,
    detail: "Farmer Abdul delivered 50 liters of milk at 5:00 AM. Quality recorded as Good. This has been added to your current stock inventory automatically.",
    category: "Supply",
  },
  {
    id: 5,
    type: "cancel",
    title: "Subscription Cancelled",
    desc: "Fatima Noor has cancelled her subscription",
    time: "2 days ago",
    read: true,
    detail: "Fatima Noor (DHA Phase 6) has cancelled her milk subscription effective immediately. Her daily delivery of 2L has been stopped. You can re-activate her subscription from the Customers section.",
    category: "Subscription",
  },
  {
    id: 6,
    type: "overdue",
    title: "Payment Overdue",
    desc: "Usman Tariq's payment of PKR 2,400 is overdue by 5 days",
    time: "3 days ago",
    read: true,
    detail: "Usman Tariq (Johar Town) has not paid PKR 2,400 for March billing. Payment was due on March 10, 2024 and is now 5 days overdue. Consider sending a reminder from the Payments section.",
    category: "Payment",
  },
];

/* =============================================
   NOTIFICATION DETAIL MODAL
   ============================================= */
const NotifDetailModal = ({ notif, onClose }) => {
  if (!notif) return null;
  const { Icon, color } = ICON_MAP[notif.type] || { Icon: Bell, color: "gray" };

  return (
    <div className="distNotif-overlay" onClick={onClose}>
      <div className="distNotif-modal" onClick={(e) => e.stopPropagation()}>
        <button className="distNotif-modal-close" onClick={onClose}><X size={18}/></button>

        <div className="distNotif-modal-header">
          <h4>{notif.title}</h4>
        </div>

        {/* Meta row */}
        <div className="distNotif-modal-meta">
          <div className={`distNotif-modal-meta-icon ${color}`}>
            <Icon size={16}/>
          </div>
          <div>
            <span className="distNotif-modal-meta-time">{notif.time}</span>
            <span className="distNotif-modal-meta-cat">{notif.category}</span>
          </div>
        </div>

        {/* Body */}
        <p className="distNotif-modal-body">{notif.detail}</p>

        <button className="distNotif-modal-close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
};

/* =============================================
   MAIN PAGE
   ============================================= */
const NotificationsContent = () => {
  const [notifs, setNotifs]       = useState(INITIAL_NOTIFS);
  const [viewNotif, setViewNotif] = useState(null);
  const [notification, setNotification] = useState([]);
  const [showAll, setShowAll] = useState();
  const { baseUrl } = useContext(AppContext);

  const unreadCount = notifs.filter((n) => !n.read).length;

  /* Mark single as read */
  const markRead = (id) => {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  /* Mark all as read */
  const markAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  /* View + auto-mark-read */
  const handleView = (notif) => {
    markRead(notif.id);
    setViewNotif(notif);
  };

  const viewAllNotifications = (distributorId) => {
      const formData = new FormData();
      formData.append("mwdistributor_id", distributorId)
      // formData.append("for", "distributor")
      axios
        .post(
          `${baseUrl}/distributor/notification/viewAllNotifications`, 
          formData,
           {headers:{"Content-type":"multipart-formdata"}}
        )
        .then((response) => {
          console.log(response.data)
          if (response.data.success == true) {
            console.log("all customers", response.data.notification);
            setNotification(response.data.notification);
          }
          // else{
          //   response
          // }
        })
        .catch((error) => {
          console.log(error);
        });
    };

    useEffect(() => {
        const distributorId = localStorage.getItem("distributorId");
        console.log("distributor id" , distributorId);
        // setDistributorId(distributorId);
        viewAllNotifications(distributorId);
        // getAll();
      }, []);
  return (
    <div className="distNotif-page">

      {/* Header */}
      <div className="distNotif-header-row">
        <div className="distNotif-title">
          <h2>Notifications</h2>
          <p>
            {unreadCount > 0
              ? `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
              : "All notifications read"}
          </p>
        </div>
        <button
          className="distNotif-markall-btn"
          onClick={markAllRead}
          disabled={unreadCount === 0}
          style={{ opacity: unreadCount === 0 ? 0.45 : 1 }}
        >
          <Check size={14}/> Mark All as Read
        </button>
      </div>

      {/* Notifications List */}
      <div className="distNotif-list-card">
        {notification === null && notification.length === 0 ? (
          <div className="distNotif-empty">No notifications yet</div>
        ) : (
          // notifs.map((notif) => {
            // const { Icon, color } = ICON_MAP[notif.type] || { Icon: Bell, color: "gray" };
// {notification.length > 0 ? ():()}
            notification.map((notif) => {
            return (
              <div
                key={notif.id}
                className={`distNotif-row ${!notif.status ? "unread" : ""}`}
              >
                {/* Icon */}
{/*                 <div className={`distNotif-icon-wrap ${color}`}>
 */}                
 <div className={`distNotif-icon-wrap`}>
                  <Icon size={16}/>
                </div>

                {/* Text */}
                <div className="distNotif-text">
                  <span className="distNotif-type">{notif.title}</span>
                  <span className="distNotif-desc">{notif.description}</span>
                  <span className="distNotif-time">{notif.created_at}</span>
                </div>

                {/* Actions */}
                <div className="distNotif-actions">
                  {/* Green dot for unread */}
                  {!notif.status && <span className="distNotif-dot"/>}

                  {/* Mark as read tick — only show on unread */}
                  {!notif.status &&   (
                    <button
                      className="distNotif-read-btn"
                      title="Mark as read"
                      onClick={() => markRead(notif.id)}
                    >
                      <Check size={16}/>
                    </button>
                  )}

                  {/* View eye */}
                  <button
                    className="distNotif-view-btn"
                    title="View details"
                    onClick={() => handleView(notif)}
                  >
                    <Eye size={16}/>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Detail Modal */}
      {viewNotif && (
        <NotifDetailModal
          notif={viewNotif}
          onClose={() => setViewNotif(null)}
        />
      )}
    </div>
  );
};

const DistributorNotifications = () => (
  <DistributorMasterLayout>
    <NotificationsContent />
  </DistributorMasterLayout>
);

export default DistributorNotifications;