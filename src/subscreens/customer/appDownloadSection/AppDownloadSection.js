import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Smartphone, Star, Download } from 'lucide-react';
import '../../../assets/styles/customer/layout/AppDownloadSection.css';

const AppDownloadSection = () => {
  return (
    <section className="app-download-section">
      
      {/* Wavy Background */}
      <div className="app-download-waves">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="rgba(62, 150, 231, 0.05)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,165.3C1248,171,1344,149,1392,138.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
        </svg>
      </div>

      <Container>
        <Row className="align-items-center">
          
          {/* Left Content */}
          <Col lg={6} md={12}>
            <div className="app-download-content">
              
              <div className="app-badge">
                <Smartphone size={18} />
                <span>Download Our App</span>
              </div>

              <h2 className="app-heading">
                Manage Everything <br />
                <span className="app-highlight">On the Go</span>
              </h2>

              <p className="app-description">
                Download the MilkFlow mobile app and manage your milk deliveries, 
                track daily logs, view invoices, and communicate with your distributor 
                — all from your smartphone.
              </p>

              {/* App Features */}
              <div className="app-features">
                <div className="app-feature-item">
                  <Star size={20} fill="#ffc107" color="#ffc107" />
                  <span>4.9/5 Rating on App Stores</span>
                </div>
                <div className="app-feature-item">
                  <Download size={20} color="#4caf50" />
                  <span>50,000+ Downloads</span>
                </div>
              </div>

              {/* Download Buttons */}
              <div className="app-store-buttons">
                <a href="#" className="store-button playstore-btn">
                  <div className="store-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                  </div>
                  <div className="store-text">
                    <span className="store-label">GET IT ON</span>
                    <span className="store-name">Google Play</span>
                  </div>
                </a>

                <a href="#" className="store-button appstore-btn">
                  <div className="store-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z" />
                    </svg>
                  </div>
                  <div className="store-text">
                    <span className="store-label">Download on the</span>
                    <span className="store-name">App Store</span>
                  </div>
                </a>
              </div>

            </div>
          </Col>

          {/* Right Mockup */}
          <Col lg={6} md={12}>
            <div className="app-mockup-container">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <div className="app-ui">
                    <div className="app-header">
                      <span className="app-logo">🥛</span>
                      <span>MilkFlow</span>
                    </div>
                    <div className="delivery-card">
                      <h4>Today's Delivery</h4>
                      <div className="delivery-amount">2.5 Liters</div>
                      <div className="delivery-status">✓ Delivered</div>
                    </div>
                    <div className="monthly-summary">
                      <h4>Monthly Summary</h4>
                      <div className="summary-stat">
                        <span>Total Deliveries</span>
                        <strong>28 days</strong>
                      </div>
                      <div className="summary-stat">
                        <span>Total Amount</span>
                        <strong>Rs 4,200</strong>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="phone-notch"></div>
              </div>

              {/* Floating Elements */}
              <div className="floating-element element-1">
                <Smartphone size={32} color="#3e96e7" />
              </div>
              <div className="floating-element element-2">
                <Star size={28} fill="#ffc107" color="#ffc107" />
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </section>
  );
};

export default AppDownloadSection;