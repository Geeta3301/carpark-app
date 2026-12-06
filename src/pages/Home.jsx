// User home page made by Geeta
import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import CarParkCard from "../components/CarParkCard";
import carParks from "../data/carParks";
import AdminHome from "./adminHome";

import "../components/Home.css";

function Home({onAddBooking, role, setRole}) {
  const [filteredCarParks, setFilteredCarParks] = useState(carParks);

  const handleSearch = (filters) => {
    const results = carParks.filter((park) => {
      const matchesName = park.name
        .toLowerCase()
        .includes(filters.searchTerm.toLowerCase());

      const matchesArea =
        filters.area === "All Areas" ||
        park.area === filters.area;

      return matchesName && matchesArea;
    });

    setFilteredCarParks(results);
  };

  const handleViewDetails = (carPark) => {
    alert(`Viewing details for ${carPark.name}`);
  };

  // Function to edit car park property values dynamically
  const handleUpdateCarParkData = (id, updatedFields) => {
    const updatedList = filteredCarParks.map((park) => 
      park.id === id ? { ...park, ...updatedFields } : park
    );
    setFilteredCarParks(updatedList);
  };

  // Add the Delete function handler
  const handleDeleteCarPark = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this car park site?");
    if (confirmDelete) {
      const updatedList = filteredCarParks.filter((park) => park.id !== id);
      setFilteredCarParks(updatedList);
    }
  };

   if (role === "admin") {
    return (
      <AdminHome
        role={role} 
        setRole={setRole} 
        carParksList={filteredCarParks} 
        onUpdateCarParks={handleUpdateCarParkData}
        onDeleteCarPark={handleDeleteCarPark}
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

export default Home;

