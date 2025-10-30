import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import "./Search-field.css"


interface SearchFieldProps {
  onSearch: (query: string) => void;
}

export default function SearchField({ onSearch }: SearchFieldProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value); // يتم إرسال النص مباشرة للفلترة
  };

  return (
    <section className="search-section">
      <div className="search-container">
        <FontAwesomeIcon icon={faMagnifyingGlass} className="search-icon" />
        <input
          type="search"
          id="meal-search"
          className="search-input"
          placeholder="ابحث عن وجبتك المفضلة 🍔"
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>
    </section>
  );
}