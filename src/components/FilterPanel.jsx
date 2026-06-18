import { useFilterStore } from '../store/filterStore';

const TYPES = ['1BHK', '2BHK', 'Studio', 'PG'];
const FURNISHING = ['Fully Furnished', 'Semi-Furnished', 'Unfurnished'];
const AMENITIES = ['AC', 'WiFi', 'Parking', 'Gym', 'Security', 'Power Backup', 'Laundry', 'Balcony'];

export default function FilterPanel({ localities = [] }) {
  const { filters, sort, setFilter, toggleArrayFilter, setSort, resetFilters } = useFilterStore();
  const hasActive = filters.type.length || filters.furnishing.length || filters.amenities.length ||
    filters.locality.length || filters.availableOnly || filters.priceMin > 0 || filters.priceMax < 50000;

  return (
    <aside className="filter-panel">
      <div className="filter-header">
        <span className="filter-title">Filters</span>
        {hasActive && <button className="reset-btn" onClick={resetFilters}>Reset all</button>}
      </div>

      {/* Sort */}
      <div className="filter-section">
        <div className="filter-label">Sort by</div>
        <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
          <option value="relevance">Relevance</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="newest">Newest first</option>
          <option value="area">Largest area</option>
        </select>
      </div>

      {/* Price */}
      <div className="filter-section">
        <div className="filter-label">Monthly rent</div>
        <div className="price-range">
          <span>₹{filters.priceMin.toLocaleString()}</span>
          <span>₹{filters.priceMax.toLocaleString()}</span>
        </div>
        <input type="range" min={0} max={50000} step={1000}
          value={filters.priceMin}
          onChange={e => setFilter('priceMin', +e.target.value)}
          className="range-slider" />
        <input type="range" min={0} max={50000} step={1000}
          value={filters.priceMax}
          onChange={e => setFilter('priceMax', +e.target.value)}
          className="range-slider" />
      </div>

      {/* Type */}
      <div className="filter-section">
        <div className="filter-label">Property type</div>
        <div className="chip-group">
          {TYPES.map(t => (
            <button key={t}
              className={`chip ${filters.type.includes(t) ? 'chip-active' : ''}`}
              onClick={() => toggleArrayFilter('type', t)}>{t}</button>
          ))}
        </div>
      </div>

      {/* Furnishing */}
      <div className="filter-section">
        <div className="filter-label">Furnishing</div>
        <div className="chip-group">
          {FURNISHING.map(f => (
            <button key={f}
              className={`chip ${filters.furnishing.includes(f) ? 'chip-active' : ''}`}
              onClick={() => toggleArrayFilter('furnishing', f)}>{f}</button>
          ))}
        </div>
      </div>

      {/* Locality */}
      {localities.length > 0 && (
        <div className="filter-section">
          <div className="filter-label">Locality</div>
          <div className="chip-group">
            {localities.map(loc => (
              <button key={loc.id}
                className={`chip ${filters.locality.includes(loc.id) ? 'chip-active' : ''}`}
                onClick={() => toggleArrayFilter('locality', loc.id)}>{loc.name}</button>
            ))}
          </div>
        </div>
      )}

      {/* Amenities */}
      <div className="filter-section">
        <div className="filter-label">Amenities</div>
        <div className="chip-group">
          {AMENITIES.map(a => (
            <button key={a}
              className={`chip chip-sm ${filters.amenities.includes(a) ? 'chip-active' : ''}`}
              onClick={() => toggleArrayFilter('amenities', a)}>{a}</button>
          ))}
        </div>
      </div>

      {/* Available only */}
      <div className="filter-section">
        <label className="toggle-row">
          <input type="checkbox"
            checked={filters.availableOnly}
            onChange={e => setFilter('availableOnly', e.target.checked)} />
          <span className="toggle-label">Show available only</span>
        </label>
      </div>
    </aside>
  );
}
