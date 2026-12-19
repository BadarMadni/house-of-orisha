const R2 = "https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev"

// Award wording is EXACT per client rule — never shorten.
export const seedFilms = [
  {
    slug: "sango-thunder-king-chronicles",
    title: "SÀNGÓ: The Thunder-King Chronicles",
    relatedBookSlug: "sango-thunder-king-chronicles",
    description:
      "An epic historical fantasy screenplay inspired by the extraordinary life, history, and mythology of one of Africa's most legendary figures. Selected and awarded at international film festivals.",
    posterImage: `${R2}/images/books/sango-poster-awards.png`,
    videoUrl: `${R2}/videos/thunder-king-clip.mp4`,
    awards: [
      {
        organisation: "World Class Film Awards",
        title: "Winner — Best Feature Screenplay",
        image: `${R2}/images/awards/world-class-film-laurel.jpg`,
        featured: true,
      },
      {
        organisation: "Rohip International Film Festival",
        title: "Winner — Best Feature Script / Screenplay",
        image: `${R2}/images/awards/rohip-sango-certificate.png`,
        featured: true,
      },
      {
        organisation: "Indie Gathering International Film Festival",
        title: "Semi-Finalist",
        image: `${R2}/images/awards/indie-gathering-certificate.png`,
      },
    ],
  },
  {
    slug: "blood-money",
    title: "Blood Money",
    relatedBookSlug: "blood-money",
    description:
      "A gripping corporate crime thriller adapted from the bestselling novel. One family. Two worlds. A secret worth billions.",
    posterImage: `${R2}/images/books/blood-money.png`,
    videoUrl: `${R2}/videos/blood-money-clip.mp4`,
    awards: [],
  },
]
