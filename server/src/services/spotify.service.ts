type SpotifyTokenResponse = {
  access_token: string;
  token_type: string;
  expires_in: number;
};

let cachedAccessToken: string | null = null;
let tokenExpiresAt = 0;

export const getSpotifyAccessToken = async (): Promise<string> => {
  if (cachedAccessToken && Date.now() < tokenExpiresAt) {
    return cachedAccessToken;
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Spotify API credentials are missing.");
  }

  const credentials = Buffer.from(
    `${clientId}:${clientSecret}`
  ).toString("base64");

  const response = await fetch(
    "https://accounts.spotify.com/api/token",
    {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "client_credentials",
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Failed to authenticate with Spotify.");
  }

  const data = (await response.json()) as SpotifyTokenResponse;

  cachedAccessToken = data.access_token;
  tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;

  return cachedAccessToken;
};

type SpotifyTrack = {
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
  tracks: {
    items: SpotifyTrack[];
    total: number;
  };
};

export const searchSpotifyTracks = async (
  query: string
): Promise<SpotifyTrack[]> => {
  const accessToken = await getSpotifyAccessToken();

  const params = new URLSearchParams({
    q: query,
    type: "track",
    limit: "10",
    market: "PH",
  });

  const response = await fetch(
    `https://api.spotify.com/v1/search?${params.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to search Spotify tracks.");
  }

  const data = (await response.json()) as SpotifySearchResponse;

  return data.tracks.items;
};
