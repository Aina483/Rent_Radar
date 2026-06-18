import { useFilterStore } from '../store/filterStore';
import { listings } from '../data/listings';

const ROWS = [
  { label: 'Rent', key: l => `₹${l.rent.toLocaleString()}/mo` },
  { label: 'Type', key: l => l.type },
  { label: 'Area', key: l => `${l.area} sq ft` },
  { label: 'Furnishing', key: l => l.furnishing },
  { label: 'Floor', key: l => `${l.floor} of ${l.totalFloors}` },
  { label: 'Deposit', key: l => `₹${l.deposit.toLocaleString()}` },
  { label: 'Locality', key: l => l.localityName },
  { label: 'Rating', key: l => `⭐ ${l.rating}` },
  { label: 'Status', key: l => l.available ? '✅ Available' : '🔴 Occupied' },
];

export default function CompareDrawer() {
  const { compareIds, clearCompare, navigate } = useFilterStore();
  if (compareIds.length === 0) return null;

  const items = compareIds.map(id => listings.find(l => l.id === id)).filter(Boolean);

  return (
    <div className="compare-drawer" role="complementary" aria-label="Compare listings">
      <div className="compare-drawer-header">
        <span className="compare-title">Compare {items.length}/2</span>
        <button className="compare-close" onClick={clearCompare} aria-label="Close compare drawer">✕</button>
      </div>

      {items.length < 2 && (
        <div className="compare-hint">Add one more listing to compare</div>
      )}

      {items.length === 2 && (
        <div className="compare-table-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th></th>
                {items.map(l => (
                  <th key={l.id}>
                    <div className="compare-th-content">
                      <img src={l.images[0]} alt={l.title} className="compare-thumb" loading="lazy" />
                      <button className="compare-link" onClick={() => navigate('listing', { activeListingId: l.id })}>
                        {l.title}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(row => {
                const vals = items.map(l => row.key(l));
                const differs = vals[0] !== vals[1];
                return (
                  <tr key={row.label} className={differs ? 'row-diff' : ''}>
                    <td className="compare-row-label">{row.label}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="compare-row-val">{v}</td>
                    ))}
                  </tr>
                );
              })}
              {/* Amenities comparison */}
              <tr>
                <td className="compare-row-label">Amenities</td>
                {items.map(l => (
                  <td key={l.id} className="compare-row-val">
                    <div className="compare-amenities">
                      {l.amenities.map(a => (
                        <span key={a} className="amenity-tag">{a}</span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
