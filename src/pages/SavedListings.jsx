import { useFilterStore } from '../store/filterStore';
import { listings } from '../data/listings';
import ListingCard from '../components/ListingCard';

export default function SavedListings() {
  const { savedIds, navigate } = useFilterStore();
  const saved = listings.filter(l => savedIds.has(l.id));

  return (
    <div className="saved-page">
      <div className="saved-header">
        <button className="back-btn" onClick={() => navigate('home')}>← Back</button>
        <h1 className="saved-title">Saved listings</h1>
        <span className="saved-count">{saved.length} {saved.length === 1 ? 'property' : 'properties'}</span>
      </div>

      {saved.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">♡</div>
          <div className="empty-heading">No saved listings yet</div>
          <p className="empty-text">Tap the heart icon on any listing to save it here.</p>
          <button className="empty-cta" onClick={() => navigate('home')}>Browse listings</button>
        </div>
      ) : (
        <div className="listings-grid">
          {saved.map(l => <ListingCard key={l.id} listing={l} />)}
        </div>
      )}
    </div>
  );
}
