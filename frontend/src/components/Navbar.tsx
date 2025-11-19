import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          📚 Attendance Tracker
        </Link>
        <ul className="navbar-menu">
          <li>
            <Link to="/" className={`navbar-link ${isActive('/')}`}>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/add-class" className={`navbar-link ${isActive('/add-class')}`}>
              Add Class
            </Link>
          </li>
          <li>
            <Link to="/take-attendance" className={`navbar-link ${isActive('/take-attendance')}`}>
              Take Attendance
            </Link>
          </li>
          <li>
            <Link to="/reports" className={`navbar-link ${isActive('/reports')}`}>
              Reports
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;

