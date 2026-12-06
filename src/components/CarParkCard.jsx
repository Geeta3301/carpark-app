// import  {MapPin, Clock, ArrowRight} from "lucide-react";
import React, { useState } from "react";
import "./CarParkCard.css"

function CarParkCard({ carPark, onViewDetails }) {
  const [isFavourite, setIsFavourite] = useState(false);

  return (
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

        <p className="carpark-location">
          <span>📍</span> {carPark.location}
        </p>

        <div className="carpark-info">
          <span className="available-lots">
            🚘 {carPark.availableLots} / {carPark.totalLots} lots available
          </span>

          <span className="parking-price">
            ${carPark.price.toFixed(2)} / hr
          </span>
        </div>

        <button
          className="view-details-button"
          onClick={() => onViewDetails(carPark)}
        >
          View Details <span>→</span>
        </button>
      </div>
    </div>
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