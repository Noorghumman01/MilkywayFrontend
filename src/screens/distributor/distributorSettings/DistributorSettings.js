import React, { useState } from "react";
import {
  User, Tag, Bell, Lock,
} from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout";
import "../../../assets/styles/distributor/DistributorSettings.css";

/* =============================================
   TAB CONFIG
   ============================================= */
const TABS = [
  { key: "general",       label: "General",       Icon: User  },
  { key: "pricing",       label: "Pricing",        Icon: Tag   },
  { key: "notifications", label: "Notifications",  Icon: Bell  },
  { key: "security",      label: "Security",       Icon: Lock  },
];

/* =============================================
   GENERAL TAB
   ============================================= */
const GeneralTab = () => {
  const [form, setForm] = useState({
    fullName: "Muhammad Distributor",
    email:    "distributor@milkyway.com",
    phone:    "0321-1234567",
    city:     "Lahore",
    area:     "DHA Phase 5",
  });

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <div className="distSettings-card">
      <div className="distSettings-section-title">Profile Information</div>

      <div className="distSettings-form-grid">
        <div className="distSettings-form-field">
          <label>Full Name</label>
          <input
            className="distSettings-form-input"
            name="fullName"
            value={form.fullName}
            onChange={handle}
          />
        </div>
        <div className="distSettings-form-field">
          <label>Email</label>
          <input
            className="distSettings-form-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handle}
          />
        </div>
        <div className="distSettings-form-field">
          <label>Phone</label>
          <input
            className="distSettings-form-input"
            name="phone"
            value={form.phone}
            onChange={handle}
          />
        </div>
        <div className="distSettings-form-field">
          <label>City</label>
          <input
            className="distSettings-form-input"
            name="city"
            value={form.city}
            onChange={handle}
          />
        </div>
        <div className="distSettings-form-field full-width">
          <label>Area</label>
          <input
            className="distSettings-form-input"
            name="area"
            value={form.area}
            onChange={handle}
          />
        </div>
      </div>

      <button className="distSettings-save-btn">Save Changes</button>
    </div>
  );
};

/* =============================================
   PRICING TAB
   ============================================= */
const PricingTab = () => {
  const [price, setPrice] = useState("180");

  return (
    <div className="distSettings-card">
      <div className="distSettings-section-title">Milk Pricing</div>

      <div className="distSettings-pw-field">
        <label>Default Price Per Liter (PKR)</label>
        <div className="distSettings-price-wrap">
          <input
            className="distSettings-form-input"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <span className="distSettings-price-hint">
          This is your default price. Area-specific pricing can be set in Area Management.
        </span>
      </div>

      <button className="distSettings-save-btn">Update Pricing</button>
    </div>
  );
};

/* =============================================
   NOTIFICATIONS TAB
   ============================================= */
const NotificationsTab = () => {
  const [prefs, setPrefs] = useState({
    email: true,
    inApp: true,
  });

  const toggle = (key) => setPrefs((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="distSettings-card">
      <div className="distSettings-section-title">Notification Preferences</div>

      <div className="distSettings-toggle-row">
        <div className="distSettings-toggle-label">
          <strong>Email Notifications</strong>
          <span>Receive updates via email</span>
        </div>
        <label className="distSettings-toggle">
          <input
            type="checkbox"
            checked={prefs.email}
            onChange={() => toggle("email")}
          />
          <span className="distSettings-toggle-slider"/>
        </label>
      </div>

      <div className="distSettings-toggle-row">
        <div className="distSettings-toggle-label">
          <strong>In-App Notifications</strong>
          <span>Receive in-app push notifications</span>
        </div>
        <label className="distSettings-toggle">
          <input
            type="checkbox"
            checked={prefs.inApp}
            onChange={() => toggle("inApp")}
          />
          <span className="distSettings-toggle-slider"/>
        </label>
      </div>
    </div>
  );
};

/* =============================================
   SECURITY TAB
   ============================================= */
const SecurityTab = () => {
  const [form, setForm] = useState({
    current: "12345678",
    newPw:   "12345678",
    confirm: "12345678",
  });

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  return (
    <div className="distSettings-card">
      <div className="distSettings-section-title">Change Password</div>

      <div className="distSettings-pw-fields">
        <div className="distSettings-pw-field">
          <label>Current Password</label>
          <input
            className="distSettings-form-input"
            type="password"
            name="current"
            value={form.current}
            onChange={handle}
          />
        </div>
        <div className="distSettings-pw-field">
          <label>New Password</label>
          <input
            className="distSettings-form-input"
            type="password"
            name="newPw"
            value={form.newPw}
            onChange={handle}
          />
        </div>
        <div className="distSettings-pw-field">
          <label>Confirm New Password</label>
          <input
            className="distSettings-form-input"
            type="password"
            name="confirm"
            value={form.confirm}
            onChange={handle}
          />
        </div>
      </div>

      <button className="distSettings-save-btn">Update Password</button>
    </div>
  );
};

/* =============================================
   MAIN CONTENT
   ============================================= */
const SettingsContent = () => {
  const [activeTab, setActiveTab] = useState("general");

  const renderTab = () => {
    switch (activeTab) {
      case "general":       return <GeneralTab/>;
      case "pricing":       return <PricingTab/>;
      case "notifications": return <NotificationsTab/>;
      case "security":      return <SecurityTab/>;
      default:              return <GeneralTab/>;
    }
  };

  return (
    <div className="distSettings-page">

      {/* Header */}
      <div className="distSettings-header">
        <h2>Settings</h2>
        <p>Manage your account and preferences</p>
      </div>

      {/* Tabs */}
      <div className="distSettings-tabs">
        {TABS.map(({ key, label, Icon }) => (
          <button
            key={key}
            className={`distSettings-tab-btn ${activeTab === key ? "active" : ""}`}
            onClick={() => setActiveTab(key)}
          >
            <Icon size={14}/>
            {label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {renderTab()}
    </div>
  );
};

const DistributorSettings = () => (
  <DistributorMasterLayout>
    <SettingsContent />
  </DistributorMasterLayout>
);

export default DistributorSettings;