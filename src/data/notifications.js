// Static notification examples for the mock driver account.
const notifications = [
    {
        notificationId: 1,
        userId: 1,
        title: "Booking confirmed",
        message: "Your booking at Admiralty Car Park, slot A1, is confirmed for Dec 5 from 9:00 AM to 11:00 AM.",
        receivedAt: "Dec 3, 2026 at 9:15 AM",
        isRead: false
    },
    {
        notificationId: 2,
        userId: 1,
        title: "Upcoming booking reminder",
        message: "Your booking at Woodlands Civic Centre Car Park is on Dec 6 from 6:00 PM to 8:00 PM.",
        receivedAt: "Dec 3, 2026 at 8:00 AM",
        isRead: false
    },
    {
        notificationId: 3,
        userId: 1,
        title: "Car park availability",
        message: "Sembawang Shopping Centre Car Park has 12 of 60 slots available in this sample data.",
        receivedAt: "Dec 2, 2026 at 4:30 PM",
        isRead: true
    }
];

export default notifications;
