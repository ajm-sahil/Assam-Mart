import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search Assam tea, Muga silk, Gamosa, bamboo crafts...',
}) {
  return (
    <div className="catalog-search-bar" role="search">
      <Search size={18} className="catalog-search-icon" aria-hidden="true" />
      <label htmlFor="catalog-search-input" className="sr-only">
        Search products
      </label>
      <input
        id="catalog-search-input"
        type="search"
        className="catalog-search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          className="catalog-search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search query"
        >
          <X size={16} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
