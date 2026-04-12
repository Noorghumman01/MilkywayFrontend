import React, { useContext, useEffect, useState } from "react";
import { Row, Col, Modal, FormControl } from "react-bootstrap";
import CustomerMasterLayout from "../../../../layouts/customer/CustomerMasterLayout";
import "../../../../assets/styles/customer/CustomerMyDiary.css";
import axios from "axios";
import AppContext from "../../../../context/AppContext";
import Swal from "sweetalert2";

/* ══════════════════════════════════
   MOCK DATA
══════════════════════════════════ */
const ENTRIES = [
  {
    id: 1,
    date: "Feb 27, 2026",
    qty: "2L",
    time: "6:10 AM",
    status: "Delivered",
  },
  {
    id: 2,
    date: "Feb 26, 2026",
    qty: "2L",
    time: "6:20 AM",
    status: "Delivered",
  },
  { id: 3, date: "Feb 25, 2026", qty: "2L", time: "—", status: "Missed" },
  {
    id: 4,
    date: "Feb 24, 2026",
    qty: "2L",
    time: "6:05 AM",
    status: "Delivered",
  },
  {
    id: 5,
    date: "Feb 23, 2026",
    qty: "1L",
    time: "6:30 AM",
    status: "Delivered",
  },
  {
    id: 6,
    date: "Feb 22, 2026",
    qty: "2L",
    time: "6:15 AM",
    status: "Delivered",
  },
  { id: 7, date: "Feb 21, 2026", qty: "2L", time: "—", status: "Missed" },
  {
    id: 8,
    date: "Feb 20, 2026",
    qty: "2L",
    time: "6:12 AM",
    status: "Delivered",
  },
];

const DISPUTE_TYPES = [
  "Missed Delivery",
  "Wrong Quantity",
  "Quality Issue",
  "Wrong Time",
  "Other",
];

/* ══════════════════════════════════
   GENERATE DISPUTE MODAL
══════════════════════════════════ */
const DisputeModal = ({ entry, onHide }) => {
  // const [form, setForm] = useState({
  //   type: "Missed Delivery",
  //   description: "",
  // });
  // const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const [title, setTitle] = useState();
  const { baseUrl } = useContext(AppContext);
  const customerId = localStorage.getItem("customerId");

  

  const submitDispute = () => {
    console.log("submit dispute fucntion called", title);
    const formData = new FormData();
    formData.append("title", title);
    formData.append("mwcustomer_id", customerId);
    formData.append("raisedby", "customer");
    formData.append("raisedto", "distributor");

    // axios.post(`${baseUrl}`)
    axios
      .post(`${baseUrl}/customer/dispute/submitDispute`, formData, {
        header: { "Content-type": "multipart-formdata" },
      })
      .then((response) => {
        console.log("this is response from api", response.data);
        if (response.data.success == true) {
          Swal.fire({
            title: "wow",
            text: response.data.message,
            confirmButtonText: "Okay!",
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Modal show={!!entry} onHide={onHide} centered>
      {entry && (
        <div className="cdairy-modal">
          <div className="cdairy-modal__header">
            <div>
              <h6 className="cdairy-modal__title">Generate Dispute</h6>
              <p className="cdairy-modal__sub">Entry: {entry.date}</p>
            </div>
            <button className="cdairy-modal__close" onClick={onHide}>
              <i className="bi bi-x" />
            </button>
          </div>
          <div className="cdairy-modal__body">
            {/* <div className="cdairy-form-group">
              <label className="cdairy-form-label">Dispute Type</label>
              <select
                className="cdairy-input cdairy-input--select"
                value={form.type}
                onChange={e => set('type', e.target.value)}
              >
                {DISPUTE_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div> */}
            <div className="cdairy-form-group">
              <label className="cdairy-form-label">Description</label>
              <textarea
                type="text"
                className="cdairy-input cdairy-input--textarea"
                placeholder="Write Issue"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                rows={4}
              />
            </div>
            <div className="cdairy-modal__actions">
              <button
                className="cdairy-btn cdairy-btn--outline"
                onClick={onHide}
              >
                Cancel
              </button>
              <button
                className="cdairy-btn cdairy-btn--primary"
                onClick={submitDispute}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

/* ══════════════════════════════════
   MAIN
══════════════════════════════════ */
const CustomerMyDairy = () => {
  const [disputeEntry, setDisputeEntry] = useState(null);
  const [milkEnteries, setMilkEnteries] = useState([]);

  const delivered = ENTRIES.filter((e) => e.status === "Delivered").length;
  const missed = ENTRIES.filter((e) => e.status === "Missed").length;
  const { baseUrl } = useContext(AppContext);
  const customerId = localStorage.getItem("customerId");

  const stats = [
    {
      icon: "bi-check-circle",
      label: "Received",
      value: delivered,
      sub: "This Month",
      color: "#22c55e",
      bg: "rgba(34,197,94,0.1)",
    },
    {
      icon: "bi-x-circle",
      label: "Missed",
      value: missed,
      sub: "This Month",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.1)",
    },
    {
      icon: "bi-currency-rupee",
      label: "Payable",
      value: "Rs 1800",
      sub: "This Month",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.1)",
    },
  ];


  const viewEntries = () => {
    console.log("entries showing");
    const formData = new FormData();
    formData.append("mwcustomer_id", customerId);

    axios
      .post(`${baseUrl}/customer/milkDiary/viewAllEntries`, formData, {
        header: { "Content-type": "multipart-formdata" },
      })
      .then((response) => {
        console.log(response.data);
        if(response.data.success == true){
          setMilkEnteries(response.data.milkEnteries);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(()=>{
    viewEntries();
  },[]);

  return (
    <CustomerMasterLayout>
      <div className="cdairy-wrapper">
        {/* ── Header ── */}
        <div className="cdairy-header">
          <h1 className="cdairy-title">My Dairy</h1>
          <p className="cdairy-subtitle">
            Daily milk entry history from your distributor
          </p>
        </div>

        {/* ── Stat Cards ── */}
        <Row className="g-3 mb-4">
          {stats.map((s, i) => (
            <Col xs={12} sm={4} key={i}>
              <div className="cdairy-stat-card">
                <div className="cdairy-stat-card__top">
                  <div
                    className="cdairy-stat-card__icon"
                    style={{ color: s.color, background: s.bg }}
                  >
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <span className="cdairy-stat-card__sub">{s.sub}</span>
                </div>
                <p className="cdairy-stat-card__val" style={{ color: s.color }}>
                  {s.value}
                </p>
                <p className="cdairy-stat-card__lbl">{s.label}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* ── Delivery Entries ── */}
        <div className="cdairy-card">
          <div className="cdairy-card__head">
            <h2 className="cdairy-card__title">Delivery Entries</h2>
            <select className="cdairy-month-select">
              <option>February 2026</option>
              <option>January 2026</option>
              <option>December 2025</option>
            </select>
          </div>

          <div className="cdairy-table-wrap">
            <table className="cdairy-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Qty</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {milkEnteries.map((e) => (
                  <tr key={e.id}>
                    <td>{e.created_at}</td>
                    <td>{e.qty}</td>
                    <td className="cdairy-td--time">{e.created_at}</td>
                    <td>
                      <span
                        className={`cdairy-status cdairy-status--${e.status.toLowerCase()}`}
                      >
                        <span
                          className={`cdairy-status__dot cdairy-status__dot--${e.status.toLowerCase()}`}
                        />
                        {e.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="cdairy-dispute-btn"
                        onClick={() => setDisputeEntry(e)}
                      >
                        Dispute
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <DisputeModal entry={disputeEntry} onHide={() => setDisputeEntry(null)} />
    </CustomerMasterLayout>
  );
};

export default CustomerMyDairy;
