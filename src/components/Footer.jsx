import { CalendarCheck, ContactRound, Home, Map } from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            {/* Footer Navigation Icons */}
            <nav className="footer-nav" aria-label="Main navigation">

                {/* Home Icon */}
                <div className="footer-item active" role="img" aria-label="Home">
                    <Home size={22} aria-hidden="true" />
                </div>

                {/* Map Icon */}
                <div className="footer-item" role="img" aria-label="Map">
                    <Map size={22} aria-hidden="true" />
                </div>

                {/* Booking Icon */}
                <div className="footer-item" role="img" aria-label="Booking">
                    <CalendarCheck size={22} aria-hidden="true" />
                </div>

                {/* Contacts Icon */}
                <div className="footer-item" role="img" aria-label="Contacts">
                    <ContactRound size={22} aria-hidden="true" />
                </div>
            </nav>
        </footer>
    );
}

export default Footer;