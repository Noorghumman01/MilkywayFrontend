import React, { useState } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Package, Eye, EyeOff, Phone } from 'lucide-react';
import '../../../assets/styles/supplier/SupplierLogin.css';

const SupplierLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    phone: '',
    password: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Supplier login:', formData);
    navigate('/supplier/dashboard');
  };

  return (
    <div className="supplier-login-page">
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

              <Form onSubmit={handleSubmit}>
                <Form.Group className="supplier-login-field">
                  <Form.Label>Phone Number</Form.Label>
                  <div className="supplier-login-input-wrap">
                    <Phone className="supplier-login-input-icon" size={16} />
                    <Form.Control
                      type="tel"
                      placeholder="03XX-XXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="supplier-login-input has-icon"
                      required
                    />
                  </div>
                </Form.Group>

                <Form.Group className="supplier-login-field">
                  <Form.Label>Password</Form.Label>
                  <div className="supplier-login-input-wrap">
                    <Form.Control
                      type={showPassword ? 'text' : 'password'}
                      placeholder="········"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="supplier-login-input"
                      required
                    />
                    <button
                      type="button"
                      className="supplier-login-pw-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </Form.Group>

                <Button type="submit" className="supplier-login-btn">
                  Sign In
                </Button>
              </Form>

              <div className="supplier-login-footer">
                Don't have an account?{' '}
                <button 
                  className="supplier-login-link"
                  onClick={() => navigate('/supplier/signup')}
                >
                  Become a Supplier
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SupplierLogin;