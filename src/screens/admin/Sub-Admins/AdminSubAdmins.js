import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Table, Badge, Button, Form, Modal, Dropdown } from 'react-bootstrap';
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Search, 
  Plus,
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import AdminMasterLayout from '../../../layouts/admin/AdminMasterLayout ';
import '../../../assets/styles/admin/AdminSubAdmins.css';
import axios from 'axios';
import Swal from 'sweetalert2';

const AdminSubAdmins = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All Roles');
  const [subAdmins, setSubAdmins] = useState([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');

  // Form state
  // const [formData, setFormData] = useState({
  //   fullName: '',
  //   email: '',
  //   password: '',
  //   role: 'Moderator'
  // });

  // Stats data
  const statsData = [
    {
      id: 1,
      title: 'Total Admins',
      value: '5',
      icon: Shield,
      iconBg: '#dbeafe',
      iconColor: '#2563eb'
    },
    {
      id: 2,
      title: 'Active',
      value: '4',
      icon: CheckCircle,
      iconBg: '#d1fae5',
      iconColor: '#059669'
    },
    {
      id: 3,
      title: 'Suspended',
      value: '1',
      icon: XCircle,
      iconBg: '#fee2e2',
      iconColor: '#dc2626'
    }
  ];

  // Sub-admins data
  // const subAdmins = [
  //   {
  //     id: 1,
  //     name: 'Kamran Ali',
  //     email: 'kamran@milkyway.com',
  //     role: 'super admin',
  //     status: 'active',
  //     created: 'Jan 10, 2026'
  //   },
  //   {
  //     id: 2,
  //     name: 'Saima Noor',
  //     email: 'saima@milkyway.com',
  //     role: 'moderator',
  //     status: 'active',
  //     created: 'Jan 15, 2026'
  //   },
  //   {
  //     id: 3,
  //     name: 'Faisal Iqbal',
  //     email: 'faisal@milkyway.com',
  //     role: 'moderator',
  //     status: 'suspended',
  //     created: 'Feb 1, 2026'
  //   },
  //   {
  //     id: 4,
  //     name: 'Nadia Khan',
  //     email: 'nadia@milkyway.com',
  //     role: 'moderator',
  //     status: 'active',
  //     created: 'Feb 5, 2026'
  //   },
  //   {
  //     id: 5,
  //     name: 'Tariq Mehmood',
  //     email: 'tariq@milkyway.com',
  //     role: 'super admin',
  //     status: 'active',
  //     created: 'Feb 10, 2026'
  //   }
  // ];

  const handleShowModal = () => setShowAddModal(true);
  const handleCloseModal = () => {
    setShowAddModal(false);
  };

  // const handleInputChange = (e) => {
  //   // const { name, value } = e.target;
  //   // setFormData(prev => ({
  //   //   ...prev,
  //   //   [name]: value
  //   // }));
  // };

  const addSubAdmin = (e) => {
    e.preventDefault();
    console.log('Form submitted:');
    console.log(email,fullName,password);
    const formData = new FormData();
    formData.append("fullName",fullName);
    formData.append("email",email);
    formData.append("password",password);
    formData.append("isSuper",role);
    axios.post(
      "http://127.0.0.1:8000/api/admin/auth/createAdmin", formData ,{
        "Content-type" : "multipart-formdata"
      }
    ).then((response)=>{
      if(response.data != null){
        // console.log("Admin has been created successfuly");
        console.log(response.data.message)
        console.log(response.data);
        Swal.fire({
          title : "Congratulations!",
          text: "Admin added successfuly",
          icon : "success",
          confirmButtonText: "Cool"
        });
        viewAllAdmins();
      }
      else{
        Swal.fire({
          title : "Oops!",
          text: "Cannot Add Admin at the moment",
          icon : "error",
          confirmButtonText: "Try Again"
        });
      }
    }).catch((error)=>{
      console.log(error);
    })
    handleCloseModal();
  };

  const viewAllAdmins = () => {
    axios.get("http://127.0.0.1:8000/api/admin/auth/viewAllAdmins")
    .then((response)=>{
      if(response.data != null){
        console.log("all admins", response.data.admins);
        setSubAdmins(response.data.admins);
      }
    }).catch((error)=>{
      console.log(error);
    })
  };

  useEffect(()=>{
    viewAllAdmins();
  },[])

  return (
    <AdminMasterLayout>
      <div className="admin-subadmins-wrapper">
        {/* Page Header */}
        <div className="admin-subadmins-header">
          <div>
            <h1 className="admin-subadmins-title">Sub-Admin Management</h1>
            <p className="admin-subadmins-subtitle">Manage platform administrators and moderators</p>
          </div>
          <Button className="admin-subadmins-add-btn" onClick={handleShowModal}>
            <Plus size={18} strokeWidth={2.5} />
            Add Sub-Admin
          </Button>
        </div>

        {/* Stats Cards */}
        <Row className="admin-subadmins-stats-row g-3 g-lg-4">
          {statsData.map((stat, index) => (
            <Col xs={12} sm={6} lg={4} key={stat.id}>
              <Card 
                className="admin-subadmins-stat-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card.Body>
                  <div className="admin-subadmins-stat-content">
                    <div 
                      className="admin-subadmins-stat-icon-box"
                      style={{ backgroundColor: stat.iconBg }}
                    >
                      <stat.icon 
                        size={24}
                        style={{ color: stat.iconColor }}
                        strokeWidth={2}
                      />
                    </div>
                    <div className="admin-subadmins-stat-info">
                      <span className="admin-subadmins-stat-label">{stat.title}</span>
                      <h3 className="admin-subadmins-stat-value">{stat.value}</h3>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Search and Filter Section */}
        <Card className="admin-subadmins-filter-card">
          <Card.Body>
            <Row className="g-3 align-items-center">
              <Col xs={12} lg={8}>
                <div className="admin-subadmins-search-wrapper">
                  <Search className="admin-subadmins-search-icon" size={20} />
                  <Form.Control
                    type="text"
                    placeholder="Search admins..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="admin-subadmins-search-input"
                  />
                </div>
              </Col>
              <Col xs={12} lg={4}>
                <Form.Select 
                  className="admin-subadmins-role-filter"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                >
                  <option>All Roles</option>
                  <option>Super Admin</option>
                  <option>Moderator</option>
                </Form.Select>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Table Section */}
        <Card className="admin-subadmins-table-card">
          <Card.Body>
            <div className="admin-subadmins-table-wrapper">
              <Table responsive className="admin-subadmins-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {subAdmins.map((admin, index) => (
                    <tr 
                      key={admin.id}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td>
                        <span className="admin-subadmins-name">{admin.fullName}</span>
                      </td>
                      <td>
                        <span className="admin-subadmins-email">{admin.email}</span>
                      </td>
                      <td>
                        <Badge 
                          bg={admin.role === 'super admin' ? 'primary' : 'success'}
                          className="admin-subadmins-role-badge"
                        >
                          {admin.isSuper}
                        </Badge>
                      </td>
                      <td>
                        <Badge 
                          bg={admin.status === 'active' ? 'primary' : 'danger'}
                          className="admin-subadmins-status-badge"
                        >
                          {admin.status}
                        </Badge>
                      </td>
                      <td>
                        <span className="admin-subadmins-date">{admin.created_at}</span>
                      </td>
                      <td>
                        <Dropdown align="end">
                          <Dropdown.Toggle 
                            variant="link" 
                            className="admin-subadmins-actions-btn"
                            bsPrefix="admin-subadmins-dropdown-toggle"
                          >
                            <MoreVertical size={18} />
                          </Dropdown.Toggle>
                          <Dropdown.Menu className="admin-subadmins-dropdown-menu">
                            <Dropdown.Item href="#edit">Edit</Dropdown.Item>
                            <Dropdown.Item href="#suspend">
                              {admin.status === 'active' ? 'Suspend' : 'Activate'}
                            </Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item href="#delete" className="text-danger">
                              Delete
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="admin-subadmins-pagination">
              <span className="admin-subadmins-pagination-info">
                Showing 1-5 of 5
              </span>
              <div className="admin-subadmins-pagination-controls">
                <Button className="admin-subadmins-pagination-btn" disabled>
                  <ChevronLeft size={18} />
                </Button>
                <span className="admin-subadmins-page-info">Page 1 of 1</span>
                <Button className="admin-subadmins-pagination-btn" disabled>
                  <ChevronRight size={18} />
                </Button>
              </div>
            </div>
          </Card.Body>
        </Card>

        {/* Add Sub-Admin Modal */}
        <Modal 
          show={showAddModal} 
          onHide={handleCloseModal}
          centered
          className="admin-subadmins-modal"
        >
          <Modal.Header closeButton className="admin-subadmins-modal-header">
            <Modal.Title className="admin-subadmins-modal-title">
              Add Sub-Admin
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="admin-subadmins-modal-body">
            <Form>
              <Form.Group className="admin-subadmins-form-group">
                <Form.Label className="admin-subadmins-form-label">
                  Full Name
                </Form.Label>
                <Form.Control
                  type="text"
                  name="fullName"
                  placeholder="Enter full name"
                  value={fullName}
                  onChange={(e)=>{setFullName(e.target.value)}}
                  className="admin-subadmins-form-input"
                  required
                />
              </Form.Group>

              <Form.Group className="admin-subadmins-form-group">
                <Form.Label className="admin-subadmins-form-label">
                  Email
                </Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e)=>{setEmail(e.target.value)}}
                  className="admin-subadmins-form-input"
                  required
                />
              </Form.Group>

              <Form.Group className="admin-subadmins-form-group">
                <Form.Label className="admin-subadmins-form-label">
                  Password
                </Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e)=>{setPassword(e.target.value)}}
                  className="admin-subadmins-form-input"
                  required
                />
              </Form.Group>

              <Form.Group className="admin-subadmins-form-group">
                <Form.Label className="admin-subadmins-form-label">
                  Role
                </Form.Label>
                <Form.Select
                  name="role"
                  value={role}
                  onChange={(e)=>{setRole(e.target.value)}}
                  className="admin-subadmins-form-select"
                  required
                >
                  <option value="Moderator">Moderator</option>
                  <option value="Super Admin">Super Admin</option>
                </Form.Select>
              </Form.Group>

              <div className="admin-subadmins-modal-footer">
                <Button 
                  type="button" 
                  className="admin-subadmins-save-btn"
                  onClick={addSubAdmin}
                >
                  Save
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      </div>
    </AdminMasterLayout>
  );
};

export default AdminSubAdmins;