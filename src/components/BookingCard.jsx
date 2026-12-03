import { Clock, MapPin } from "lucide-react";
import "./BookingCard.css";

// Shows one booking. The parent passes in the booking details and the cancel function.
function BookingCard({
    booking,
    carParkName,
    slotNumber,
    onCancel,
    cancelLabel = "Cancel Booking"
}) {
    return (
        <article className="booking-card">
            <div className="booking-card-top">
                <h3>{carParkName}</h3>
                {/* The badge colour depends on the booking status. */}
                <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                </span>
            </div>

            <p className="booking-detail">
                <MapPin size={14} /> Slot {slotNumber}
            </p>
            <p className="booking-detail">
                <Clock size={14} /> {booking.date}, {booking.startTime} - {booking.endTime}
            </p>

            {/* Only confirmed bookings can be cancelled. */}
            {booking.status === "confirmed" && (
                <button
                    className="cancel-btn"
                    onClick={() => onCancel(booking.bookingId)}
                >
                    {cancelLabel}
                </button>
            )}
        </article>
    );
}

export default BookingCard;