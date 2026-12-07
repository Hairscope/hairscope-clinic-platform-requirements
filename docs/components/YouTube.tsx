/**
 * Embeds a YouTube video at 16:9, scaled to the page width.
 *
 * Usage in an .mdx page (the path depends on how deep the page is):
 *
 *   import YouTube from '../components/YouTube'
 *
 *   <YouTube id="9E6Ig1yOz2E" title="Hairscope platform overview" />
 *
 * `id` is the part after `v=` in the watch URL. `start` is an optional start time in seconds.
 * Uses the youtube-nocookie.com domain, so YouTube sets no cookies until the visitor plays the video.
 */
export default function YouTube({
  id,
  title,
  start,
}: {
  id: string
  /** Describes the video for screen readers. Always set it. */
  title: string
  start?: number
}) {
  // Only an 11-character id is accepted, so nothing else can be injected into the URL.
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return null

  const params = new URLSearchParams({ rel: '0' })
  if (start && start > 0) params.set('start', String(Math.floor(start)))

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 800,
        aspectRatio: '16 / 9',
        margin: '1.5rem 0',
        borderRadius: 8,
        overflow: 'hidden',
      }}
    >
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`}
        title={title}
        loading="lazy"
        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
      />
    </div>
  )
}
