import ProductCard from './ProductCard.jsx';

export default function ProductGrid({
  products,
  emptyTitle = 'No products match your selection',
  emptyDescription = 'Try clearing active filters or searching for another Assamese craft.',
  onResetFilters,
}) {
  if (!products || products.length === 0) {
    return (
      <div className="empty-state-card" role="status">
        <h3>{emptyTitle}</h3>
        <p>{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={onResetFilters}
          >
            Clear Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
