import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col, Form, InputGroup } from "react-bootstrap";
import {
  AlertTriangle, Headphones, Search, Eye, X,
  Send, CheckCircle, Plus,
} from "lucide-react";
import SupplierMasterLayout from "../../../layouts/supplier/SupplierMasterLayout";
import "../../../assets/styles/supplier/SupplierDisputes.css";

/* ══════════════════════════════════════════════════
   MOCK DATA
══════════════════════════════════════════════════ */
const DISPUTES = [
  {
    id: "D-101",
    distributor: "M. Distributor",
    type: "Supply Quantity",
    source: "Distributor",
    date: "2024-03-25",
    priority: "High",
    status: "Open",
    description: "Claims 55L received instead of 60L",
    chat: [
      { sender: "Distributor", time: "Mar 25, 8:00 AM",  text: "We received only 55L instead of 60L today." },
      { sender: "You",         time: "Mar 25, 8:15 AM",  text: "I sent 60L. Let me check with the delivery person." },
      { sender: "Distributor", time: "Mar 25, 9:00 AM",  text: "Please verify and update." },
    ],
  },
  {
    id: "D-102",
    distributor: "Ali Dairy Hub",
    type: "Quality Issue",
    source: "Distributor",
    date: "2024-03-24",
    priority: "Medium",
    status: "In Progress",
    description: "Reported sour smell in morning batch",
    chat: [
      { sender: "Distributor", time: "Mar 24, 7:30 AM", text: "The morning batch had an unusual sour smell." },
      { sender: "You",         time: "Mar 24, 8:00 AM", text: "We will inspect and send a fresh batch." },
    ],
  },
  {
    id: "D-103",
    distributor: "City Fresh Milk",
    type: "Payment Dispute",
    source: "You",
    date: "2024-03-22",
    priority: "Low",
    status: "Resolved",
    description: "Payment of PKR 12,000 was delayed by 5 days",
    chat: [
      { sender: "You",         time: "Mar 22, 10:00 AM", text: "Payment of PKR 12,000 is overdue by 5 days." },
      { sender: "Distributor", time: "Mar 22, 11:00 AM", text: "Apologies, payment has been initiated today." },
      { sender: "You",         time: "Mar 23, 9:00 AM",  text: "Payment received. Marking as resolved." },
    ],
  },
];

const TICKETS = [
  {
    id: "T-201",
    subject: "Account verification issue",
    date: "2024-03-25",
    priority: "High",
    status: "Open",
    description: "Unable to verify bank details",
    chat: [
      { sender: "You",   time: "Mar 25, 10:00 AM",  text: "I'm having trouble verifying my bank details." },
      { sender: "Admin", time: "Mar 25, 10:30 AM",  text: "We're looking into this. Please provide your account number." },
    ],
  },
  {
    id: "T-202",
    subject: "App not loading properly",
    date: "2024-03-23",
    priority: "Low",
    status: "Resolved",
    description: "Dashboard was not loading on mobile browser",
    chat: [
      { sender: "You",   time: "Mar 23, 9:00 AM",  text: "The dashboard is not loading on my phone." },
      { sender: "Admin", time: "Mar 23, 9:30 AM",  text: "This was a known issue. It has been fixed in the latest update." },
    ],
  },
];

/* ══════════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════════ */
const PriorityBadge = ({ level }) => (
  <span className={`sdsp-badge sdsp-badge--priority sdsp-badge--${level.toLowerCase()}`}>{level}</span>
);

const StatusBadge = ({ status }) => {
  const slug = status.toLowerCase().replace(" ", "-");
  return <span className={`sdsp-badge sdsp-badge--status sdsp-badge--${slug}`}>{status}</span>;
};

const SourceTag = ({ source, self }) => (
  <span className={`sdsp-source-tag ${self ? "sdsp-source-tag--you" : ""}`}>{self ? "You" : source}</span>
);

/* ══════════════════════════════════════════════════
   CHAT COMPONENT
══════════════════════════════════════════════════ */
const ChatPane = ({ messages, onSend }) => {
  const [msg, setMsg] = useState("");
  const bottomRef    = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!msg.trim()) return;
    onSend(msg.trim());
    setMsg("");
  };

  return (
    <div className="sdsp-chat">
      <div className="sdsp-chat__header">
        <span className="sdsp-chat__icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
        Chat
      </div>
      <div className="sdsp-chat__messages">
        {messages.map((m, i) => (
          <div key={i} className={`sdsp-chat__msg ${m.sender === "You" ? "sdsp-chat__msg--you" : ""}`}>
            <span className="sdsp-chat__msg-meta">{m.sender} · {m.time}</span>
            <p className="sdsp-chat__msg-text">{m.text}</p>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="sdsp-chat__input-row">
        <input
          className="sdsp-chat__input"
          placeholder="Type a message..."
          value={msg}
          onChange={e => setMsg(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
        />
        <button className="sdsp-chat__send-btn" onClick={handleSend}>
          <Send size={15} />
        </button>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   DISPUTE DETAIL MODAL
══════════════════════════════════════════════════ */
const DisputeDetailModal = ({ dispute, onClose }) => {
  const [chat, setChat] = useState(dispute.chat);

  const addMsg = text => setChat(prev => [
    ...prev,
    { sender: "You", time: new Date().toLocaleString("en-US", { month:"short", day:"numeric", hour:"numeric", minute:"2-digit" }), text },
  ]);

  return (
    <div className="sdsp-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="sdsp-modal sdsp-anim-in">
        <div className="sdsp-modal__head">
          <h3 className="sdsp-modal__title">Dispute Details — {dispute.id}</h3>
          <button className="sdsp-modal__close" onClick={onClose}><X size={17} /></button>
        </div>

        <div className="sdsp-modal__info-grid">
          <div>
            <span className="sdsp-modal__info-label">Distributor:</span>
            <span className="sdsp-modal__info-value">{dispute.distributor}</span>
          </div>
          <div>
            <span className="sdsp-modal__info-label">Type:</span>
            <span className="sdsp-modal__info-value">{dispute.type}</span>
          </div>
          <div>
            <span className="sdsp-modal__info-label">Source:</span>
            <SourceTag source={dispute.source} self={dispute.source === "You"} />
          </div>
          <div>
            <span className="sdsp-modal__info-label">Priority:</span>
            <PriorityBadge level={dispute.priority} />
          </div>
        </div>

        <div className="sdsp-modal__desc-box">
          <span className="sdsp-modal__info-label">Description:</span>
          <p className="sdsp-modal__desc-text">{dispute.description}</p>
        </div>

        <ChatPane messages={chat} onSend={addMsg} />

        <div className="sdsp-modal__actions">
          {dispute.status !== "Resolved" && (
            <button className="sdsp-modal__resolve-btn">
              <CheckCircle size={15} /> Mark as Resolved
            </button>
          )}
          <button className="sdsp-modal__close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   SUPPORT TICKET DETAIL MODAL
══════════════════════════════════════════════════ */
const TicketDetailModal = ({ ticket, onClose }) => {
  const [chat, setChat] = useState(ticket.chat);

  const addMsg = text => setChat(prev => [
    ...prev,
    { sender: "You", time: new Date().toLocaleString("en-US", { month:"short", day:"numeric", hour:"numeric", minute:"2-digit" }), text },
  ]);

  return (
    <div className="sdsp-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="sdsp-modal sdsp-anim-in">
        <div className="sdsp-modal__head">
          <h3 className="sdsp-modal__title">Support Ticket — {ticket.id}</h3>
          <button className="sdsp-modal__close" onClick={onClose}><X size={17} /></button>
        </div>

        <div className="sdsp-modal__info-grid">
          <div>
            <span className="sdsp-modal__info-label">Subject:</span>
            <span className="sdsp-modal__info-value">{ticket.subject}</span>
          </div>
          <div>
            <span className="sdsp-modal__info-label">Date:</span>
            <span className="sdsp-modal__info-value">{ticket.date}</span>
          </div>
          <div>
            <span className="sdsp-modal__info-label">Priority:</span>
            <PriorityBadge level={ticket.priority} />
          </div>
          <div>
            <span className="sdsp-modal__info-label">Status:</span>
            <StatusBadge status={ticket.status} />
          </div>
        </div>

        <div className="sdsp-modal__desc-box">
          <p className="sdsp-modal__desc-text">{ticket.description}</p>
        </div>

        <ChatPane messages={chat} onSend={addMsg} chatTitle="Chat with Admin" />

        <div className="sdsp-modal__actions">
          <button className="sdsp-modal__close-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   CREATE SUPPORT TICKET MODAL
══════════════════════════════════════════════════ */
const CreateTicketModal = ({ onClose, onSubmit }) => {
  const [form, setForm] = useState({ subject: "", description: "", priority: "Medium" });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.subject.trim()) return;
    onSubmit(form);
    onClose();
  };

  return (
    <div className="sdsp-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="sdsp-modal sdsp-modal--sm sdsp-anim-in">
        <div className="sdsp-modal__head">
          <div>
            <h3 className="sdsp-modal__title">Create Support Ticket</h3>
            <p className="sdsp-modal__sub">Submit a ticket to the admin team.</p>
          </div>
          <button className="sdsp-modal__close" onClick={onClose}><X size={17} /></button>
        </div>

        <div className="sdsp-modal__form">
          <div className="sdsp-form-group">
            <label className="sdsp-form-label">Subject</label>
            <input
              className="sdsp-form-input"
              placeholder="Brief subject of the issue"
              value={form.subject}
              onChange={e => set("subject", e.target.value)}
            />
          </div>

          <div className="sdsp-form-group">
            <label className="sdsp-form-label">Description</label>
            <textarea
              className="sdsp-form-input sdsp-form-textarea"
              placeholder="Describe your issue in detail..."
              value={form.description}
              onChange={e => set("description", e.target.value)}
            />
          </div>

          <div className="sdsp-form-group">
            <label className="sdsp-form-label">Priority</label>
            <div className="sdsp-select-wrap">
              <select
                className="sdsp-form-input sdsp-form-select"
                value={form.priority}
                onChange={e => set("priority", e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
        </div>

        <div className="sdsp-modal__footer">
          <button className="sdsp-modal__cancel-btn" onClick={onClose}>Cancel</button>
          <button className="sdsp-modal__submit-btn" onClick={handleSubmit}>Submit Ticket</button>
        </div>
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════
   MAIN PAGE
══════════════════════════════════════════════════ */
const SupplierDisputes = () => {
  const [tab,            setTab]            = useState("disputes");
  const [search,         setSearch]         = useState("");
  const [visible,        setVisible]        = useState(false);
  const [activeDispute,  setActiveDispute]  = useState(null);
  const [activeTicket,   setActiveTicket]   = useState(null);
  const [showCreate,     setShowCreate]     = useState(false);
  const [tickets,        setTickets]        = useState(TICKETS);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  const filteredDisputes = DISPUTES.filter(d =>
    [d.id, d.distributor, d.type, d.status].some(v =>
      v.toLowerCase().includes(search.toLowerCase())
    )
  );

  const filteredTickets = tickets.filter(t =>
    [t.id, t.subject, t.status].some(v =>
      v.toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleCreateTicket = form => {
    const newTicket = {
      id: `T-${200 + tickets.length + 1}`,
      subject: form.subject,
      date: new Date().toISOString().slice(0, 10),
      priority: form.priority,
      status: "Open",
      description: form.description,
      chat: [],
    };
    setTickets(prev => [newTicket, ...prev]);
  };

  return (
    <SupplierMasterLayout>
      <div className={`sdsp-wrapper ${visible ? "sdsp-wrapper--loaded" : ""}`}>
        <Container fluid className="sdsp-container">

          {/* ── Header ── */}
          <Row className="sdsp-header align-items-center mb-4">
            <Col>
              <h1 className="sdsp-header__title">Disputes &amp; Support</h1>
              <p className="sdsp-header__sub">Manage disputes with distributors and contact support</p>
            </Col>
            <Col xs="auto">
              <button className="sdsp-create-btn" onClick={() => setShowCreate(true)}>
                <Headphones size={15} /> Create Support Ticket
              </button>
            </Col>
          </Row>

          {/* ── Search ── */}
          <div className="sdsp-search-wrap sdsp-anim" style={{ animationDelay: "0.05s" }}>
            <Search size={16} className="sdsp-search-icon" />
            <input
              className="sdsp-search-input"
              placeholder="Search disputes or tickets..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* ── Tabs ── */}
          <div className="sdsp-tabs sdsp-anim" style={{ animationDelay: "0.1s" }}>
            <button
              className={`sdsp-tab ${tab === "disputes" ? "sdsp-tab--active" : ""}`}
              onClick={() => setTab("disputes")}
            >
              <AlertTriangle size={14} />
              Disputes ({DISPUTES.length})
            </button>
            <button
              className={`sdsp-tab ${tab === "tickets" ? "sdsp-tab--active" : ""}`}
              onClick={() => setTab("tickets")}
            >
              <Headphones size={14} />
              Support Tickets ({tickets.length})
            </button>
          </div>

          {/* ── Table ── */}
          <div className="sdsp-table-card sdsp-anim" style={{ animationDelay: "0.18s" }}>
            {tab === "disputes" ? (
              <table className="sdsp-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Distributor</th>
                    <th>Type</th>
                    <th>Source</th>
                    <th>Date</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDisputes.length === 0 ? (
                    <tr><td colSpan={8} className="sdsp-table__empty">No disputes found</td></tr>
                  ) : filteredDisputes.map((d, i) => (
                    <tr key={d.id} className="sdsp-table__row" style={{ animationDelay: `${0.2 + i * 0.06}s` }}>
                      <td className="sdsp-table__id">{d.id}</td>
                      <td className="sdsp-table__name">{d.distributor}</td>
                      <td>{d.type}</td>
                      <td><SourceTag source={d.source} self={d.source === "You"} /></td>
                      <td className="sdsp-table__date">{d.date}</td>
                      <td><PriorityBadge level={d.priority} /></td>
                      <td><StatusBadge status={d.status} /></td>
                      <td>
                        <button className="sdsp-action-btn" onClick={() => setActiveDispute(d)}>
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="sdsp-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Subject</th>
                    <th>Date</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTickets.length === 0 ? (
                    <tr><td colSpan={6} className="sdsp-table__empty">No tickets found</td></tr>
                  ) : filteredTickets.map((t, i) => (
                    <tr key={t.id} className="sdsp-table__row" style={{ animationDelay: `${0.2 + i * 0.06}s` }}>
                      <td className="sdsp-table__id">{t.id}</td>
                      <td className="sdsp-table__name">{t.subject}</td>
                      <td className="sdsp-table__date">{t.date}</td>
                      <td><PriorityBadge level={t.priority} /></td>
                      <td><StatusBadge status={t.status} /></td>
                      <td>
                        <button className="sdsp-action-btn" onClick={() => setActiveTicket(t)}>
                          <Eye size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

        </Container>
      </div>

      {/* Modals */}
      {activeDispute && (
        <DisputeDetailModal dispute={activeDispute} onClose={() => setActiveDispute(null)} />
      )}
      {activeTicket && (
        <TicketDetailModal ticket={activeTicket} onClose={() => setActiveTicket(null)} />
      )}
      {showCreate && (
        <CreateTicketModal onClose={() => setShowCreate(false)} onSubmit={handleCreateTicket} />
      )}
    </SupplierMasterLayout>
  );
};

export default SupplierDisputes;