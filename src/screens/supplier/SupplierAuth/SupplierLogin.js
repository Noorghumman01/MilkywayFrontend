import React, { useContext, useEffect, useState } from "react";
import { Container, Row, Col, Button, Form, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Package, Eye, EyeOff, Phone } from "lucide-react";
import "../../../assets/styles/supplier/SupplierLogin.css";
import axios from "axios";
import AppContext from "../../../context/AppContext";
import { toast } from "react-toastify";

const SupplierLogin = () => {
  const navigate = useNavigate();
  const { baseUrl, setLoggedInSupplier } = useContext(AppContext);
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState();
  const [password, setPassword] = useState();
  const [pageLoading, setPageLoading] = useState(true);
  const [buttonLoading, setButtonLoading] = useState(false);

  const supplierLogin = (e) => {
    e.preventDefault();
    console.log("Supplier login:", phone, password);

    const formData = new FormData();
    formData.append("phone", phone);
    formData.append("password", password);

    axios
      .post(`${baseUrl}/supplier/auth/login`, formData, {
        headers: { "Content-Type": "multipart/formData" },
      })
      .then((res) => {
        setButtonLoading(false);
        console.log("log from the response in sign up in supplier", res.data);
        if (res.data.success == true) {
          toast.success("Welcome");
          localStorage.setItem("supplierEmail", phone);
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
        setPageLoading(false);
        console.log(err);
      });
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
    <div className="supplier-login-page">
      {pageLoading ? (
        <Spinner />
      ) : (
        <Container fluid="sm">
          <Row className="justify-content-center">
            <Col xs={12} sm={10} md={8} lg={5} xl={4}>
              <div className="supplier-login-card">
                <div className="supplier-login-icon">
                  <Package size={32} strokeWidth={1.8} />
                </div>

                <div className="supplier-login-header">
                  <h2>Supplier Login</h2>
                  <p>Manage your distributors & milk supply</p>
                </div>

                <Form>
                  <Form.Group className="supplier-login-field">
                    <Form.Label>Phone Number</Form.Label>
                    <div className="supplier-login-input-wrap">
                      <Phone className="supplier-login-input-icon" size={16} />
                      <Form.Control
                        type="tel"
                        placeholder="03XX-XXXXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="supplier-login-input has-icon"
                        required
                      />
                    </div>
                  </Form.Group>

                  <Form.Group className="supplier-login-field">
                    <Form.Label>Password</Form.Label>
                    <div className="supplier-login-input-wrap">
                      <Form.Control
                        type={showPassword ? "text" : "password"}
                        placeholder="········"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="supplier-login-input"
                        required
                      />
                      <button
                        type="button"
                        className="supplier-login-pw-toggle"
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

                  <Button
                    type="button"
                    className="supplier-login-btn"
                    onClick={supplierLogin}
                  >
                    {buttonLoading ? <Spinner /> : <>Sign In</>}
                  </Button>
                </Form>

                <div className="supplier-login-footer">
                  Don't have an account?{" "}
                  <button
                    className="supplier-login-link"
                    onClick={() => navigate("/supplier/signup")}
                  >
                    Become a Supplier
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

export default SupplierLogin;
