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
        slotType: "handicapped"
    },
    {
        slotId: 3,
        carParkId: 1,
        slotNumber: "A3",
        floor: 1,
        isOccupied: false,
        slotType: "regular"
    },
    {
        slotId: 4,
        carParkId: 2,
        slotNumber: "B1",
        floor: 1,
        isOccupied: false,
        slotType: "regular"
    },
    {
        slotId: 5,
        carParkId: 2,
        slotNumber: "B2",
        floor: 2,
        isOccupied: false,
        slotType: "regular"
    },
    {
        slotId: 6,
        carParkId: 2,
        slotNumber: "B3",
        floor: 2,
        isOccupied: true,
        slotType: "handicapped"
    },
    {
        slotId: 7,
        carParkId: 3,
        slotNumber: "C1",
        floor: 1,
        isOccupied: false,
        slotType: "regular"
    },
    {
        slotId: 8,
        carParkId: 3,
        slotNumber: "C2",
        floor: 1,
        isOccupied: false,
        slotType: "regular"
    },
];

export default parkingSlots;