import "./CategoryFilter.css";

function CategoryFilter({ activeFilter, setActiveFilter, options }) {
    // These options control which category is highlighted and selected.
    // If the page does not pass its own options, use the original three.
    const categories = options || [
        "Nearby",
        "Free",
        "Far"
    ];
    
    // Highlight the active category and notify Home when another is selected.
    return (
        <div className="category-container">
            {categories.map((category) => (
                <button
                    key={category}
                    className={
                        activeFilter === category 
                        ? "category-btn active"
                        : "category-btn"
                    }
                    onClick={() => setActiveFilter(category)}
                    >
                    {category}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;