import React, { useState } from 'react';
import { Row, Col, Card, Table, Badge, Button, Form, Dropdown } from 'react-bootstrap';
import { 
  DollarSign, 
  TrendingUp, 
  CreditCard, 
  IndianRupee,
  Search,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  TrendingDown
} from 'lucide-react';
import AdminMasterLayout from '../../../layouts/admin/AdminMasterLayout ';
import '../../../assets/styles/admin/AdminReports.css';

const AdminReports = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All Types');
  const [selectedStatus, setSelectedStatus] = useState('All Status');

  // Stats data with trends
  const statsData = [
    {
      id: 1,
      title: 'Total Revenue',
      value: 'Rs 18,45,000',
      trend: '+22%',
      trendType: 'up',
      icon: DollarSign,
      iconBg: '#dbeafe',
      iconColor: '#2563eb'
    },
    {
      id: 2,
      title: 'This Month',
      value: 'Rs 4,52,000',
      trend: '+18%',
      trendType: 'up',
      icon: TrendingUp,
      iconBg: '#d1fae5',
      iconColor: '#059669'
    },
    {
      id: 3,
      title: 'Pending Payments',
      value: 'Rs 45,000',
      trend: '-5%',
      trendType: 'down',
      icon: CreditCard,
      iconBg: '#fee2e2',
      iconColor: '#dc2626'
    },
    {
      id: 4,
      title: 'Avg Per Distributor',
      value: 'Rs 2,900',
      trend: '+8%',
      trendType: 'up',
      icon: IndianRupee,
      iconBg: '#d1fae5',
      iconColor: '#059669'
    }
  ];

  // Recent transactions data
  const transactions = [
    {
      id: 1,
      from: 'Ahmad Dairy',
      userType: 'Distributor',
      type: 'Subscription',
      plan: 'Premium',
      amount: 'Rs 5,000',
      date: 'Feb 15, 2026',
      status: 'completed'
    },
    {
      id: 2,
      from: 'Hassan Milk Supply',
      userType: 'Distributor',
      type: 'Subscription',
      plan: 'Standard',
      amount: 'Rs 2,500',
      date: 'Feb 14, 2026',
      status: 'completed'
    },
    {
      id: 3,
      from: 'Bilal Fresh Milk',
      userType: 'Distributor',
      type: 'Subscription',
      plan: 'Basic',
      amount: 'Rs 1,500',
      date: 'Feb 14, 2026',
      status: 'completed'
    },
    {
      id: 4,
      from: 'Karachi Dairy Hub',
      userType: 'Distributor',
      type: 'Subscription',
      plan: 'Premium',
      amount: 'Rs 5,000',
      date: 'Feb 13, 2026',
      status: 'pending'
    },
    {
      id: 5,
      from: 'Multan Pure Milk',
      userType: 'Distributor',
      type: 'Subscription',
      plan: 'Free',
      amount: 'Rs 0',
      date: 'Feb 12, 2026',
      status: 'free'
    }
  ];

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-primary';
      case 'pending':
        return 'bg-success';
      case 'free':
        return 'bg-secondary';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <AdminMasterLayout>
      <div className="admin-reports-wrapper">
        {/* Page Header */}
        <div className="admin-reports-header">
          <div>
            <h1 className="admin-reports-title">Reports & Analytics</h1>
            <p className="admin-reports-subtitle">Platform earnings, analytics & downloadable reports</p>
          </div>
          <Dropdown>
            <Dropdown.Toggle 
              variant="light" 
              className="admin-reports-download-btn"
            >
              <Download size={18} className="me-2" />
              Download Report
            </Dropdown.Toggle>
            <Dropdown.Menu className="admin-reports-dropdown-menu">
              <Dropdown.Item>Export as PDF</Dropdown.Item>
              <Dropdown.Item>Export as Excel</Dropdown.Item>
              <Dropdown.Item>Export as CSV</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>

        {/* Stats Cards */}
        <Row className="admin-reports-stats-row g-3 g-lg-4">
          {statsData.map((stat, index) => (
            <Col xs={12} sm={6} xl={3} key={stat.id}>
              <Card 
                className="admin-reports-stat-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card.Body>
                  <div className="admin-reports-stat-header">
                    <span className="admin-reports-stat-label">{stat.title}</span>
                    <div 
                      className="admin-reports-stat-icon-box"
                      style={{ backgroundColor: stat.iconBg }}
                    >
                      <stat.icon 
                        size={20}
                        style={{ color: stat.iconColor }}
                        strokeWidth={2}
                      />
                    </div>
                  </div>
                  <h3 className="admin-reports-stat-value">{stat.value}</h3>
                  <div className="admin-reports-stat-footer">
                    <span 
                      className={`admin-reports-stat-trend ${
                        stat.trendType === 'up' 
                          ? 'admin-reports-trend-up' 
                          : 'admin-reports-trend-down'
                      }`}
                    >
                      {stat.trendType === 'up' ? (
                        <TrendingUp size={14} strokeWidth={2.5} />
                      ) : (
                        <TrendingDown size={14} strokeWidth={2.5} />
                      )}
                      {stat.trend}
                    </span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Recent Transactions */}
        <Card className="admin-reports-transactions-card">
          <Card.Body>
            <div className="admin-reports-card-header">
              <h3 className="admin-reports-card-title">Recent Transactions</h3>
              
              <div className="admin-reports-filters">
                <div className="admin-reports-search-wrapper">
                  <Search className="admin-reports-search-icon" size={18} />
                  <Form.Control
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="admin-reports-search-input"
                  />
                </div>
                
                <Form.Select 
                  className="admin-reports-filter-select"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option>All Types</option>
                  <option>Customer</option>
                  <option>Distributor</option>
                  <option>Supplier</option>
                </Form.Select>

                <Form.Select 
                  className="admin-reports-filter-select"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  <option>All Status</option>
                  <option>Pending</option>
                  <option>Completed</option>
                  <option>Free</option>
                </Form.Select>
              </div>
            </div>

            <div className="admin-reports-table-wrapper">
              <Table responsive className="admin-reports-table">
                <thead>
                  <tr>
                    <th>From</th>
                    <th>User Type</th>
                    <th>Type</th>
                    <th>Plan</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction, index) => (
                    <tr 
                      key={transaction.id}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td>
                        <span className="admin-reports-from-name">{transaction.from}</span>
                      </td>
                      <td>
                        <Badge bg="success" className="admin-reports-type-badge">
                          {transaction.userType}
                        </Badge>
                      </td>
                      <td>
                        <span className="admin-reports-type">{transaction.type}</span>
                      </td>
                      <td>
                        <span className="admin-reports-plan">{transaction.plan}</span>
                      </td>
                      <td>
                        <span className="admin-reports-amount">{transaction.amount}</span>
                      </td>
                      <td>
                        <span className="admin-reports-date">{transaction.date}</span>
                      </td>
                      <td>
                        <Badge 
                          className={`admin-reports-status-badge ${getStatusBadgeClass(transaction.status)}`}
                        >
                          {transaction.status}
                        </Badge>
                      </td>
                      <td>
                        <button className="admin-reports-view-btn">
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="admin-reports-pagination">
              <span className="admin-reports-pagination-info">
                Showing 1-5 of 8
              </span>
              <div className="admin-reports-pagination-controls">
                <Button className="admin-reports-pagination-btn" disabled>
                  <ChevronLeft size={18} />
                </Button>
                <span className="admin-reports-page-info">Page 1 of 2</span>
                <Button className="admin-reports-pagination-btn">
                  <ChevronRight size={18} />
                </Button>
              </div>
            </div>
          </Card.Body>
        </Card>
      </div>
    </AdminMasterLayout>
  );
};

export default AdminReports;