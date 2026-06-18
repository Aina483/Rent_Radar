import { useFilterStore } from '../store/filterStore';
import { useLocality, useListings } from '../hooks/useListings';

function RadarChart({ locality }) {
  const metrics = [
    { label: 'Safety', value: locality.safety },
    { label: 'Food', value: locality.food },
    { label: 'Connect', value: locality.connectivity },
    { label: 'Metro', value: Math.max(0, 100 - locality.metro * 60) },
  ];

  return (
    <div className="radar-wrap">
      {metrics.map(m => (
        <div key={m.label} className="radar-row">
          <span className="radar-label">{m.label}</span>
          <div className="radar-bar-track">
            <div className="radar-bar-fill" style={{ width: `${m.value}%` }} />
          </div>
          <span className="radar-value">{m.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function NeighbourhoodGuide({ localityId }) {
  const { navigate } = useFilterStore();
  const { data: locality, isLoading } = useLocality(localityId);
  const defaultFilters = { type: [], priceMin: 0, priceMax: 50000, furnishing: [], amenities: [], locality: [localityId], availableOnly: false };
  const { data: localListings = [] } = useListings(defaultFilters, 'relevance');

  if (isLoading) return (
    <div className="detail-loading">
      <div className="skeleton skeleton-hero" />
      <div className="skeleton skeleton-text" />
    </div>
  );
  if (!locality) return <div className="empty-state">Neighbourhood not found.</div>;

  const score = locality.score;
  const grade = score >= 90 ? 'Excellent' : score >= 80 ? 'Very Good' : score >= 70 ? 'Good' : 'Average';
  const gradeColor = score >= 90 ? '#16a34a' : score >= 80 ? '#2563eb' : score >= 70 ? '#d97706' : '#dc2626';

  return (
    <div className="neighbourhood-page">
      <button className="back-btn" onClick={() => navigate('home')}>← Back</button>

      {/* Static content (SSG in real Next.js) */}
      <div className="nhood-hero">
        <div className="nhood-hero-text">
          <div className="nhood-badge">Neighbourhood guide</div>
          <h1 className="nhood-title">{locality.name}</h1>
          <p className="nhood-city">{locality.city}, Haryana</p>
        </div>
        <div className="nhood-score-ring" style={{ borderColor: gradeColor }}>
          <div className="nhood-score-val" style={{ color: gradeColor }}>{score}</div>
          <div className="nhood-score-grade" style={{ color: gradeColor }}>{grade}</div>
        </div>
      </div>

      <div className="nhood-grid">
        {/* Scores */}
        <section className="nhood-card">
          <h2 className="section-heading">Liveability scores</h2>
          <RadarChart locality={locality} />
        </section>

        {/* Quick facts */}
        <section className="nhood-card">
          <h2 className="section-heading">Quick facts</h2>
          <div className="facts-list">
            <div className="fact-row">
              <span className="fact-icon">🚇</span>
              <span>Nearest metro: {locality.metro}km away</span>
            </div>
            <div className="fact-row">
              <span className="fact-icon">🏠</span>
              <span>{localListings.length} active listings</span>
            </div>
            <div className="fact-row">
              <span className="fact-icon">🛡️</span>
              <span>Safety score: {locality.safety}/100</span>
            </div>
            <div className="fact-row">
              <span className="fact-icon">🍜</span>
              <span>Food & dining score: {locality.food}/100</span>
            </div>
            <div className="fact-row">
              <span className="fact-icon">📶</span>
              <span>Connectivity score: {locality.connectivity}/100</span>
            </div>
          </div>
        </section>
      </div>

      {/* Listings in this locality */}
      {localListings.length > 0 && (
        <section className="nhood-listings">
          <h2 className="section-heading">Properties in {locality.name}</h2>
          <div className="nhood-listing-grid">
            {localListings.slice(0, 6).map(l => (
              <button key={l.id} className="nhood-listing-item"
                onClick={() => navigate('listing', { activeListingId: l.id })}>
                <img src={l.images[0]} alt={l.title} loading="lazy" className="nhood-item-img" />
                <div className="nhood-item-info">
                  <div className="nhood-item-rent">₹{l.rent.toLocaleString()}/mo</div>
                  <div className="nhood-item-title">{l.type} · {l.furnishing}</div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
