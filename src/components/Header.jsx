import React, { useState } from "react";
import { User, Bell } from 'lucide-react'; // Added Bell icon here
import "./Header.css";

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <div className="logo-icon"></div>
        <h2>Park<span>Ease</span></h2>
      </div>

      <div className="navbar-links">
        <a href="/" className="active">Home</a>
        <a href="/carparks">Car Parks</a>
        <a href="/bookings">My Bookings</a>
        <a href="/about">About</a>
        <a href="/contact">Contact</a>
      </div>

      {/* Right side alignment container grouping notification and profile */}
      <div className="navbar-actions">
        <a href="/notifications" className="navbar-notification-btn" aria-label="View notifications">
          <Bell size={22} className="notification-icon" />
        </a>

        <div className="profile-container">
          <button className="navbar-profile" onClick={toggleDropdown} aria-label="Toggle profile menu">
            <User size={22} className="profile-icon" />
          </button>

          {/* Dropdown Menu Conditional Rendering */}
          {isDropdownOpen && (
            <div className="profile-dropdown">
              <a href="/dashboard/user" className="dropdown-item">
                <span className="item-icon">User</span>
              </a>
              <a href="/dashboard/admin" className="dropdown-item">
                <span className="item-icon">Admin</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
