
import { Search, SlidersHorizontalIcon } from "lucide-react";
import "./SearchBar.css";

function SearchBar({
    search,
    setSearch,
    onFilterClick,
    searchPlaceholder = "Search...",
    filterLabel = "Filter"
}) {
    return (
        <div className="search-bar">
            {/* The controlled input displays and updates the search query. */}
            <div className="search-input">
                <Search size={20} className="search-icon"/>
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {/* Let the parent page decide what happens when filters are requested. */}
            <button
                type="button"
                className="filter-button"
                aria-label={filterLabel}
                onClick={onFilterClick}
            >
                <SlidersHorizontalIcon size={20} />
            </button>
        </div>
    );
}

export default SearchBar;