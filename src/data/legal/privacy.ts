import type { LegalDoc } from "./types"

export const PRIVACY_POLICY: LegalDoc = {
  title: "Privacy Policy",
  eyebrow: "The House Keeps Its Word",
  updated: "December 30, 2026",
  intro:
    "This policy explains what information House of Orisha collects when you visit houseoforisha.com, how it is used and the choices you have. Any information you share with us remains under House of Orisha's ownership and control and is never used for unrelated purposes.",
  sections: [
    {
      id: "information-we-collect",
      heading: "Information We Collect",
      paragraphs: ["We only collect what we need to answer you, run your account and fulfil your orders."],
      list: [
        "Contact form: your name, email address, the topic you choose and your message.",
        "Customer account: your email address, name, saved addresses and phone number if you add one.",
        "Orders: the items you buy, delivery details and order history. Payment card details are entered on Shopify's secure checkout and are never seen or stored by this website.",
        "Technical data: basic information your browser sends, such as device type and pages requested, which our hosting provider uses to keep the site secure and running.",
      ],
    },
    {
      id: "how-we-use",
      heading: "How We Use Your Information",
      paragraphs: ["Your information is used only to:"],
      list: [
        "Reply to your enquiries, licensing requests and partnership proposals.",
        "Sign you in, show your orders and tracking, and save your addresses.",
        "Process, ship and support your purchases.",
        "Protect the website against fraud, abuse and security threats.",
      ],
    },
    {
      id: "cookies",
      heading: "Cookies",
      paragraphs: [
        "This website uses only essential cookies needed for it to work. We do not use advertising or tracking cookies, and we do not run third-party analytics.",
      ],
      list: [
        "Cart cookie: remembers the items in your shopping cart.",
        "Account cookies: keep you signed in to your customer account and protect the sign-in process.",
        "Admin cookie: used only by House of Orisha staff to manage the website.",
      ],
    },
    {
      id: "sharing",
      heading: "Who We Share It With",
      paragraphs: [
        "We do not sell or rent your personal information. We share it only with the service providers that help us run the website, and only as far as needed:",
      ],
      list: [
        "Shopify: online store, checkout, payments and customer accounts.",
        "Vercel: website hosting.",
        "Google: email delivery for messages sent through the contact form.",
      ],
    },
    {
      id: "retention",
      heading: "How Long We Keep It",
      paragraphs: [
        "Contact messages are kept for as long as needed to respond and follow up. Account and order information is kept while your account is active and as required for tax, accounting and legal purposes.",
      ],
    },
    {
      id: "your-rights",
      heading: "Your Choices and Rights",
      paragraphs: [
        "You can view and update your name and addresses at any time from your account. You may also ask us to access, correct or delete your personal information by emailing us. We will respond within a reasonable time and as required by applicable law.",
      ],
    },
    {
      id: "security",
      heading: "Security",
      paragraphs: [
        "The website uses encrypted connections (HTTPS), encrypted sign-in cookies and passwordless sign-in through Shopify. No method of transmission over the internet is completely secure, but we take reasonable steps to protect your information.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      paragraphs: [
        "This website is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has provided us with information, please contact us and we will delete it.",
      ],
    },
    {
      id: "changes",
      heading: "Changes to This Policy",
      paragraphs: [
        "We may update this policy as the website grows. The date at the top of this page shows when it was last changed.",
      ],
    },
  ],
}
