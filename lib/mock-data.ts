// Mock data for the CMS showcase. Nothing here is real or persisted server-side.

/** Images in /public/images. Placeholders are 1200×800 PNGs; keep that ratio when swapping in real files. */
export const IMAGES = {
  hero: { src: "/images/hero-cms.png", width: 1200, height: 800, alt: "Consent Management System dashboard preview" },
  dpdpLaw: { src: "/images/dpdp-law.png", width: 1200, height: 800, alt: "DPDP Act 2023 overview" },
  adminPanel: { src: "/images/admin-panel.png", width: 1200, height: 800, alt: "Admin panel with consent analytics" },
  consentForm: { src: "/images/consent-form.png", width: 1200, height: 800, alt: "Mobile consent form with purpose toggles" },
  developerPanel: { src: "/images/developer-panel.png", width: 1200, height: 800, alt: "Developer panel with consent API" },
  complianceVault: { src: "/images/compliance-vault.png", width: 1200, height: 800, alt: "Compliance vault for consent records" },
  receiptSample: { src: "/images/receipt-sample.png", width: 1200, height: 800, alt: "Sample consent receipt" },
} as const;

/** "Book a Demo" target: the contact page on the main bandiztechnoz.com site. */
export const CONTACT_URL = "https://www.bandiztechnoz.com/contact-us/";
