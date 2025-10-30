import { useState, useEffect } from 'react';
import { Artwork, ArtworksResponse } from '../components/types';

const API_BASE = 'https://api.artic.edu/api/v1/artworks';

export const useArtworks = (page: number) => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArtworks = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE}?page=${page}&limit=10`);
        const data: { data: any[]; pagination: any } = await response.json();
        
        const formattedArtworks: Artwork[] = data.data.map((item: any) => ({
          id: item.id,
          title: item.title || 'No title',
          place_of_origin: item.place_of_origin || 'Unknown',
          artist_display: item.artist_display || 'Unknown artist',
          inscriptions: item.inscriptions || 'No inscriptions',
          date_start: item.date_start || 0,
          date_end: item.date_end || 0,
        }));

        setArtworks(formattedArtworks);
        setTotalPages(data.pagination.total_pages);
      } catch (err) {
        setError('Failed to fetch artworks');
        console.error('Error fetching artworks:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, [page]);

  return { artworks, totalPages, loading, error };
};