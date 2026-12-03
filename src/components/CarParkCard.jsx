import  {MapPin, Clock, ArrowRight} from "lucide-react";
import "./CarParkCard.css"

function CarParkCard({
    carPark,
    onViewDetails,
    detailsLabel = "View Details"
}) {
    return (
        <div className="carpark-card">
            <img
                src={carPark.image}
                alt={carPark.name}
                className="carpark-image"
            />

            <div className="carpark-details">
                <div className="carpark-header">
                    <div>
                        <h3>{carPark.name}</h3>
                        <p className="carpark-location">
                            <MapPin size={16} />
                            {carPark.location}
                        </p>
                    </div>

                    <span className="carpark-distance">
                        {carPark.distance}
                    </span>
                </div>

                <div className="carpark-info">
                    <span>  
                        {carPark.availableSlots} / {carPark.totalSlots} slots available
                    </span>

                    <span>
                        <Clock size={16} />
                        ${carPark.hourlyRate.toFixed(2)} / hr
                    
                    </span>
                </div>

                <button
                    type="button"
                    className="view-carpark-btn"
                    onClick={onViewDetails ? () => onViewDetails(carPark) : undefined}
                >
                    {detailsLabel}
                    <ArrowRight size={16} />
                </button>
            </div>
        </div>
    );
}

export default CarParkCard;