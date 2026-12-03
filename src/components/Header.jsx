import React, { useState } from "react";
import { UserRound, MapPin, Bell } from "lucide-react";
import "./Header.css";

function Header() {
    const [isDropDown, setIsDropDown] = useState(false);

    return (
        <header className="header">

            {/* Profile Menu Wrapper */}
            <div className="profile-wrapper">
                <div className= "profile" onClick={() => setIsDropDown(!isDropDown)}>
                    <UserRound size={24} />  
                </div>

            {/* Dropdown Menu */}
                {isDropDown && (
                <div className="dropdown-menu">
                    <a href="/user">User</a>
                    <a href="/admin">Admin</a>
                    <button onClick={() => console.log("Logging out...")}>
                        Log Out
                    </button>
                </div>
                )}
            </div>

            {/* Location */}
            <div className="location">
                <span>Location</span>
                {/*MapPin displays a location icon*/}
                <div className="location-name">
                    <MapPin size={16} />
                    <h4>Current Location</h4>
                </div>
            </div>

            {/*Notification Icon*/}
            <div className="notification">
                <span><Bell size={24} /></span>
            </div>

        </header>
    );
}

export default Header;