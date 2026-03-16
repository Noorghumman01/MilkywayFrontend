import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { Eye, EyeOff, Shield } from 'lucide-react';
import '../../../assets/styles/admin/AdminLogin.css';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const navigate = useNavigate ();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // API call logic here
    setTimeout(() => {
      setIsLoading(false);
      console.log('Login Data:', formData);
    }, 1500);
  };

  return (
    <div className="admin-login-wrapper">
      <Container fluid className="admin-login-container">
        <Row className="justify-content-center align-items-center min-vh-100">
          <Col xs={12} sm={10} md={8} lg={5} xl={4}>
            <div className="admin-login-card">
              {/* Icon Section */}
              <div className="admin-login-icon-wrapper">
                <div className="admin-login-icon-bg">
                  <Shield className="admin-login-icon" size={40} strokeWidth={2.5} />
                </div>
              </div>

              {/* Header Section */}
              <div className="admin-login-header">
                <h2 className="admin-login-title">Admin Login</h2>
                <p className="admin-login-subtitle">Access the system management panel</p>
              </div>

              {/* Form Section */}
              <Form onSubmit={handleSubmit} className="admin-login-form">
                {/* Email Field */}
                <Form.Group className="admin-login-form-group">
                  <Form.Label className="admin-login-label">Email</Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="admin@milkyway.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="admin-login-input"
                    required
                  />
                </Form.Group>

                {/* Password Field */}
                <Form.Group className="admin-login-form-group">
                  <Form.Label className="admin-login-label">Password</Form.Label>
                  <div className="admin-login-password-wrapper">
                    <Form.Control
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                      className="admin-login-input admin-login-password-input"
                      required
                    />
                    <button
                      type="button"
                      onClick={handleTogglePassword}
                      className="admin-login-password-toggle"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff size={20} className="admin-login-eye-icon" />
                      ) : (
                        <Eye size={20} className="admin-login-eye-icon" />
                      )}
                    </button>
                  </div>
                </Form.Group>

                {/* Submit Button */}
                <Button
                  // type="submit"
                  className="admin-login-submit-btn"
                  disabled={isLoading}
                  onClick={ ()=>{navigate("/admin/dashboard")}}
                >
                  {isLoading ? (
                    <span className="admin-login-loading">
                      <span className="admin-login-spinner"></span>
                      logging In...
                    </span>
                  ) : (
                    'Login In'
                  )}
                </Button>
              </Form>

              {/* Footer */}
              <div className="admin-login-footer">
                <p className="admin-login-footer-text">
                  Need help? <a href="#support" className="admin-login-footer-link">Contact Support</a>
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default AdminLogin;