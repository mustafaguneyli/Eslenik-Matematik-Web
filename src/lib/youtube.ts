export function getYoutubeEmbedUrl(url: string | null | undefined) {
  if (!url) return null;

  const patterns = [/v=([^&]+)/, /youtu\.be\/([^?]+)/, /embed\/([^?]+)/];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match?.[1]) {
      return `https://www.youtube.com/embed/${match[1]}`;
    }
  }

  return null;
}

export function getYoutubeThumbnail(url: string | null | undefined) {
  const embed = getYoutubeEmbedUrl(url);
  const id = embed?.split("/").pop();
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
}
