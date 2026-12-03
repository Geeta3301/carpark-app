import { useState } from "react";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import Footer from "../components/Footer";

function Home() {
    // store user's search query in state
    const [search, setSearch] = useState("");

    // Handle filter button click
    const [activeFilter, setActiveFilter] = useState("Nearby");

    function handleFilterClick() {
        alert("Filter button clicked!");
    }

    return (
        <div className="home-container">

        {/* Header */}
        <Header />

        {/* section 1 */}
        <section>
            <h1>Hi there, let's find a spot for you</h1>
        </section>

        {/* Search Bar */}
        <SearchBar 
            search={search} 
            setSearch={setSearch} 
            onFilterClick={handleFilterClick} 
        />

        {/* Category Filters */}
        <CategoryFilter
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
        />

        {/* Parking*/}
        <section> Parking Nearby</section>

        {/* Bottom Navigation */}
        <Footer />

        </div>
    );
}
    
export default Home;
