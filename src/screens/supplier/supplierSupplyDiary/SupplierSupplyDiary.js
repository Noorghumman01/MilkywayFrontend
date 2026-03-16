import React, { useState, useRef, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  BookOpen,
  Plus,
  Search,
  QrCode,
  Smartphone,
  X,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Droplets,
  Check,
} from "lucide-react";
import "../../../assets/styles/supplier/SupplierSupplyDiary.css";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";

/* =============================================
   MOCK DATA
   ============================================= */
const INITIAL_ENTRIES = [
  {
    id: 1,
    date: "2024-03-25",
    time: "06:30 AM",
    distributor: "M. Distributor",
    liters: 100,
    ratePerL: 80,
    total: 8000,
    status: "confirmed",
    hasDispute: false,
  },
  {
    id: 2,
    date: "2024-03-25",
    time: "07:00 AM",
    distributor: "Ali Dairy Hub",
    liters: 60,
    ratePerL: 82,
    total: 4920,
    status: "confirmed",
    hasDispute: true,
  },
  {
    id: 3,
    date: "2024-03-25",
    time: "07:30 AM",
    distributor: "City Fresh Milk",
    liters: 40,
    ratePerL: 78,
    total: 3120,
    status: "pending",
    hasDispute: false,
  },
  {
    id: 4,
    date: "2024-03-24",
    time: "06:30 AM",
    distributor: "M. Distributor",
    liters: 100,
    ratePerL: 80,
    total: 8000,
    status: "confirmed",
    hasDispute: false,
  },
  {
    id: 5,
    date: "2024-03-24",
    time: "07:15 AM",
    distributor: "Punjab Dairy Co",
    liters: 80,
    ratePerL: 80,
    total: 6400,
    status: "confirmed",
    hasDispute: false,
  },
];

const DISTRIBUTORS = [
  "M. Distributor",
  "Ali Dairy Hub",
  "City Fresh Milk",
  "Punjab Dairy Co",
  "Karachi Dairy Hub",
];

/* =============================================
   STAT CARD
   ============================================= */
const StatCard = ({ icon: Icon, label, value }) => (
  <Col xs={12} sm={6} xl={3}>
    <div className="suppDiary-stat-card">
      <div className="suppDiary-stat-icon">
        <Icon size={20} />
      </div>
      <div className="suppDiary-stat-info">
        <span className="suppDiary-stat-label">{label}</span>
        <h4 className="suppDiary-stat-value">{value}</h4>
      </div>
    </div>
  </Col>
);

/* =============================================
   STATUS BADGE
   ============================================= */
const StatusBadge = ({ status }) => {
  if (status === "confirmed")
    return (
      <span className="suppDiary-badge suppDiary-badge-confirmed">
        Confirmed
      </span>
    );
  return (
    <span className="suppDiary-badge suppDiary-badge-pending">Pending</span>
  );
};

/* =============================================
   RECORD SUPPLY MODAL
   ============================================= */
const RecordSupplyModal = ({ onClose, onSave }) => {
  const [tab, setTab] = useState("scan"); // 'scan' | 'select'
  const [scanned, setScanned] = useState(false);
  const [form, setForm] = useState({
    distributor: "",
    liters: "",
    price: "",
  });

  const handleChange = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSimulateScan = () => {
    setScanned(true);
    setForm((p) => ({ ...p, distributor: "M. Distributor" }));
  };

  const handleSave = () => {
    if (!form.distributor || !form.liters || !form.price) return;
    onSave({
      distributor: form.distributor,
      liters: Number(form.liters),
      ratePerL: Number(form.price),
      total: Number(form.liters) * Number(form.price),
    });
    onClose();
  };

  return (
    <div className="suppDiary-overlay" onClick={onClose}>
      <div
        className="suppDiary-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="suppDiary-modal-header">
          <div>
            <h4 className="suppDiary-modal-title">Record Supply</h4>
            <p className="suppDiary-modal-sub">
              Log today's milk supply to a distributor.
            </p>
          </div>
          <button className="suppDiary-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="suppDiary-modal-tabs">
          <button
            className={`suppDiary-tab-btn ${tab === "scan" ? "active" : ""}`}
            onClick={() => setTab("scan")}
            type="button"
          >
            <QrCode size={15} />
            Scan QR
          </button>
          <button
            className={`suppDiary-tab-btn ${tab === "select" ? "active" : ""}`}
            onClick={() => setTab("select")}
            type="button"
          >
            <Smartphone size={15} />
            Select Distributor
          </button>
        </div>

        {/* Tab Content */}
        {tab === "scan" ? (
          <div className="suppDiary-tab-content">
            {/* QR Camera Box */}
            <div className="suppDiary-qr-box">
              {scanned ? (
                <div className="suppDiary-qr-scanned">
                  <CheckCircle size={36} />
                  <span>QR Scanned: {form.distributor}</span>
                </div>
              ) : (
                <>
                  <QrCodeSVG />
                  <p className="suppDiary-qr-hint">
                    Point camera at distributor's QR code
                  </p>
                </>
              )}
            </div>

            {scanned && (
              <div className="suppDiary-scan-fields">
                <div className="suppDiary-field-row-2">
                  <div className="suppDiary-field">
                    <label>Liters Supplied</label>
                    <input
                      className="suppDiary-input"
                      placeholder="e.g. 100"
                      value={form.liters}
                      onChange={(e) => handleChange("liters", e.target.value)}
                    />
                  </div>
                  <div className="suppDiary-field">
                    <label>Price/Liter (PKR)</label>
                    <input
                      className="suppDiary-input"
                      placeholder="e.g. 80"
                      value={form.price}
                      onChange={(e) => handleChange("price", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            <button
              className="suppDiary-btn-simulate"
              onClick={scanned ? handleSave : handleSimulateScan}
              type="button"
            >
              {scanned ? "Record Supply" : "Simulate QR Scan"}
            </button>
          </div>
        ) : (
          <div className="suppDiary-tab-content">
            <div className="suppDiary-field">
              <label>Distributor</label>
              <select
                className="suppDiary-select"
                value={form.distributor}
                onChange={(e) => handleChange("distributor", e.target.value)}
              >
                <option value="">Select distributor</option>
                {DISTRIBUTORS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="suppDiary-field-row-2">
              <div className="suppDiary-field">
                <label>Liters Supplied</label>
                <input
                  className="suppDiary-input"
                  placeholder="e.g. 100"
                  value={form.liters}
                  onChange={(e) => handleChange("liters", e.target.value)}
                />
              </div>
              <div className="suppDiary-field">
                <label>Price/Liter (PKR)</label>
                <input
                  className="suppDiary-input"
                  placeholder="e.g. 80"
                  value={form.price}
                  onChange={(e) => handleChange("price", e.target.value)}
                />
              </div>
            </div>

            <button
              className="suppDiary-btn-simulate"
              onClick={handleSave}
              type="button"
            >
              Record Supply
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* =============================================
   GENERATE DISPUTE MODAL
   ============================================= */
const DisputeModal = ({ entry, onClose, onSubmit }) => {
  const [reason, setReason] = useState("");

  if (!entry) return null;

  return (
    <div className="suppDiary-overlay" onClick={onClose}>
      <div
        className="suppDiary-modal suppDiary-modal-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="suppDiary-modal-header">
          <div>
            <h4 className="suppDiary-modal-title">Generate Dispute</h4>
            <p className="suppDiary-modal-sub">
              Raise a dispute for supply to {entry.distributor} on {entry.date}
            </p>
          </div>
          <button className="suppDiary-modal-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Supply Summary */}
        <div className="suppDiary-dispute-summary">
          <div className="suppDiary-dispute-row">
            <span>Distributor:</span>
            <strong>{entry.distributor}</strong>
          </div>
          <div className="suppDiary-dispute-row">
            <span>Date:</span>
            <strong>{entry.date}</strong>
          </div>
          <div className="suppDiary-dispute-row">
            <span>Liters:</span>
            <strong>{entry.liters}L</strong>
          </div>
          <div className="suppDiary-dispute-row">
            <span>Total:</span>
            <strong>PKR {entry.total.toLocaleString()}</strong>
          </div>
        </div>

        {/* Reason */}
        <div className="suppDiary-field">
          <label>Reason for Dispute</label>
          <textarea
            className="suppDiary-textarea"
            placeholder="Describe the issue..."
            rows={4}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>

        {/* Footer */}
        <div className="suppDiary-dispute-footer">
          <button
            className="suppDiary-btn-cancel"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
          <button
            className="suppDiary-btn-dispute"
            onClick={() => {
              onSubmit(entry.id, reason);
              onClose();
            }}
            type="button"
          >
            Submit Dispute
          </button>
        </div>
      </div>
    </div>
  );
};

/* =============================================
   QR CODE SVG PLACEHOLDER
   ============================================= */
const QrCodeSVG = () => (
  <svg
    width="72"
    height="72"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginBottom: "12px" }}
  >
    <rect x="10" y="10" width="30" height="30" rx="4" stroke="var(--tertiary-color)" strokeWidth="4" fill="none" opacity="0.5"/>
    <rect x="18" y="18" width="14" height="14" rx="2" fill="var(--tertiary-color)" opacity="0.5"/>
    <rect x="60" y="10" width="30" height="30" rx="4" stroke="var(--tertiary-color)" strokeWidth="4" fill="none" opacity="0.5"/>
    <rect x="68" y="18" width="14" height="14" rx="2" fill="var(--tertiary-color)" opacity="0.5"/>
    <rect x="10" y="60" width="30" height="30" rx="4" stroke="var(--tertiary-color)" strokeWidth="4" fill="none" opacity="0.5"/>
    <rect x="18" y="68" width="14" height="14" rx="2" fill="var(--tertiary-color)" opacity="0.5"/>
    <rect x="50" y="50" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="60" y="50" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="70" y="50" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="80" y="50" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="50" y="60" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="70" y="60" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="50" y="70" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="60" y="70" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="80" y="70" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="60" y="80" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
    <rect x="80" y="80" width="6" height="6" rx="1" fill="var(--tertiary-color)" opacity="0.4"/>
  </svg>
);

/* =============================================
   MAIN COMPONENT
   ============================================= */
const SupplierSupplyDiary = () => {
  const [entries, setEntries] = useState(INITIAL_ENTRIES);
  const [search, setSearch] = useState("");
  const [showRecordModal, setShowRecordModal] = useState(false);
  const [disputeEntry, setDisputeEntry] = useState(null);

  /* Derived stats */
  const today = "2024-03-25";
  const todayEntries = entries.filter((e) => e.date === today);
  const todaySupply = todayEntries.reduce((s, e) => s + e.liters, 0);
  const monthSupply = entries.reduce((s, e) => s + e.liters, 0);
  const todayRevenue = todayEntries.reduce((s, e) => s + e.total, 0);
  const avgDaily = Math.round(monthSupply / 2); // 2 days mock

  /* Filtered entries */
  const filtered = entries.filter((e) =>
    e.distributor.toLowerCase().includes(search.toLowerCase())
  );

  /* Handlers */
  const handleSaveRecord = (data) => {
    const newEntry = {
      id: Date.now(),
      date: today,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      distributor: data.distributor,
      liters: data.liters,
      ratePerL: data.ratePerL,
      total: data.total,
      status: "pending",
      hasDispute: false,
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  const handleSubmitDispute = (id, reason) => {
    setEntries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, hasDispute: true } : e))
    );
  };

  return (
    <SupplierMasterLayout>
    <div className="suppDiary-page">
      <Container fluid className="suppDiary-container">

        {/* ── Page Header ── */}
        <div className="suppDiary-header">
          <div className="suppDiary-header-left">
            <h2 className="suppDiary-title">Supply Diary</h2>
            <p className="suppDiary-subtitle">
              Track your daily milk supply to distributors
            </p>
          </div>
          <button
            className="suppDiary-btn-record"
            onClick={() => setShowRecordModal(true)}
            type="button"
          >
            <Plus size={16} />
            Record Supply
          </button>
        </div>

        {/* ── Stat Cards ── */}
        <Row className="suppDiary-stats-row g-3">
          <StatCard
            icon={Droplets}
            label="Today's Supply"
            value={`${todaySupply}L`}
          />
          <StatCard
            icon={BookOpen}
            label="This Month"
            value={`${monthSupply.toLocaleString()}L`}
          />
          <StatCard
            icon={TrendingUp}
            label="Today's Revenue"
            value={`PKR ${todayRevenue.toLocaleString()}`}
          />
          <StatCard
            icon={Clock}
            label="Avg Daily Supply"
            value={`${avgDaily}L`}
          />
        </Row>

        {/* ── Search ── */}
        <div className="suppDiary-search-wrap">
          <Search size={16} className="suppDiary-search-icon" />
          <input
            className="suppDiary-search-input"
            placeholder="Search by distributor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* ── Table Card ── */}
        <div className="suppDiary-table-card">
          <div className="suppDiary-table-wrap">
            <table className="suppDiary-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Distributor</th>
                  <th>Liters</th>
                  <th>Rate/L</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      style={{
                        textAlign: "center",
                        padding: "48px",
                        opacity: 0.4,
                      }}
                    >
                      No entries found
                    </td>
                  </tr>
                ) : (
                  filtered.map((entry) => (
                    <tr key={entry.id}>
                      <td>{entry.date}</td>
                      <td>{entry.time}</td>
                      <td className="suppDiary-distributor-cell">
                        {entry.distributor}
                      </td>
                      <td>{entry.liters}L</td>
                      <td>PKR {entry.ratePerL}</td>
                      <td>PKR {entry.total.toLocaleString()}</td>
                      <td>
                        <StatusBadge status={entry.status} />
                      </td>
                      <td>
                        <button
                          className={`suppDiary-dispute-btn ${entry.hasDispute ? "active-dispute" : ""}`}
                          onClick={() => setDisputeEntry(entry)}
                          type="button"
                          title="Generate Dispute"
                        >
                          <AlertTriangle size={14} />
                          Dispute
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </Container>

      {/* ── Record Supply Modal ── */}
      {showRecordModal && (
        <RecordSupplyModal
          onClose={() => setShowRecordModal(false)}
          onSave={handleSaveRecord}
        />
      )}

      {/* ── Generate Dispute Modal ── */}
      {disputeEntry && (
        <DisputeModal
          entry={disputeEntry}
          onClose={() => setDisputeEntry(null)}
          onSubmit={handleSubmitDispute}
        />
      )}
    </div>
    </SupplierMasterLayout>
  );
};

export default SupplierSupplyDiary;