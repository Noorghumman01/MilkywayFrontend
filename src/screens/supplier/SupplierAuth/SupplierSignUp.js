import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { Package, Eye, EyeOff, Phone } from 'lucide-react';
import '../../../assets/styles/supplier/SupplierSignUp.css';

const CITIES = ["Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad", "Multan"];
const AREAS = {
  Lahore: ["DHA Phase 5", "Gulberg III", "Model Town"],
  Karachi: ["Clifton", "DHA Karachi", "Gulshan-e-Iqbal"],
  Islamabad: ["F-6", "F-7", "F-8"],
  Rawalpindi: ["Bahria Town", "Saddar"],
  Faisalabad: ["Peoples Colony", "Gulberg"],
  Multan: ["Cantt", "Gulgasht Colony"]
};

const SupplierSignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    city: '',
    area: ''
  });

  const areas = formData.city ? (AREAS[formData.city] || []) : [];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Supplier signup:', formData);
    navigate('/supplier/dashboard');
  };

  return (
    <div className="supplier-signup-page">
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

              <Form onSubmit={handleSubmit}>
                <Form.Group className="supplier-signup-field">
                  <Form.Label>Full Name / Farm Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Your name or farm name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    className="supplier-signup-input"
                    required
                  />
                </Form.Group>

                <Form.Group className="supplier-signup-field">
                  <Form.Label>
                    Phone Number <span className="supplier-signup-required">*</span>
                  </Form.Label>
                  <div className="supplier-signup-input-wrap">
                    <Phone className="supplier-signup-input-icon" size={16} />
                    <Form.Control
                      type="tel"
                      placeholder="03XX-XXXXXXX"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="supplier-signup-input has-icon"
                      required
                    />
                  </div>
                </Form.Group>

                <Form.Group className="supplier-signup-field">
                  <Form.Label>
                    Email <span className="supplier-signup-optional">(Optional)</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="supplier-signup-input"
                  />
                </Form.Group>

                <Form.Group className="supplier-signup-field">
                  <Form.Label>Password</Form.Label>
                  <div className="supplier-signup-input-wrap">
                    <Form.Control
                      type={showPassword ? 'text' : 'password'}
                      placeholder="········"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className="supplier-signup-input"
                      required
                    />
                    <button
                      type="button"
                      className="supplier-signup-pw-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </Form.Group>

                <div className="supplier-signup-row-2">
                  <Form.Group className="supplier-signup-field-half">
                    <Form.Label>City</Form.Label>
                    <Form.Select
                      value={formData.city}
                      onChange={(e) => setFormData({...formData, city: e.target.value, area: ''})}
                      className="supplier-signup-select"
                    >
                      <option value="">Select city</option>
                      {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </Form.Select>
                  </Form.Group>

                  <Form.Group className="supplier-signup-field-half">
                    <Form.Label>Area</Form.Label>
                    <Form.Select
                      value={formData.area}
                      onChange={(e) => setFormData({...formData, area: e.target.value})}
                      className="supplier-signup-select"
                      disabled={!formData.city}
                    >
                      <option value="">Select area</option>
                      {areas.map(a => <option key={a} value={a}>{a}</option>)}
                    </Form.Select>
                  </Form.Group>
                </div>

                <Button type="submit" className="supplier-signup-btn">
                  Create Supplier Account
                </Button>
              </Form>

              <div className="supplier-signup-footer">
                Already have an account?{' '}
                <button 
                  className="supplier-signup-link"
                  onClick={() => navigate('/supplier/login')}
                >
                  Sign In
                </button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default SupplierSignUp;