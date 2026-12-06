import React, {useState} from "react";
import {User} from 'lucide-react';
import "./Header.css";

function Navbar() {
  // State to manage whether the dropdown is open or closed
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
    </nav>
  );
}

export default Navbar;