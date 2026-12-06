import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BookingForm from "../components/BookingForm";
import BookingCard from "../components/BookingCard";
import CategoryFilter from "../components/CategoryFilter";
import bookings from "../data/bookings";
import carParks from "../data/carParks";
import parkingSlots from "../data/parkingSlots";
import users from "../data/users";

// Pretend the first user in the mock data is the person logged in.
const currentUser = users[0];

function Bookings({role, setRole}) {
    // Store all bookings, and the status filter that is currently selected.
    const [bookingList, setBookingList] = useState(bookings);
    const [selectedStatus, setSelectedStatus] = useState("All");

    // Add a new booking from the form, giving it the next booking ID.
    function handleAddBooking(newBooking) {
        const bookingWithId = {
            ...newBooking,
            bookingId: bookingList.length + 1
        };
        setBookingList([...bookingList, bookingWithId]);
    }

    // Change one booking's status to cancelled.
    function handleCancelBooking(bookingId) {
        const updatedList = bookingList.map((booking) => {
            if (booking.bookingId === bookingId) {
                return { ...booking, status: "cancelled" };
            }
            return booking;
        });
        setBookingList(updatedList);
    }

    // Only show the current user's bookings that match the selected status.
    const myBookings = bookingList.filter((booking) => {
        const isMine = booking.userId === currentUser.userId;
        const matchesStatus =
            selectedStatus === "All" ||
            booking.status === selectedStatus.toLowerCase();

        return isMine && matchesStatus;
    });

    // Look up the car park name from its ID.
    function getCarParkName(carParkId) {
        const carPark = carParks.find((item) => item.carParkId === carParkId);
        return carPark ? carPark.name : "Unknown car park";
    }

    // Look up the slot number from its ID.
    function getSlotNumber(slotId) {
        const slot = parkingSlots.find((item) => item.slotId === slotId);
        return slot ? slot.slotNumber : "-";
    }

    return (
        <div className="bookings-container">
            {/* Shared profile, location, and notification header. */}
            <Header role={role} setRole={setRole}/>

            <main>
                <h1>My Bookings</h1>

                {/* The form sends each new booking back to this page. */}
                <BookingForm
                    onAddBooking={handleAddBooking}
                    existingBookings={bookingList}
                    currentUserId={currentUser.userId}
                    carParks={carParks}
                    parkingSlots={parkingSlots}
                />

                {/* Reuse the filter buttons to filter bookings by status. */}
                <CategoryFilter
                    options={["All", "Confirmed", "Cancelled"]}
                    activeFilter={selectedStatus}
                    setActiveFilter={setSelectedStatus}
                />

                {/* Show the bookings, or a message when there are none. */}
                <section>
                    {myBookings.length > 0 ? (
                        myBookings.map((booking) => (
                            <BookingCard
                                key={booking.bookingId}
                                booking={booking}
                                carParkName={getCarParkName(booking.carParkId)}
                                slotNumber={getSlotNumber(booking.slotId)}
                                onCancel={handleCancelBooking}
                            />
                        ))
                    ) : (
                        <p>No bookings found. Use the form above to book a slot.</p>
                    )}
                </section>
            </main>

            {/* Shared links to the app's main pages. */}
            <Footer />
        </div>
    );
}

export default Bookings;