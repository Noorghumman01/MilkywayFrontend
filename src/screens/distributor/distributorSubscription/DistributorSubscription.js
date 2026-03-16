import React, { useState } from "react";
import { Truck, Users, Star, X, Check } from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout";
import "../../../assets/styles/distributor/DistributorSubscription.css";

/* =============================================
   PLANS DATA — exactly matching reference
   ============================================= */
const PLANS = [
  {
    key: "free",
    name: "Free Plan",
    price: "Free",
    priceNum: null,
    period: "",
    limit: "Up to 10",
    isCurrent: false,
    features: [
      "10 customers max",
      "Basic dashboard",
      "QR code scanning",
      "Manual billing",
    ],
    btnLabel: "Downgrade",
    btnType: "downgrade",
    upgradeDetails: {
      title: "Downgrade to Free Plan",
      charge: null,
      isDowngrade: true,
      currentLabel: "Basic Plan — PKR 1,500/mo",
      newLabel: "Free Plan — Free",
      changes: [
        "Customer limit: Up to 10",
        "10 customers max",
        "Basic dashboard",
        "QR code scanning",
      ],
    },
  },
  {
    key: "basic",
    name: "Basic Plan",
    price: "PKR 1,500",
    priceNum: 1500,
    period: "/month",
    limit: "Up to 30",
    isCurrent: true,
    tag: "Current Plan",
    features: [
      "30 customers max",
      "Full dashboard",
      "Payment tracking",
      "Customer management",
      "Basic analytics",
    ],
    btnLabel: "Current Plan",
    btnType: "current",
    upgradeDetails: null,
  },
  {
    key: "standard",
    name: "Standard Plan",
    price: "PKR 2,500",
    priceNum: 2500,
    period: "/month",
    limit: "Up to 60",
    isCurrent: false,
    features: [
      "60 customers max",
      "Advanced analytics",
      "Priority support",
      "Area management",
      "Supplier tracking",
    ],
    btnLabel: "Upgrade",
    btnType: "upgrade",
    upgradeDetails: {
      title: "Upgrade to Standard Plan",
      charge: "PKR 2,500/month",
      currentLabel: "Basic Plan — PKR 1,500/mo",
      newLabel: "Standard Plan — PKR 2,500/month",
      changes: [
        "Customer limit: Up to 60",
        "60 customers max",
        "Advanced analytics",
        "Priority support",
      ],
    },
  },
  {
    key: "premium",
    name: "Premium Plan",
    price: "PKR 5,000",
    priceNum: 5000,
    period: "/month",
    limit: "Unlimited",
    isCurrent: false,
    features: [
      "Unlimited customers",
      "Full analytics suite",
      "Dedicated support",
      "Multi-area management",
      "Revenue reports",
      "API access",
    ],
    btnLabel: "Upgrade",
    btnType: "upgrade",
    upgradeDetails: {
      title: "Upgrade to Premium Plan",
      charge: "PKR 5,000/month",
      currentLabel: "Basic Plan — PKR 1,500/mo",
      newLabel: "Premium Plan — PKR 5,000/month",
      changes: [
        "Customer limit: Unlimited",
        "Full analytics suite",
        "Dedicated support",
        "Multi-area management",
        "Revenue reports",
        "API access",
      ],
    },
  },
];

const BILLING_HISTORY = [
  { id: "INV-2024-03", plan: "Basic Plan", amount: "PKR 1,500", date: "Mar 1, 2024",  status: "Paid" },
  { id: "INV-2024-02", plan: "Basic Plan", amount: "PKR 1,500", date: "Feb 1, 2024",  status: "Paid" },
  { id: "INV-2024-01", plan: "Basic Plan", amount: "PKR 1,500", date: "Jan 1, 2024",  status: "Paid" },
];

/* =============================================
   UPGRADE MODAL
   ============================================= */
const UpgradeModal = ({ plan, onClose, onConfirm }) => {
  if (!plan || !plan.upgradeDetails) return null;
  const d = plan.upgradeDetails;
  const isDowngrade = !!d.isDowngrade;

  return (
    <div className="distSub-overlay" onClick={onClose}>
      <div className="distSub-modal" onClick={(e) => e.stopPropagation()}>
        <button className="distSub-modal-close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="distSub-modal-header">
          <h4>{d.title}</h4>
          <p>
            {isDowngrade
              ? "You will lose access to premium features. Your customer limit will be reduced to 10."
              : `You will be charged ${d.charge} starting from your next billing cycle.`}
          </p>
        </div>

        {/* Plan comparison */}
        <div className="distSub-upgrade-info">
          <div className="distSub-upgrade-row">
            <label>Current Plan:</label>
            <strong>{d.currentLabel}</strong>
          </div>
          <div className="distSub-upgrade-row">
            <label>New Plan:</label>
            <strong>{d.newLabel}</strong>
          </div>
        </div>

        {/* Changes */}
        <div className="distSub-changes-title">What changes:</div>
        <ul className="distSub-changes-list">
          {d.changes.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>

        <div className="distSub-modal-footer">
          <button className="distSub-btn-cancel" onClick={onClose}>Cancel</button>
          <button
            className="distSub-btn-confirm"
            onClick={() => { onConfirm(plan); onClose(); }}
          >
            {isDowngrade ? "Confirm Downgrade" : "Confirm Upgrade"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* =============================================
   MAIN CONTENT
   ============================================= */
const SubscriptionContent = () => {
  const [upgradePlan, setUpgradePlan] = useState(null);

  const handleUpgradeClick = (plan) => {
    if (plan.btnType === "upgrade" || plan.btnType === "downgrade") {
      setUpgradePlan(plan);
    }
  };

  const handleConfirm = (plan) => {
    // In real app — call API here
    console.log("Upgrading to:", plan.name);
  };

  return (
    <div className="distSub-page">

      {/* Header */}
      <div className="distSub-header">
        <h2>My Subscription</h2>
        <p>Manage your subscription plan and billing</p>
      </div>

      {/* Current Plan Banner — exact match to Image 1 */}
      <div className="distSub-banner">
        <div className="distSub-banner-top">
          <div className="distSub-banner-left">
            <div className="distSub-banner-icon">
              <Truck size={20} />
            </div>
            <div>
              <span className="distSub-banner-name">Basic Plan</span>
              <span className="distSub-banner-renew">
                Your current active plan • Renews Mar 30, 2024
              </span>
            </div>
          </div>
          <div className="distSub-banner-right">
            <span className="distSub-banner-price">
              PKR 1,500<span>/mo</span>
            </span>
            <span className="distSub-active-badge">Active</span>
          </div>
        </div>

        {/* Bottom meta row */}
        <div className="distSub-banner-bottom">
          <div className="distSub-banner-meta">
            <Users size={14} style={{ stroke: "var(--tertiary-color)", opacity: 0.6 }} />
            <span>18/30 Customers Used</span>
          </div>
          <div className="distSub-banner-meta">
            <Star size={14} style={{ stroke: "var(--tertiary-color)", opacity: 0.6 }} />
            <span>12 slots remaining</span>
          </div>
        </div>
      </div>

      {/* 4 Plan Cards */}
      <div className="distSub-plans-grid">
        {PLANS.map((plan) => (
          <div
            key={plan.key}
            className={`distSub-plan-card ${plan.isCurrent ? "is-current" : ""}`}
          >
            {/* Current Plan tag */}
            {plan.tag && (
              <div className="distSub-plan-tag">{plan.tag}</div>
            )}

            {/* Plan name */}
            <div className="distSub-plan-card-title">{plan.name}</div>

            {/* Price */}
            <div className="distSub-plan-price-row">
              <strong>{plan.price}</strong>
              {plan.period && <span>{plan.period}</span>}
            </div>

            {/* Limit */}
            <span className="distSub-plan-limit">{plan.limit}</span>

            {/* Features */}
            <ul className="distSub-features">
              {plan.features.map((f, i) => (
                <li key={i}>
                  <Check size={13} style={{ stroke: "#4caf50", flexShrink: 0 }} />
                  {f}
                </li>
              ))}
            </ul>

            {/* Action Button */}
            <button
              className={`distSub-plan-btn ${plan.btnType}`}
              onClick={() => handleUpgradeClick(plan)}
              disabled={plan.btnType === "current"}
            >
              {plan.btnLabel}
            </button>
          </div>
        ))}
      </div>

      {/* Billing History */}
      <div className="distSub-history-card">
        <div className="distSub-history-header">Billing History</div>
        <div style={{ overflowX: "auto" }}>
          <table className="distSub-history-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {BILLING_HISTORY.map((row) => (
                <tr key={row.id}>
                  <td style={{ fontWeight: 600, fontSize: "0.82rem", opacity: 0.6 }}>
                    {row.id}
                  </td>
                  <td>{row.plan}</td>
                  <td><strong style={{ fontWeight: 600 }}>{row.amount}</strong></td>
                  <td style={{ opacity: 0.65, fontSize: "0.82rem" }}>{row.date}</td>
                  <td>
                    <span className="distSub-paid-badge">{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upgrade Modal */}
      {upgradePlan && (
        <UpgradeModal
          plan={upgradePlan}
          onClose={() => setUpgradePlan(null)}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
};

/* =============================================
   EXPORT — wrapped in DistributorMasterLayout
   ============================================= */
const DistributorSubscription = () => (
  <DistributorMasterLayout>
    <SubscriptionContent />
  </DistributorMasterLayout>
);

export default DistributorSubscription;