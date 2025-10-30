import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState, useEffect } from "react";
import "./Search-field.css";

interface SearchFieldProps {
  onSearch: (query: string) => void;
}

export default function SearchField({ onSearch }: SearchFieldProps) {
  const [searchQuery, setSearchQuery] = useState("");
  
  // 🔹 دالة لتحديث النص الفوري
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  // 🔹 تطبيق debounce: ننتظر 300ms بعد توقف المستخدم عن الكتابة
  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchQuery, onSearch]);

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
          onChange={handleChange}
        />
      </div>
    </section>
  );
}