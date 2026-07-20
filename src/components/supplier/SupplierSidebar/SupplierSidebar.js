import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard,
  Truck,
  BookOpen,
  CreditCard,
  BarChart3,
  AlertTriangle,
  ShieldCheck,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Package
} from 'lucide-react';
import '../../../assets/styles/supplier/SupplierSidebar.css';
import { toast } from 'react-toastify';

const SupplierSidebar = ({ isCollapsed, toggleSidebar }) => {

  const navigate = useNavigate();
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, path: '/supplier/dashboard' },
    { id: 'distributors', label: 'My Distributors', icon: Truck, path: '/supplier/distributors' },
    { id: 'supply-diary', label: 'Supply Diary', icon: BookOpen, path: '/supplier/supply-diary' },
    { id: 'payments', label: 'Payments', icon: CreditCard, path: '/supplier/payments' },
    { id: 'analytics', label: 'Revenue & Analytics', icon: BarChart3, path: '/supplier/analytics' },
    { id: 'disputes', label: 'Disputes & Support', icon: AlertTriangle, path: '/supplier/disputes' },
    { id: 'kyc', label: 'KYC Verification', icon: ShieldCheck, path: '/supplier/kyc' },
    { id: 'notifications', label: 'Notifications', icon: Bell, path: '/supplier/notifications' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/supplier/settings' }
  ];

  const handleLogout = () => {
    // localStorage.clear();
    localStorage.removeItem('supplierEmail');
    localStorage.removeItem('supplierPassword');
    localStorage.removeItem('loggedInSupplier');
    toast.warning('Looking forward to see you again');
    navigate("/supplier/login")
  }

  return (
    <div className={`supplier-sidebar-wrapper ${isCollapsed ? 'supplier-sidebar-collapsed' : ''}`}>
      <div className="supplier-sidebar-header">
        <div className="supplier-sidebar-logo">
          <div className="supplier-sidebar-logo-icon">
            <Package size={24} strokeWidth={2} />
          </div>
          {!isCollapsed && (
            <div className="supplier-sidebar-logo-text">
              <span className="supplier-sidebar-logo-title">Supplier</span>
            </div>
          )}
        </div>
      </div>

      <nav className="supplier-sidebar-menu">
        <ul className="supplier-sidebar-menu-list">
          {menuItems.map((item, index) => (
            <li key={item.id} className="supplier-sidebar-menu-item" style={{ animationDelay: `${index * 0.05}s` }}>
              <NavLink to={item.path} className={({ isActive }) => `supplier-sidebar-menu-link ${isActive ? 'supplier-sidebar-menu-link-active' : ''}`} title={isCollapsed ? item.label : ''}>
                <item.icon className="supplier-sidebar-menu-icon" size={20} strokeWidth={2} />
                {!isCollapsed && <span className="supplier-sidebar-menu-label">{item.label}</span>}
                {!isCollapsed && <span className="supplier-sidebar-menu-indicator"></span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="supplier-sidebar-footer">
        <button className="supplier-sidebar-signout-btn" onClick={handleLogout}>
          <LogOut className="supplier-sidebar-signout-icon" size={20} strokeWidth={2} />
          {!isCollapsed && <span className="supplier-sidebar-signout-text">Sign Out</span>}
        </button>
        <button className="supplier-sidebar-collapse-btn" onClick={toggleSidebar}>
          {isCollapsed ? <ChevronRight size={20} strokeWidth={2} /> : <><ChevronLeft size={20} strokeWidth={2} /><span>Collapse</span></>}
        </button>
      </div>
    </div>
  );
};

export default SupplierSidebar;