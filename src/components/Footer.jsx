import { CalendarCheck, ContactRound, Home, Map } from "lucide-react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">

            {/* Footer Navigation Icons */}
            <nav className="footer-nav" aria-label="Main navigation">

                {/* Each icon links to its matching page route. */}
                {/* Home page */}
                <a href="/home" className="footer-item" aria-label="Home">
                    <Home size={22} aria-hidden="true" />
                </a>

                {/* Explore page */}
                <a href="/explore" className="footer-item" aria-label="Explore">
                    <Map size={22} aria-hidden="true" />
                </a>

                {/* Bookings page */}
                <a href="/bookings" className="footer-item" aria-label="Bookings">
                    <CalendarCheck size={22} aria-hidden="true" />
                </a>

                {/* Contact page */}
                <a href="/contact" className="footer-item" aria-label="Contact">
                    <ContactRound size={22} aria-hidden="true" />
                </a>
            </nav>
        </footer>
    );
}

export default Footer;