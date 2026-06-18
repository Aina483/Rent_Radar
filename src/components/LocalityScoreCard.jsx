import { useFilterStore } from '../store/filterStore';

function ScoreBar({ value, color }) {
  return (
    <div className="score-bar-track" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <div className="score-bar-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  );
}

export default function LocalityScoreCard({ locality, listingCount = 0 }) {
  const { navigate } = useFilterStore();
  const score = locality.score;
  const scoreColor = score >= 90 ? '#16a34a' : score >= 75 ? '#d97706' : '#dc2626';

  return (
    <article
      className="score-card"
      onClick={() => navigate('neighbourhood', { activeLocalityId: locality.id })}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate('neighbourhood', { activeLocalityId: locality.id })}
      aria-label={`View ${locality.name} neighbourhood guide`}
    >
      <div className="score-card-header">
        <div>
          <h3 className="score-card-name">{locality.name}</h3>
          <span className="score-card-city">{locality.city}</span>
        </div>
        <div className="score-badge" style={{ background: `${scoreColor}18`, color: scoreColor }}>
          {score}
        </div>
      </div>

      <div className="score-metrics">
        <div className="score-row">
          <span className="score-label">Safety</span>
          <ScoreBar value={locality.safety} color="#16a34a" />
          <span className="score-val">{locality.safety}</span>
        </div>
        <div className="score-row">
          <span className="score-label">Food</span>
          <ScoreBar value={locality.food} color="#d97706" />
          <span className="score-val">{locality.food}</span>
        </div>
        <div className="score-row">
          <span className="score-label">Connect</span>
          <ScoreBar value={locality.connectivity} color="#2563eb" />
          <span className="score-val">{locality.connectivity}</span>
        </div>
      </div>

      <div className="score-card-footer">
        <span className="metro-dist">🚇 {locality.metro}km to metro</span>
        <span className="listing-count">{listingCount} listings</span>
      </div>
    </article>
  );
}
