import React from 'react';
import Header from "../components/Header";
import Footer from "../components/Footer";

function Bookings() {
    return (
        <div>
            {/* Keep the shared header and footer available on every page. */}
            <Header />
            {/* Booking page content will be added here. */}
            <h1>Bookings</h1>
            <p>This is the Bookings page.</p>
            <Footer />
        </div>
    );
}

export default Bookings;