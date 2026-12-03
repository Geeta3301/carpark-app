// parking slot bookings information mock data (by Geeta)
// Each booking connects a user, car park, and slot using their IDs.

const bookings = [
    {
        bookingId: 1,
        userId: 1,
        carParkId: 1,
        slotId: 1,
        startTime: "09:00",
        endTime: "11:00",
        date: "2026-12-05",
        status: "confirmed"
    },
    {
        bookingId: 2,
        userId: 2,
        carParkId: 1,
        slotId: 2,
        startTime: "14:00",
        endTime: "16:00",
        date: "2026-12-05",
        status: "cancelled"
    },
]

export default bookings;