import React, { useState } from 'react';
import CustomerMasterLayout from '../../../../layouts/customer/CustomerMasterLayout';
import '../../../../assets/styles/customer/layout/CustomerRecordPayment.css';

const CUSTOMER_ID    = 1; // TODO: auth se aayega
const DISTRIBUTOR_ID = 1; // TODO: customer ka distributor

const RecordPayment = () => {

  // ── 1. STATES ──
  const [amount,     setAmount]     = useState('');
  const [method,     setMethod]     = useState('Cash');
  const [loading,    setLoading]    = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg,   setErrorMsg]   = useState('');

  // ── 2. onChange HANDLERS ──
  const handleAmountChange = (e) => setAmount(e.target.value);
  const handleMethodChange = (e) => setMethod(e.target.value);

  // ── 3. SUBMIT FUNCTION ──
  const handleSubmit = async () => {
    setSuccessMsg(''); setErrorMsg('');

    if (!amount) { setErrorMsg('Amount zaroori hai.'); return; }

    setLoading(true);
    console.log('🚀 Payment submit ho rahi hai...');

    // ── 4. FORM DATA — Mwpayment model ke mutabiq ──
    const formData = new FormData();
    formData.append('mwcustomer_id',    CUSTOMER_ID);
    formData.append('mwdistributor_id', DISTRIBUTOR_ID);
    formData.append('amount',           amount);
    formData.append('method',           method);
    formData.append('recordedby',       'customer');
    formData.append('status',           'Pending');

    // ── 5. API CALL ──
    try {
      console.log('📡 API call ja rahi hai...');

      const response = await fetch('http://localhost:8000/api/customer/payment/recordPayment', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      console.log('✅ Server response:', data);

      if (data.success) {
        setSuccessMsg('Payment record ho gai! ✅');
        setAmount('');
        setMethod('Cash');
      } else {
        setErrorMsg(data.message || 'Kuch masla hua.');
        console.error('❌ Error:', data.message);
      }

    } catch (error) {
      console.error('❌ Fetch error:', error);
      setErrorMsg('Server se connect nahi ho saka.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CustomerMasterLayout>
      <div className="crp-wrapper">
        <div className="crp-header">
          <h1 className="crp-title">Record a Payment</h1>
          <p className="crp-subtitle">Apne distributor ko ki gayi payment yahan record karein</p>
        </div>
        <div className="crp-card">

          {successMsg && <div className="crp-alert crp-alert--success">{successMsg}</div>}
          {errorMsg   && <div className="crp-alert crp-alert--error">{errorMsg}</div>}

          {/* Amount */}
          <div className="crp-form-group">
            <label className="crp-label">Amount (Rs)</label>
            <input
              type="number"
              className="crp-input"
              placeholder="Enter amount"
              value={amount}
              onChange={handleAmountChange}
            />
          </div>

          {/* Method */}
          <div className="crp-form-group">
            <label className="crp-label">Payment Method</label>
            <select className="crp-select" value={method} onChange={handleMethodChange}>
              <option>Cash</option>
              <option>JazzCash</option>
              <option>EasyPaisa</option>
              <option>Bank Transfer</option>
            </select>
          </div>

          {/* Submit */}
          <button
            className="crp-btn-submit"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit Payment'}
          </button>

        </div>
      </div>
    </CustomerMasterLayout>
  );
};

export default RecordPayment;