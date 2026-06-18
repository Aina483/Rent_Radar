import { useState } from 'react';
import { useFilterStore } from '../store/filterStore';

export default function ListingCard({ listing }) {
  const { savedIds, toggleSave, compareIds, toggleCompare, navigate } = useFilterStore();
  const [imgLoaded, setImgLoaded] = useState(false);
  const isSaved = savedIds.has(listing.id);
  const isCompared = compareIds.includes(listing.id);

  return (
    <article
      className={`listing-card ${isCompared ? 'card-compared' : ''}`}
      onClick={() => navigate('listing', { activeListingId: listing.id })}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate('listing', { activeListingId: listing.id })}
      aria-label={`View details for ${listing.title}`}
    >
      {/* Image */}
      <div className="card-img-wrap">
        {!imgLoaded && <div className="img-skeleton" aria-hidden="true" />}
        <img
          src={listing.images[0]}
          alt={listing.title}
          loading="lazy"
          className={`card-img ${imgLoaded ? 'img-visible' : 'img-hidden'}`}
          onLoad={() => setImgLoaded(true)}
        />
        <div className="card-badges">
          <span className={`badge ${listing.available ? 'badge-green' : 'badge-gray'}`}>
            {listing.available ? 'Available' : 'Occupied'}
          </span>
          <span className="badge badge-type">{listing.type}</span>
        </div>
        <button
          className={`save-btn ${isSaved ? 'saved' : ''}`}
          onClick={e => { e.stopPropagation(); toggleSave(listing.id); }}
          aria-label={isSaved ? 'Remove from saved' : 'Save listing'}
        >
          {isSaved ? '♥' : '♡'}
        </button>
      </div>

      {/* Body */}
      <div className="card-body">
        <div className="card-rent">
          <span className="rent-amount">₹{listing.rent.toLocaleString()}</span>
          <span className="rent-period">/mo</span>
        </div>
        <h3 className="card-title">{listing.title}</h3>
        <div className="card-meta">
          <span>{listing.area} sq ft</span>
          <span className="dot">·</span>
          <span>Floor {listing.floor}/{listing.totalFloors}</span>
          <span className="dot">·</span>
          <span>⭐ {listing.rating}</span>
        </div>
        <div className="card-locality">
          <span className="locality-dot" />
          {listing.localityName}
        </div>
        <div className="card-amenities">
          {listing.amenities.slice(0, 4).map(a => (
            <span key={a} className="amenity-tag">{a}</span>
          ))}
          {listing.amenities.length > 4 && (
            <span className="amenity-tag amenity-more">+{listing.amenities.length - 4}</span>
          )}
        </div>
        <div className="card-footer">
          <span className="posted-time">{listing.postedDays}d ago</span>
          <button
            className={`compare-btn ${isCompared ? 'compare-active' : ''}`}
            onClick={e => { e.stopPropagation(); toggleCompare(listing.id); }}
            aria-label={isCompared ? 'Remove from compare' : 'Add to compare'}
          >
            {isCompared ? '✓ Comparing' : '+ Compare'}
          </button>
        </div>
      </div>
    </article>
  );
}
