import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import carParks from "../data/carParks";
import CarParkCard from "../components/CarParkCard";

function Home() {
    // Store the current search text and selected category.
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Nearby");

    // Update the search text when the SearchBar input changes.
    function handleSearchChange(value) {
        setSearchQuery(value);
    }

    // Update the active category when a category button is selected.
    function handleCategorySelect(category) {
        setSelectedCategory(category);
    }

    // The filter button currently reports which category is selected.
    function handleFilterClick() {
        alert(`Filter applied for: ${selectedCategory}`);
    }

    // Search both the car park name and address, then apply the selected category.
    const normalizedSearch = searchQuery.trim().toLowerCase();
    const filteredCarParks = carParks.filter((carPark) => {
        const matchesSearch = `${carPark.name} ${carPark.location}`
            .toLowerCase()
            .includes(normalizedSearch);
        const matchesCategory =
            selectedCategory === "Nearby" ||
            (selectedCategory === "Free" && carPark.hourlyRate === 0) ||
            (selectedCategory === "Far" && carPark.category === "Far");

        return matchesSearch && matchesCategory;
    });

    // Sum available slots only for the car parks that remain after filtering.
    const totalAvailableSlots = filteredCarParks.reduce(
        (total, carPark) => total + carPark.availableSlots,
        0
    );

    return (
        <div className="home-container">
            {/* Shared profile, location, and notification header. */}
            <Header />

            <main>
                {/* Greeting and availability summary for the current results. */}
                <section>
                    <h1>Hi there,   let's find a spot for you</h1>
                    <p>
                        Total Available Spots: <strong>{totalAvailableSlots}</strong>
                    </p>
                </section>

                {/* SearchBar sends input and filter-button events back to this page. */}
                <SearchBar
                    search={searchQuery}
                    setSearch={handleSearchChange}
                    onFilterClick={handleFilterClick}
                />

                <CategoryFilter
                    activeFilter={selectedCategory}
                    setActiveFilter={handleCategorySelect}
                />
      
                {/* car park card */}
                <section className="carpark-selection">
                    <h2>Car Parks</h2>

                    <div className="carpark-list">
                        {carParks.map((carPark) => (
                            <CarParkCard
                                key={carPark.carParkId}
                                carPark={carPark}
                            />
                        ))}
                    </div>
                </section>


                
            </main>

            {/* Shared links to the app's main pages. */}
            <Footer />
        </div>
    );
}

export default Home;