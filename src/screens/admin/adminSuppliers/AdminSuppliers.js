import React, { useState } from 'react';
import { Row, Col, Card, Table, Badge, Form, Modal, Dropdown } from 'react-bootstrap';
import { 
  Package, 
  CheckCircle, 
  XCircle, 
  Search, 
  MoreVertical,
  Star,
  Eye,
  Ban,
  X
} from 'lucide-react';
import AdminMasterLayout from '../../../layouts/admin/AdminMasterLayout ';
import '../../../assets/styles/admin/AdminSuppliers.css'

const AdminSuppliers = () => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Stats data
  const statsData = [
    {
      id: 1,
      title: 'Total Suppliers',
      value: '42',
      icon: Package,
      iconBg: '#d1fae5',
      iconColor: '#059669'
    },
    {
      id: 2,
      title: 'Active',
      value: '38',
      icon: CheckCircle,
      iconBg: '#dbeafe',
      iconColor: '#2563eb'
    },
    {
      id: 3,
      title: 'Suspended',
      value: '4',
      icon: XCircle,
      iconBg: '#fee2e2',
      iconColor: '#dc2626'
    }
  ];

  // Suppliers data
  const suppliers = [
    {
      id: 1,
      name: 'Milk Fresh Co.',
      email: 'info@milkfresh.com',
      cityArea: 'Lahore, Gulberg',
      distributors: 12,
      rating: 4.6,
      plan: 'Premium',
      status: 'active',
      phone: '0345-1112223',
      distributorsList: [
        { name: 'Ahmad Dairy', email: 'ahmad@dairy.com', cityArea: 'Lahore, Gulberg', customers: 45, plan: 'Premium', status: 'active' },
        { name: 'Hassan Milk Supply', email: 'hassan@milk.com', cityArea: 'Lahore, DHA', customers: 32, plan: 'Standard', status: 'active' },
        { name: 'Bilal Fresh Milk', email: 'bilal@fresh.com', cityArea: 'Islamabad, F-8', customers: 28, plan: 'Basic', status: 'active' }
      ]
    },
    {
      id: 2,
      name: 'Punjab Dairy Farm',
      email: 'contact@punjabdairy.com',
      cityArea: 'Faisalabad, Peoples Colony',
      distributors: 8,
      rating: 4.3,
      plan: 'Standard',
      status: 'active',
      phone: '0300-2223334',
      distributorsList: [
        { name: 'Ahmad Dairy', email: 'ahmad@dairy.com', cityArea: 'Lahore, Gulberg', customers: 45, plan: 'Premium', status: 'active' },
        { name: 'Hassan Milk Supply', email: 'hassan@milk.com', cityArea: 'Lahore, DHA', customers: 32, plan: 'Standard', status: 'active' }
      ]
    },
    {
      id: 3,
      name: 'Green Valley Milk',
      email: 'hello@greenvalley.com',
      cityArea: 'Islamabad, F-8',
      distributors: 5,
      rating: 4.1,
      plan: 'Basic',
      status: 'suspended',
      phone: '0321-3334445',
      distributorsList: [
        { name: 'Ahmad Dairy', email: 'ahmad@dairy.com', cityArea: 'Lahore, Gulberg', customers: 45, plan: 'Premium', status: 'active' }
      ]
    },
    {
      id: 4,
      name: 'Sahiwal Pure Milk',
      email: 'info@sahiwalpure.com',
      cityArea: 'Sahiwal, City Center',
      distributors: 15,
      rating: 4.8,
      plan: 'Premium',
      status: 'active',
      phone: '0345-1112223',
      distributorsList: [
        { name: 'Ahmad Dairy', email: 'ahmad@dairy.com', cityArea: 'Lahore, Gulberg', customers: 45, plan: 'Premium', status: 'active' },
        { name: 'Hassan Milk Supply', email: 'hassan@milk.com', cityArea: 'Lahore, DHA', customers: 32, plan: 'Standard', status: 'active' },
        { name: 'Bilal Fresh Milk', email: 'bilal@fresh.com', cityArea: 'Islamabad, F-8', customers: 28, plan: 'Basic', status: 'active' }
      ]
    },
    {
      id: 5,
      name: 'Kashmir Fresh Dairy',
      email: 'kashmir@dairy.com',
      cityArea: 'Muzaffarabad, Main Bazar',
      distributors: 3,
      rating: 3.9,
      plan: 'Free',
      status: 'active',
      phone: '0333-4445556',
      distributorsList: [
        { name: 'Ahmad Dairy', email: 'ahmad@dairy.com', cityArea: 'Lahore, Gulberg', customers: 45, plan: 'Premium', status: 'active' }
      ]
    }
  ];

  const handleViewDetails = (supplier) => {
    setSelectedSupplier(supplier);
    setShowDetailsModal(true);
  };

  const handleCloseModal = () => {
    setShowDetailsModal(false);
    setSelectedSupplier(null);
  };

  const getPlanBadgeClass = (plan) => {
    switch (plan.toLowerCase()) {
      case 'premium':
        return 'admin-suppliers-badge-premium';
      case 'standard':
        return 'admin-suppliers-badge-standard';
      case 'basic':
        return 'admin-suppliers-badge-basic';
      case 'free':
        return 'admin-suppliers-badge-free';
      default:
        return 'admin-suppliers-badge-default';
    }
  };

  return (
    <AdminMasterLayout>
      <div className="admin-suppliers-wrapper">
        {/* Page Header */}
        <div className="admin-suppliers-header">
          <div>
            <h1 className="admin-suppliers-title">Suppliers</h1>
            <p className="admin-suppliers-subtitle">Manage all registered suppliers</p>
          </div>
          <div className="admin-suppliers-search-wrapper">
            <Search className="admin-suppliers-search-icon" size={20} />
            <Form.Control
              type="text"
              placeholder="Search suppliers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="admin-suppliers-search-input"
            />
          </div>
        </div>

        {/* Stats Cards */}
        <Row className="admin-suppliers-stats-row g-3 g-lg-4">
          {statsData.map((stat, index) => (
            <Col xs={12} sm={6} lg={4} key={stat.id}>
              <Card 
                className="admin-suppliers-stat-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card.Body>
                  <div className="admin-suppliers-stat-content">
                    <div 
                      className="admin-suppliers-stat-icon-box"
                      style={{ backgroundColor: stat.iconBg }}
                    >
                      <stat.icon 
                        size={24}
                        style={{ color: stat.iconColor }}
                        strokeWidth={2}
                      />
                    </div>
                    <div className="admin-suppliers-stat-info">
                      <span className="admin-suppliers-stat-label">{stat.title}</span>
                      <h3 className="admin-suppliers-stat-value">{stat.value}</h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Table Section */}
        <Card className="admin-suppliers-table-card">
          <Card.Body>
            <div className="admin-suppliers-table-wrapper">
              <Table responsive className="admin-suppliers-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>City / Area</th>
                    <th>Distributors</th>
                    <th>Rating</th>
                    <th>Plan</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {suppliers.map((supplier, index) => (
                    <tr 
                      key={supplier.id}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td>
                        <div className="admin-suppliers-name-cell">
                          <span className="admin-suppliers-name">{supplier.name}</span>
                          <span className="admin-suppliers-email">{supplier.email}</span>
                        </div>
                      </td>
                      <td>
                        <span className="admin-suppliers-city">{supplier.cityArea}</span>
                      </td>
                      <td>
                        <span className="admin-suppliers-count">{supplier.distributors}</span>
                      </td>
                      <td>
                        <div className="admin-suppliers-rating">
                          <Star size={16} fill="#fbbf24" color="#fbbf24" />
                          <span>{supplier.rating}</span>
                        </div>
                      </td>
                      <td>
                        <Badge className={`admin-suppliers-plan-badge ${getPlanBadgeClass(supplier.plan)}`}>
                          {supplier.plan}
                        </Badge>
                      </td>
                      <td>
                        <Badge 
                          bg={supplier.status === 'active' ? 'primary' : 'danger'}
                          className="admin-suppliers-status-badge"
                        >
                          {supplier.status}
                        </Badge>
                      </td>
                      <td>
                        <Dropdown align="end">
                          <Dropdown.Toggle 
                            variant="link" 
                            className="admin-suppliers-actions-btn"
                            bsPrefix="admin-suppliers-dropdown-toggle"
                          >
                            <MoreVertical size={18} />
                          </Dropdown.Toggle>
                          <Dropdown.Menu className="admin-suppliers-dropdown-menu">
                            <Dropdown.Item 
                              onClick={() => handleViewDetails(supplier)}
                              className="admin-suppliers-dropdown-item"
                            >
                              <Eye size={16} className="me-2" />
                              View Details
                            </Dropdown.Item>
                            <Dropdown.Item 
                              href="#suspend"
                              className="admin-suppliers-dropdown-item"
                            >
                              <Ban size={16} className="me-2" />
                              {supplier.status === 'active' ? 'Suspend' : 'Activate'}
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </Card.Body>
        </Card>

        {/* View Details Modal */}
        <Modal 
          show={showDetailsModal} 
          onHide={handleCloseModal}
          size="lg"
          centered
          className="admin-suppliers-modal"
        >
          <Modal.Header className="admin-suppliers-modal-header">
            <Modal.Title className="admin-suppliers-modal-title">
              {selectedSupplier?.name} — Distributors
            </Modal.Title>
            <button 
              className="admin-suppliers-modal-close"
              onClick={handleCloseModal}
            >
              <X size={20} />
            </button>
          </Modal.Header>
          <Modal.Body className="admin-suppliers-modal-body">
            {selectedSupplier && (
              <>
                {/* Supplier Info */}
                <div className="admin-suppliers-modal-info">
                  <div className="admin-suppliers-modal-info-item">
                    <span className="admin-suppliers-modal-info-label">Email:</span>
                    <span className="admin-suppliers-modal-info-value">{selectedSupplier.email}</span>
                  </div>
                  <div className="admin-suppliers-modal-info-item">
                    <span className="admin-suppliers-modal-info-label">Phone:</span>
                    <span className="admin-suppliers-modal-info-value">{selectedSupplier.phone}</span>
                  </div>
                  <div className="admin-suppliers-modal-info-item">
                    <span className="admin-suppliers-modal-info-label">City:</span>
                    <span className="admin-suppliers-modal-info-value">{selectedSupplier.cityArea}</span>
                  </div>
                  <div className="admin-suppliers-modal-info-item">
                    <span className="admin-suppliers-modal-info-label">Plan:</span>
                    <span className="admin-suppliers-modal-info-value">{selectedSupplier.plan}</span>
                  </div>
                </div>

                {/* Distributors Table */}
                <div className="admin-suppliers-modal-table-wrapper">
                  <Table responsive className="admin-suppliers-modal-table">
                    <thead>
                      <tr>
                        <th>Distributor</th>
                        <th>City / Area</th>
                        <th>Customers</th>
                        <th>Plan</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedSupplier.distributorsList.map((distributor, index) => (
                        <tr key={index}>
                          <td>
                            <div className="admin-suppliers-modal-name-cell">
                              <span className="admin-suppliers-modal-name">{distributor.name}</span>
                              <span className="admin-suppliers-modal-email">{distributor.email}</span>
                            </div>
                          </td>
                          <td>
                            <span className="admin-suppliers-modal-city">{distributor.cityArea}</span>
                          </td>
                          <td>
                            <span className="admin-suppliers-modal-count">{distributor.customers}</span>
                          </td>
                          <td>
                            <Badge className={`admin-suppliers-plan-badge ${getPlanBadgeClass(distributor.plan)}`}>
                              {distributor.plan}
                            </Badge>
                          </td>
                          <td>
                            <Badge 
                              bg="primary"
                              className="admin-suppliers-status-badge"
                            >
                              {distributor.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </div>
              </>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </AdminMasterLayout>
  );
};

export default AdminSuppliers;