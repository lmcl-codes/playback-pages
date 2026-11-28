import type { Request, Response } from "express";
import { searchSpotifyTracks } from "../services/spotify.service.js";

export const searchTracks = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const query = req.query.q;

    if (typeof query !== "string" || !query.trim()) {
      res.status(400).json({
        message: "A search query is required.",
      });
      return;
    }

    const tracks = await searchSpotifyTracks(query.trim());

    res.status(200).json({
      tracks,
    });
  } catch (error) {
    console.error("Spotify search error:", error);

    res.status(500).json({
      message: "Unable to search Spotify tracks.",
    });
  }
};
