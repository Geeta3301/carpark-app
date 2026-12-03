
import { UserRound, MapPin, ChevronDown } from "lucide-react";
import "./Header.css";

function Header() {
    return (
        <header className="header">

            {/* Static Profile Icon */}
            {/*UserRound displays a profile icon*/}
            <div className="profile">
                <UserRound size={24} />
                <p>User</p>
            </div>

            {/*Page Navigation Links */}
            <nav className="nav-menu">
                <ul>
                    <li><a href="/">Home</a></li>
                    <li><a href="/explore">Explore</a></li>
                    <li><a href="/bookings">Bookings</a></li>
                    <li><a href="/contact">Contact</a></li>
                </ul>
            </nav>
            
            {/* Location */}
            <div className="location">

                <span>Location</span>

                {/*MapPin displays a location icon*/}
                {/*ChevronDown displays a dropdown*/}
                <div className="location-name">
                    <MapPin size={16} />
                    <h4>Current Location</h4>
                    <ChevronDown size={16} />
                </div>
            </div>

        </header>
    );
}

export default Header;