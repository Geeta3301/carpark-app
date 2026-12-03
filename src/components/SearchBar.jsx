
import { Search, SlidersHorizontalIcon } from "lucide-react";
import "./SearchBar.css";

function SearchBar({search, setSearch, onFilterClick}) {
    return (
        <div className="search-bar">
            {/* The controlled input displays and updates the search query. */}
            <div className="search-input">
                <Search size={20} className="search-icon"/>
                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Let the parent page decide what happens when filters are requested. */}
            <button className="filter-button" onClick={onFilterClick}>
                <SlidersHorizontalIcon size={20} />
            </button>
        </div>
    );
}

export default SearchBar;