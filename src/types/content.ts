/** Public-facing content shapes used by site components. */

export interface Book {
  slug: string
  title: string
  subtitle?: string
  tagline?: string
  series?: string
  bookNumber?: string
  author: string
  genre: string
  cover: string
  /** Missing when the book is not on Amazon yet. */
  amazonLink?: string
  luluLink?: string
  shortDescription: string
  featured?: boolean
}

export interface Track {
  slug: string
  title: string
  category: string
  relatedProject?: string
  audioSrc?: string
  duration?: string
}

export interface FilmAward {
  /** Awarding organisation, e.g. "World Class Film Awards" */
  name: string
  /** Exact award wording, e.g. "Winner — Best Feature Screenplay" */
  achievement: string
  image?: string
}

export interface PublicFilm {
  title: string
  description: string
  poster: string
  /** MP4 / R2 URL, or a YouTube / Vimeo link */
  video: string
  status: string
  awards: FilmAward[]
  /** Published book this film is adapted from, if any */
  relatedBook?: { slug: string; title: string }
}

/** Full character profile — The Chambers page. */
export interface OrishaProfile {
  name: string
  title: string
  domain: string
  image: string
  description: string
  number: string
}

/** Homepage "Worlds" card. */
export interface OrishaCard {
  name: string
  title: string
  image: string
  description: string
  number: string
}

export interface RadioConfig {
  streamUrl: string
  stationName: string
  tagline: string
  enabled: boolean
}

export interface PublicAnnouncement {
  slug: string
  title: string
  category: string
  /** ISO date string */
  date: string
  image?: string
  excerpt: string
  /** Plain-text paragraphs (split on blank lines) */
  paragraphs: string[]
}
