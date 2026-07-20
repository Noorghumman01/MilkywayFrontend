import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Package, Eye, EyeOff, Phone } from "lucide-react";
import "../../../assets/styles/supplier/SupplierSignUp.css";
import AppContext from "../../../context/AppContext";
import axios from "axios";
import Swal from "sweetalert2";
import { toast, ToastContainer } from "react-toastify";

const CITIES = [
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
];
const AREAS = {
  Lahore: ["DHA Phase 5", "Gulberg III", "Model Town"],
  Karachi: ["Clifton", "DHA Karachi", "Gulshan-e-Iqbal"],
  Islamabad: ["F-6", "F-7", "F-8"],
  Rawalpindi: ["Bahria Town", "Saddar"],
  Faisalabad: ["Peoples Colony", "Gulberg"],
  Multan: ["Cantt", "Gulgasht Colony"],
};

const SupplierSignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState();
  const [area, setArea] = useState("");
  const [pageLoading, setPageLoading] = useState(true);
  const [buttonLoading, setButtonLoading] = useState(false);

  const { baseUrl, setLoggedInSupplier } = useContext(AppContext);
  // const areas = city ? AREAS[city] || [] : [];

  const supplierSignUp = (e) => {
    e.preventDefault();
    setButtonLoading(true);
    console.log(
      "Supplier signup:",
      fullName,
      email,
      phone,
      password,
      city,
      area,
    );
    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("phone", phone);
    formData.append("email", email);
    formData.append("password", password);
    formData.append("mwcity_id", 1);

    axios
      .post(`${baseUrl}/supplier/auth/supplierSignup`, formData, {
        headers: { "Content-Type": "multipart/formData" },
      })
      .then((res) => {
        setButtonLoading(false);
        console.log("log from the response in sign up in supplier", res.data);
        if (res.data.success == true) {
          toast.success("Account Created Successfuly");
          localStorage.setItem("supplierEmail", res.data.supplier.phone);
          localStorage.setItem("supplierPassword", password);
          localStorage.setItem(
            "loggedInSupplier",
            JSON.stringify(res.data.supplier),
          );
          setLoggedInSupplier(res.data.supplier);
          navigate("/supplier/dashboard");
        }
      })
      .catch((err) => {
        setButtonLoading(false);
        console.log(err);
      });

    // navigate('/supplier/dashboard');
  };

  const supplierAutoLogin = (savedSupplier) => {
    const formData = new FormData();
    formData.append("phone", savedSupplier.phone);
    formData.append("password", savedSupplier.password);

    axios
      .post(`${baseUrl}/supplier/auth/login`, formData, {
        headers: { "Content-Type": "multipart/formData" },
      })
      .then((res) => {
        console.log("console in auto login function in Supplier", res.data);
        setPageLoading(false);
        if (res.data.success == true) {
          setLoggedInSupplier(res.data.supplier);
          navigate("/supplier/dashboard");
          toast.success(`Welcome Back ${savedSupplier.fullName}`);
        }
      })
      .catch((err) => {
        setPageLoading(false);
        console.log(err);
      });
  };

  useEffect(() => {
    setPageLoading(true);
    const savedSupplier = JSON.parse(localStorage.getItem("loggedInSupplier"));
    if (savedSupplier != null) {
      supplierAutoLogin(savedSupplier);
    } else {
      setPageLoading(false);
      return;
    }
  }, []);

  return (
    <div className="supplier-signup-page">
      {pageLoading ? (
        <Spinner />
      ) : (
        <Container fluid="sm">
          <Row className="justify-content-center">
            <Col xs={12} sm={10} md={8} lg={6} xl={5}>
              <div className="supplier-signup-card">
                <div className="supplier-signup-icon">
                  <Package size={32} strokeWidth={1.8} />
                </div>

                <div className="supplier-signup-header">
                  <h2>Register as Supplier</h2>
                  <p>Supply milk to distributors across Pakistan</p>
                </div>

                <Form>
                  <Form.Group className="supplier-signup-field">
                    <Form.Label>Full Name / Farm Name</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Your name or farm name"
                      className="supplier-signup-input"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </Form.Group>

                  <Form.Group className="supplier-signup-field">
                    <Form.Label>
                      Phone Number{" "}
                      <span className="supplier-signup-required">*</span>
                    </Form.Label>
                    <div className="supplier-signup-input-wrap">
                      <Phone className="supplier-signup-input-icon" size={16} />
                      <Form.Control
                        type="tel"
                        placeholder="03XX-XXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="supplier-signup-input has-icon"
                        required
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="supplier-signup-field">
                    <Form.Label>
                      Email{" "}
                      <span className="supplier-signup-optional">
                        (Optional)
                      </span>
                    </Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="supplier-signup-input"
                    />
                  </Form.Group>

                  <Form.Group className="supplier-signup-field">
                    <Form.Label>Password</Form.Label>
                    <div className="supplier-signup-input-wrap">
                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        placeholder="········"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="supplier-signup-input"
                        required
                      />
                      <button
                        type="button"
                        className="supplier-signup-pw-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                  </Form.Group>

                  <div className="supplier-signup-row-2">
                    <Form.Group className="supplier-signup-field-half">
                      <Form.Label>City</Form.Label>
                      <Form.Select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="supplier-signup-select"
                      >
                        <option value="">Select city</option>
                        {CITIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>

                    {/* <Form.Group className="supplier-signup-field-half">
                    <Form.Label>Area</Form.Label>
                    <Form.Select
                      value={area}
                      onChange={(e) => ({ ...formData, area: e.target.value })}
                      className="supplier-signup-select"
                      disabled={!city}
                    >
                      <option value="">Select area</option>
                      {areas.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group> */}
                  </div>

                  <Button
                    type="button"
                    className="supplier-signup-btn"
                    onClick={supplierSignUp}
                    disabled = {buttonLoading}
                  >
                    {buttonLoading ? <Spinner /> : <>Create Supplier Account</>}
                  </Button>
                </Form>

                <div className="supplier-signup-footer">
                  Already have an account?{" "}
                  <button
                    className="supplier-signup-link"
                    onClick={() => navigate("/supplier/login")}
                  >
                    Sign In
                  </button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      )}
    </div>
  );
};

export default SupplierSignUp;
