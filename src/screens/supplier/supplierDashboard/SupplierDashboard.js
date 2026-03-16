import React, { useState } from 'react';
import { Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import {
  Users, Droplets, TrendingUp, CreditCard, QrCode,
  AlertTriangle, DollarSign, X, ScanLine,
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import SupplierMasterLayout from '../../../layouts/supplier/SupplierMasterLayout';
import '../../../assets/styles/supplier/SupplierDashboard.css';

/* ══════════════════════════════════════════════════
   QR MODAL
══════════════════════════════════════════════════ */
const QRModal = ({ onClose }) => {
  const [scanned, setScanned] = useState(false);

  const handleSimulate = () => {
    setScanned(true);
    setTimeout(() => {
      setScanned(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="sdash-qr-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="sdash-qr-modal">
        {/* Head */}
        <div className="sdash-qr-modal__head">
          <div>
            <h3 className="sdash-qr-modal__title">Scan Distributor QR</h3>
            <p className="sdash-qr-modal__sub">
              Point your camera at the distributor's QR code to record supply
            </p>
          </div>
          <button className="sdash-qr-modal__close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Camera Preview */}
        <div className={`sdash-qr-preview ${scanned ? 'sdash-qr-preview--scanned' : ''}`}>
          {scanned ? (
            <div className="sdash-qr-preview__success">
              <div className="sdash-qr-preview__success-icon">✓</div>
              <p className="sdash-qr-preview__success-text">QR Scanned!</p>
            </div>
          ) : (
            <>
              {/* QR Icon SVG — matches reference */}
              <div className="sdash-qr-preview__icon">
                <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Top-left square */}
                  <rect x="4"  y="4"  width="26" height="26" rx="3" stroke="#344256" strokeWidth="4" fill="none"/>
                  <rect x="12" y="12" width="10" height="10" rx="1" fill="#344256"/>
                  {/* Top-right square */}
                  <rect x="42" y="4"  width="26" height="26" rx="3" stroke="#344256" strokeWidth="4" fill="none"/>
                  <rect x="50" y="12" width="10" height="10" rx="1" fill="#344256"/>
                  {/* Bottom-left square */}
                  <rect x="4"  y="42" width="26" height="26" rx="3" stroke="#344256" strokeWidth="4" fill="none"/>
                  <rect x="12" y="50" width="10" height="10" rx="1" fill="#344256"/>
                  {/* Data dots */}
                  <rect x="42" y="42" width="8"  height="8"  rx="1" fill="#344256"/>
                  <rect x="55" y="42" width="8"  height="8"  rx="1" fill="#344256"/>
                  <rect x="42" y="55" width="8"  height="8"  rx="1" fill="#344256"/>
                  <rect x="55" y="55" width="14" height="14" rx="1" fill="#344256"/>
                </svg>
              </div>
              {/* Corner scan frame */}
              <div className="sdash-qr-preview__frame">
                <span className="sdash-qr-frame-tl" />
                <span className="sdash-qr-frame-tr" />
                <span className="sdash-qr-frame-bl" />
                <span className="sdash-qr-frame-br" />
              </div>
              <p className="sdash-qr-preview__hint">Camera preview will appear here</p>
              <p className="sdash-qr-preview__sub">Position QR code within the frame</p>
            </>
          )}
        </div>

        {/* Simulate Button */}
        {!scanned && (
          <button className="sdash-qr-simulate-btn" onClick={handleSimulate}>
            <ScanLine size={18} />
            Simulate QR Scan
          </button>
        )}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   MAIN DASHBOARD
══════════════════════════════════════════════════ */
const SupplierDashboard = () => {
  const navigate   = useNavigate();
  const [showQR, setShowQR] = useState(false);

  const stats = [
    { id: 1, title: 'Total Distributors', value: '8',            trend: '+1 this month',         icon: Users,      bg: '#dbeafe', color: '#2563eb' },
    { id: 2, title: "Today's Supply",     value: '230L',         trend: 'Across 5 distributors', icon: Droplets,   bg: '#d1fae5', color: '#059669' },
    { id: 3, title: 'Monthly Revenue',    value: 'PKR 162,000',  trend: '+15% vs last month',    icon: TrendingUp, bg: '#fef3c7', color: '#f59e0b' },
    { id: 4, title: 'Pending Payments',   value: 'PKR 75,500',   trend: '3 distributors',        icon: CreditCard, bg: '#fee2e2', color: '#dc2626' },
  ];

  const weeklyData = [
    { day: 'Mon', liters: 200 }, { day: 'Tue', liters: 220 }, { day: 'Wed', liters: 210 },
    { day: 'Thu', liters: 240 }, { day: 'Fri', liters: 205 }, { day: 'Sat', liters: 180 }, { day: 'Sun', liters: 150 },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 140000 }, { month: 'Feb', revenue: 150000 }, { month: 'Mar', revenue: 145000 },
    { month: 'Apr', revenue: 155000 }, { month: 'May', revenue: 152000 }, { month: 'Jun', revenue: 162000 },
  ];

  const missedDeliveries = [
    { name: 'City Fresh Milk',  expected: '40L',             time: 'today' },
    { name: 'Punjab Dairy Co',  expected: '80L', delivered: '50L', time: 'yesterday' },
    { name: 'Fresh Start Dairy', expected: '30L',            time: '2 days ago' },
  ];

  const disputes = [
    { name: 'M. Distributor', issue: 'Quality complaint',   time: 'today' },
    { name: 'Ali Dairy Hub',  issue: 'Short supply claimed', time: 'yesterday' },
  ];

  const payments = [
    { name: 'M. Distributor',  supplied: '800L', due: 'PKR 35,000', status: 'pending' },
    { name: 'Ali Dairy Hub',   supplied: '600L', due: 'PKR 0',      status: 'paid' },
    { name: 'City Fresh Milk', supplied: '400L', due: 'PKR 18,500', status: 'overdue' },
  ];

  return (
    <SupplierMasterLayout>
      <div className="supplier-dashboard-wrapper">

        {/* ── Header ── */}
        <div className="supplier-dashboard-header">
          <div>
            <h1 className="supplier-dashboard-title">Supplier Dashboard</h1>
            <p className="supplier-dashboard-subtitle">Welcome back! Here's your supply overview.</p>
          </div>
          <div className="supplier-dashboard-actions">
            <Button
              className="supplier-dashboard-record-btn"
              onClick={() => navigate('/supplier/payments')}
            >
              <CreditCard size={18} />
              Record Payment
            </Button>
            <Button
              className="supplier-dashboard-qr-btn"
              onClick={() => setShowQR(true)}
            >
              <QrCode size={18} />
              Scan QR
            </Button>
          </div>
        </div>

        {/* ── Stat Cards ── */}
        <Row className="g-3 g-lg-4">
          {stats.map((stat, i) => (
            <Col xs={12} sm={6} xl={3} key={stat.id}>
              <Card className="supplier-dashboard-stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <Card.Body>
                  <div className="supplier-dashboard-stat-header">
                    <div>
                      <span className="supplier-dashboard-stat-label">{stat.title}</span>
                      <h3 className="supplier-dashboard-stat-value">{stat.value}</h3>
                    </div>
                    <div className="supplier-dashboard-stat-icon-box" style={{ backgroundColor: stat.bg }}>
                      <stat.icon size={24} style={{ color: stat.color }} strokeWidth={2} />
                    </div>
                  </div>
                  <div className="supplier-dashboard-stat-footer">
                    <span className="supplier-dashboard-stat-trend">{stat.trend}</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* ── Charts ── */}
        <Row className="g-3 g-lg-4 mt-1">
          <Col xs={12} lg={6}>
            <Card className="supplier-dashboard-chart-card">
              <Card.Body>
                <h4 className="supplier-dashboard-chart-title">Weekly Supply (Liters)</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day"   tick={{ fontSize: 12, fill: '#344256' }} />
                    <YAxis                tick={{ fontSize: 12, fill: '#344256' }} />
                    <Tooltip />
                    <Bar dataKey="liters" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={12} lg={6}>
            <Card className="supplier-dashboard-chart-card">
              <Card.Body>
                <h4 className="supplier-dashboard-chart-title">Monthly Revenue (PKR)</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#344256' }} />
                    <YAxis               tick={{ fontSize: 12, fill: '#344256' }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#8b5cf6"
                      strokeWidth={4}
                      dot={{ fill: '#fff', stroke: '#8b5cf6', strokeWidth: 3, r: 5 }}
                      activeDot={{ r: 7, fill: '#8b5cf6', strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ── Alert Lists ── */}
        <Row className="g-3 g-lg-4 mt-1">
          {/* Missed Deliveries → Supply Diary */}
          <Col xs={12} lg={6}>
            <Card className="supplier-dashboard-list-card">
              <Card.Body>
                <div className="supplier-dashboard-list-header">
                  <div className="supplier-dashboard-list-icon">
                    <AlertTriangle size={20} />
                  </div>
                  <h4 className="supplier-dashboard-list-title">Missed Delivery Alerts</h4>
                  <span
                    className="supplier-dashboard-view-all"
                    onClick={() => navigate('/supplier/supply-diary')}
                  >
                    View All
                  </span>
                </div>
                {missedDeliveries.map((d, i) => (
                  <div key={i} className="supplier-dashboard-list-item">
                    <div>
                      <span className="supplier-dashboard-list-name">{d.name}</span>
                      <span className="supplier-dashboard-list-detail">
                        Expected: {d.expected}
                        {d.delivered ? ` • Delivered: ${d.delivered}` : ''} • {d.time}
                      </span>
                    </div>
                    <Badge bg={d.delivered ? 'secondary' : 'danger'}>
                      {d.delivered ? 'Partial' : 'Missed'}
                    </Badge>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>

          {/* Disputes → Disputes Screen */}
          <Col xs={12} lg={6}>
            <Card className="supplier-dashboard-list-card">
              <Card.Body>
                <div className="supplier-dashboard-list-header">
                  <div className="supplier-dashboard-list-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>
                    <AlertTriangle size={20} />
                  </div>
                  <h4 className="supplier-dashboard-list-title">Latest Disputes</h4>
                  <span
                    className="supplier-dashboard-view-all"
                    onClick={() => navigate('/supplier/disputes')}
                  >
                    View All
                  </span>
                </div>
                {disputes.map((d, i) => (
                  <div key={i} className="supplier-dashboard-list-item">
                    <div>
                      <span className="supplier-dashboard-list-name">{d.name}</span>
                      <span className="supplier-dashboard-list-detail">{d.issue} • {d.time}</span>
                    </div>
                    <Badge bg="danger">Open</Badge>
                  </div>
                ))}
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ── Payment Summary → My Distributors ── */}
        <Card className="supplier-dashboard-payment-card mt-3">
          <Card.Body>
            <div className="supplier-dashboard-list-header">
              <div className="supplier-dashboard-list-icon" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                <DollarSign size={20} />
              </div>
              <h4 className="supplier-dashboard-list-title">Distributor Payment Summary</h4>
              <span
                className="supplier-dashboard-view-all"
                onClick={() => navigate('/supplier/distributors')}
              >
                View All
              </span>
            </div>
            <div className="supplier-dashboard-payment-table">
              <div className="supplier-dashboard-payment-row supplier-dashboard-payment-header">
                <span>Distributor</span>
                <span>This Month Supplied</span>
                <span>Amount Due</span>
                <span>Status</span>
              </div>
              {payments.map((p, i) => (
                <div key={i} className="supplier-dashboard-payment-row">
                  <span>{p.name}</span>
                  <span>{p.supplied}</span>
                  <span className={p.due !== 'PKR 0' ? 'text-danger fw-bold' : 'text-dark fw-semibold'}>
                    {p.due}
                  </span>
                  <Badge bg={p.status === 'paid' ? 'dark' : p.status === 'overdue' ? 'danger' : 'secondary'}>
                    {p.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

      </div>

      {/* QR Modal */}
      {showQR && <QRModal onClose={() => setShowQR(false)} />}

    </SupplierMasterLayout>
  );
};

export default SupplierDashboard;