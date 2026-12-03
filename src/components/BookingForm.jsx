import { useState } from "react";
import "./BookingForm.css";

// Form for creating a new booking. The parent page decides what to do with the booking.
function BookingForm({
    onAddBooking,
    existingBookings,
    currentUserId,
    carParks,
    parkingSlots,
    title = "Book a Parking Slot",
    submitLabel = "Confirm Booking"
}) {
    // Store what the user has typed or selected in the form.
    const [carParkId, setCarParkId] = useState("");
    const [slotId, setSlotId] = useState("");
    const [date, setDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");

    // Store validation messages and the success message.
    const [errors, setErrors] = useState({});
    const [successMessage, setSuccessMessage] = useState("");

    // Today's date in YYYY-MM-DD format, used to stop past dates.
    const today = new Date().toISOString().split("T")[0];

    // Only show free slots that belong to the selected car park.
    const availableSlots = parkingSlots.filter(
        (slot) => slot.carParkId === Number(carParkId) && !slot.isOccupied
    );

    // Reset the slot choice when the car park changes, because slots belong to one car park.
    function handleCarParkChange(event) {
        setCarParkId(event.target.value);
        setSlotId("");
    }

    // Check every field and return an object of error messages.
    function validateForm() {
        const newErrors = {};

        if (carParkId === "") {
            newErrors.carParkId = "Please select a car park.";
        }

        if (slotId === "") {
            newErrors.slotId = "Please select a parking slot.";
        }

        if (date === "") {
            newErrors.date = "Please choose a date.";
        } else if (date < today) {
            newErrors.date = "You cannot book a date in the past.";
        }

        if (startTime === "") {
            newErrors.startTime = "Please choose a start time.";
        }

        if (endTime === "") {
            newErrors.endTime = "Please choose an end time.";
        } else if (startTime !== "" && endTime <= startTime) {
            newErrors.endTime = "End time must be after the start time.";
        }

        // Check the car park opening hours.
        if (carParkId !== "" && startTime !== "" && endTime !== "") {
            const selectedCarPark = carParks.find(
                (carPark) => carPark.carParkId === Number(carParkId)
            );
            if (startTime < selectedCarPark.openingTime || endTime > selectedCarPark.closingTime) {
                newErrors.startTime = `This car park is open ${selectedCarPark.openingTime} to ${selectedCarPark.closingTime}.`;
            }
        }

        // Check that the same slot is not already booked at an overlapping time.
        if (slotId !== "" && date !== "" && startTime !== "" && endTime !== "") {
            const hasClash = existingBookings.some(
                (booking) =>
                    booking.slotId === Number(slotId) &&
                    booking.date === date &&
                    booking.status === "confirmed" &&
                    startTime < booking.endTime &&
                    endTime > booking.startTime
            );
            if (hasClash) {
                newErrors.slotId = "This slot is already booked at that time.";
            }
        }

        return newErrors;
    }

    // Validate first, then create the booking if there are no errors.
    function handleSubmit(event) {
        event.preventDefault();
        setSuccessMessage("");

        const newErrors = validateForm();
        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            return;
        }

        const newBooking = {
            userId: currentUserId,
            carParkId: Number(carParkId),
            slotId: Number(slotId),
            startTime: startTime,
            endTime: endTime,
            date: date,
            status: "confirmed"
        };

        // Send the new booking up to the Bookings page.
        onAddBooking(newBooking);

        // Clear the form and show feedback.
        setCarParkId("");
        setSlotId("");
        setDate("");
        setStartTime("");
        setEndTime("");
        setSuccessMessage("Booking confirmed! You can see it in your bookings below.");
    }

    return (
        <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <h2>{title}</h2>

            {/* Success feedback after a booking is made. */}
            {successMessage !== "" && (
                <p className="form-success">{successMessage}</p>
            )}

            {/* Car park dropdown */}
            <label htmlFor="carPark">Car Park</label>
            <select id="carPark" value={carParkId} onChange={handleCarParkChange}>
                <option value="">Select a car park</option>
                {carParks.map((carPark) => (
                    <option key={carPark.carParkId} value={carPark.carParkId}>
                        {carPark.name}
                    </option>
                ))}
            </select>
            {errors.carParkId && <p className="form-error">{errors.carParkId}</p>}

            {/* Slot dropdown only lists free slots of the chosen car park. */}
            <label htmlFor="slot">Parking Slot</label>
            <select
                id="slot"
                value={slotId}
                onChange={(e) => setSlotId(e.target.value)}
                disabled={carParkId === ""}
            >
                <option value="">
                    {carParkId === "" ? "Select a car park first" : "Select a slot"}
                </option>
                {availableSlots.map((slot) => (
                    <option key={slot.slotId} value={slot.slotId}>
                        {slot.slotNumber} (Floor {slot.floor}, {slot.slotType})
                    </option>
                ))}
            </select>
            {errors.slotId && <p className="form-error">{errors.slotId}</p>}

            {/* Date */}
            <label htmlFor="date">Date</label>
            <input
                id="date"
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />
            {errors.date && <p className="form-error">{errors.date}</p>}

            {/* Start and end time */}
            <div className="time-row">
                <div>
                    <label htmlFor="startTime">Start Time</label>
                    <input
                        id="startTime"
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                    />
                    {errors.startTime && <p className="form-error">{errors.startTime}</p>}
                </div>
                <div>
                    <label htmlFor="endTime">End Time</label>
                    <input
                        id="endTime"
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                    />
                    {errors.endTime && <p className="form-error">{errors.endTime}</p>}
                </div>
            </div>

            <button type="submit" className="book-btn">{submitLabel}</button>
        </form>
    );
}

export default BookingForm;