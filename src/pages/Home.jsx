
import React, { useState } from "react";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CarParkCard from "../components/CarParkCard";
import carParks from "../data/carParks";

import "../components/Home.css";

function HomePage() {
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

  return (
    <div className="homepage">

      <Header />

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

            <a href="/carparks" className="view-all-button">
              View All Car Parks →
            </a>
          </div>

          <div className="carpark-grid">

            {filteredCarParks.length > 0 ? (
              filteredCarParks.map((carPark) => (
                <CarParkCard
                  key={carPark.id}
                  carPark={carPark}
                  onViewDetails={handleViewDetails}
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
      </main>

    </div>
  );
}

export default HomePage;



























// import { useState } from "react";
// import Header from "../components/Header";
// import Footer from "../components/Footer";
// import SearchBar from "../components/SearchBar";
// import CategoryFilter from "../components/CategoryFilter";
// import carParks from "../data/carParks";
// import CarParkCard from "../components/CarParkCard";
// import "../components/Home.css";

// function Home() {
//     // Store the current search text and selected category.
//     const [searchQuery, setSearchQuery] = useState("");
//     const [selectedCategory, setSelectedCategory] = useState("Nearby");

//     // Update the search text when the SearchBar input changes.
//     function handleSearchChange(value) {
//         setSearchQuery(value);
//     }

//     // Update the active category when a category button is selected.
//     function handleCategorySelect(category) {
//         setSelectedCategory(category);
//     }

//     // The filter button currently reports which category is selected.
//     function handleFilterClick() {
//         alert(`Filter applied for: ${selectedCategory}`);
//     }

//     // Search both the car park name and address, then apply the selected category.
//     const normalizedSearch = searchQuery.trim().toLowerCase();
//     const filteredCarParks = carParks.filter((carPark) => {
//         const matchesSearch = `${carPark.name} ${carPark.location}`
//             .toLowerCase()
//             .includes(normalizedSearch);
//         const matchesCategory =
//             selectedCategory === "Nearby" ||
//             (selectedCategory === "Free" && carPark.hourlyRate === 0) ||
//             (selectedCategory === "Far" && carPark.category === "Far");

//         return matchesSearch && matchesCategory;
//     });

//     return (
//         <div className="home-container">
//             {/* Shared profile, location, and notification header. */}
//             <Header />

//             <main>
//                 {/* Greeting */}
//                 <section>
//                     <h1>Hi there,   let's find a spot for you</h1>
//                 </section>

//                 {/* SearchBar sends input and filter-button events back to this page. */}
//                 <SearchBar
//                     search={searchQuery}
//                     setSearch={handleSearchChange}
//                     onFilterClick={handleFilterClick}
//                 />

//                 <CategoryFilter
//                     activeFilter={selectedCategory}
//                     setActiveFilter={handleCategorySelect}
//                 />
      
//                 {/* car park card */}
//                 <section className="carpark-selection">
//                     <h2>Car Parks</h2>

//                     <div className="carpark-list">
//                         {filteredCarParks.map((carPark) => (
//                             <CarParkCard
//                                 key={carPark.carParkId}
//                                 carPark={carPark}
//                             />
//                         ))}
//                     </div>
//                 </section>


                
//             </main>

//             {/* Shared links to the app's main pages. */}
//             <Footer />
//         </div>
//     );
// }

// export default Home;