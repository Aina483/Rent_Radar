import { useState } from 'react';
import { useFilterStore } from '../store/filterStore';
import { useListing } from '../hooks/useListings';

export default function ListingDetail({ listingId }) {
  const { navigate, savedIds, toggleSave, compareIds, toggleCompare } = useFilterStore();
  const { data: listing, isLoading } = useListing(listingId);
  const [activeImg, setActiveImg] = useState(0);

  if (isLoading) return (
    <div className="detail-loading">
      <div className="skeleton skeleton-hero" />
      <div className="skeleton skeleton-text" />
      <div className="skeleton skeleton-text short" />
    </div>
  );
  if (!listing) return <div className="empty-state">Listing not found.</div>;

  const isSaved = savedIds.has(listing.id);
  const isCompared = compareIds.includes(listing.id);

  return (
    <div className="detail-page">
      <button className="back-btn" onClick={() => navigate('home')} aria-label="Back to listings">
        ← Back to listings
      </button>

      <div className="detail-grid">
        {/* Left: images + info */}
        <div className="detail-main">
          {/* Gallery */}
          <div className="gallery">
            <img src={listing.images[activeImg]} alt={listing.title}
              className="gallery-hero" loading="lazy" />
            <div className="gallery-thumbs">
              {listing.images.map((img, i) => (
                <img key={i} src={img} alt={`View ${i + 1}`}
                  className={`gallery-thumb ${activeImg === i ? 'thumb-active' : ''}`}
                  loading="lazy"
                  onClick={() => setActiveImg(i)} />
              ))}
            </div>
          </div>

          {/* Title */}
          <div className="detail-header">
            <div>
              <h1 className="detail-title">{listing.title}</h1>
              <p className="detail-locality">📍 {listing.localityName}, Gurgaon</p>
            </div>
            <div className="detail-actions">
              <button className={`action-btn ${isSaved ? 'saved' : ''}`}
                onClick={() => toggleSave(listing.id)}
                aria-label={isSaved ? 'Remove from saved' : 'Save listing'}>
                {isSaved ? '♥ Saved' : '♡ Save'}
              </button>
              <button className={`action-btn ${isCompared ? 'compare-active' : ''}`}
                onClick={() => toggleCompare(listing.id)}>
                {isCompared ? '✓ Comparing' : '+ Compare'}
              </button>
            </div>
          </div>

          {/* Key stats */}
          <div className="detail-stats">
            <div className="stat-card">
              <div className="stat-value">₹{listing.rent.toLocaleString()}</div>
              <div className="stat-label">Monthly rent</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">₹{listing.deposit.toLocaleString()}</div>
              <div className="stat-label">Deposit</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{listing.area} <span style={{fontSize:'14px'}}>sq ft</span></div>
              <div className="stat-label">Carpet area</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">Floor {listing.floor}</div>
              <div className="stat-label">of {listing.totalFloors}</div>
            </div>
          </div>

          {/* Details */}
          <section className="detail-section">
            <h2 className="section-heading">Property details</h2>
            <div className="detail-row"><span>Type</span><span>{listing.type}</span></div>
            <div className="detail-row"><span>Furnishing</span><span>{listing.furnishing}</span></div>
            <div className="detail-row"><span>Status</span>
              <span className={listing.available ? 'text-green' : 'text-red'}>
                {listing.available ? '✅ Available now' : '🔴 Currently occupied'}
              </span>
            </div>
            <div className="detail-row"><span>Rating</span><span>⭐ {listing.rating}/5</span></div>
            <div className="detail-row"><span>Posted</span><span>{listing.postedDays} days ago</span></div>
          </section>

          {/* Amenities */}
          <section className="detail-section">
            <h2 className="section-heading">Amenities</h2>
            <div className="amenities-grid">
              {listing.amenities.map(a => (
                <span key={a} className="amenity-pill">{a}</span>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Contact card */}
        <aside className="detail-sidebar">
          <div className="contact-card">
            <h3 className="contact-title">Contact owner</h3>
            <div className="contact-info">
              <div className="contact-row">👤 Verified owner</div>
              <div className="contact-row">🕐 Usually replies within 2 hrs</div>
            </div>
            <button className="contact-btn" aria-label="Call owner">📞 Show number</button>
            <button className="contact-btn outline" aria-label="Chat with owner">💬 Chat</button>
            <div className="contact-notice">RentRadar verifies all listings before publishing</div>
          </div>

          <div className="locality-card">
            <h3 className="contact-title">About {listing.localityName}</h3>
            <button className="locality-link" onClick={() => navigate('neighbourhood', { activeLocalityId: listing.locality })}>
              View neighbourhood guide →
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
