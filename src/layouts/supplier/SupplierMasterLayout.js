import React, { useState, useEffect } from 'react';
import { Container } from 'react-bootstrap';
import SupplierSidebar from '../../components/supplier/SupplierSidebar/SupplierSidebar';
import { Menu, Bell, Search } from 'lucide-react';
import '../../assets/styles/supplier/SupplierMasterLayout.css';

const SupplierMasterLayout = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 992) setIsSidebarCollapsed(false);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleSidebar = () => {
    if (window.innerWidth >= 992) setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const toggleMobileSidebar = () => setIsMobileSidebarOpen(!isMobileSidebarOpen);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileSidebarOpen && window.innerWidth < 992 && !event.target.closest('.supplier-sidebar-wrapper') && !event.target.closest('.supplier-masterlayout-mobile-menu-btn')) {
        setIsMobileSidebarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileSidebarOpen]);

  return (
    <div className="supplier-masterlayout-wrapper">
      <div className={isMobileSidebarOpen ? 'supplier-sidebar-mobile-open' : ''}>
        <SupplierSidebar isCollapsed={isSidebarCollapsed} toggleSidebar={toggleSidebar} />
      </div>
      {isMobileSidebarOpen && <div className="supplier-masterlayout-mobile-overlay" onClick={toggleMobileSidebar}></div>}
      <div className={`supplier-masterlayout-main ${isSidebarCollapsed ? 'supplier-masterlayout-main-expanded' : ''}`}>
        <header className="supplier-masterlayout-header">
          <Container fluid>
            <div className="supplier-masterlayout-header-content">
              <div className="supplier-masterlayout-header-left">
                <button className="supplier-masterlayout-mobile-menu-btn" onClick={toggleMobileSidebar}><Menu size={24} /></button>
                <div className="supplier-masterlayout-search-wrapper">
                  <Search className="supplier-masterlayout-search-icon" size={20} />
                  <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="supplier-masterlayout-search-input" />
                </div>
              </div>
              <div className="supplier-masterlayout-header-right">
                <button className="supplier-masterlayout-notification-btn"><Bell size={20} /><span className="supplier-masterlayout-notification-badge">3</span></button>
                <div className="supplier-masterlayout-user-profile">
                  <div className="supplier-masterlayout-user-avatar"><span>S</span></div>
                  <div className="supplier-masterlayout-user-info">
                    <span className="supplier-masterlayout-user-name">Supplier</span>
                    <span className="supplier-masterlayout-user-role">Green Valley Farm</span>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </header>
        <main className="supplier-masterlayout-content"><Container fluid>{children}</Container></main>
        <footer className="supplier-masterlayout-footer">
          <Container fluid>
            <div className="supplier-masterlayout-footer-content">
              <p className="supplier-masterlayout-footer-text">© 2026 MilkyWay. All rights reserved.</p>
              <div className="supplier-masterlayout-footer-links">
                <a href="#privacy" className="supplier-masterlayout-footer-link">Privacy</a>
                <a href="#terms" className="supplier-masterlayout-footer-link">Terms</a>
                <a href="#support" className="supplier-masterlayout-footer-link">Support</a>
              </div>
            </div>
          </Container>
        </footer>
      </div>
    </div>
  );
};

export default SupplierMasterLayout;