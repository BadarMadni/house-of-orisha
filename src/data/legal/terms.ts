import type { LegalDoc } from "./types"

export const TERMS_OF_USE: LegalDoc = {
  title: "Terms of Use",
  eyebrow: "The Laws of the House",
  updated: "December 30, 2026",
  intro:
    "These terms apply to your use of houseoforisha.com. By using the website you agree to them. If you do not agree, please do not use the website.",
  sections: [
    {
      id: "ownership",
      heading: "Ownership and Copyright",
      paragraphs: [
        "All original content on this website, including written material, books, stories, characters, artwork, music, videos, logos, branding, film materials and other creative assets, is the property of House of Orisha and/or Oriyomi Ismail, as applicable, and is protected by copyright and other intellectual property laws.",
        "No House of Orisha content may be sold, licensed, distributed, reused or published outside this website without written authorization.",
      ],
    },
    {
      id: "permitted-use",
      heading: "Permitted Use",
      paragraphs: [
        "You may browse the website, read, listen and watch for your own personal, non-commercial enjoyment. You may not:",
      ],
      list: [
        "Download, copy, record or redistribute music, films, artwork or text, except where a download is expressly offered.",
        "Use House of Orisha names, characters or branding in a way that suggests endorsement or affiliation.",
        "Attempt to disrupt, overload or gain unauthorized access to the website or its systems.",
        "Use automated tools to scrape or harvest content or data from the website.",
      ],
    },
    {
      id: "licensing",
      heading: "Licensing and Partnerships",
      paragraphs: [
        "Requests to license House of Orisha music, stories or other works, or to propose a partnership, must be made through the Contact page. No rights are granted until a written agreement is signed by House of Orisha.",
      ],
    },
    {
      id: "purchases",
      heading: "Purchases",
      paragraphs: [
        "Products in the Marketplace are sold by House of Orisha through Shopify. Prices, availability, shipping, returns and refunds are shown at checkout and are subject to the store's policies at the time of purchase. Payment is processed securely by Shopify; card details are never handled by this website.",
        "We do our best to describe products and show prices accurately, but errors may occur. If a mistake is found, we may correct it or cancel the affected order and refund any payment.",
      ],
    },
    {
      id: "accounts",
      heading: "Customer Accounts",
      paragraphs: [
        "You sign in with a one-time code sent to your email. You are responsible for keeping access to your email account secure. We may suspend accounts that are used for fraud or abuse.",
      ],
    },
    {
      id: "external-links",
      heading: "External Links",
      paragraphs: [
        "The website links to third-party sites such as book retailers and streaming platforms. We are not responsible for their content, products or privacy practices.",
      ],
    },
    {
      id: "disclaimer",
      heading: "Disclaimer and Limitation of Liability",
      paragraphs: [
        'The website is provided "as is" without warranties of any kind. To the fullest extent permitted by law, House of Orisha is not liable for any indirect or consequential loss arising from your use of the website.',
      ],
    },
    {
      id: "governing-law",
      heading: "Governing Law",
      paragraphs: ["These terms are governed by the laws of the State of Texas, USA."],
    },
    {
      id: "changes",
      heading: "Changes to These Terms",
      paragraphs: [
        "We may update these terms from time to time. The date at the top of this page shows when they were last changed. Continuing to use the website means you accept the updated terms.",
      ],
    },
  ],
}
