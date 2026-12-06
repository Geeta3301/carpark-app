import React, { useMemo, useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import CarParkCard from "../components/CarParkCard";
import AdminHome from "./adminHome";

import "../components/Home.css";

function HomePage({onAddBooking, role, setRole, carParks, setCarParks}) {
  const [searchFilters, setSearchFilters] = useState(null);

  const handleSearch = (filters) => {
    setSearchFilters(filters);
  };

  const filteredCarParks = useMemo(() => {
    if (!searchFilters) {
      return carParks;
    }

    return carParks.filter((park) => {
      const matchesName = park.name
        .toLowerCase()
        .includes(searchFilters.searchTerm.toLowerCase());

      const matchesArea =
        searchFilters.area === "All Areas" ||
        park.area === searchFilters.area;

      return matchesName && matchesArea;
    });
  }, [carParks, searchFilters]);

  const handleViewDetails = (carPark) => {
    alert(`Viewing details for ${carPark.name}`);
  };

  // if role is admin, admin home is rendered
  if (role === "admin") {
    return (
      <AdminHome
        role={role}
        setRole={setRole}
        carParksList={carParks}
        setCarParks={setCarParks}
      />
    );
  }

  return (
    <div className="homepage">

      <Header role={role} setRole={setRole} />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay">

          <div className="hero-content">
            <h1>
              Find & Book Your
              <br />
              Car Park with <span>Ease</span>
            </h1>

            <p>
              Search for available car parks across Republic Polytechnic
              <br />
              and beyond, in just a few clicks.
            </p>
          </div>

          <div className="hero-search">
            <SearchBar onSearch={handleSearch} />
          </div>

        </div>
      </section>

      {/* Car Park Section */}
      <main className="main-content">

        <section className="carpark-section">

          <div className="section-heading">
            <div>
              <h2>Car Parks</h2>
              <p>
                Explore our available car parks and book your slot today.
              </p>
            </div>

            <a href="/explore" className="view-all-button">
              View All Car Parks →
            </a>
          </div>

          <div className="carpark-grid">

            {filteredCarParks.length > 0 ? (
              filteredCarParks.slice(0, 4).map((carPark) => (
                <CarParkCard
                  key={carPark.id}
                  carPark={carPark}
                  onViewDetails={handleViewDetails}
                  onBook={onAddBooking}
                />
              ))
            ) : (
              <div className="no-results">
                <h3>No car parks found</h3>
                <p>
                  Try searching for another location or car park name.
                </p>
              </div>
            )}

          </div>

        </section>

        {/* Shared links to the app's main pages. */}
        <Footer />
      </main>

    </div>
  );
}

export default HomePage;

