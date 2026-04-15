import React, { useState, useEffect, useCallback } from "react";
import { Truck, Users, Star, X, Check, AlertCircle } from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout";
import "../../../assets/styles/distributor/DistributorSubscription.css";
import axios from "axios";

// ─────────────────────────────────────────────────────────
// HELPER: read distributor_id from localStorage (set on login)
// Your login response should store: localStorage.setItem("distributor", JSON.stringify(res.data.data))
// ─────────────────────────────────────────────────────────
const getDistributorId = () => {
  try {
    const stored = localStorage.getItem("distributor");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.id ?? parsed.distributor_id ?? null;
    }
  } catch {
    return null;
  }
  return null;
};

// ─────────────────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────────────────
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        background: type === "success" ? "#16a34a" : "#dc2626",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: 500,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        boxShadow: "0 4px 16px rgba(0,0,0,0.15)",
        maxWidth: "340px",
      }}
    >
      {type === "success" ? <Check size={16} /> : <AlertCircle size={16} />}
      {message}
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// UPGRADE / DOWNGRADE MODAL
// ─────────────────────────────────────────────────────────
const UpgradeModal = ({ plan, currentPlan, onClose, onConfirm, confirming }) => {
  if (!plan) return null;
  const isDowngrade = plan.price < (currentPlan?.price ?? 0);

  return (
    <div className="distSub-overlay" onClick={onClose}>
      <div className="distSub-modal" onClick={(e) => e.stopPropagation()}>
        <button className="distSub-modal-close" onClick={onClose}>
          <X size={18} />
        </button>

        <div className="distSub-modal-header">
          <h4>{isDowngrade ? `Downgrade to ${plan.name}` : `Upgrade to ${plan.name}`}</h4>
          <p>
            {isDowngrade
              ? "You will lose access to premium features."
              : `You will be charged PKR ${plan.price}/month from next billing cycle.`}
          </p>
        </div>

        <div className="distSub-upgrade-info">
          <div className="distSub-upgrade-row">
            <label>Current Plan:</label>
            <strong>
              {currentPlan?.name} —{" "}
              {currentPlan?.price === 0 ? "Free" : `PKR ${currentPlan?.price}/mo`}
            </strong>
          </div>
          <div className="distSub-upgrade-row">
            <label>New Plan:</label>
            <strong>
              {plan.name} —{" "}
              {plan.price === 0 ? "Free" : `PKR ${plan.price}/month`}
            </strong>
          </div>
        </div>

        <div className="distSub-modal-footer">
          <button className="distSub-btn-cancel" onClick={onClose} disabled={confirming}>
            Cancel
          </button>
          <button
            className="distSub-btn-confirm"
            onClick={() => onConfirm(plan)}
            disabled={confirming}
          >
            {confirming
              ? "Processing..."
              : isDowngrade
              ? "Confirm Downgrade"
              : "Confirm Upgrade"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// PLAN FEATURES LIST
// ─────────────────────────────────────────────────────────
const PlanFeatures = ({ features }) => {
  if (!features || features.length === 0) return null;
  return (
    <ul className="distSub-plan-features">
      {features.map((f, i) => (
        <li key={i}>
          <Check size={13} />
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
};

// ─────────────────────────────────────────────────────────
// MAIN SUBSCRIPTION CONTENT
// ─────────────────────────────────────────────────────────
const SubscriptionContent = () => {
  const distributorId = getDistributorId();

  // ── States ──────────────────────────────────────────
  const [plans, setPlans]               = useState([]);
  const [currentPlan, setCurrentPlan]   = useState(null);
  const [customersUsed, setCustomersUsed] = useState(0);
  const [renewsAt, setRenewsAt]         = useState("");
  const [selectedPlan, setSelectedPlan] = useState(null);

  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [toast, setToast]           = useState(null);  // { message, type }

  // ── API Calls ────────────────────────────────────────
  const fetchPlans = useCallback(async () => {
    try {
      const res = await axios.get("/api/distributor/subscription/plans");
      setPlans(res.data.data ?? []);
    } catch (err) {
      console.error("Failed to fetch plans:", err);
      setError("Could not load subscription plans. Please refresh.");
    }
  }, []);

  const fetchCurrentPlan = useCallback(async () => {
    if (!distributorId) {
      setError("Session expired. Please log in again.");
      setLoading(false);
      return;
    }
    try {
      const res = await axios.get(
        `/api/distributor/subscription/current?distributor_id=${distributorId}`
      );
      const data = res.data.data;
      setCurrentPlan(data.current_plan);
      setCustomersUsed(data.customers_used ?? 0);
      setRenewsAt(data.renews_at ?? "N/A");
    } catch (err) {
      console.error("Failed to fetch current plan:", err);
      setError("Could not load your plan details. Please refresh.");
    } finally {
      setLoading(false);
    }
  }, [distributorId]);

  useEffect(() => {
    fetchPlans();
    fetchCurrentPlan();
  }, [fetchPlans, fetchCurrentPlan]);

  // ── Plan Selection ───────────────────────────────────
  const handlePlanClick = (plan) => {
    if (plan.id === currentPlan?.id) return;
    setSelectedPlan(plan);
  };

  // ── Confirm Upgrade / Downgrade ──────────────────────
  const handleConfirm = async (plan) => {
    setConfirming(true);
    try {
      const res = await axios.post("/api/distributor/subscription/upgrade", {
        distributor_id: distributorId,
        plan_id: plan.id,
      });

      if (res.data.success) {
        setCurrentPlan(res.data.data);
        setSelectedPlan(null);
        // Refresh renews_at from server
        await fetchCurrentPlan();
        setToast({
          message: `Successfully switched to ${plan.name}!`,
          type: "success",
        });
      } else {
        setToast({
          message: res.data.message ?? "Something went wrong.",
          type: "error",
        });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ?? "Plan update failed. Please try again.";
      setToast({ message: msg, type: "error" });
    } finally {
      setConfirming(false);
    }
  };

  // ── Render: Loading ──────────────────────────────────
  if (loading) {
    return (
      <div className="distSub-page">
        <div className="distSub-loading">
          <div className="distSub-spinner" />
          <p>Loading your subscription...</p>
        </div>
      </div>
    );
  }

  // ── Render: Auth Error ───────────────────────────────
  if (!distributorId) {
    return (
      <div className="distSub-page">
        <div className="distSub-error-box">
          <AlertCircle size={20} />
          <p>Session expired. Please log in again.</p>
        </div>
      </div>
    );
  }

  // ── Render: Fetch Error ──────────────────────────────
  if (error && !currentPlan) {
    return (
      <div className="distSub-page">
        <div className="distSub-error-box">
          <AlertCircle size={20} />
          <p>{error}</p>
          <button
            onClick={() => { setError(null); setLoading(true); fetchPlans(); fetchCurrentPlan(); }}
            className="distSub-retry-btn"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const customerLimit   = currentPlan?.customerlimit ?? 0;
  const slotsRemaining  = customerLimit === null ? "∞" : Math.max(0, customerLimit - customersUsed);
  const usagePercent    = customerLimit ? Math.min(100, Math.round((customersUsed / customerLimit) * 100)) : 0;

  // ── Main Render ──────────────────────────────────────
  return (
    <div className="distSub-page">

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Header */}
      <div className="distSub-header">
        <h2>My Subscription</h2>
        <p>Manage your subscription plan and billing</p>
      </div>

      {/* Current Plan Banner */}
      {currentPlan && (
        <div className="distSub-banner">
          <div className="distSub-banner-top">
            <div className="distSub-banner-left">
              <div className="distSub-banner-icon">
                <Truck size={20} />
              </div>
              <div>
                <span className="distSub-banner-name">{currentPlan.name}</span>
                <span className="distSub-banner-renew">
                  Your current active plan • Renews {renewsAt}
                </span>
              </div>
            </div>
            <div className="distSub-banner-right">
              <span className="distSub-banner-price">
                {currentPlan.price === 0
                  ? "Free"
                  : <>PKR {currentPlan.price}<span>/mo</span></>}
              </span>
              <span className="distSub-active-badge">Active</span>
            </div>
          </div>

          <div className="distSub-banner-bottom">
            <div className="distSub-banner-meta">
              <Users size={14} />
              <span>
                {customersUsed}/
                {currentPlan.customerlimit === null ? "∞" : currentPlan.customerlimit} Customers Used
              </span>
            </div>
            <div className="distSub-banner-meta">
              <Star size={14} />
              <span>{slotsRemaining} slots remaining</span>
            </div>
          </div>

          {/* Usage Progress Bar */}
          {currentPlan.customerlimit !== null && (
            <div className="distSub-usage-bar-wrap">
              <div className="distSub-usage-bar">
                <div
                  className="distSub-usage-fill"
                  style={{
                    width: `${usagePercent}%`,
                    background: usagePercent > 80 ? "#ef4444" : "#16a34a",
                  }}
                />
              </div>
              <span className="distSub-usage-pct">{usagePercent}%</span>
            </div>
          )}
        </div>
      )}

      {/* Plan Cards */}
      <div className="distSub-plans-grid">
        {plans.map((plan) => {
          const isCurrent   = plan.id === currentPlan?.id;
          const isDowngrade = plan.price < (currentPlan?.price ?? 0);
          const btnLabel    = isCurrent ? "Current Plan" : isDowngrade ? "Downgrade" : "Upgrade";
          const btnType     = isCurrent ? "current" : isDowngrade ? "downgrade" : "upgrade";

          return (
            <div
              key={plan.id}
              className={`distSub-plan-card ${isCurrent ? "is-current" : ""}`}
            >
              {isCurrent && <div className="distSub-plan-tag">Current Plan</div>}

              <div className="distSub-plan-card-title">{plan.name}</div>

              <div className="distSub-plan-price-row">
                <strong>{plan.price === 0 ? "Free" : `PKR ${plan.price}`}</strong>
                {plan.price > 0 && <span>/month</span>}
              </div>

              <span className="distSub-plan-limit">
                {plan.customerlimit === null
                  ? "Unlimited customers"
                  : `Up to ${plan.customerlimit} customers`}
              </span>

              {/* ✅ Features list (from DB JSON) */}
              <PlanFeatures features={plan.features} />

              <button
                className={`distSub-plan-btn ${btnType}`}
                onClick={() => handlePlanClick(plan)}
                disabled={isCurrent}
              >
                {btnLabel}
              </button>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {selectedPlan && (
        <UpgradeModal
          plan={selectedPlan}
          currentPlan={currentPlan}
          onClose={() => !confirming && setSelectedPlan(null)}
          onConfirm={handleConfirm}
          confirming={confirming}
        />
      )}
    </div>
  );
};

// ─────────────────────────────────────────────────────────
// EXPORT
// ─────────────────────────────────────────────────────────
const DistributorSubscription = () => (
  <DistributorMasterLayout>
    <SubscriptionContent />
  </DistributorMasterLayout>
);

export default DistributorSubscription;