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
