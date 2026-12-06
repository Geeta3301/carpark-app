import React, { useState } from "react";
import { User, Bell } from 'lucide-react';
import { NavLink } from "react-router-dom"; // 1. Import NavLink
import "./Header.css";

function Header() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="header">
      <div className="header-logo">
        <div className="logo-icon"></div>
        <h2>Park<span>Ease</span></h2>
      </div>

      {/* 2. Swapped <a> tags out for <NavLink> */}
      <div className="header-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/bookings">My Bookings</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <div className="header-actions">
        {/* Swapped <a> out for a clean client-side NavLink here too */}
        <NavLink to="/notifications" className="header-notification-btn" aria-label="View notifications">
          <Bell size={22} className="notification-icon" />
        </NavLink>

        <div className="profile-container">
          <button className="header-profile" onClick={toggleDropdown} aria-label="Toggle profile menu">
            <User size={22} className="profile-icon" />
          </button>

          {/* Dropdown Menu Conditional Rendering */}
          {isDropdownOpen && (
            <div className="profile-dropdown">
              <NavLink to="/dashboard/user" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                <span className="item-icon">User</span>
              </NavLink>
              <NavLink to="/dashboard/admin" className="dropdown-item" onClick={() => setIsDropdownOpen(false)}>
                <span className="item-icon">Admin</span>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
