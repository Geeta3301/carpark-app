// car park information mock data (by Geeta)
// The Home page uses these records to display rates and available-slot counts.

const carParks = [
    {
        carParkId: 1,
        name: "Admiralty Car Park",
        location: "Riverside Rd, Singapore 737728",
        totalSlots: 100,
        availableSlots: 20,
        hourlyRate: 1.50,
        openingTime: "07:00",
        closingTime: "23:00"
    },
    {
        carParkId: 2,
        name: "Woodlands Civic Centre Car Park",
        location: "900 South Woodlands Dr, Singapore 730900",
        totalSlots: 80,
        availableSlots: 35,
        hourlyRate: 1.20,
        openingTime: "07:00",
        closingTime: "22:00"
    },
    {
        carParkId: 3,
        name: "Sembawang Shopping Centre Car Park",
        location: "604 Sembawang Rd, Singapore 758459",
        totalSlots: 60,
        availableSlots: 12,
        hourlyRate: 0,
        openingTime: "06:00",
        closingTime: "23:59"
    },
];

export default carParks;