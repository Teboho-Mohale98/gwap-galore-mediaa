// Stock media used until Gwap Galore Media's own work is added.
// Photos: Unsplash (https://unsplash.com/license) — free for commercial use.
// Videos: Mixkit (https://mixkit.co/license/#videoFree) — free for commercial use.
// To swap in your own work, replace these with files in /public (e.g. '/portfolio/wedding-1.jpg').

export const unsplash = (id: string, width = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=75`

export const mixkit = (id: number, quality: 720 | 1080 = 720) =>
  `https://assets.mixkit.co/videos/${id}/${id}-${quality}.mp4`

export const heroMedia = {
  video: mixkit(40584, 1080), // newlyweds walking through a garden
  poster: unsplash('1695281536457-01f9a07c575b', 1920),
}
