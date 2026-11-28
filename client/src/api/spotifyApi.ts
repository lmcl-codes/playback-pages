import { apiRequest } from "./api";

export type SpotifyTrack = {
  id: string;
  name: string;
  artists: {
    id: string;
    name: string;
  }[];
  album: {
    name: string;
    images: {
      url: string;
      height: number | null;
      width: number | null;
    }[];
  };
  external_urls: {
    spotify: string;
  };
};

type SpotifySearchResponse = {
  tracks: SpotifyTrack[];
};

export const searchSpotify = async (
  query: string
): Promise<SpotifyTrack[]> => {
  const response = await apiRequest<SpotifySearchResponse>(
    `/spotify/search?q=${encodeURIComponent(query)}`
  );

  return response.tracks;
};