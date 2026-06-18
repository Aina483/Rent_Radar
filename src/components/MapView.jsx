import { useState } from 'react';
import { useFilterStore } from '../store/filterStore';

// Gurgaon bounding box approx: lat 28.43-28.51, lng 77.01-77.12
function geoToSvg(lat, lng, w = 600, h = 400) {
  const latMin = 28.43, latMax = 28.51;
  const lngMin = 77.01, lngMax = 77.12;
  const x = ((lng - lngMin) / (lngMax - lngMin)) * w;
  const y = h - ((lat - latMin) / (latMax - latMin)) * h;
  return { x, y };
}

function clusterListings(listings, radius = 25) {
  const clusters = [];
  const used = new Set();
  listings.forEach((l, i) => {
    if (used.has(i)) return;
    const { x, y } = geoToSvg(l.lat, l.lng);
    const members = [l];
    listings.forEach((l2, j) => {
      if (i === j || used.has(j)) return;
      const { x: x2, y: y2 } = geoToSvg(l2.lat, l2.lng);
      if (Math.hypot(x - x2, y - y2) < radius) {
        members.push(l2);
        used.add(j);
      }
    });
    used.add(i);
    const avgLat = members.reduce((s, m) => s + m.lat, 0) / members.length;
    const avgLng = members.reduce((s, m) => s + m.lng, 0) / members.length;
    clusters.push({ lat: avgLat, lng: avgLng, count: members.length, listings: members });
  });
  return clusters;
}

export default function MapView({ listings = [] }) {
  const { navigate } = useFilterStore();
  const [hovered, setHovered] = useState(null);
  const W = 600, H = 400;
  const clusters = clusterListings(listings);

  return (
    <div className="map-wrap" role="region" aria-label="Gurgaon listings map">
      <svg viewBox={`0 0 ${W} ${H}`} className="map-svg" width="100%">
        {/* Map background */}
        <rect width={W} height={H} fill="#e8f0e0" rx="8" />

        {/* Road network (stylised) */}
        <g stroke="#fff" strokeWidth="3" fill="none" opacity="0.7">
          <line x1="0" y1="200" x2="600" y2="200" />
          <line x1="300" y1="0" x2="300" y2="400" />
          <line x1="0" y1="100" x2="600" y2="280" />
          <line x1="150" y1="0" x2="480" y2="400" />
        </g>

        {/* Metro line */}
        <g stroke="#6366f1" strokeWidth="3" fill="none" strokeDasharray="8 4">
          <line x1="0" y1="160" x2="600" y2="160" />
        </g>
        <text x="8" y="155" fontSize="10" fill="#6366f1" fontFamily="sans-serif">Yellow Line</text>

        {/* Locality zones */}
        {[
          { id: "golf", label: "Golf Course Rd", x: 480, y: 300, r: 45 },
          { id: "dlf4", label: "DLF Phase 4", x: 400, y: 240, r: 40 },
          { id: "sec29", label: "Sec 29", x: 230, y: 195, r: 35 },
          { id: "sush", label: "Sushant Lok", x: 340, y: 290, r: 38 },
          { id: "sec14", label: "Sec 14", x: 170, y: 220, r: 32 },
          { id: "udyog", label: "Udyog Vihar", x: 420, y: 95, r: 42 },
        ].map(zone => (
          <g key={zone.id}>
            <circle cx={zone.x} cy={zone.y} r={zone.r} fill="#4ade8030" stroke="#16a34a" strokeWidth="0.5" />
            <text x={zone.x} y={zone.y + zone.r + 12} fontSize="9" fill="#15803d"
              textAnchor="middle" fontFamily="sans-serif" fontWeight="500">{zone.label}</text>
          </g>
        ))}

        {/* Clusters */}
        {clusters.map((cluster, i) => {
          const { x, y } = geoToSvg(cluster.lat, cluster.lng, W, H);
          const r = cluster.count > 5 ? 18 : cluster.count > 2 ? 14 : 10;
          const isHovered = hovered === i;
          return (
            <g key={i} style={{ cursor: 'pointer' }}
              onClick={() => cluster.count === 1 && navigate('listing', { activeListingId: cluster.listings[0].id })}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <circle cx={x} cy={y} r={r + 4} fill="#2563eb18" />
              <circle cx={x} cy={y} r={r}
                fill={isHovered ? '#1d4ed8' : '#2563eb'}
                stroke="white" strokeWidth="2"
              />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="10"
                fill="white" fontFamily="sans-serif" fontWeight="700">
                {cluster.count > 1 ? cluster.count : ''}
              </text>
              {cluster.count === 1 && (
                <text x={x} y={y + 4} textAnchor="middle" fontSize="11"
                  fill="white" fontFamily="sans-serif">•</text>
              )}
              {/* Tooltip */}
              {isHovered && (
                <g>
                  <rect x={x - 70} y={y - r - 46} width={140} height={38} rx="6" fill="#1e293b" />
                  <text x={x} y={y - r - 30} textAnchor="middle" fontSize="11"
                    fill="white" fontFamily="sans-serif" fontWeight="600">
                    {cluster.listings[0].localityName}
                  </text>
                  <text x={x} y={y - r - 14} textAnchor="middle" fontSize="10"
                    fill="#94a3b8" fontFamily="sans-serif">
                    ₹{cluster.listings[0].rent.toLocaleString()}/mo · {cluster.count > 1 ? `${cluster.count} listings` : cluster.listings[0].type}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Legend */}
        <rect x="8" y="H-56" width="1" height="1" />
        <g transform="translate(8, 350)">
          <rect width="130" height="44" rx="6" fill="white" opacity="0.85" />
          <circle cx="16" cy="14" r="7" fill="#2563eb" />
          <text x="28" y="18" fontSize="10" fill="#334155" fontFamily="sans-serif">Listing cluster</text>
          <line x1="8" y1="32" x2="20" y2="32" stroke="#6366f1" strokeWidth="2" strokeDasharray="4 2" />
          <text x="28" y="36" fontSize="10" fill="#334155" fontFamily="sans-serif">Metro line</text>
        </g>
      </svg>
      <div className="map-count">{listings.length} listings in view</div>
    </div>
  );
}
