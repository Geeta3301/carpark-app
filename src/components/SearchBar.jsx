
import { Search, SlidersHorizontalIcon } from "lucide-react";
import "./SearchBar.css";

function SearchBar({search, setSearch, onFilterClick}) {
    return (
        <div className="search-bar">
            {/* Search Input */}
            {/* search stores the current search query and setSearch updates it*/}
            <div className="search-input">
                <Search size={20} className="search-icon"/>
                <input
                    type="text"
                    placeholder="Search..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Filter Button */}
            {/*  onFilterClick handles clicking the filter button */}
            <button className="filter-button" onClick={onFilterClick}>
                <SlidersHorizontalIcon size={20} />
            </button>
        </div>
    );
}

export default SearchBar;