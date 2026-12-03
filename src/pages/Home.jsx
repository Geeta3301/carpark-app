import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import carParks from "../data/carParks";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("Nearby");

    function handleSearchChange(value) {
        setSearchQuery(value);
    }

    function handleCategorySelect(category) {
        setSelectedCategory(category);
    }

    function handleFilterClick() {
        alert(`Filter applied for: ${selectedCategory}`);
    }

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

    const totalAvailableSlots = filteredCarParks.reduce(
        (total, carPark) => total + carPark.availableSlots,
        0
    );

    return (
        <div className="home-container">
            <Header />

            <main>
                <section>
                    <h1>Hi there, let&apos;s find a spot for you</h1>
                    <p>
                        Total Available Spots: <strong>{totalAvailableSlots}</strong>
                    </p>
                </section>

                <SearchBar
                    search={searchQuery}
                    setSearch={handleSearchChange}
                    onFilterClick={handleFilterClick}
                />

                <CategoryFilter
                    activeFilter={selectedCategory}
                    setActiveFilter={handleCategorySelect}
                />

                <section>
                    <h2>Parking Nearby</h2>
                    {filteredCarParks.length > 0 ? (
                        filteredCarParks.map((carPark) => (
                            <article key={carPark.carParkId}>
                                <h3>{carPark.name}</h3>
                                <p>{carPark.location}</p>
                                <p>
                                    Available: {carPark.availableSlots} / {carPark.totalSlots}
                                </p>
                                <p>${carPark.hourlyRate.toFixed(2)} / hr</p>
                            </article>
                        ))
                    ) : (
                        <p>No car parks match your search or selected category.</p>
                    )}
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Home;