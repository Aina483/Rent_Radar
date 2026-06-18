import { Suspense } from 'react';
import { useFilterStore } from './store/filterStore';
import { useListings, useLocalities } from './hooks/useListings';
import FilterPanel from './components/FilterPanel';
import ListingCard from './components/ListingCard';
import LocalityScoreCard from './components/LocalityScoreCard';
import MapView from './components/MapView';
import CompareDrawer from './components/CompareDrawer';
import ListingDetail from './pages/ListingDetail';
import NeighbourhoodGuide from './pages/NeighbourhoodGuide';
import SavedListings from './pages/SavedListings';

function Skeleton() {
  return (
    <div className="listings-grid">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="listing-card">
          <div className="skeleton skeleton-card-img" />
          <div className="card-body">
            <div className="skeleton skeleton-text short" />
            <div className="skeleton skeleton-text" />
            <div className="skeleton skeleton-text short" />
          </div>
        </div>
      ))}
    </div>
  );
}

function HomePage() {
  const { filters, sort, activeView, setView, savedIds, navigate } = useFilterStore();
  const { data: listings = [], isLoading, isFetching } = useListings(filters, sort);
  const { data: localities = [] } = useLocalities();

  const localityListingCounts = localities.reduce((acc, loc) => {
    acc[loc.id] = listings.filter(l => l.locality === loc.id).length;
    return acc;
  }, {});

  return (
    <div className="home-page">
      {/* Sidebar */}
      <FilterPanel localities={localities} />

      {/* Main content */}
      <main className="main-content" id="main-content">
        {/* Toolbar */}
        <div className="toolbar">
          <div className="toolbar-left">
            <span className="results-count">
              {isFetching ? '...' : `${listings.length} properties`}
            </span>
          </div>
          <div className="toolbar-right">
            <div className="view-toggle" role="group" aria-label="View mode">
              <button
                className={`view-btn ${activeView === 'list' ? 'view-active' : ''}`}
                onClick={() => setView('list')}
                aria-pressed={activeView === 'list'}
              >≡ List</button>
              <button
                className={`view-btn ${activeView === 'map' ? 'view-active' : ''}`}
                onClick={() => setView('map')}
                aria-pressed={activeView === 'map'}
              >⊙ Map</button>
            </div>
          </div>
        </div>

        {/* Neighbourhood score cards (SSG pages) */}
        {localities.length > 0 && (
          <section className="localities-section" aria-label="Neighbourhood guides">
            <h2 className="section-heading">Neighbourhood guides</h2>
            <div className="localities-scroll">
              {localities.map(loc => (
                <LocalityScoreCard key={loc.id} locality={loc}
                  listingCount={localityListingCounts[loc.id] || 0} />
              ))}
            </div>
          </section>
        )}

        {/* Listings */}
        <section aria-label="Property listings">
          {isLoading ? (
            <Skeleton />
          ) : activeView === 'map' ? (
            <MapView listings={listings} />
          ) : listings.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔍</div>
              <div className="empty-heading">No listings match your filters</div>
              <p className="empty-text">Try adjusting your filters to see more results.</p>
            </div>
          ) : (
            <div className="listings-grid">
              {listings.map(l => <ListingCard key={l.id} listing={l} />)}
            </div>
          )}
        </section>
      </main>

      {/* Compare drawer */}
      <CompareDrawer />
    </div>
  );
}

export default function App() {
  const { activePage, activeListingId, activeLocalityId, savedIds, navigate } = useFilterStore();

  return (
    <div className="app">
      {/* Nav */}
      <header className="nav" role="banner">
        <button className="nav-logo" onClick={() => navigate('home')} aria-label="RentRadar home">
          <span className="logo-icon">📡</span>
          <span className="logo-text">RentRadar</span>
        </button>
        <nav className="nav-links" aria-label="Main navigation">
          <button
            className={`nav-link ${activePage === 'home' ? 'nav-active' : ''}`}
            onClick={() => navigate('home')}
          >Browse</button>
          <button
            className={`nav-link ${activePage === 'saved' ? 'nav-active' : ''}`}
            onClick={() => navigate('saved')}
          >
            Saved {savedIds.size > 0 && <span className="nav-badge">{savedIds.size}</span>}
          </button>
        </nav>
      </header>

      {/* Page routing */}
      <div className="page-container">
        {activePage === 'home' && <HomePage />}
        {activePage === 'listing' && <ListingDetail listingId={activeListingId} />}
        {activePage === 'neighbourhood' && <NeighbourhoodGuide localityId={activeLocalityId} />}
        {activePage === 'saved' && <SavedListings />}
      </div>
    </div>
  );
}
