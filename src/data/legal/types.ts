/** A legal page is plain data so the wording can change without touching layout code. */
export type LegalSection = {
  id: string
  heading: string
  paragraphs: string[]
  list?: string[]
}

export type LegalDoc = {
  title: string
  eyebrow: string
  updated: string
  intro: string
  sections: LegalSection[]
}

export const LEGAL_CONTACT = {
  email: "info@houseoforisha.com",
  location: "Houston, Texas, USA",
}
