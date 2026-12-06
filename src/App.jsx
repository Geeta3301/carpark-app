import React, {useState} from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import Notifications from "./pages/Notifications";
import initialCarParks from "./data/carParks";

// Connect each browser URL to the page component shown for that route.
function App() {
  // 1. Core global state for bookings array
  const [bookings, setBookings] = useState([]);
  const [role, setRole] = useState();
  const [carParks, setCarParks] = useState(initialCarParks);

  // 2. Booking handler logic matching your schema
  const handleAddBooking = (carPark) => {
    const newBooking = {
      bookingId: bookings.length + 1,
      userId: 1,
      carParkId: carPark.id,
      slotId: Math.floor(Math.random() * 50) + 1,
      startTime: "09:00",
      endTime: "11:00",
      date: new Date().toISOString().split("T")[0],
      status: "confirmed",
      // UI metadata attributes
      carParkName: carPark.name,
      carParkLocation: carPark.location,
      price: carPark.price
    };

    setBookings((prev) => {
    const updatedBookings = [newBooking, ...prev];
    // THIS WILL PRINT THE SAVED STATE DIRECTLY IN YOUR BROWSER DEVELOPER TOOLS
    console.log("Current Saved Bookings Array:", updatedBookings); 
    return updatedBookings;
  });

    setBookings((prev) => [newBooking, ...prev]);
    alert(`Booking confirmed for ${carPark.name}! Slot #${newBooking.slotId} is reserved.`);
  };

    return (
        <BrowserRouter>
            {/* Routes selects the page that matches the current URL. */}
            <Routes>
                <Route path="/" element={<Home role={role} setRole={setRole} onAddBooking={handleAddBooking} carParks={carParks} setCarParks={setCarParks} />} />
                <Route path="/explore" element={<Explore role={role} setRole={setRole} onAddBooking={handleAddBooking} carParks={carParks} />} />
                <Route path="/bookings" element={<Bookings role={role} setRole={setRole} bookings={bookings} />} />
                <Route path="/contact" element={<Contact role={role} setRole={setRole} />} />
                <Route path="/notifications" element={<Notifications role={role} setRole={setRole} />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App; 