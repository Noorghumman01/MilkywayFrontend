import React, { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";
import AdminMasterLayout from "../../../layouts/admin/AdminMasterLayout ";
import "../../../assets/styles/admin/AdminSettings.css";

/* =============================================
   SECURITY TAB
   ============================================= */
const SecurityTab = () => {
  const [form, setForm] = useState({ current: "", newPass: "", confirm: "" });
  const [show, setShow] = useState({ current: false, newPass: false, confirm: false });
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const toggleShow   = (key) => setShow((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSubmit = async () => {
    setError(""); setSuccess("");
    if (!form.current || !form.newPass || !form.confirm) { setError("Sare fields fill karein."); return; }
    if (form.newPass !== form.confirm) { setError("New password aur confirm password match nahi karte."); return; }
    if (form.newPass.length < 6) { setError("Password kam az kam 6 characters ka hona chahiye."); return; }
    setLoading(true);
    try {
      // API call yahan add karein
      // await api.patch('/admin/settings/password', { current_password: form.current, password: form.newPass });
      setSuccess("Password successfully update ho gaya!");
      setForm({ current: "", newPass: "", confirm: "" });
    } catch (err) {
      setError(err?.response?.data?.message ?? "Password update failed.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: "current", label: "Current Password",     placeholder: "Enter current password" },
    { key: "newPass", label: "New Password",          placeholder: "Enter new password"     },
    { key: "confirm", label: "Confirm New Password",  placeholder: "Confirm new password"   },
  ];

  return (
    <div className="adminSettings-card">
      <div className="adminSettings-card-header">
        <h4>Security Settings</h4>
        <p>Change your admin account password</p>
      </div>

      {error   && <div className="adminSettings-alert adminSettings-alert--error">{error}</div>}
      {success && <div className="adminSettings-alert adminSettings-alert--success">{success}</div>}

      {fields.map(({ key, label, placeholder }) => (
        <div className="adminSettings-field" key={key}>
          <label>{label}</label>
          <div className="adminSettings-input-wrap">
            <input
              className="adminSettings-input adminSettings-input--pass"
              name={key}
              type={show[key] ? "text" : "password"}
              placeholder={placeholder}
              value={form[key]}
              onChange={handleChange}
            />
            <button
              type="button"
              className="adminSettings-eye-btn"
              onClick={() => toggleShow(key)}
              tabIndex={-1}
            >
              {show[key] ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
      ))}

      <button className="adminSettings-save-btn" onClick={handleSubmit} disabled={loading}>
        {loading ? "Updating..." : "Update Password"}
      </button>
    </div>
  );
};

/* =============================================
   MAIN COMPONENT
   ============================================= */
const AdminSettings = () => {
  return (
    <AdminMasterLayout>
      <div className="adminSettings-page">
        <div className="adminSettings-header">
          <h2>Security Settings</h2>
          <p>Manage your account password</p>
        </div>
        <SecurityTab />
      </div>
    </AdminMasterLayout>
  );
};

export default AdminSettings;