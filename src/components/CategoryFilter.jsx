import "./CategoryFilter.css";

function CategoryFilter({ activeFilter, setActiveFilter}) {
    const categories = [
        "Nearby",
        "Free",
        "Far"
    ];
    
    {/* activeFilter stores current selected category */}
    {/* setActiveFilter changes the selected category */}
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