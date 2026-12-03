
import { UserRound, MapPin, ChevronDown, Bell } from "lucide-react";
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

            <div className="notification">
                <Bell size={24} />
            </div>

        </header>
    );
}

export default Header;