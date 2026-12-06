// User explore page made by Geeta
import React, { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CarParkCard from "../components/CarParkCard";
import initialCarParks from "../data/carParks";

import "../components/explore.css";

function Explore({ role, setRole, onAddBooking, carParks = initialCarParks}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedArea, setSelectedArea] = useState("All Locations");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState("name");

  const areas = [
    "All Locations",
    ...new Set(carParks.map(carPark => carPark.area))
  ];

  // Filter and sort car parks
  const filteredCarParks = useMemo(() => {
    let results = carParks.filter((park) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        park.name.toLowerCase().includes(search) ||
        park.location.toLowerCase().includes(search) ||
        park.area.toLowerCase().includes(search);

      const matchesArea =
        selectedArea === "All Locations" ||
        park.area === selectedArea;

      const matchesAvailability =
        !availableOnly || park.availableLots > 0;

      return (
        matchesSearch &&
        matchesArea &&
        matchesAvailability
      );
    });

    // Sorting
    if (sortBy === "price") {
      results.sort((a, b) => a.price - b.price);
    } else if (sortBy === "availability") {
      results.sort((a, b) => b.availableLots - a.availableLots);
    } else if (sortBy === "name") {
      results.sort((a, b) => a.name.localeCompare(b.name));
    }

    return results;
  }, [carParks, searchTerm, selectedArea, availableOnly, sortBy]);

  const handleViewDetails = (carPark) => {
    alert(`Viewing details for ${carPark.name}`);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedArea("All Locations");
    setAvailableOnly(false);
    setSortBy("name");
  };

  return (
    <div className="explore-page">

      <Header role={role} setRole={setRole} />

      {/* Explore Header */}
      <section className="explore-header">
        <div className="explore-header-content">
          <span className="explore-label">
            DISCOVER PARKING
          </span>

          <h1>
            Explore Car Parks
          </h1>

          <p>
            Find the perfect parking spot near your destination.
            Explore locations, compare prices and check availability.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="explore-main">

        {/* Search Section */}
        <section className="explore-search-section">

          <div className="explore-search-box">

            <div className="explore-search-input">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search car parks, locations or addresses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="explore-location-select">
              <span>📍</span>

              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
              >
                {areas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

          </div>

        </section>

        {/* Results Section */}
        <section className="explore-results">

          <div className="results-heading">

            <div>
              <h2>Available Car Parks</h2>

              <p>
                Showing {filteredCarParks.length} car park
                {filteredCarParks.length !== 1 ? "s" : ""}
                {selectedArea !== "All Locations" &&
                  ` in ${selectedArea}`}
              </p>
            </div>

            <div className="results-controls">

              {/* Availability Filter */}
              <label className="availability-filter">
                <input
                  type="checkbox"
                  checked={availableOnly}
                  onChange={(e) =>
                    setAvailableOnly(e.target.checked)
                  }
                />
                <span>Available slots only</span>
              </label>

              {/* Sort Dropdown */}
              <div className="sort-container">
                <label htmlFor="sortBy">Sort by:</label>

                <select
                  id="sortBy"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="name">Name</option>
                  <option value="price">Lowest Price</option>
                  <option value="availability">Most Available</option>
                </select>
              </div>

            </div>

          </div>

          {/* Car Park Cards */}
          <div className="explore-carpark-grid">

            {filteredCarParks.length > 0 ? (
              filteredCarParks.map((carPark) => (
                <CarParkCard
                  key={carPark.id}
                  carPark={carPark}
                  onViewDetails={handleViewDetails}
                  onBook={onAddBooking}
                />
              ))
            ) : (
              <div className="explore-empty-state">
                <div className="empty-icon">🔍</div>

                <h3>No car parks found</h3>

                <p>
                  We couldn't find any car parks matching your search.
                  Try selecting another location or changing your filters.
                </p>

                <button onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}

          </div>

        </section>

      </main>

      <Footer />

    </div>
  );
}

export default Explore;