import React, { useState } from "react";
import "./CarParkCard.css";

function CarParkCard({ carPark }) {
  const [isFavourite, setIsFavourite] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // Grouping fields into an array removes the need for repeating large blocks of repetitive layout markup
  const detailsList = [
    { icon: "📍", label: "Address", value: carPark.location },
    { icon: "🗺️", label: "Area", value: carPark.area },
    { icon: "🚘", label: "Available Parking Lots", value: `${carPark.availableLots} / ${carPark.totalLots} lots` },
    { icon: "🕒", label: "Parking Fee", value: `$${carPark.price.toFixed(2)} / hour` }
  ];

  const hasSlots = carPark.availableLots > 0;

  return (
    <>
      <div className="carpark-card">
        <div className="carpark-image">
          <img src={carPark.image} alt={carPark.name} />
          <button
            className={`favourite-button ${isFavourite ? "selected" : ""}`}
            onClick={() => setIsFavourite(!isFavourite)}
            aria-label="Toggle favourite"
          >
            {isFavourite ? "♥" : "♡"}
          </button>
        </div>

        <div className="carpark-content">
          <h3>{carPark.name}</h3>
          <p className="carpark-location">📍 {carPark.location}</p>

          <div className="carpark-info">
            <span className="available-lots">🚘 {carPark.availableLots} / {carPark.totalLots} lots available</span>
            <span className="parking-price">${carPark.price.toFixed(2)} / hr</span>
          </div>

          <button className="view-details-button" onClick={() => setShowDetails(true)}>
            View Details →
          </button>
        </div>
      </div>

      {/* Modal Section */}
      {showDetails && (
        <div className="modal-overlay" onClick={() => setShowDetails(false)}>
          <div className="carpark-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            
            <div className="modal-header">
              <div>
                <span className="modal-label">CAR PARK DETAILS</span>
                <h2>{carPark.name}</h2>
              </div>
              <button className="modal-close" onClick={() => setShowDetails(false)}>×</button>
            </div>

            <div className="modal-image">
              <img src={carPark.image} alt={carPark.name} />
            </div>

            {/* Loop through detail items array cleanly */}
            <div className="modal-details">
              {detailsList.map((item, index) => (
                <div className="modal-detail-item" key={index}>
                  <span className="detail-icon">{item.icon}</span>
                  <div>
                    <small>{item.label}</small>
                    <p>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="modal-availability">
              <span className={`status-dot ${hasSlots ? "available" : "full"}`}></span>
              <span>{hasSlots ? "Parking Available" : "Car Park Full"}</span>
            </div>

            <div className="modal-footer">
              <button className="modal-close-button" onClick={() => setShowDetails(false)}>Close</button>
              <button 
                className="modal-book-button" 
                disabled={!hasSlots} 
                onClick={() => setShowDetails(false)}
              >
                {hasSlots ? "Book Parking →" : "Fully Occupied"}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}

export default CarParkCard;




// function CarParkCard({carPark, onViewDetails, detailsLabel = "View Details"
// }) {
//     return (
//         <div className="carpark-card">
//             <img
//                 src={carPark.image}
//                 alt={carPark.name}
//                 className="carpark-image"
//             />

//             <div className="carpark-details">
//                 <div className="carpark-header">
//                     <div>
//                         <h3>{carPark.name}</h3>
//                         <p className="carpark-location">
//                             <MapPin size={16} />
//                             {carPark.location}
//                         </p>
//                     </div>

//                     <span className="carpark-distance">
//                         {carPark.distance}
//                     </span>
//                 </div>

//                 <div className="carpark-info">
//                     <span>  
//                         {carPark.availableSlots} / {carPark.totalSlots} slots available
//                     </span>

//                     <span>
//                         <Clock size={16} />
//                         ${carPark.hourlyRate.toFixed(2)} / hr
                    
//                     </span>
//                 </div>

//                 <button
//                     type="button"
//                     className="view-carpark-btn"
//                     onClick={onViewDetails ? () => onViewDetails(carPark) : undefined}
//                 >
//                     {detailsLabel}
//                     <ArrowRight size={16} />
//                 </button>
//             </div>
//         </div>
//     );
// }

// export default CarParkCard;