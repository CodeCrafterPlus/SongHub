import songsData from '../../assets/songs.json';

export interface Song {
  id: number;
  title: string;
  artist: string;
  album: string;
  duration: string;
  thumbnail: string;
  url: string;
}

const USE_REMOTE_API = false;
const REMOTE_API_URL = 'https://example.com/songs';

export const fetchSongs = async (): Promise<Song[]> => {
  if (USE_REMOTE_API) {
    try {
      const response = await fetch(REMOTE_API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch songs from remote API');
      }
      const data = await response.json();
      return data as Song[];
    } catch (error) {
      console.error('Error fetching from remote API:', error);
      // Fallback to local data on error
      return songsData as Song[];
    }
  } else {
    return songsData as Song[];
  }
};

