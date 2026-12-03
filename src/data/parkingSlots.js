// car parking slot information mock data (by Geeta)
// Each slot belongs to a car park and records its occupancy and type.

const parkingSlots = [
    {
        slotId: 1,
        carParkId: 1,
        slotNumber: "A1",
        floor: 1,
        isOccupied: false,
        slotType: "regular"
    },
    {
        slotId: 2,
        carParkId: 1,
        slotNumber: "A2",
        floor: 1,
        isOccupied: true,
        slotType: "Handicapped"
    },
];

export default parkingSlots;