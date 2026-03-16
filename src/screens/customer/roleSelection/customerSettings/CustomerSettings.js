import React, { useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import { Eye, EyeOff } from 'lucide-react';
import CustomerMasterLayout from '../../../../layouts/customer/CustomerMasterLayout';
import '../../../../assets/styles/customer/CustomerSettings.css';
import MyLayout from '../../../../layouts/customer/MyLayout';

/* ══ PROFILE TAB ══ */
const ProfileTab = () => {
  const [form, setForm] = useState({ fullName: 'Rahul Ahmed', phone: '03001234567', city: 'Lahore', area: 'Gulberg' });
  const [saved, setSaved] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const CITIES = ['Lahore','Karachi','Islamabad','Faisalabad','Rawalpindi','Gujranwala','Multan'];
  const AREAS  = ['DHA','Gulberg','Model Town','Johar Town','Bahria Town'];

  const Field = ({ label, fKey, icon, type = 'text', isSelect, options }) => (
    <div className="csett-form-group">
      <label className="csett-form-label">{label}</label>
      <div className="csett-input-wrap">
        <i className={`bi ${icon} csett-input-icon`} />
        {isSelect ? (
          <select className="csett-input csett-input--select" value={form[fKey]} onChange={e => set(fKey, e.target.value)}>
            {options.map(o => <option key={o}>{o}</option>)}
          </select>
        ) : (
          <input className="csett-input" type={type} value={form[fKey]} onChange={e => set(fKey, e.target.value)} />
        )}
      </div>
    </div>
  );

  return (
    <div className="csett-panel">
      <h3 className="csett-panel__heading">Profile Information</h3>
      <Field label="Full Name"     fKey="fullName" icon="bi-person"    />
      <Field label="Phone Number"  fKey="phone"    icon="bi-telephone" />
      <Field label="City"          fKey="city"     icon="bi-geo-alt"   isSelect options={CITIES} />
      <Field label="Area"          fKey="area"     icon="bi-geo-alt"   isSelect options={AREAS}  />
      {saved && <p className="csett-success">Changes saved successfully!</p>}
      <button className="csett-save-btn" onClick={handleSave}>
        <i className="bi bi-floppy me-2" />Save Changes
      </button>
    </div>
  );
};

/* ══ SECURITY TAB ══ */
const SecurityTab = () => {
  const [form, setForm]   = useState({ current: '', newPass: '', confirm: '' });
  const [show, setShow]   = useState({ current: false, newPass: false, confirm: false });
  const [error, setError] = useState('');
  const [ok, setOk]       = useState(false);

  const set    = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const toggle = k      => setShow(s => ({ ...s, [k]: !s[k] }));

  const handleUpdate = () => {
    setError(''); setOk(false);
    if (!form.current || !form.newPass || !form.confirm) { setError('All fields are required.'); return; }
    if (form.newPass.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (form.newPass !== form.confirm) { setError('Passwords do not match.'); return; }
    setOk(true);
    setForm({ current: '', newPass: '', confirm: '' });
  };

  const PwField = ({ label, fKey, placeholder }) => (
    <div className="csett-form-group">
      <label className="csett-form-label">{label}</label>
      <div className="csett-input-wrap">
        <i className="bi bi-lock csett-input-icon" />
        <input
          className="csett-input csett-input--pw"
          type={show[fKey] ? 'text' : 'password'}
          placeholder={placeholder}
          value={form[fKey]}
          onChange={e => set(fKey, e.target.value)}
        />
        <button className="csett-pw-eye" type="button" onClick={() => toggle(fKey)}>
          {show[fKey] ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="csett-panel">
      <h3 className="csett-panel__heading">Change Password</h3>
      <PwField label="Current Password"     fKey="current" placeholder="Enter current password" />
      <PwField label="New Password"         fKey="newPass" placeholder="Enter new password"     />
      <PwField label="Confirm New Password" fKey="confirm" placeholder="Confirm new password"   />
      {error && <p className="csett-error">{error}</p>}
      {ok    && <p className="csett-success">Password updated successfully!</p>}
      <button className="csett-save-btn" onClick={handleUpdate}>
        <i className="bi bi-shield-lock me-2" />Update Password
      </button>
    </div>
  );
};

/* ══ NOTIFICATIONS TAB ══ */
const NotificationsTab = () => {
  const [prefs, setPrefs] = useState({ inApp: true, email: false });
  const [saved, setSaved] = useState(false);

  const toggle = (k) => setPrefs(p => ({ ...p, [k]: !p[k] }));
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };

  const Toggle = ({ label, desc, prefKey }) => (
    <div className="csett-toggle-row">
      <div>
        <div className="csett-toggle-label">{label}</div>
        <div className="csett-toggle-desc">{desc}</div>
      </div>
      <button
        className={`csett-toggle${prefs[prefKey] ? ' csett-toggle--on' : ''}`}
        onClick={() => toggle(prefKey)}
        aria-label={label}
      >
        <span className="csett-toggle__knob" />
      </button>
    </div>
  );

  return (
    <div className="csett-panel">
      <h3 className="csett-panel__heading">Notification Preferences</h3>
      <Toggle label="In-App Notifications" desc="Receive notifications within the app" prefKey="inApp"  />
      <Toggle label="Email Notifications"  desc="Receive notifications via email"       prefKey="email" />
      {saved && <p className="csett-success mt-2">Preferences saved!</p>}
    </div>
  );
};

/* ══ MAIN ══ */
const CustomerSettings = () => {
  const [tab, setTab] = useState('profile');

  const TABS = [
    { key: 'profile',       label: 'Profile',       icon: 'bi-person'        },
    { key: 'security',      label: 'Security',      icon: 'bi-shield-lock'   },
    { key: 'notifications', label: 'Notifications', icon: 'bi-bell'          },
  ];

  return (
    <MyLayout>
    <CustomerMasterLayout>
      <div className="csett-wrapper">
        <div className="csett-header">
          <h1 className="csett-title">Settings</h1>
          <p className="csett-subtitle">Manage your account settings</p>
        </div>

        <div className="csett-tabs">
          {TABS.map(t => (
            <button
              key={t.key}
              className={`csett-tab${tab === t.key ? ' csett-tab--active' : ''}`}
              onClick={() => setTab(t.key)}
            >
              <i className={`bi ${t.icon} me-1`} />{t.label}
            </button>
          ))}
        </div>

        {tab === 'profile'       && <ProfileTab       />}
        {tab === 'security'      && <SecurityTab      />}
        {tab === 'notifications' && <NotificationsTab />}
      </div>
    </CustomerMasterLayout>
    </MyLayout>
  );
};

export default CustomerSettings;