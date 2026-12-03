import { useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";

function Home() {
    // store user's search query in state
    const [search, setSearch] = useState("");

    // Handle filter button click
    function handleFilterClick() {
        // handle filter button click
        console.log("Filter button clicked");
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
        <section> Category Filters</section>

        {/* Parking*/}
        <section> Parking Nearby</section>

        {/* Bottom Navigation */}
        <nav>Bottom Navigation</nav>

        </div>
    );
}
    
export default Home;
