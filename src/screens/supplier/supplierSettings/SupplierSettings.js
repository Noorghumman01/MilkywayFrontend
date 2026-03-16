import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { User, Bell, Lock, Eye, EyeOff, Save } from "lucide-react";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";
import "../../../assets/styles/supplier/SupplierSettings.css";

/* ══════════════════════════════════════════════════
   GENERAL TAB
══════════════════════════════════════════════════ */
const GeneralTab = () => {
  const [form, setForm] = useState({
    fullName:    "Farmer Abdul",
    email:       "supplier@milkyway.com",
    phone:       "0321-9876543",
    city:        "Lahore",
    area:        "Rural Lahore",
    address:     "Village Road, Near Canal, Rural Lahore",
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="ssett-panel ssett-anim">
      <h3 className="ssett-panel__heading">Profile Information</h3>

      <Row className="g-3">
        <Col xs={12} md={6}>
          <div className="ssett-form-group">
            <label className="ssett-form-label">Full Name / Farm Name</label>
            <input className="ssett-form-input" value={form.fullName} onChange={e => set("fullName", e.target.value)} />
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="ssett-form-group">
            <label className="ssett-form-label">Email</label>
            <input className="ssett-form-input" type="email" value={form.email} onChange={e => set("email", e.target.value)} />
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="ssett-form-group">
            <label className="ssett-form-label">Phone</label>
            <input className="ssett-form-input" value={form.phone} onChange={e => set("phone", e.target.value)} />
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="ssett-form-group">
            <label className="ssett-form-label">City</label>
            <input className="ssett-form-input" value={form.city} onChange={e => set("city", e.target.value)} />
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="ssett-form-group">
            <label className="ssett-form-label">Area</label>
            <input className="ssett-form-input" value={form.area} onChange={e => set("area", e.target.value)} />
          </div>
        </Col>
        <Col xs={12} md={6}>
          <div className="ssett-form-group">
            <label className="ssett-form-label">Address</label>
            <input className="ssett-form-input" value={form.address} onChange={e => set("address", e.target.value)} />
          </div>
        </Col>
        <Col xs={12}>
          <div className="ssett-role-tag">
            <span>Role: Supplier</span>
          </div>
        </Col>
      </Row>

      <div className="ssett-panel__footer">
        <button className="ssett-save-btn">
          <Save size={14} /> Save Changes
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   NOTIFICATIONS TAB
══════════════════════════════════════════════════ */
const NOTIF_PREFS = [
  { key: "email",  label: "Email Notifications",   desc: "Receive updates via email" },
  { key: "inapp",  label: "In-App Notifications",  desc: "Receive in-app push notifications" },
  { key: "sms",    label: "SMS Notifications",      desc: "Receive critical alerts via SMS" },
  { key: "supply", label: "Supply Alerts",          desc: "Get notified on supply confirmations" },
];

const NotificationsTab = () => {
  const [prefs, setPrefs] = useState({ email: true, inapp: true, sms: false, supply: true });
  const toggle = key => setPrefs(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="ssett-panel ssett-anim">
      <h3 className="ssett-panel__heading">Notification Preferences</h3>
      <div className="ssett-pref-list">
        {NOTIF_PREFS.map(pref => (
          <div key={pref.key} className="ssett-pref-row">
            <div className="ssett-pref-info">
              <p className="ssett-pref-label">{pref.label}</p>
              <p className="ssett-pref-desc">{pref.desc}</p>
            </div>
            <button
              className={`ssett-toggle ${prefs[pref.key] ? "ssett-toggle--on" : ""}`}
              onClick={() => toggle(pref.key)}
              role="switch"
              aria-checked={prefs[pref.key]}
            >
              <span className="ssett-toggle__thumb" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   SECURITY TAB
══════════════════════════════════════════════════ */
const SecurityTab = () => {
  const [form, setForm]     = useState({ current: "", newPass: "", confirm: "" });
  const [show, setShow]     = useState({ current: false, newPass: false, confirm: false });
  const [error, setError]   = useState("");
  const [success, setSuccess] = useState(false);

  const set      = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggleShow = k    => setShow(s => ({ ...s, [k]: !s[k] }));

  const handleUpdate = () => {
    setError("");
    setSuccess(false);
    if (!form.current || !form.newPass || !form.confirm) {
      setError("All fields are required."); return;
    }
    if (form.newPass.length < 8) {
      setError("New password must be at least 8 characters."); return;
    }
    if (form.newPass !== form.confirm) {
      setError("Passwords do not match."); return;
    }
    setSuccess(true);
    setForm({ current: "", newPass: "", confirm: "" });
  };

  const PasswordField = ({ label, fKey }) => (
    <div className="ssett-form-group">
      <label className="ssett-form-label">{label}</label>
      <div className="ssett-pw-wrap">
        <input
          className="ssett-form-input ssett-form-input--pw"
          type={show[fKey] ? "text" : "password"}
          value={form[fKey]}
          onChange={e => set(fKey, e.target.value)}
        />
        <button className="ssett-pw-toggle" type="button" onClick={() => toggleShow(fKey)}>
          {show[fKey] ? <EyeOff size={15} /> : <Eye size={15} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="ssett-panel ssett-anim">
      <h3 className="ssett-panel__heading">Change Password</h3>

      <Row>
        <Col xs={12} md={5}>
          <div className="ssett-pw-form">
            <PasswordField label="Current Password"    fKey="current" />
            <PasswordField label="New Password"        fKey="newPass" />
            <PasswordField label="Confirm New Password" fKey="confirm" />

            {error   && <p className="ssett-error">{error}</p>}
            {success && <p className="ssett-success">Password updated successfully!</p>}

            <button className="ssett-save-btn mt-2" onClick={handleUpdate}>
              Update Password
            </button>
          </div>
        </Col>
      </Row>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════ */
const TABS = [
  { key: "general",       label: "General",       Icon: User  },
  { key: "notifications", label: "Notifications", Icon: Bell  },
  { key: "security",      label: "Security",      Icon: Lock  },
];

const SupplierSettings = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [visible,   setVisible]   = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <SupplierMasterLayout>
      <div className={`ssett-wrapper ${visible ? "ssett-wrapper--loaded" : ""}`}>
        <Container fluid className="ssett-container">

          {/* Header */}
          <Row className="ssett-header mb-4">
            <Col>
              <h1 className="ssett-header__title">Settings</h1>
              <p className="ssett-header__sub">Manage your supplier account</p>
            </Col>
          </Row>

          {/* Tabs */}
          <div className="ssett-tabs ssett-anim" style={{ animationDelay: "0.05s" }}>
            {TABS.map(({ key, label, Icon }) => (
              <button
                key={key}
                className={`ssett-tab ${activeTab === key ? "ssett-tab--active" : ""}`}
                onClick={() => setActiveTab(key)}
              >
                <Icon size={14} strokeWidth={1.8} />
                {label}
              </button>
            ))}
          </div>

          {/* Panel */}
          <div className="ssett-anim" style={{ animationDelay: "0.12s" }}>
            {activeTab === "general"       && <GeneralTab />}
            {activeTab === "notifications" && <NotificationsTab />}
            {activeTab === "security"      && <SecurityTab />}
          </div>

        </Container>
      </div>
    </SupplierMasterLayout>
  );
};

export default SupplierSettings;