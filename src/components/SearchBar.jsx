// import { Search, SlidersHorizontalIcon } from "lucide-react";
import React, { useState } from "react";
import "./SearchBar.css";

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [area, setArea] = useState("All Areas");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    onSearch({
      searchTerm,
      area,
      date,
      time
    });
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <div className="search-field search-name">
        <span className="search-icon">⌕</span>
        <input
          type="text"
          placeholder="Search for car parks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="search-field">
        <span>📍</span>
        <select
          value={area}
          onChange={(e) => setArea(e.target.value)}
        >
          <option>All Areas</option>
          <option>Woodlands</option>
          <option>Sembawang</option>
          <option>Yishun</option>
        </select>
      </div>

      <div className="search-field">
        <span>▦</span>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="search-field">
        <span>◷</span>
        <select
          value={time}
          onChange={(e) => setTime(e.target.value)}
        >
          <option value="">Select Time</option>
          <option value="08:00">8:00 AM</option>
          <option value="10:00">10:00 AM</option>
          <option value="12:00">12:00 PM</option>
          <option value="14:00">2:00 PM</option>
          <option value="16:00">4:00 PM</option>
          <option value="18:00">6:00 PM</option>
        </select>
      </div>

      <button type="submit" className="search-button">
        <span></span> Search
      </button>
    </form>
  );
}

export default SearchBar;


























