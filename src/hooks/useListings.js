import { useQuery } from '@tanstack/react-query';
import { listings, localities } from '../data/listings';

// Simulates network latency for realism
const delay = (ms) => new Promise(r => setTimeout(r, ms));

// Fetchers
async function fetchListings(filters, sort) {
  await delay(400);
  let results = [...listings];

  if (filters.type?.length) results = results.filter(l => filters.type.includes(l.type));
  if (filters.furnishing?.length) results = results.filter(l => filters.furnishing.includes(l.furnishing));
  if (filters.locality?.length) results = results.filter(l => filters.locality.includes(l.locality));
  if (filters.amenities?.length) results = results.filter(l => filters.amenities.every(a => l.amenities.includes(a)));
  if (filters.availableOnly) results = results.filter(l => l.available);
  results = results.filter(l => l.rent >= filters.priceMin && l.rent <= filters.priceMax);

  if (sort === 'price_asc') results.sort((a, b) => a.rent - b.rent);
  else if (sort === 'price_desc') results.sort((a, b) => b.rent - a.rent);
  else if (sort === 'newest') results.sort((a, b) => a.postedDays - b.postedDays);
  else if (sort === 'area') results.sort((a, b) => b.area - a.area);

  return results;
}

async function fetchListing(id) {
  await delay(200);
  return listings.find(l => l.id === id) || null;
}

async function fetchLocalities() {
  await delay(300);
  return localities;
}

async function fetchLocality(id) {
  await delay(200);
  return localities.find(l => l.id === id) || null;
}

// Hooks
export function useListings(filters, sort) {
  return useQuery({
    queryKey: ['listings', filters, sort],
    queryFn: () => fetchListings(filters, sort),
    staleTime: 1000 * 60 * 5,   // 5 min cache
    keepPreviousData: true,
  });
}

export function useListing(id) {
  return useQuery({
    queryKey: ['listing', id],
    queryFn: () => fetchListing(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  });
}

export function useLocalities() {
  return useQuery({
    queryKey: ['localities'],
    queryFn: fetchLocalities,
    staleTime: 1000 * 60 * 30,
  });
}

export function useLocality(id) {
  return useQuery({
    queryKey: ['locality', id],
    queryFn: () => fetchLocality(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 30,
  });
}
