interface SpotifyEmbedProps {
  title?: string;
  trackId?: string;
}

/**
 * Lazy-loaded Spotify track embed. Uses `loading="lazy"` so we don't pull
 * Spotify's third-party assets until the section is close to the viewport,
 * and constrains the iframe width so it never pushes the page wider on mobile.
 */
export default function SpotifyEmbed({
  title = "Their song",
  trackId = "2j51zcNLfN4FiZf89SXWq7",
}: SpotifyEmbedProps) {
  return (
    <div className="w-full min-w-0">
      <figure
        className="relative w-full min-w-0 overflow-hidden rounded-[14px] border border-line bg-white/80 shadow-soft"
      >
        <iframe
          title={title}
          data-testid="embed-iframe"
          loading="lazy"
          style={{ borderRadius: 12, display: "block", width: "100%", maxWidth: "100%", border: 0 }}
          src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator`}
          width="100%"
          height="352"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        />
      </figure>
    </div>
  );
}
