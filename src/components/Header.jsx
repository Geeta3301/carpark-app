
import { UserRound, MapPin, Bell } from "lucide-react";
import "./Header.css";

function Header() {
    return (
        <header className="header">

            {/* Static Profile Icon */}
            {/*UserRound displays a profile icon*/}
            <div className="profile">
                <UserRound size={24} />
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