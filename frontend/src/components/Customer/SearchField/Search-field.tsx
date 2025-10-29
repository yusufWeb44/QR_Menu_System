import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import './Search-field.css'

export default function SearchField() {

const [searchQuery, setSearchQuery] = useState('');

// Handle search
const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Search query:', searchQuery);
};
        return (
                <section className="search-section">
        <div className="search-container">
          <FontAwesomeIcon icon={faMagnifyingGlass} className='search-icon'/>
          <form className="search-form" role="search" onSubmit={handleSearch} >
            <input 
              type="search"
              id="meal-search"
              className="search-input"
              placeholder="ابحث عن وجبتك المفضلة"
              name="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>
      </section>
)
}