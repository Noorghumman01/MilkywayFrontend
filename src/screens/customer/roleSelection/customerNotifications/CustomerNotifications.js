import React, { useState } from 'react';
import { CheckCheck } from 'lucide-react';
import CustomerMasterLayout from '../../../../layouts/customer/CustomerMasterLayout';
import '../../../../assets/styles/customer/CustomerNotifications.css';

const INITIAL = [
  { id: 1, icon: 'bi-droplet-fill',   iconColor: '#22c55e',  iconBg: 'rgba(34,197,94,0.1)',   title: 'Milk Delivered',    desc: '2L milk delivered at 6:15 AM today',       date: 'Feb 27, 2026 · 6:15 AM', read: false },
  { id: 2, icon: 'bi-exclamation-triangle-fill', iconColor: '#f59e0b', iconBg: 'rgba(245,158,11,0.1)', title: 'Missed Delivery',   desc: 'No delivery recorded for Feb 25',           date: 'Feb 25, 2026 · 8:00 AM', read: false },
  { id: 3, icon: 'bi-credit-card-fill', iconColor: 'var(--secondary-color)', iconBg: 'rgba(62,150,231,0.1)', title: 'Payment Received', desc: 'Rs 3,000 payment recorded successfully',   date: 'Feb 15, 2026 · 2:30 PM', read: false },
  { id: 4, icon: 'bi-chat-left-text-fill', iconColor: '#f59e0b', iconBg: 'rgba(245,158,11,0.1)', title: 'Dispute Updated',   desc: 'Your dispute #TKT-098 has been resolved',   date: 'Feb 18, 2026 · 10:00 AM', read: true  },
  { id: 5, icon: 'bi-droplet-fill',   iconColor: '#22c55e',  iconBg: 'rgba(34,197,94,0.1)',   title: 'Milk Delivered',    desc: '2L milk delivered at 6:20 AM today',       date: 'Feb 26, 2026 · 6:20 AM', read: true  },
  { id: 6, icon: 'bi-credit-card-fill', iconColor: 'var(--secondary-color)', iconBg: 'rgba(62,150,231,0.1)', title: 'Bill Generated',    desc: 'Your February 2026 bill is Rs 7,200',      date: 'Feb 1, 2026 · 12:00 AM', read: true  },
];

const CustomerNotifications = () => {
  const [notifs, setNotifs] = useState(INITIAL);

  const unreadCount = notifs.filter(n => !n.read).length;

  const markAllRead = () => setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  const markRead    = (id) => setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <CustomerMasterLayout>
      <div className="cnotif-wrapper">

        <div className="cnotif-header">
          <div>
            <h1 className="cnotif-title">Notifications</h1>
            <p className="cnotif-subtitle">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button className="cnotif-markall-btn" onClick={markAllRead}>
              <CheckCheck size={15} className="me-1" /> Mark All as Read
            </button>
          )}
        </div>

        <div className="cnotif-card">
          {notifs.map((n, i) => (
            <div
              key={n.id}
              className={`cnotif-item${!n.read ? ' cnotif-item--unread' : ''}${i < notifs.length - 1 ? ' cnotif-item--bordered' : ''}`}
              onClick={() => markRead(n.id)}
            >
              <div className="cnotif-item__icon-wrap" style={{ background: n.iconBg }}>
                <i className={`bi ${n.icon}`} style={{ color: n.iconColor }} />
              </div>
              <div className="cnotif-item__body">
                <div className="cnotif-item__title-row">
                  <span className="cnotif-item__title">{n.title}</span>
                  {!n.read && <span className="cnotif-item__dot" />}
                </div>
                <p className="cnotif-item__desc">{n.desc}</p>
                <p className="cnotif-item__date">{n.date}</p>
              </div>
              <button
                className="cnotif-item__check"
                title="Mark as read"
                onClick={e => { e.stopPropagation(); markRead(n.id); }}
              >
                <i className="bi bi-check-circle" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </CustomerMasterLayout>
  );
};

export default CustomerNotifications;