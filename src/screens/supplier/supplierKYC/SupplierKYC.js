import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ShieldCheck, FileText, Upload, CheckCircle, X } from "lucide-react";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";
import "../../../assets/styles/supplier/SupplierKYC.css";

/* ══════════════════════════════════════════════════
   FILE UPLOAD ITEM
══════════════════════════════════════════════════ */
const FileUploadItem = ({ label, desc, fileKey, files, onFileChange, onRemove }) => {
  const inputRef = useRef(null);
  const file     = files[fileKey];

  return (
    <div className={`skyc-doc-item ${file ? "skyc-doc-item--filled" : ""}`}>
      <div className="skyc-doc-item__info">
        <p className="skyc-doc-item__label">{label}</p>
        <p className="skyc-doc-item__desc">{desc}</p>
      </div>

      {file ? (
        <div className="skyc-doc-item__file-row">
          <CheckCircle size={15} className="skyc-doc-item__check" />
          <span className="skyc-doc-item__filename">{file.name}</span>
          <button
            className="skyc-doc-item__remove"
            onClick={() => onRemove(fileKey)}
            title="Remove file"
          >
            <X size={14} />
          </button>
        </div>
      ) : (
        <button
          className="skyc-doc-item__choose-btn"
          onClick={() => inputRef.current?.click()}
        >
          <Upload size={14} />
          Choose PDF file
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="skyc-hidden-input"
        onChange={e => {
          if (e.target.files?.[0]) onFileChange(fileKey, e.target.files[0]);
        }}
      />
    </div>
  );
};

/* ══════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════ */
const SupplierKYC = () => {
  const [visible, setVisible] = useState(false);

  /* Business Info */
  const [biz, setBiz] = useState({
    farmName:    "",
    bizType:     "",
    licenseNo:   "",
    ntn:         "",
  });

  /* Bank Details */
  const [bank, setBank] = useState({
    bankName:    "",
    accountTitle:"",
    accountNo:   "",
  });

  /* Documents */
  const [files, setFiles] = useState({
    cnic:        null,
    license:     null,
    ntnCert:     null,
    bankStmt:    null,
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors,    setErrors]    = useState({});

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const setBizField  = (k, v) => setBiz(f  => ({ ...f, [k]: v }));
  const setBankField = (k, v) => setBank(f => ({ ...f, [k]: v }));

  const handleFileChange = (key, file) =>
    setFiles(f => ({ ...f, [key]: file }));

  const handleFileRemove = key =>
    setFiles(f => ({ ...f, [key]: null }));

  /* Simple validation */
  const validate = () => {
    const e = {};
    if (!biz.farmName.trim())    e.farmName    = "Required";
    if (!biz.bizType)            e.bizType     = "Required";
    if (!bank.bankName.trim())   e.bankName    = "Required";
    if (!bank.accountTitle.trim()) e.accountTitle = "Required";
    if (!bank.accountNo.trim())  e.accountNo   = "Required";
    if (!files.cnic)             e.cnic        = "Required";
    if (!files.license)          e.license     = "Required";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <SupplierMasterLayout>
        <div className="skyc-wrapper skyc-wrapper--loaded">
          <Container fluid className="skyc-container">
            <div className="skyc-success-card">
              <div className="skyc-success-icon">
                <ShieldCheck size={36} />
              </div>
              <h2 className="skyc-success-title">KYC Submitted!</h2>
              <p className="skyc-success-msg">
                Your documents have been submitted for verification. You will be
                notified once the review is complete — usually within 1–2 business days.
              </p>
              <button
                className="skyc-success-btn"
                onClick={() => setSubmitted(false)}
              >
                Back to KYC Form
              </button>
            </div>
          </Container>
        </div>
      </SupplierMasterLayout>
    );
  }

  return (
    <SupplierMasterLayout>
      <div className={`skyc-wrapper ${visible ? "skyc-wrapper--loaded" : ""}`}>
        {/* ── Page Header ── */}
          <Row className="skyc-header align-items-start ">
            <Col>
              <h1 className="skyc-header__title">KYC Verification</h1>
              <p className="skyc-header__sub">
                Complete your identity verification to unlock all features
              </p>
            </Col>
          </Row>
        <Container fluid className="skyc-container">

          

          {/* ══════════ BUSINESS INFORMATION ══════════ */}
          <div className="skyc-section skyc-anim" style={{ animationDelay: "0.08s" }}>
            <div className="skyc-section__head">
              <div className="skyc-section__head-icon">
                <ShieldCheck size={16} />
              </div>
              <div>
                <h2 className="skyc-section__title">Business Information</h2>
                <p className="skyc-section__sub">
                  Provide your business details for verification
                </p>
              </div>
            </div>

            <Row className="g-3 mt-1">
              {/* Farm Name */}
              <Col xs={12}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">Business / Farm Name</label>
                  <input
                    className={`skyc-form-input ${errors.farmName ? "skyc-form-input--error" : ""}`}
                    placeholder="Your business or farm name"
                    value={biz.farmName}
                    onChange={e => setBizField("farmName", e.target.value)}
                  />
                  {errors.farmName && <span className="skyc-field-error">{errors.farmName}</span>}
                </div>
              </Col>

              {/* Business Type */}
              <Col xs={12}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">Business Type</label>
                  <div className="skyc-select-wrap">
                    <select
                      className={`skyc-form-input skyc-form-select ${errors.bizType ? "skyc-form-input--error" : ""}`}
                      value={biz.bizType}
                      onChange={e => setBizField("bizType", e.target.value)}
                    >
                      <option value="">Select type</option>
                      <option>Individual Farmer</option>
                      <option>Dairy Farm</option>
                      <option>Cooperative</option>
                      <option>Company</option>
                    </select>
                  </div>
                  {errors.bizType && <span className="skyc-field-error">{errors.bizType}</span>}
                </div>
              </Col>

              {/* License + NTN */}
              <Col xs={12} md={6}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">Supplier License Number</label>
                  <input
                    className="skyc-form-input"
                    placeholder="License #"
                    value={biz.licenseNo}
                    onChange={e => setBizField("licenseNo", e.target.value)}
                  />
                </div>
              </Col>
              <Col xs={12} md={6}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">NTN / Tax ID</label>
                  <input
                    className="skyc-form-input"
                    placeholder="NTN number"
                    value={biz.ntn}
                    onChange={e => setBizField("ntn", e.target.value)}
                  />
                </div>
              </Col>
            </Row>
          </div>

          {/* ══════════ BANK ACCOUNT DETAILS ══════════ */}
          <div className="skyc-section skyc-anim" style={{ animationDelay: "0.16s" }}>
            <div className="skyc-section__head skyc-section__head--plain">
              <div>
                <h2 className="skyc-section__title">Bank Account Details</h2>
                <p className="skyc-section__sub">For payment settlements</p>
              </div>
            </div>

            <Row className="g-3 mt-1">
              <Col xs={12}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">Bank Name</label>
                  <input
                    className={`skyc-form-input ${errors.bankName ? "skyc-form-input--error" : ""}`}
                    placeholder="e.g. HBL, UBL, Meezan"
                    value={bank.bankName}
                    onChange={e => setBankField("bankName", e.target.value)}
                  />
                  {errors.bankName && <span className="skyc-field-error">{errors.bankName}</span>}
                </div>
              </Col>
              <Col xs={12} md={6}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">Account Title</label>
                  <input
                    className={`skyc-form-input ${errors.accountTitle ? "skyc-form-input--error" : ""}`}
                    placeholder="Account holder name"
                    value={bank.accountTitle}
                    onChange={e => setBankField("accountTitle", e.target.value)}
                  />
                  {errors.accountTitle && <span className="skyc-field-error">{errors.accountTitle}</span>}
                </div>
              </Col>
              <Col xs={12} md={6}>
                <div className="skyc-form-group">
                  <label className="skyc-form-label">Account / IBAN Number</label>
                  <input
                    className={`skyc-form-input ${errors.accountNo ? "skyc-form-input--error" : ""}`}
                    placeholder="Account number"
                    value={bank.accountNo}
                    onChange={e => setBankField("accountNo", e.target.value)}
                  />
                  {errors.accountNo && <span className="skyc-field-error">{errors.accountNo}</span>}
                </div>
              </Col>
            </Row>
          </div>

          {/* ══════════ REQUIRED DOCUMENTS ══════════ */}
          <div className="skyc-section skyc-anim" style={{ animationDelay: "0.24s" }}>
            <div className="skyc-section__head">
              <div className="skyc-section__head-icon skyc-section__head-icon--doc">
                <FileText size={16} />
              </div>
              <div>
                <h2 className="skyc-section__title">Required Documents</h2>
                <p className="skyc-section__sub">
                  Upload PDF files only. Each document should be a clear scan.
                </p>
              </div>
            </div>

            <div className="skyc-docs-list mt-3">
              <FileUploadItem
                label="CNIC (Front &amp; Back)"
                desc="Upload a single PDF containing front and back of your CNIC"
                fileKey="cnic"
                files={files}
                onFileChange={handleFileChange}
                onRemove={handleFileRemove}
              />
              {errors.cnic && <span className="skyc-field-error skyc-field-error--doc">{errors.cnic}</span>}

              <FileUploadItem
                label="Supplier License"
                desc="Your supplier/dairy license issued by local authority"
                fileKey="license"
                files={files}
                onFileChange={handleFileChange}
                onRemove={handleFileRemove}
              />
              {errors.license && <span className="skyc-field-error skyc-field-error--doc">{errors.license}</span>}

              <FileUploadItem
                label="NTN / Tax Certificate"
                desc="National Tax Number certificate or tax registration document"
                fileKey="ntnCert"
                files={files}
                onFileChange={handleFileChange}
                onRemove={handleFileRemove}
              />

              <FileUploadItem
                label="Bank Statement / Cheque"
                desc="Recent bank statement or cancelled cheque for account verification"
                fileKey="bankStmt"
                files={files}
                onFileChange={handleFileChange}
                onRemove={handleFileRemove}
              />
            </div>
          </div>

          {/* ══════════ SUBMIT ══════════ */}
          <div className="skyc-submit-wrap skyc-anim" style={{ animationDelay: "0.32s" }}>
            <button className="skyc-submit-btn" onClick={handleSubmit}>
              <ShieldCheck size={18} />
              Submit KYC for Verification
            </button>
          </div>

        </Container>
      </div>
    </SupplierMasterLayout>
  );
};

export default SupplierKYC;