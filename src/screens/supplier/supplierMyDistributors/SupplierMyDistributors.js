import React, { useState } from 'react';
import { Row, Col, Card, Table, Badge, Button, Form, Modal, Tabs, Tab } from 'react-bootstrap';
import { Users, Droplets, CreditCard, TrendingUp, Plus, Search, Eye, Edit2, QrCode, X } from 'lucide-react';
import SupplierMasterLayout from '../../../layouts/supplier/SupplierMasterLayout';
import '../../../assets/styles/supplier/SupplierMyDistributors.css';

const SupplierMyDistributors = () => {
  const [activeTab, setActiveTab]           = useState('distributors');
  const [showAddModal, setShowAddModal]     = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showPriceModal, setShowPriceModal] = useState(false);
  const [showQRModal, setShowQRModal]       = useState(false);
  const [selectedDist, setSelectedDist]     = useState(null);
  const [searchQuery, setSearchQuery]       = useState('');
  const [statusFilter, setStatusFilter]     = useState('All Status');

  const statsData = [
    { id: 1, title: 'Total Distributors', value: '5',          icon: Users,      iconBg: '#dbeafe', iconColor: '#2563eb' },
    { id: 2, title: 'Daily Demand',       value: '310L',       icon: Droplets,   iconBg: '#f3e8ff', iconColor: '#8b5cf6' },
    { id: 3, title: 'Total Due',          value: 'PKR 65,500', icon: CreditCard, iconBg: '#fee2e2', iconColor: '#dc2626' },
    { id: 4, title: 'Pending Requests',   value: '2',          icon: TrendingUp, iconBg: '#fef3c7', iconColor: '#f59e0b' },
  ];

  const distributors = [
    { id: 1, name: 'M. Distributor',   phone: '0321-1234567', city: 'Lahore', area: 'DHA Phase 5',  price: 'PKR 80', demand: '100L', received: '800L', due: 'PKR 35,000', status: 'active',   customers: 47, supplies: ['Today — 100L supplied', 'Yesterday — 98L supplied', '2 days ago — 100L supplied'] },
    { id: 2, name: 'Ali Dairy Hub',    phone: '0333-9876543', city: 'Lahore', area: 'Gulberg III',  price: 'PKR 82', demand: '60L',  received: '600L', due: 'PKR 0',      status: 'active',   customers: 35, supplies: ['Today — 60L supplied', 'Yesterday — 58L supplied'] },
    { id: 3, name: 'City Fresh Milk',  phone: '0300-1112233', city: 'Lahore', area: 'Johar Town',   price: 'PKR 78', demand: '40L',  received: '400L', due: 'PKR 18,500', status: 'active',   customers: 28, supplies: ['Today — 40L supplied'] },
    { id: 4, name: 'Punjab Dairy Co',  phone: '0312-4445566', city: 'Lahore', area: 'Model Town',   price: 'PKR 80', demand: '80L',  received: '640L', due: 'PKR 12,000', status: 'active',   customers: 52, supplies: [] },
    { id: 5, name: 'Fresh Start Dairy',phone: '0345-7788990', city: 'Lahore', area: 'Bahria Town',  price: 'PKR 85', demand: '30L',  received: '240L', due: 'PKR 0',      status: 'inactive', customers: 18, supplies: [] },
  ];

  const requests = [
    { id: 1, name: 'New Dairy Express', phone: '0300-5556677', city: 'Lahore', area: 'Garden Town', demand: '50L', date: '2024-03-25', message: 'We need 50L daily supply for our area' },
    { id: 2, name: 'Milk Point Hub',    phone: '0333-8889900', city: 'Lahore', area: 'Model Town',  demand: '35L', date: '2024-03-24', message: 'Looking for reliable milk supplier' },
  ];

  const [addFormData, setAddFormData]     = useState({ fullName: '', phone: '', email: '', password: '', city: '', area: '' });
  const [priceFormData, setPriceFormData] = useState({ price: '' });

  const handleShowAdd     = ()     => setShowAddModal(true);
  const handleCloseAdd    = ()     => { setShowAddModal(false); setAddFormData({ fullName: '', phone: '', email: '', password: '', city: '', area: '' }); };
  const handleShowDetails = (d)    => { setSelectedDist(d); setShowDetailsModal(true); };
  const handleCloseDetails= ()     => { setShowDetailsModal(false); setSelectedDist(null); };
  const handleShowPrice   = (d)    => { setSelectedDist(d); setPriceFormData({ price: d.price.replace('PKR ', '') }); setShowPriceModal(true); };
  const handleClosePrice  = ()     => { setShowPriceModal(false); setSelectedDist(null); };
  const handleShowQR      = (d)    => { setSelectedDist(d); setShowQRModal(true); };
  const handleCloseQR     = ()     => { setShowQRModal(false); setSelectedDist(null); };
  const handleAddSubmit   = (e)    => { e.preventDefault(); handleCloseAdd(); };
  const handlePriceSubmit = (e)    => { e.preventDefault(); handleClosePrice(); };
  const handleApprove     = (id)   => console.log('Approve:', id);
  const handleReject      = (id)   => console.log('Reject:', id);

  /* ── Filtered list ── */
  const filteredDist = distributors.filter(d => {
    const matchSearch = [d.name, d.phone, d.city, d.area].some(v =>
      v.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchStatus =
      statusFilter === 'All Status' ||
      d.status === statusFilter.toLowerCase();
    return matchSearch && matchStatus;
  });

  return (
    <SupplierMasterLayout>
      <div className="supplier-distributors-wrapper">

        {/* ── Header ── */}
        <div className="supplier-distributors-header">
          <div>
            <h1 className="supplier-distributors-title">My Distributors</h1>
            <p className="supplier-distributors-subtitle">View and manage distributors buying your milk supply</p>
          </div>
          <Button className="supplier-distributors-add-btn" onClick={handleShowAdd}>
            <Plus size={18} /> Add Distributor
          </Button>
        </div>

        {/* ── Stats ── */}
        <Row className="supplier-distributors-stats-row g-3 g-lg-4">
          {statsData.map((stat, i) => (
            <Col xs={12} sm={6} xl={3} key={stat.id}>
              <Card className="supplier-distributors-stat-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <Card.Body>
                  <div className="supplier-distributors-stat-content">
                    <div>
                      <span className="supplier-distributors-stat-label">{stat.title}</span>
                      <h3 className="supplier-distributors-stat-value">{stat.value}</h3>
                    </div>
                    <div className="supplier-distributors-stat-icon-box" style={{ backgroundColor: stat.iconBg }}>
                      <stat.icon size={24} style={{ color: stat.iconColor }} strokeWidth={2} />
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* ── Table Card ── */}
        <Card className="supplier-distributors-table-card">
          <Card.Body>
            <Tabs
              activeKey={activeTab}
              onSelect={k => setActiveTab(k)}
              className="supplier-distributors-tabs"
            >
              {/* ── Distributors Tab ── */}
              <Tab eventKey="distributors" title="My Distributors">

                {/* Search + Filter row — search-box wrapper ensures icon positions correctly */}
                <div className="supplier-distributors-search-wrapper">
                  <div className="supplier-distributors-search-box">
                    <Search className="supplier-distributors-search-icon" size={17} />
                    <Form.Control
                      type="text"
                      placeholder="Search distributors..."
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="supplier-distributors-search-input"
                    />
                  </div>
                  <Form.Select
                    className="supplier-distributors-status-filter"
                    value={statusFilter}
                    onChange={e => setStatusFilter(e.target.value)}
                  >
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Inactive</option>
                  </Form.Select>
                </div>

                <div className="supplier-distributors-table-wrapper">
                  <Table responsive className="supplier-distributors-table">
                    <thead>
                      <tr>
                        <th>Distributor</th>
                        <th>Phone</th>
                        <th>City / Area</th>
                        <th>Price/L</th>
                        <th>Daily Demand</th>
                        <th>Received This Month</th>
                        <th>Amount Due</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredDist.length === 0 ? (
                        <tr>
                          <td colSpan={9} style={{ textAlign: 'center', padding: '32px', color: '#9ca3af' }}>
                            No distributors found
                          </td>
                        </tr>
                      ) : filteredDist.map(d => (
                        <tr key={d.id}>
                          <td style={{ fontWeight: 600 }}>{d.name}</td>
                          <td>{d.phone}</td>
                          <td>{d.city}, {d.area}</td>
                          <td>{d.price}</td>
                          <td>{d.demand}</td>
                          <td>{d.received}</td>
                          <td>
                            <span className={d.due !== 'PKR 0' ? 'text-danger fw-bold' : ''}>
                              {d.due}
                            </span>
                          </td>
                          <td>
                            <Badge bg={d.status === 'active' ? 'dark' : 'secondary'}>
                              {d.status}
                            </Badge>
                          </td>
                          <td>
                            <div className="supplier-distributors-actions">
                              <button className="supplier-distributors-icon-btn" title="View Details" onClick={() => handleShowDetails(d)}>
                                <Eye size={16} />
                              </button>
                              <button className="supplier-distributors-icon-btn" title="Edit Price" onClick={() => handleShowPrice(d)}>
                                <Edit2 size={16} />
                              </button>
                              <button className="supplier-distributors-icon-btn-purple" title="View QR" onClick={() => handleShowQR(d)}>
                                <QrCode size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Tab>

              {/* ── Requests Tab ── */}
              <Tab
                eventKey="requests"
                title={
                  <>
                    Requests{' '}
                    <Badge bg="danger" pill style={{ marginLeft: '7px', fontSize: '0.68rem' }}>
                      {requests.length}
                    </Badge>
                  </>
                }
              >
                <div className="supplier-distributors-table-wrapper">
                  <Table responsive className="supplier-distributors-table">
                    <thead>
                      <tr>
                        <th>Distributor</th>
                        <th>Phone</th>
                        <th>City / Area</th>
                        <th>Daily Demand</th>
                        <th>Request Date</th>
                        <th>Message</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.map(r => (
                        <tr key={r.id}>
                          <td style={{ fontWeight: 600 }}>{r.name}</td>
                          <td>{r.phone}</td>
                          <td>{r.city}, {r.area}</td>
                          <td>{r.demand}</td>
                          <td>{r.date}</td>
                          <td style={{ maxWidth: 200, color: '#6b7280' }}>{r.message}</td>
                          <td>
                            <div className="supplier-distributors-actions">
                              <button className="supplier-distributors-approve-btn" title="Approve" onClick={() => handleApprove(r.id)}>✓</button>
                              <button className="supplier-distributors-reject-btn"  title="Reject"  onClick={() => handleReject(r.id)}>✕</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </Tab>
            </Tabs>
          </Card.Body>
        </Card>

        {/* ════ ADD MODAL ════ */}
        <Modal show={showAddModal} onHide={handleCloseAdd} centered className="supplier-distributors-modal">
          <Modal.Header className="supplier-distributors-modal-header">
            <Modal.Title>Add New Distributor</Modal.Title>
            <button className="supplier-distributors-modal-close" onClick={handleCloseAdd}><X size={20} /></button>
          </Modal.Header>
          <Modal.Body className="supplier-distributors-modal-body">
            <p className="supplier-distributors-modal-subtitle">Create a distributor account. They can login with these credentials.</p>
            <Form onSubmit={handleAddSubmit}>
              <Form.Group className="supplier-distributors-form-group">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Distributor's full name" value={addFormData.fullName} onChange={e => setAddFormData({ ...addFormData, fullName: e.target.value })} required />
              </Form.Group>
              <Form.Group className="supplier-distributors-form-group">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control type="tel" placeholder="03XX-XXXXXXX" value={addFormData.phone} onChange={e => setAddFormData({ ...addFormData, phone: e.target.value })} required />
              </Form.Group>
              <Form.Group className="supplier-distributors-form-group">
                <Form.Label>Email (Optional)</Form.Label>
                <Form.Control type="email" placeholder="distributor@example.com" value={addFormData.email} onChange={e => setAddFormData({ ...addFormData, email: e.target.value })} />
              </Form.Group>
              <Form.Group className="supplier-distributors-form-group">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" placeholder="Set a password" value={addFormData.password} onChange={e => setAddFormData({ ...addFormData, password: e.target.value })} required />
              </Form.Group>
              <Row>
                <Col md={6}>
                  <Form.Group className="supplier-distributors-form-group">
                    <Form.Label>City</Form.Label>
                    <Form.Select value={addFormData.city} onChange={e => setAddFormData({ ...addFormData, city: e.target.value })} required>
                      <option value="">Select city</option>
                      <option>Lahore</option>
                      <option>Karachi</option>
                      <option>Islamabad</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="supplier-distributors-form-group">
                    <Form.Label>Area</Form.Label>
                    <Form.Select value={addFormData.area} onChange={e => setAddFormData({ ...addFormData, area: e.target.value })} disabled={!addFormData.city} required>
                      <option value="">Select area</option>
                      <option>DHA</option>
                      <option>Gulberg</option>
                      <option>Model Town</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <div className="supplier-distributors-modal-footer">
                <Button variant="outline-secondary" onClick={handleCloseAdd}>Cancel</Button>
                <Button type="submit" className="supplier-distributors-submit-btn">Create Distributor</Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>

        {/* ════ DETAILS MODAL ════ */}
        <Modal show={showDetailsModal} onHide={handleCloseDetails} centered className="supplier-distributors-modal">
          <Modal.Header className="supplier-distributors-modal-header">
            <Modal.Title>Distributor Details</Modal.Title>
            <button className="supplier-distributors-modal-close" onClick={handleCloseDetails}><X size={20} /></button>
          </Modal.Header>
          <Modal.Body className="supplier-distributors-modal-body">
            {selectedDist && (
              <>
                <div className="supplier-distributors-details-grid">
                  {[
                    ['Name',              selectedDist.name],
                    ['Phone',             selectedDist.phone],
                    ['City',              selectedDist.city],
                    ['Area',              selectedDist.area],
                    ['Price/L',           selectedDist.price],
                    ['Daily Demand',      selectedDist.demand],
                    ['Received (Month)',  selectedDist.received],
                    ['Amount Due',        selectedDist.due],
                    ['Customers',         selectedDist.customers],
                  ].map(([label, val]) => (
                    <div key={label} className="supplier-distributors-detail-row">
                      <span className="supplier-distributors-detail-label">{label}:</span>
                      <span className={`supplier-distributors-detail-value${label === 'Amount Due' && selectedDist.due !== 'PKR 0' ? ' text-danger fw-bold' : ''}`}>{val}</span>
                    </div>
                  ))}
                  <div className="supplier-distributors-detail-row">
                    <span className="supplier-distributors-detail-label">Status:</span>
                    <Badge bg={selectedDist.status === 'active' ? 'dark' : 'secondary'}>{selectedDist.status}</Badge>
                  </div>
                </div>
                <div className="supplier-distributors-supplies-section">
                  <h5>Recent Supplies</h5>
                  {selectedDist.supplies.length > 0
                    ? selectedDist.supplies.map((s, i) => <div key={i} className="supplier-distributors-supply-item">{s}</div>)
                    : <p style={{ color: '#9ca3af', fontSize: 13, margin: 0 }}>No recent supplies</p>
                  }
                </div>
                <div className="supplier-distributors-modal-footer">
                  <Button variant="outline-secondary" onClick={handleCloseDetails}>Close</Button>
                </div>
              </>
            )}
          </Modal.Body>
        </Modal>

        {/* ════ PRICE MODAL ════ */}
        <Modal show={showPriceModal} onHide={handleClosePrice} centered size="sm" className="supplier-distributors-modal">
          <Modal.Header className="supplier-distributors-modal-header">
            <Modal.Title>Set Price for {selectedDist?.name}</Modal.Title>
            <button className="supplier-distributors-modal-close" onClick={handleClosePrice}><X size={20} /></button>
          </Modal.Header>
          <Modal.Body className="supplier-distributors-modal-body">
            <p className="supplier-distributors-modal-subtitle">Set a specific price per liter for this distributor</p>
            <Form onSubmit={handlePriceSubmit}>
              <Form.Group className="supplier-distributors-form-group">
                <Form.Label>Price per Liter (PKR)</Form.Label>
                <Form.Control type="number" placeholder="e.g. 80" value={priceFormData.price} onChange={e => setPriceFormData({ price: e.target.value })} required />
              </Form.Group>
              <p className="supplier-distributors-current-price">Current price: {selectedDist?.price}/L</p>
              <div className="supplier-distributors-modal-footer">
                <Button variant="outline-secondary" onClick={handleClosePrice}>Cancel</Button>
                <Button type="submit" className="supplier-distributors-submit-btn">Update Price</Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>

        {/* ════ QR MODAL ════ */}
        <Modal show={showQRModal} onHide={handleCloseQR} centered size="sm" className="supplier-distributors-modal">
          <Modal.Header className="supplier-distributors-modal-header">
            <Modal.Title>{selectedDist?.name}'s QR Code</Modal.Title>
            <button className="supplier-distributors-modal-close" onClick={handleCloseQR}><X size={20} /></button>
          </Modal.Header>
          <Modal.Body className="supplier-distributors-modal-body">
            <p className="supplier-distributors-modal-subtitle">Scan this QR when recording supply to this distributor</p>
            <div className="supplier-distributors-qr-box">
              <QrCode size={110} color="#8b5cf6" />
            </div>
            <div className="supplier-distributors-qr-info">
              <p style={{ fontWeight: 700, marginBottom: 4 }}>{selectedDist?.name}</p>
              <p style={{ color: '#6b7280', margin: 0 }}>{selectedDist?.phone}</p>
            </div>
            <div className="supplier-distributors-modal-footer">
              <Button variant="outline-secondary" onClick={handleCloseQR}>Close</Button>
              <Button className="supplier-distributors-submit-btn">Download QR</Button>
            </div>
          </Modal.Body>
        </Modal>

      </div>
    </SupplierMasterLayout>
  );
};

export default SupplierMyDistributors;