import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import SearchBar from '../components/SearchBar.jsx';
import FilterSidebar, { PRICE_RANGES } from '../components/FilterSidebar.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { CATEGORIES } from '../data/categories.js';
import { PRODUCTS } from '../data/products.js';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync state when URL query params change (e.g., from Navbar search or CategoryCard links)
  useEffect(() => {
    const paramCategory = searchParams.get('category') || 'all';
    const paramSearch = searchParams.get('search') || '';
    setSelectedCategory(paramCategory);
    setSearchQuery(paramSearch);
  }, [searchParams]);

  const categoryCounts = useMemo(() => {
    return PRODUCTS.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});
  }, []);

  const syncUrlParams = (nextCategory, nextSearch) => {
    const params = {};
    if (nextCategory && nextCategory !== 'all') {
      params.category = nextCategory;
    }
    if (nextSearch && nextSearch.trim()) {
      params.search = nextSearch.trim();
    }
    setSearchParams(params, { replace: true });
  };

  const handleCategoryChange = (categorySlug) => {
    setSelectedCategory(categorySlug);
    syncUrlParams(categorySlug, searchQuery);
    setMobileFiltersOpen(false);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    syncUrlParams(selectedCategory, value);
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedPriceRange('all');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    selectedPriceRange !== 'all' ||
    sortBy !== 'featured';

  const filteredAndSortedProducts = useMemo(() => {
    const activeRange =
      PRICE_RANGES.find((range) => range.id === selectedPriceRange) || PRICE_RANGES[0];
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const matchesSearch =
        !normalizedQuery ||
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.category.toLowerCase().includes(normalizedQuery) ||
        product.shortDescription.toLowerCase().includes(normalizedQuery) ||
        product.origin.toLowerCase().includes(normalizedQuery) ||
        (product.variants &&
          product.variants.some((v) => v.toLowerCase().includes(normalizedQuery)));

      const matchesPrice =
        product.price >= activeRange.min && product.price <= activeRange.max;

      return matchesCategory && matchesSearch && matchesPrice;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'alpha-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'alpha-desc':
        sorted.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }

    return sorted;
  }, [selectedCategory, searchQuery, selectedPriceRange, sortBy]);

  return (
    <div className="products-page">
      <section className="page-banner">
        <div className="container">
          <span className="section-kicker">Assam Mart Catalog</span>
          <h1>
            {selectedCategory === 'all'
              ? 'All Assamese Heritage Products'
              : selectedCategory}
          </h1>
          <p className="page-banner-subtitle">
            Explore estate teas, Sualkuchi silks, handwoven textiles, bamboo crafts,
            and regional delicacies crafted across Assam.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container catalog-layout">
          <FilterSidebar
            categories={CATEGORIES}
            categoryCounts={categoryCounts}
            totalCount={PRODUCTS.length}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
            selectedPriceRange={selectedPriceRange}
            onSelectPriceRange={setSelectedPriceRange}
            hasActiveFilters={hasActiveFilters}
            onClearFilters={handleClearFilters}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />

          <div className="catalog-main">
            {/* Search & Sort Toolbar */}
            <div className="catalog-toolbar">
              <SearchBar value={searchQuery} onChange={handleSearchChange} />

              <div className="catalog-controls-row">
                <button
                  type="button"
                  className="btn btn-secondary mobile-filter-trigger"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                  Filters
                </button>

                <div className="sort-control">
                  <label htmlFor="catalog-sort-select" className="sort-label">
                    Sort by
                  </label>
                  <select
                    id="catalog-sort-select"
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="alpha-asc">Name: A to Z</option>
                    <option value="alpha-desc">Name: Z to A</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Results Meta Line */}
            <div className="catalog-results-meta">
              <p className="results-count tabular-nums">
                Showing {filteredAndSortedProducts.length} of {PRODUCTS.length} products
                {selectedCategory !== 'all' && (
                  <>
                    {' '}
                    · <span>{selectedCategory}</span>
                  </>
                )}
                {searchQuery.trim() && (
                  <>
                    {' '}
                    · <span>Search: &ldquo;{searchQuery.trim()}&rdquo;</span>
                  </>
                )}
              </p>

              {hasActiveFilters && (
                <button
                  type="button"
                  className="filter-clear-link"
                  onClick={handleClearFilters}
                >
                  Clear all filters
                </button>
              )}
            </div>

            <ProductGrid
              products={filteredAndSortedProducts}
              onResetFilters={handleClearFilters}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
