import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  CreditCard, AlertTriangle, Bell, Clock, Users, Eye, CheckCircle, X,
} from "lucide-react";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";
import "../../../assets/styles/supplier/SupplierNotifications.css";

/* ══════════════════════════════════════════════════
   MOCK DATA
══════════════════════════════════════════════════ */
const ALL_NOTIFICATIONS = [
  {
    id: 1,
    type: "payment",
    title: "Payment Received",
    message: "M. Distributor paid PKR 35,000 via Bank Transfer",
    time: "2 hours ago",
    read: false,
    detail: "Payment of PKR 35,000 has been received from M. Distributor via Bank Transfer. Transaction ID: TXN-2024-0325-001. The amount has been credited to your account.",
  },
  {
    id: 2,
    type: "dispute",
    title: "New Dispute",
    message: "Ali Dairy Hub raised a quality complaint",
    time: "5 hours ago",
    read: false,
    detail: "Ali Dairy Hub has raised a new dispute regarding milk quality in the morning batch on 24-Mar-2024. Dispute ID: D-102. Please review and respond.",
  },
  {
    id: 3,
    type: "bell",
    title: "Supply Confirmed",
    message: "City Fresh Milk confirmed 40L delivery",
    time: "1 day ago",
    read: true,
    detail: "City Fresh Milk has confirmed receipt of 40L milk delivery on 24-Mar-2024. The supply diary has been updated accordingly.",
  },
  {
    id: 4,
    type: "payment",
    title: "Payment Overdue",
    message: "Fresh Start Dairy payment overdue by 5 days",
    time: "2 days ago",
    read: true,
    detail: "Fresh Start Dairy has an overdue payment of PKR 18,500 which was due on 20-Mar-2024. Please follow up with the distributor.",
  },
  {
    id: 5,
    type: "user",
    title: "New Distributor",
    message: "Punjab Dairy Co has been added to your network",
    time: "3 days ago",
    read: true,
    detail: "Punjab Dairy Co has joined your distributor network. You can now assign supply entries and manage pricing for this distributor.",
  },
  {
    id: 6,
    type: "dispute",
    title: "Dispute Resolved",
    message: "Dispute D-103 has been resolved",
    time: "4 days ago",
    read: true,
    detail: "Dispute D-103 raised by City Fresh Milk regarding payment delay has been resolved. Both parties have agreed on the settlement.",
  },
];

const PAGE_SIZE = 5;

const TYPE_ICON = {
  payment:  CreditCard,
  dispute:  AlertTriangle,
  bell:     Bell,
  user:     Users,
};

/* ══════════════════════════════════════════════════
   DETAIL MODAL
══════════════════════════════════════════════════ */
const NotifDetailModal = ({ notif, onClose }) => (
  <div className="snotif-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="snotif-modal snotif-anim-in">
      <div className="snotif-modal__head">
        <h3 className="snotif-modal__title">{notif.title}</h3>
        <button className="snotif-modal__close" onClick={onClose}><X size={17} /></button>
      </div>
      <p className="snotif-modal__time">{notif.time}</p>
      <p className="snotif-modal__body">{notif.detail}</p>
      <div className="snotif-modal__footer">
        <button className="snotif-modal__close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  </div>
);

/* ══════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════ */
const SupplierNotifications = () => {
  const [notifications, setNotifications] = useState(ALL_NOTIFICATIONS);
  const [page,          setPage]          = useState(1);
  const [activeNotif,   setActiveNotif]   = useState(null);
  const [visible,       setVisible]       = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const unread     = notifications.filter(n => !n.read).length;
  const totalPages = Math.ceil(notifications.length / PAGE_SIZE);
  const paged      = notifications.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const markAllRead = () =>
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));

  const markRead = id =>
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  const openNotif = notif => {
    markRead(notif.id);
    setActiveNotif(notif);
  };

  return (
    <SupplierMasterLayout>
      <div className={`snotif-wrapper ${visible ? "snotif-wrapper--loaded" : ""}`}>
        <Container fluid className="snotif-container">

          {/* ── Header ── */}
          <Row className="snotif-header align-items-center mb-4">
            <Col>
              <h1 className="snotif-header__title">Notifications</h1>
              <p className="snotif-header__sub">
                {unread > 0 ? `${unread} unread notification${unread > 1 ? "s" : ""}` : "All caught up!"}
              </p>
            </Col>
            <Col xs="auto">
              {unread > 0 && (
                <button className="snotif-mark-all-btn" onClick={markAllRead}>
                  <CheckCircle size={14} />
                  Mark All as Read
                </button>
              )}
            </Col>
          </Row>

          {/* ── List ── */}
          <div className="snotif-list snotif-anim" style={{ animationDelay: "0.1s" }}>
            {paged.length === 0 ? (
              <div className="snotif-empty">No notifications on this page</div>
            ) : paged.map((n, i) => {
              const Icon = TYPE_ICON[n.type] || Bell;
              return (
                <div
                  key={n.id}
                  className={`snotif-item ${!n.read ? "snotif-item--unread" : ""} snotif-item-anim`}
                  style={{ animationDelay: `${0.12 + i * 0.06}s` }}
                >
                  {/* Left accent bar for unread */}
                  {!n.read && <span className="snotif-item__accent" />}

                  <div className="snotif-item__icon-wrap">
                    <Icon size={17} strokeWidth={1.8} />
                  </div>

                  <div className="snotif-item__content">
                    <p className="snotif-item__title">{n.title}</p>
                    <p className="snotif-item__msg">{n.message}</p>
                    <p className="snotif-item__time">{n.time}</p>
                  </div>

                  <div className="snotif-item__actions">
                    {!n.read && <span className="snotif-item__new-badge">New</span>}
                    <button
                      className="snotif-item__eye-btn"
                      title="View detail"
                      onClick={() => openNotif(n)}
                    >
                      <Eye size={16} />
                    </button>
                    {!n.read && (
                      <button
                        className="snotif-item__read-btn"
                        title="Mark as read"
                        onClick={() => markRead(n.id)}
                      >
                        <CheckCircle size={16} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Pagination ── */}
          <div className="snotif-pagination snotif-anim" style={{ animationDelay: "0.3s" }}>
            <span className="snotif-pagination__info">
              Page {page} of {totalPages}
            </span>
            <div className="snotif-pagination__btns">
              <button
                className={`snotif-pagination__btn ${page === 1 ? "snotif-pagination__btn--disabled" : ""}`}
                onClick={() => page > 1 && setPage(p => p - 1)}
                disabled={page === 1}
              >
                ‹ Previous
              </button>
              <button
                className={`snotif-pagination__btn ${page === totalPages ? "snotif-pagination__btn--disabled" : ""}`}
                onClick={() => page < totalPages && setPage(p => p + 1)}
                disabled={page === totalPages}
              >
                Next ›
              </button>
            </div>
          </div>

        </Container>
      </div>

      {activeNotif && (
        <NotifDetailModal notif={activeNotif} onClose={() => setActiveNotif(null)} />
      )}
    </SupplierMasterLayout>
  );
};

export default SupplierNotifications;