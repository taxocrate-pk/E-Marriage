export const SITE_URL = "https://e-marriages.com";
export const LOGO_PATH = "/images/brand/e-marriages-logo.png";
export const CONTACT_EMAIL = "hello@e-marriages.com";
export const WHATSAPP_NUMBER = "923331127837";
export const WHATSAPP_DISPLAY = "0333-1127837";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

// Default Open Graph image (page-level openGraph objects replace the root one, so pages spread this in).
export const ogLogo = {
  url: LOGO_PATH,
  width: 512,
  height: 512,
  alt: "E-Marriages logo",
};

export const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "E-Marriages",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}${LOGO_PATH}`,
    width: 512,
    height: 512,
  },
};
