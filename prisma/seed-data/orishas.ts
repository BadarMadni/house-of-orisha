const R2 = "https://pub-af61dd960fbb4f08be7eaa4526d2b2ac.r2.dev"

// Yoruba diacritical marks must be preserved exactly.
export const seedOrishas = [
  {
    slug: "sango",
    name: "Sàngó",
    epithet: "The Thunder King",
    domain: "Thunder, Lightning, Justice, Kingship",
    profileImage: `${R2}/images/characters/sango-warrior-rain.png`,
    description:
      "Born of lightning into the royal house of Ọ̀yọ́. A warrior prince whose power commands the storm itself. His legend would outlive an empire.",
    numeral: "I",
    featured: true,
    summary: "God of Thunder, Lightning, and Justice",
  },
  {
    slug: "ogun",
    name: "Ògún",
    epithet: "The God of Iron",
    domain: "Iron, War, Creation, Path-Opening",
    profileImage: `${R2}/images/books/god-of-iron-book-1.jpg`,
    description:
      "Path-opener, builder, warrior of creation. He walks into wilderness and raises civilization. Iron is his language, the forge his temple.",
    numeral: "II",
    featured: true,
    summary: "Path-Opener, Builder, Warrior of Creation",
  },
  {
    slug: "oya",
    name: "Ọya",
    epithet: "The Wind Queen",
    domain: "Wind, Change, Storms, Transformation",
    profileImage: `${R2}/images/books/god-of-iron-book-2.jpg`,
    description:
      "Fierce, untamed, carrying a wind that refuses to belong to anyone. She challenges the storm and carves her own path through destiny.",
    numeral: "III",
    featured: true,
    summary: "Goddess of Wind, Change, and Transformation",
  },
  {
    slug: "the-diviner",
    name: "The Diviner",
    epithet: "Keeper of Ifá",
    domain: "Wisdom, Prophecy, Destiny",
    profileImage: `${R2}/images/characters/babalawo-diviner.png`,
    description:
      "Guardian of Ifá, reader of destiny, keeper of the wisdom that holds the world in balance. He sees the patterns others cannot.",
    numeral: "IV",
    featured: true,
    summary: "Guardian of Ifá, Reader of Destiny",
  },
  {
    slug: "kangiba",
    name: "Kangiba",
    epithet: "Walker of the Forest Roads",
    domain: "Survival, Memory, Resistance",
    profileImage: `${R2}/images/books/kangiba-bleeding-earth.png`,
    description:
      "The boy who survived Mamgadi, walked to the edge of the world, broke chains beneath the moon, and became the watcher who remembered.",
    numeral: "V",
  },
]
