import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import {
  Plus,
  Search,
  Eye,
  X,
  AlertTriangle,
  TrendingUp,
  CreditCard,
  IndianRupee,
  Download,
} from "lucide-react";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";
import "../../../assets/styles/supplier/SupplierPayments.css";

/* =============================================
   MOCK DATA
   ============================================= */
const INITIAL_PAYMENTS = [
  {
    id: 1,
    date: "2024-03-25",
    distributor: "M. Distributor",
    amount: 35000,
    method: "Bank Transfer",
    recordedBy: "Distributor",
    status: "received",
    notes: "Monthly payment for March supplies",
  },
  {
    id: 2,
    date: "2024-03-24",
    distributor: "Ali Dairy Hub",
    amount: 22000,
    method: "Cash",
    recordedBy: "Supplier",
    status: "received",
    notes: "",
  },
  {
    id: 3,
    date: "2024-03-22",
    distributor: "City Fresh Milk",
    amount: 18500,
    method: "JazzCash",
    recordedBy: "Distributor",
    status: "pending",
    notes: "Partial payment",
  },
  {
    id: 4,
    date: "2024-03-20",
    distributor: "Punjab Dairy Co",
    amount: 12000,
    method: "Bank Transfer",
    recordedBy: "Supplier",
    status: "received",
    notes: "",
  },
  {
    id: 5,
    date: "2024-03-18",
    distributor: "Fresh Start Dairy",
    amount: 8500,
    method: "EasyPaisa",
    recordedBy: "Distributor",
    status: "disputed",
    notes: "Payment not confirmed",
  },
];

const DISTRIBUTORS = [
  "M. Distributor",
  "Ali Dairy Hub",
  "City Fresh Milk",
  "Punjab Dairy Co",
  "Fresh Start Dairy",
  "Karachi Dairy Hub",
];

const METHODS = ["Cash", "Bank Transfer", "JazzCash", "EasyPaisa", "Cheque"];

/* =============================================
   STATUS BADGE
   ============================================= */
const StatusBadge = ({ status }) => {
  const cls = {
    received: "suppPay-badge-received",
    pending:  "suppPay-badge-pending",
    disputed: "suppPay-badge-disputed",
  };
  return (
    <span className={`suppPay-badge ${cls[status] || ""}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

/* =============================================
   RECORDED-BY TAG
   ============================================= */
const RecordedByTag = ({ label }) => (
  <span className="suppPay-by-tag">{label}</span>
);

/* =============================================
   STAT CARD
   ============================================= */
const StatCard = ({ icon: Icon, label, value }) => (
  <Col xs={12} sm={6} xl={3}>
    <div className="suppPay-stat-card">
      <div className="suppPay-stat-icon">
        <Icon size={20} />
      </div>
      <div className="suppPay-stat-body">
        <span className="suppPay-stat-label">{label}</span>
        <h4 className="suppPay-stat-value">{value}</h4>
      </div>
    </div>
  </Col>
);

/* =============================================
   MODAL — RECORD PAYMENT  (Image 2)
   ============================================= */
const RecordPaymentModal = ({ onClose, onSave }) => {
  const [form, setForm] = useState({
    distributor: "",
    amount: "",
    method: "Cash",
    notes: "",
  });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const valid = form.distributor && form.amount;

  return (
    <div className="suppPay-overlay" onClick={onClose}>
      <div className="suppPay-modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="suppPay-modal-hdr">
          <div>
            <h4 className="suppPay-modal-title">Record Payment</h4>
            <p className="suppPay-modal-sub">
              Record a payment received from a distributor
            </p>
          </div>
          <button className="suppPay-close-btn" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        {/* Distributor */}
        <div className="suppPay-field">
          <label>Distributor</label>
          <select
            className={`suppPay-select ${form.distributor ? "" : "suppPay-select-active"}`}
            value={form.distributor}
            onChange={(e) => set("distributor", e.target.value)}
          >
            <option value="">Select distributor</option>
            {DISTRIBUTORS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Amount */}
        <div className="suppPay-field">
          <label>Amount (PKR)</label>
          <input
            className="suppPay-input"
            placeholder="e.g. 35000"
            value={form.amount}
            onChange={(e) => set("amount", e.target.value)}
          />
        </div>

        {/* Payment Method */}
        <div className="suppPay-field">
          <label>Payment Method</label>
          <select
            className="suppPay-select"
            value={form.method}
            onChange={(e) => set("method", e.target.value)}
          >
            {METHODS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div className="suppPay-field">
          <label>Notes (Optional)</label>
          <textarea
            className="suppPay-textarea"
            placeholder="Any additional notes..."
            rows={3}
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </div>

        {/* Footer */}
        <div className="suppPay-modal-ftr">
          <button className="suppPay-btn-cancel" onClick={onClose} type="button">
            Cancel
          </button>
          <button
            className="suppPay-btn-purple"
            onClick={() => { if (valid) { onSave(form); onClose(); } }}
            disabled={!valid}
            type="button"
          >
            Record Payment
          </button>
        </div>

      </div>
    </div>
  );
};

/* =============================================
   MODAL — PAYMENT DETAILS  (Image 3)
   ============================================= */
const PaymentDetailsModal = ({ payment, onClose }) => {
  if (!payment) return null;
  return (
    <div className="suppPay-overlay" onClick={onClose}>
      <div className="suppPay-modal suppPay-modal-details" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="suppPay-modal-hdr">
          <h4 className="suppPay-modal-title">Payment Details</h4>
          <button className="suppPay-close-btn" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        {/* Details grid (2-col) */}
        <div className="suppPay-details-grid">
          <div className="suppPay-detail-item">
            <span className="suppPay-detail-key">Distributor:</span>
            <span className="suppPay-detail-val">{payment.distributor}</span>
          </div>
          <div className="suppPay-detail-item">
            <span className="suppPay-detail-key">Amount:</span>
            <span className="suppPay-detail-val">PKR {payment.amount.toLocaleString()}</span>
          </div>
          <div className="suppPay-detail-item">
            <span className="suppPay-detail-key">Date:</span>
            <span className="suppPay-detail-val">{payment.date}</span>
          </div>
          <div className="suppPay-detail-item">
            <span className="suppPay-detail-key">Method:</span>
            <span className="suppPay-detail-val">{payment.method}</span>
          </div>
          <div className="suppPay-detail-item">
            <span className="suppPay-detail-key">Recorded By:</span>
            <span className="suppPay-detail-val">{payment.recordedBy}</span>
          </div>
          <div className="suppPay-detail-item suppPay-detail-status">
            <span className="suppPay-detail-key">Status:</span>
            <StatusBadge status={payment.status} />
          </div>
        </div>

        {/* Receipt section */}
        <div className="suppPay-receipt-section">
          <p className="suppPay-receipt-title">Payment Receipt</p>
          <div className="suppPay-receipt-box">
            <span className="suppPay-receipt-placeholder">Receipt Image</span>
          </div>
          <button className="suppPay-download-btn" type="button">
            <Download size={14} />
            Download
          </button>
        </div>

        {/* Footer */}
        <div className="suppPay-modal-ftr suppPay-modal-ftr-end">
          <button className="suppPay-btn-outline" onClick={onClose} type="button">
            Close
          </button>
        </div>

      </div>
    </div>
  );
};

/* =============================================
   MODAL — DISPUTE PAYMENT  (Image 4)
   ============================================= */
const DisputeModal = ({ payment, onClose, onSubmit }) => {
  const [reason, setReason] = useState("");
  if (!payment) return null;

  return (
    <div className="suppPay-overlay" onClick={onClose}>
      <div className="suppPay-modal suppPay-modal-sm" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="suppPay-modal-hdr">
          <div>
            <h4 className="suppPay-modal-title">Dispute Payment</h4>
            <p className="suppPay-modal-sub">
              Raise a dispute if payment was not received.
            </p>
          </div>
          <button className="suppPay-close-btn" onClick={onClose} type="button">
            <X size={18} />
          </button>
        </div>

        {/* Summary box */}
        <div className="suppPay-dispute-summary">
          <p>Distributor: {payment.distributor}</p>
          <p>Amount: PKR {payment.amount.toLocaleString()}</p>
          <p>Date: {payment.date}</p>
        </div>

        {/* Reason */}
        <div className="suppPay-field">
          <label>Reason</label>
          <textarea
            className="suppPay-textarea suppPay-textarea-purple"
            placeholder="Describe the issue..."
            rows={4}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </div>

        {/* Footer */}
        <div className="suppPay-modal-ftr">
          <button className="suppPay-btn-outline" onClick={onClose} type="button">
            Cancel
          </button>
          <button
            className="suppPay-btn-danger"
            onClick={() => { onSubmit(payment.id); onClose(); }}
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
   PAYMENTS CONTENT
   ============================================= */
const PaymentsContent = () => {
  const [payments, setPayments]         = useState(INITIAL_PAYMENTS);
  const [search, setSearch]             = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showRecord, setShowRecord]     = useState(false);
  const [viewPayment, setViewPayment]   = useState(null);
  const [disputePay, setDisputePay]     = useState(null);

  /* ── Derived stats ── */
  const totalReceived = payments
    .filter((p) => p.status === "received")
    .reduce((s, p) => s + p.amount, 0);
  const totalPending = payments
    .filter((p) => p.status === "pending")
    .reduce((s, p) => s + p.amount, 0);
  const totalDisputed = payments
    .filter((p) => p.status === "disputed")
    .reduce((s, p) => s + p.amount, 0);
  const thisMonth = payments.reduce((s, p) => s + p.amount, 0);

  /* ── Filtered rows ── */
  const filtered = payments.filter((p) => {
    const matchSearch = p.distributor.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || p.status === statusFilter;
    return matchSearch && matchStatus;
  });

  /* ── Handlers ── */
  const handleSaveRecord = (form) => {
    setPayments((prev) => [
      {
        id: Date.now(),
        date: "2024-03-26",
        distributor: form.distributor,
        amount: Number(form.amount),
        method: form.method,
        recordedBy: "Supplier",
        status: "pending",
        notes: form.notes,
      },
      ...prev,
    ]);
  };

  const handleSubmitDispute = (id) => {
    setPayments((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "disputed" } : p))
    );
  };

  return (
    <div className="suppPay-page">
      <div className="suppPay-container">

        {/* ── Page Header ── */}
        <div className="suppPay-header">
          <div className="suppPay-header-left">
            <h2 className="suppPay-title">Payments</h2>
            <p className="suppPay-subtitle">Track payments from your distributors</p>
          </div>
          <button
            className="suppPay-btn-record"
            onClick={() => setShowRecord(true)}
            type="button"
          >
            <Plus size={16} />
            Record Payment
          </button>
        </div>

        {/* ── Stat Cards ── */}
        <Row className="suppPay-stats-row g-3">
          <StatCard
            icon={IndianRupee}
            label="Total Received"
            value={`PKR ${totalReceived.toLocaleString()}`}
          />
          <StatCard
            icon={CreditCard}
            label="Pending"
            value={`PKR ${totalPending.toLocaleString()}`}
          />
          <StatCard
            icon={AlertTriangle}
            label="Disputed"
            value={`PKR ${totalDisputed.toLocaleString()}`}
          />
          <StatCard
            icon={TrendingUp}
            label="This Month"
            value={`PKR ${thisMonth.toLocaleString()}`}
          />
        </Row>

        {/* ── Toolbar: Search + Filter ── */}
        <div className="suppPay-toolbar">
          <div className="suppPay-search-wrap">
            <Search size={15} className="suppPay-search-icon" />
            <input
              className="suppPay-search-input"
              placeholder="Search by distributor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="suppPay-filter-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="received">Received</option>
            <option value="pending">Pending</option>
            <option value="disputed">Disputed</option>
          </select>
        </div>

        {/* ── Table ── */}
        <div className="suppPay-table-card">
          <div className="suppPay-table-wrap">
            <table className="suppPay-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Distributor</th>
                  <th>Amount</th>
                  <th>Method</th>
                  <th>Recorded By</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="suppPay-empty">
                      No payments found
                    </td>
                  </tr>
                ) : (
                  filtered.map((pay) => (
                    <tr key={pay.id}>
                      <td>{pay.date}</td>
                      <td className="suppPay-dist-cell">{pay.distributor}</td>
                      <td>PKR {pay.amount.toLocaleString()}</td>
                      <td>{pay.method}</td>
                      <td><RecordedByTag label={pay.recordedBy} /></td>
                      <td><StatusBadge status={pay.status} /></td>
                      <td>
                        <div className="suppPay-actions">
                          {/* Eye — view details */}
                          <button
                            className="suppPay-action-eye"
                            title="View Details"
                            onClick={() => setViewPayment(pay)}
                            type="button"
                          >
                            <Eye size={16} />
                          </button>

                          {/* Triangle — dispute (only when pending) */}
                          {pay.status === "pending" && (
                            <button
                              className="suppPay-action-alert"
                              title="Dispute Payment"
                              onClick={() => setDisputePay(pay)}
                              type="button"
                            >
                              <AlertTriangle size={16} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* ── Modals ── */}
      {showRecord && (
        <RecordPaymentModal
          onClose={() => setShowRecord(false)}
          onSave={handleSaveRecord}
        />
      )}
      {viewPayment && (
        <PaymentDetailsModal
          payment={viewPayment}
          onClose={() => setViewPayment(null)}
        />
      )}
      {disputePay && (
        <DisputeModal
          payment={disputePay}
          onClose={() => setDisputePay(null)}
          onSubmit={handleSubmitDispute}
        />
      )}
    </div>
  );
};

/* ── Wrapped with SupplierMasterLayout — no page refresh on nav ── */
const SupplierPayments = () => (
  <SupplierMasterLayout>
    <PaymentsContent />
  </SupplierMasterLayout>
);

export default SupplierPayments;