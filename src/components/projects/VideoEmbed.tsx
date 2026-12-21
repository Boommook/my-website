function toYoutubeEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);

    if (parsed.hostname === "youtu.be") {
      const id = parsed.pathname.replace(/^\//, "").split("/")[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const fromQuery = parsed.searchParams.get("v");
      if (fromQuery) return `https://www.youtube.com/embed/${fromQuery}`;

      const embedMatch = parsed.pathname.match(/^\/embed\/([^/]+)/);
      if (embedMatch?.[1]) return `https://www.youtube.com/embed/${embedMatch[1]}`;
    }
  } catch {
    return null;
  }

  return null;
}

function toDrivePreviewUrl(url: string, autoplay = false): string {
  try {
    const parsed = new URL(url);
    const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    if (match?.[1]) {
      const preview = new URL(`https://drive.google.com/file/d/${match[1]}/preview`);
      const resourceKey = parsed.searchParams.get("resourcekey");
      if (resourceKey) preview.searchParams.set("resourcekey", resourceKey);
      if (autoplay) preview.searchParams.set("autoplay", "1");
      return preview.toString();
    }
  } catch {
    const match = url.match(/\/file\/d\/([^/]+)/);
    if (match?.[1]) {
      const preview = `https://drive.google.com/file/d/${match[1]}/preview`;
      return autoplay ? `${preview}?autoplay=1` : preview;
    }
  }

  return url;
}

export function isYoutubeUrl(url: string): boolean {
  return toYoutubeEmbedUrl(url) !== null;
}

export const DriveVideoEmbed = ({
  url,
  className,
  autoplay = false,
  onLoad,
}: {
  url: string;
  className?: string;
  autoplay?: boolean;
  onLoad?: () => void;
}) => {
  const embedUrl = toDrivePreviewUrl(url, autoplay);

  return (
    <iframe
      src={embedUrl}
      className={className}
      allow="autoplay; fullscreen"
      allowFullScreen
      scrolling="no"
      title="Google Drive video player"
      onLoad={onLoad}
    />
  );
};

export const YoutubeVideoEmbed = ({
  link,
  className,
  autoplay = false,
  onLoad,
}: {
  link: string;
  className?: string;
  autoplay?: boolean;
  onLoad?: () => void;
}) => {
  const embedUrl = toYoutubeEmbedUrl(link);
  if (!embedUrl) return null;

  const src = autoplay
    ? `${embedUrl}?autoplay=1&mute=1&playsinline=1&rel=0&controls=0&modestbranding=1`
    : embedUrl;

  return (
    <iframe
      src={src}
      className={className}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      title="YouTube video player"
      onLoad={onLoad}
    />
  );
};
