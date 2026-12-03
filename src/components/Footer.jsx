import { CalendarCheck, ContactRound, Home, Map } from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            {/* Footer Navigation Icons */}
            <nav className="footer-nav" aria-label="Main navigation">

                {/* Home Icon */}
                <a href="/" className="footer-item" aria-label="Home">
                    <Home size={22} aria-hidden="true" />
                </a>

                {/* Map Icon */}
                <a href="/explore" className="footer-item" aria-label="Explore">
                    <Map size={22} aria-hidden="true" />
                </a>

                {/* Booking Icon */}
                <a href="/bookings" className="footer-item" aria-label="Bookings">
                    <CalendarCheck size={22} aria-hidden="true" />
                </a>

                {/* Contacts Icon */}
                <a href="/contact" className="footer-item" aria-label="Contact">
                    <ContactRound size={22} aria-hidden="true" />
                </a>
            </nav>
        </footer>
    );
}

export default Footer;