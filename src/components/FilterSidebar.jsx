import { X } from 'lucide-react';

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-500', label: 'Under ₹500', min: 0, max: 499 },
  { id: '500-1500', label: '₹500 – ₹1,500', min: 500, max: 1500 },
  { id: '1500-3500', label: '₹1,500 – ₹3,500', min: 1501, max: 3500 },
  { id: 'above-3500', label: 'Above ₹3,500', min: 3501, max: Infinity },
];

export default function FilterSidebar({
  categories,
  categoryCounts,
  totalCount,
  selectedCategory,
  onSelectCategory,
  selectedPriceRange,
  onSelectPriceRange,
  hasActiveFilters,
  onClearFilters,
  mobileOpen,
  onCloseMobile,
}) {
  return (
    <>
      {mobileOpen && (
        <div
          className="filter-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`filter-sidebar ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Product filters"
      >
        <div className="filter-sidebar-header">
          <h2>Filters</h2>
          <div className="filter-header-actions">
            {hasActiveFilters && (
              <button
                type="button"
                className="filter-clear-link"
                onClick={onClearFilters}
              >
                Clear all
              </button>
            )}
            <button
              type="button"
              className="filter-mobile-close"
              onClick={onCloseMobile}
              aria-label="Close filters drawer"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="filter-group">
          <h3 className="filter-group-title">Category</h3>
          <ul className="filter-options-list">
            <li>
              <button
                type="button"
                className={`filter-option-btn ${
                  selectedCategory === 'all' ? 'is-active' : ''
                }`}
                onClick={() => onSelectCategory('all')}
              >
                <span>All Products</span>
                <span className="filter-option-count tabular-nums">{totalCount}</span>
              </button>
            </li>
            {categories.map((cat) => {
              const count = categoryCounts[cat.slug] || 0;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    className={`filter-option-btn ${
                      selectedCategory === cat.slug ? 'is-active' : ''
                    }`}
                    onClick={() => onSelectCategory(cat.slug)}
                  >
                    <span>{cat.name}</span>
                    <span className="filter-option-count tabular-nums">{count}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Price Range Filter */}
        <div className="filter-group">
          <h3 className="filter-group-title">Price Range (INR)</h3>
          <div className="filter-radio-list" role="radiogroup" aria-label="Filter by price range">
            {PRICE_RANGES.map((range) => (
              <label
                key={range.id}
                className={`filter-radio-label ${
                  selectedPriceRange === range.id ? 'is-active' : ''
                }`}
              >
                <input
                  type="radio"
                  name="priceRange"
                  value={range.id}
                  checked={selectedPriceRange === range.id}
                  onChange={() => onSelectPriceRange(range.id)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="filter-sidebar-footer">
          <button
            type="button"
            className="btn btn-secondary filter-reset-full"
            onClick={onClearFilters}
            disabled={!hasActiveFilters}
          >
            Clear Filters
          </button>
        </div>
      </aside>
    </>
  );
}
