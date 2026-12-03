import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import Notifications from "./pages/Notifications";

// Connect each browser URL to the page component shown for that route.
function App() {
    return (
        <BrowserRouter>
            {/* Routes selects the page that matches the current URL. */}
            <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/notifications" element={<Notifications />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App; 