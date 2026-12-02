
import { UserRound } from "lucide-react";

function Header() {
    return (
        <header className="header">

            {/* Static Profile Icon */}
            <div className="profile">
                <UserRound size={24} />
            </div>
            
            {/* Location */}
            <div className="location">
                <span>Location</span>

                <div className="location-name">
                    <h4>Current Location</h4>
                </div>
            </div>

        </header>
    );
}

export default Header;