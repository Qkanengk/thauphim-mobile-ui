import { OphimEpisodeServer } from '../types/movie.types';

/**
 * Build a consistent watch URL with server & episode params.
 * Used by: "XEM PHIM" button, EpisodeList, ServerSelector, etc.
 * 
 * Mobile version: returns Expo Router path instead of Next.js path
 */
export function buildWatchUrl(
  movieSlug: string,
  options?: {
    episodeSlug?: string;
    serverName?: string;
    episodes?: OphimEpisodeServer[];
  }
): string {
  const { episodeSlug, serverName, episodes } = options || {};

  // Resolve server & episode — fall back to the first server/first ep
  const resolvedServer = serverName || episodes?.[0]?.server_name || '';
  const resolvedEpisode = episodeSlug || episodes?.[0]?.server_data?.[0]?.slug || '';

  // Build query string
  const params: string[] = [];
  if (resolvedEpisode) params.push(`tap=${encodeURIComponent(resolvedEpisode)}`);
  if (resolvedServer) params.push(`server=${encodeURIComponent(resolvedServer)}`);

  const qs = params.join('&');
  return `/watch/${movieSlug}${qs ? `?${qs}` : ''}`;
}
