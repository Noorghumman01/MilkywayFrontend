import React, { useContext, useEffect, useState } from "react";
import {
  Row,
  Col,
  Card,
  Table,
  Badge,
  Button,
  Form,
  Modal,
  Dropdown,
} from "react-bootstrap";
import {
  Users,
  CheckCircle,
  FileText,
  CreditCard,
  Plus,
  Search,
  Eye,
  Edit2,
  MoreVertical,
  X,
  QrCode,
} from "lucide-react";
import DistributorMasterLayout from "../../../layouts/distributor/DistributorMasterLayout";
import "../../../assets/styles/distributor/DistributorMyCustomers.css";
import axios from "axios";
import Swal from "sweetalert2";
import AppContext from "../../../context/AppContext";

const DistributorMyCustomers = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cityId, setCityId] = useState(null);
  const [areaId, setAreaId] = useState("");
  const [address, setAddress] = useState("");
  const [litersPerDay, setLitersPerDay] = useState("");
  const [pricePerLiter, setPricePerLiter] = useState("");
  const [customers, setCustomers] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState("All Status");
  const [cities, setCities] = useState([]);
  const [areas, setAreas] = useState([]);
  const [distributorId, setDistributorId] = useState();

  const { baseUrl } = useContext(AppContext);

  // Stats data
  const statsData = [
    {
      id: 1,
      title: "Total Customers",
      value: "47",
      icon: Users,
      iconBg: "#dbeafe",
      iconColor: "#2563eb",
    },
    {
      id: 2,
      title: "Active",
      value: "42",
      icon: CheckCircle,
      iconBg: "#d1fae5",
      iconColor: "#059669",
    },
    {
      id: 3,
      title: "Pending Requests",
      value: "3",
      icon: FileText,
      iconBg: "#fef3c7",
      iconColor: "#f59e0b",
    },
    {
      id: 4,
      title: "Total Dues",
      value: "PKR 14,200",
      icon: CreditCard,
      iconBg: "#fee2e2",
      iconColor: "#dc2626",
    },
  ];

  // Customers data
  // const customers = [
  //   {
  //     id: 1,
  //     name: 'Ali Ahmed',
  //     phone: '0321-1234567',
  //     address: 'House 12, Street 5, DHA Phase 5, Lahore',
  //     litersPerDay: '2L',
  //     pricePerLiter: 'PKR 180',
  //     dues: 'PKR 0',
  //     status: 'active',
  //     qrCode: 'QR-C001',
  //     joined: '2024-01-15',
  //     recentDeliveries: [
  //       { date: 'Today', liters: '2L', status: 'completed' },
  //       { date: 'Yesterday', liters: '2L', status: 'completed' },
  //       { date: '2 days ago', liters: '1.5L', status: 'completed' }
  //     ]
  //   },
  //   {
  //     id: 2,
  //     name: 'Sara Khan',
  //     phone: '0333-9876543',
  //     address: 'Apt 38, Gulberg III, Lahore',
  //     litersPerDay: '1.5L',
  //     pricePerLiter: 'PKR 175',
  //     dues: 'PKR 1,200',
  //     status: 'active',
  //     qrCode: 'QR-C002',
  //     joined: '2024-02-01',
  //     recentDeliveries: [
  //       { date: 'Today', liters: '1.5L', status: 'completed' },
  //       { date: 'Yesterday', liters: '1.5L', status: 'completed' }
  //     ]
  //   },
  //   {
  //     id: 3,
  //     name: 'Hassan Ali',
  //     phone: '0300-5556666',
  //     address: 'House 45, Block C, Model Town, Lahore',
  //     litersPerDay: '3L',
  //     pricePerLiter: 'PKR 180',
  //     dues: 'PKR 0',
  //     status: 'pending',
  //     qrCode: 'QR-C003',
  //     joined: '2024-03-10',
  //     recentDeliveries: []
  //   },
  //   {
  //     id: 4,
  //     name: 'Fatima Noor',
  //     phone: '0312-7778888',
  //     address: 'House 8, Street 2, DHA Phase 6, Lahore',
  //     litersPerDay: '2L',
  //     pricePerLiter: 'PKR 180',
  //     dues: 'PKR 3,600',
  //     status: 'active',
  //     qrCode: 'QR-C004',
  //     joined: '2024-01-20',
  //     recentDeliveries: [
  //       { date: 'Today', liters: '2L', status: 'completed' }
  //     ]
  //   },
  //   {
  //     id: 5,
  //     name: 'Usman Tariq',
  //     phone: '0345-2223333',
  //     address: 'House 22, Block D, Johar Town, Lahore',
  //     litersPerDay: '1L',
  //     pricePerLiter: 'PKR 170',
  //     dues: 'PKR 2,400',
  //     status: 'suspended',
  //     qrCode: 'QR-C005',
  //     joined: '2024-02-15',
  //     recentDeliveries: []
  //   }
  // ];

  // Form states
  // const [addFormData, setAddFormData] = useState({
  //   fullName: '',
  //   phone: '',
  //   email: '',
  //   password: '',
  //   city: 'Lahore',
  //   area: '',
  //   address: '',
  //   litersPerDay: '',
  //   pricePerLiter: ''
  // });

  const [editFormData, setEditFormData] = useState({
    litersPerDay: "",
    pricePerLiter: "",
    address: "",
  });

  const handleShowAdd = () => setShowAddModal(true);
  const handleCloseAdd = () => {
    setShowAddModal(false);
    // setAddFormData({
    //   fullName: '',
    //   phone: '',
    //   email: '',
    //   password: '',
    //   city: 'Lahore',
    //   area: '',
    //   address: '',
    //   litersPerDay: '',
    //   pricePerLiter: ''
    // });
  };

  const handleShowEdit = (customer) => {
    setSelectedCustomer(customer);
    setEditFormData({
      litersPerDay: customer.litersPerDay,
      pricePerLiter: customer.pricePerLiter,
      address: customer.address,
    });
    setShowEditModal(true);
  };

  const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedCustomer(null);
  };

  const handleShowDetails = (customer) => {
    setSelectedCustomer(customer);
    setShowDetailsModal(true);
  };

  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedCustomer(null);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    console.log("Add customer");
    handleCloseAdd();
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    console.log("Edit customer");
    handleCloseEdit();
  };

  const addCustomer = (e) => {
    e.preventDefault();
    console.log("Form submitted:");
    console.log(
      email,
      fullName,
      password,
      phoneNumber,
      cityId,
      areaId,
      address,
      litersPerDay,
      pricePerLiter,
      distributorId,
    );
    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("phonenumber", phoneNumber);
    formData.append("mwcity_id", cityId);
    formData.append("mwarea_id", areaId);
    formData.append("mwdistributor_id", distributorId);
    formData.append("price", pricePerLiter);
    formData.append("daily_requirement", litersPerDay);
    formData.append("address", address);
    // formData.append("mwcity_id", cityId);
    // formData.append("mwarea_id", areaId);
    axios
      .post(
        `${baseUrl}/distributor/distributorcustomer/addCustomer`,
        formData,
        {
          headers: {
            "Content-type": "multipart-formdata",
          },
        },
      )
      // .then((response) => {
      //   console.log(response.data);
      //   if (response.data != null) {
      //     // console.log("customer has been created successfuly");
      //     console.log(response.data.message);
      //     console.log(response.data);
      //     Swal.fire({
      //       title: "Congratulations!",
      //       text: "customer added successfuly",
      //       icon: "success",
      //       confirmButtonText: "Cool",
      //     });
      //     viewAllCustomers();
      //   } else {
      //     Swal.fire({
      //       title: "Oops!",
      //       text: "Cannot Add customer at the moment",
      //       icon: "error",
      //       confirmButtonText: "Try Again",
      //     });
      //   }
      // })
      // .catch((error) => {
      //   console.log(error);
      // });
    // handleCloseModal();
  .then((response) => {
    if (response.data.success) {
        Swal.fire({
            title: "Congratulations!",
            text: "Customer added successfully",
            icon: "success",
            confirmButtonText: "Cool",
        });
        // Close modal and reset fields
        setShowAddModal(false);
        setFullName("");
        setemail("");
        setPassword("");
        setPhoneNumber("");
        setCityId(null);
        setAreaId("");
        setAddress("");
        setLitersPerDay("");
        setPricePerLiter("");

        // Refresh customer list
        viewAllCustomers();
    } else {
        Swal.fire({
            title: "Oops!",
            text: response.data.message || "Cannot add customer",
            icon: "error",
            confirmButtonText: "Try Again",
        });
    }
})
  };


  // const
  const viewAllCustomers = () => {
  const id = localStorage.getItem("distributorId");
  const formData = new FormData();
  formData.append("mwdistributor_id", id);

  // const viewAllCustomers = (distributorId) => {
  //   const formData = new FormData();
  //   formData.append("mwdistributor_id", distributorId);
    axios
      .post(
        `${baseUrl}/distributor/distributorcustomer/viewAllCustomers`,
        formData,
        { headers: { "Content-type": "multipart-formdata" } },
      )
      .then((response) => {
        if (response.data.customers != null) {
          console.log("all customers", response.data.customers);
          setCustomers(response.data.customers);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
//   const viewAllCustomers = () => {
//     const id = localStorage.getItem("distributorId");
//     const formData = new FormData();
//     formData.append("mwdistributor_id", id);

//     axios
//         .post(`${baseUrl}/distributor/distributorcustomer/viewAllCustomers`, formData, {
//             headers: { "Content-type": "multipart/form-data" },
//         })
//         .then((response) => {
//             console.log("Full response:", response.data); // debug ke liye
//             if (response.data.success && response.data.customers.length > 0) {
//                 setCustomers(response.data.customers);
//             } else {
//                 setCustomers([]);
//             }
//         })
//         .catch((error) => {
//             console.log("viewAllCustomers error:", error);
//         });
// };

  // const getAllCities = () => {
  //   axios
  //     .get(`${baseUrl}/distributor/cities/getAllCities`, {
  //       headers: { "Content-type": "multipart-formdata" },
  //     })
  //     .then((response) => {
  //       console.log(response.data.cities);
  //       if (response.data.cities != null) {
  //         setCities(response.data.cities);
  //       }
  //     })
  //     .catch((error) => {
  //       console.log(error);
  //     });
  // };
  const getAllCities = () => {
    axios.get(`${baseUrl}/distributor/cities/getAllCities`,
       {
        headers: { "Content-type": "multipart-formdata" },
      })
    
      .then((response) => {
        if (response.data.cities != null) {
          setCities(response.data.cities);
          // Set first city as default and load its areas
          if (response.data.cities.length > 0) {
            const firstCityId = response.data.cities[0].id;
            setCityId(firstCityId);
            getAreas(firstCityId); // also pre-load areas
          }
        }
      })
  };

  const getAreas = (cityAreaId) => {
    setCityId(cityAreaId);
    setAreas([]);
    console.log("get All Areas function ", cityAreaId);
    const formData = new FormData();
    formData.append("mwcity_id", cityAreaId);
    axios
      .post(`${baseUrl}/distributor/areas/getAreas`, formData, {
        headers: { "Content-type": "multipart-formdata" },
      })
      .then((response) => {
        console.log("areas called", response.data.areas);
        if (response.data.areas && response.data.areas.length > 0) {
          setAreas(response.data.areas);
        }
      })
      .catch((error) => {
        console.log(error);
        setAreas([]);
      });
  };

  useEffect(() => {
    const distributorId = localStorage.getItem("distributorId");
    console.log("distributor id", distributorId);
    setDistributorId(distributorId);
    viewAllCustomers(distributorId);
    getAllCities();
  }, []);

  // useEffect(() => {
  //   getAreas("get Areas useEffect Called", cityId);
  //   console.log("city Id", cityId);
  // }, [cityId]);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "active":
        return "bg-dark";
      case "pending":
        return "bg-secondary";
      case "suspended":
        return "bg-danger";
      default:
        return "bg-secondary";
    }
  };

  const getActionButtonClass = (status) => {
    if (status === "pending") return "distributor-mycustomers-action-approve";
    if (status === "suspended")
      return "distributor-mycustomers-action-activate";
    return "distributor-mycustomers-action-suspend";
  };

  const getActionButtonText = (status) => {
    if (status === "pending") return "Approve";
    if (status === "suspended") return "Activate";
    return "Suspend";
  };

  return (
    <DistributorMasterLayout>
      <div className="distributor-mycustomers-wrapper">
        {/* Page Header */}
        <div className="distributor-mycustomers-header">
          <div>
            <h1 className="distributor-mycustomers-title">My Customers</h1>
            <p className="distributor-mycustomers-subtitle">
              Manage your customer subscriptions and deliveries
            </p>
          </div>
          <Button
            className="distributor-mycustomers-add-btn"
            onClick={handleShowAdd}
          >
            <Plus size={18} strokeWidth={2.5} />
            Add Customer
          </Button>
        </div>

        {/* Stats Cards */}
        <Row className="distributor-mycustomers-stats-row g-3 g-lg-4">
          {statsData.map((stat, index) => (
            <Col xs={12} sm={6} xl={3} key={stat.id}>
              <Card
                className="distributor-mycustomers-stat-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card.Body>
                  <div className="distributor-mycustomers-stat-content">
                    <div>
                      <span className="distributor-mycustomers-stat-label">
                        {stat.title}
                      </span>
                      <h3 className="distributor-mycustomers-stat-value">
                        {stat.value}
                      </h3>
                    </div>
                    <div
                      className="distributor-mycustomers-stat-icon-box"
                      style={{ backgroundColor: stat.iconBg }}
                    >
                      <stat.icon
                        size={24}
                        style={{ color: stat.iconColor }}
                        strokeWidth={2}
                      />
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Search and Filter */}
        <Card className="distributor-mycustomers-filter-card">
          <Card.Body>
            <Row className="g-3 align-items-center">
              <Col xs={12} lg={8}>
                <div className="distributor-mycustomers-search-wrapper">
                  <Search
                    className="distributor-mycustomers-search-icon"
                    size={20}
                  />
                  <Form.Control
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="distributor-mycustomers-search-input"
                  />
                </div>
              </Col>
              <Col xs={12} lg={4}>
                <Form.Select
                  className="distributor-mycustomers-status-filter"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  <option>All Status</option>
                  <option>Active</option>
                  <option>Pending</option>
                  <option>Suspended</option>
                </Form.Select>
              </Col>
            </Row>
          </Card.Body>
        </Card>

        {/* Table Section */}
        <Card className="distributor-mycustomers-table-card">
          <Card.Body>
            <div className="distributor-mycustomers-table-wrapper">
              <Table responsive className="distributor-mycustomers-table">
                <thead>
                  <tr>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Liters/Day</th>
                    <th>Price/L</th>
                    <th>Dues</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer, index) => (
                    <tr
                      key={customer.id}
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <td>
                        <span className="distributor-mycustomers-name">
                          {customer.name}
                        </span>
                      </td>
                      <td>
                        <span className="distributor-mycustomers-phone">
                          {customer.phone}
                        </span>
                      </td>
                      <td>
                        <span className="distributor-mycustomers-address">
                          {customer.address}
                        </span>
                      </td>
                      <td>
                        <span className="distributor-mycustomers-liters">
                          {customer.litersPerDay}
                        </span>
                      </td>
                      <td>
                        <span className="distributor-mycustomers-price">
                          {customer.pricePerLiter}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`distributor-mycustomers-dues ${
                            customer.dues !== "PKR 0"
                              ? "distributor-mycustomers-dues-red"
                              : ""
                          }`}
                        >
                          {customer.dues}
                        </span>
                      </td>
                      <td>
                        <Badge
                          className={`distributor-mycustomers-status-badge ${getStatusBadgeClass(customer.status)}`}
                        >
                          {customer.status}
                        </Badge>
                      </td>
                      <td>
                        <div className="distributor-mycustomers-actions">
                          <button
                            className="distributor-mycustomers-icon-btn"
                            onClick={() => handleShowDetails(customer)}
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            className="distributor-mycustomers-icon-btn"
                            onClick={() => handleShowEdit(customer)}
                          >
                            <Edit2 size={18} />
                          </button>
                          <Button
                            size="sm"
                            className={getActionButtonClass(customer.status)}
                          >
                            {getActionButtonText(customer.status)}
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="distributor-mycustomers-pagination">
              <span className="distributor-mycustomers-pagination-info">
                Page 1 of 2
              </span>
              <div className="distributor-mycustomers-pagination-controls">
                <Button variant="outline-secondary" size="sm">
                  Previous
                </Button>
                <Button variant="outline-secondary" size="sm">
                  Next
                </Button>
              </div>
            </div>
          </Card.Body>
        </Card>

        {/* Add Customer Modal */}
        <Modal
          show={showAddModal}
          onHide={handleCloseAdd}
          centered
          size="lg"
          className="distributor-mycustomers-modal"
        >
          <Modal.Header className="distributor-mycustomers-modal-header">
            <Modal.Title className="distributor-mycustomers-modal-title">
              Add New Customer
            </Modal.Title>
            <button
              className="distributor-mycustomers-modal-close"
              onClick={handleCloseAdd}
            >
              <X size={20} />
            </button>
          </Modal.Header>
          <Modal.Body className="distributor-mycustomers-modal-body">
            <p className="distributor-mycustomers-modal-subtitle">
              Add a customer and generate their QR code. An account will be
              created for them.
            </p>
            <Form onSubmit={handleAddSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Customer name"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                      }}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="tel"
                      placeholder="03XX-XXXXXXX"
                      value={phoneNumber}
                      onChange={(e) => {
                        setPhoneNumber(e.target.value);
                      }}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Email (Optional)</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="customer@email.com"
                      value={email}
                      onChange={(e) => {
                        setemail(e.target.value);
                      }}
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="Account password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                      }}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>City</Form.Label>
                    {cities && (
                      // <Form.Select
                      //   value={cityId}
                      //   onChange={(e) => {
                      //     getAreas(e.target.value);
                      //   }}
                      // >
                      <Form.Select
                        value={cityId || ""}
                        onChange={(e) => {
                          setCityId(e.target.value); 
                          getAreas(e.target.value);
                        }}
                      >
                        {cities.map((city, index) => (
                          <option value={city.id}>{city.name}</option>
                        ))}
                        {/* <option>Lahore</option>
                      <option>Karachi</option>
                      <option>Islamabad</option> */}
                      </Form.Select>
                    )}
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Area</Form.Label>
                    {areas.length > 0 ? (
                      <Form.Select
                        value={areaId}
                        onChange={(e) => {
                          setAreaId(e.target.value);
                        }}
                      >
                        <option value="">Select Area</option>
                        {areas.map((area) => (
                          <option key={area.id} value={area.id}>
                            {area.name}
                          </option>
                        ))}
                      </Form.Select>
                    ) : (
                      <Form.Select disabled>
                        <option>Area Not Found</option>
                      </Form.Select>
                    )}
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="distributor-mycustomers-form-group">
                <Form.Label>Complete Address</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="House/Apt, Street, Block"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                  }}
                  required
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Liters Per Day</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="e.g. 2"
                      value={litersPerDay}
                      onChange={(e) => {
                        setLitersPerDay(e.target.value);
                      }}
                      required
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="distributor-mycustomers-form-group">
                    <Form.Label>Price Per Liter (PKR)</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="e.g. 180"
                      value={pricePerLiter}
                      onChange={(e) => {
                        setPricePerLiter(e.target.value);
                      }}
                      required
                    />
                  </Form.Group>
                </Col>
              </Row>

              <div className="distributor-mycustomers-modal-footer">
                <Button variant="outline-secondary" onClick={handleCloseAdd}>
                  Cancel
                </Button>
                <Button
                  type="button"
                  className="distributor-mycustomers-submit-btn"
                  onClick={addCustomer}
                >
                  Add & Generate QR
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>

        {/* Edit Customer Modal */}
        <Modal
          show={showEditModal}
          onHide={handleCloseEdit}
          centered
          className="distributor-mycustomers-modal"
        >
          <Modal.Header className="distributor-mycustomers-modal-header">
            <Modal.Title className="distributor-mycustomers-modal-title">
              Edit Customer — {selectedCustomer?.name}
            </Modal.Title>
            <button
              className="distributor-mycustomers-modal-close"
              onClick={handleCloseEdit}
            >
              <X size={20} />
            </button>
          </Modal.Header>
          <Modal.Body className="distributor-mycustomers-modal-body">
            <p className="distributor-mycustomers-modal-subtitle">
              Update delivery and pricing details
            </p>
            <Form onSubmit={handleEditSubmit}>
              <Form.Group className="distributor-mycustomers-form-group">
                <Form.Label>Liters Per Day</Form.Label>
                <Form.Control
                  type="text"
                  value={litersPerDay}
                  onChange={(e) => {
                    setLitersPerDay(e.target.value);
                  }}
                  required
                />
              </Form.Group>

              <Form.Group className="distributor-mycustomers-form-group">
                <Form.Label>Price Per Liter (PKR)</Form.Label>
                <Form.Control
                  type="text"
                  value={pricePerLiter}
                  onChange={(e) => {
                    setPricePerLiter(e.target.value);
                  }}
                  required
                />
              </Form.Group>

              <Form.Group className="distributor-mycustomers-form-group">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                  }}
                  required
                />
              </Form.Group>

              <div className="distributor-mycustomers-modal-footer">
                <Button variant="outline-secondary" onClick={handleCloseEdit}>
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="distributor-mycustomers-submit-btn"
                >
                  Save Changes
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>

        {/* Customer Details Modal */}
        <Modal
          show={showDetailsModal}
          onHide={handleCloseDetails}
          centered
          className="distributor-mycustomers-modal"
        >
          <Modal.Header className="distributor-mycustomers-modal-header">
            <Modal.Title className="distributor-mycustomers-modal-title">
              Customer Details
            </Modal.Title>
            <button
              className="distributor-mycustomers-modal-close"
              onClick={handleCloseDetails}
            >
              <X size={20} />
            </button>
          </Modal.Header>
          <Modal.Body className="distributor-mycustomers-modal-body">
            {selectedCustomer && (
              <>
                {/* QR Code */}
                <div className="distributor-mycustomers-qr-section">
                  <div className="distributor-mycustomers-qr-box">
                    <QrCode size={64} color="#4caf50" />
                  </div>
                  <p className="distributor-mycustomers-qr-code">
                    {selectedCustomer.qrCode}
                  </p>
                </div>

                {/* Details Grid */}
                <div className="distributor-mycustomers-details-grid">
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Name:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.name}
                    </span>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Phone:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.phone}
                    </span>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Address:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.address}
                    </span>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Liters/Day:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.litersPerDay}
                    </span>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Price/L:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.pricePerLiter}
                    </span>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Dues:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.dues}
                    </span>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Status:
                    </span>
                    <Badge
                      className={`${getStatusBadgeClass(selectedCustomer.status)}`}
                    >
                      {selectedCustomer.status}
                    </Badge>
                  </div>
                  <div className="distributor-mycustomers-detail-item">
                    <span className="distributor-mycustomers-detail-label">
                      Joined:
                    </span>
                    <span className="distributor-mycustomers-detail-value">
                      {selectedCustomer.joined}
                    </span>
                  </div>
                </div>

                {/* Recent Deliveries */}
                <div className="distributor-mycustomers-deliveries-section">
                  <h5 className="distributor-mycustomers-deliveries-title">
                    Recent Deliveries
                  </h5>
                  {selectedCustomer.recentDeliveries.length > 0 ? (
                    selectedCustomer.recentDeliveries.map((delivery, index) => (
                      <div
                        key={index}
                        className="distributor-mycustomers-delivery-item"
                      >
                        <span>
                          {delivery.date} — {delivery.liters} ✓
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="distributor-mycustomers-no-deliveries">
                      No recent deliveries
                    </p>
                  )}
                </div>

                <div className="distributor-mycustomers-modal-footer">
                  <Button
                    variant="outline-secondary"
                    onClick={handleCloseDetails}
                  >
                    Close
                  </Button>
                </div>
              </>
            )}
          </Modal.Body>
        </Modal>
      </div>
    </DistributorMasterLayout>
  );
};

export default DistributorMyCustomers;
