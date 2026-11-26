import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { organization, WHATSAPP_URL, WHATSAPP_DISPLAY } from "@/lib/brand";

export const metadata = {
  metadataBase: new URL("https://e-marriages.com"),
  title:
    "E-Marriages - International Marriage & Cross-Border Marriage Services",
  description:
    "Premium international marriage services for couples across borders. Online Nikah, remote marriage, proxy marriage and marriage documentation services.",
  generator: "v0.app",
  keywords:
    "international marriage, cross-border marriage, online marriage, proxy marriage, nikah, marriage documentation",
  authors: [{ name: "E-Marriages" }],
  openGraph: {
    title: "E-Marriages - International Marriage Services",
    description:
      "Professional services for international and cross-border marriages",
    type: "website",
    siteName: "E-Marriages",
    images: [
      {
        url: "/images/brand/e-marriages-logo.png",
        width: 512,
        height: 512,
        alt: "E-Marriages logo",
      },
    ],
  },
};

export const viewport = {
  colorScheme: "light",
  themeColor: "#1a1a2e",
  initialScale: 1,
  userScalable: true,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              ...organization,
            }),
          }}
        />
        {children}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp ${WHATSAPP_DISPLAY}`}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#1ebe5a]"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.4-1.7a11.9 11.9 0 0 0 5.6 1.4h.1c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.3zM12 21.7a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.8 1 1-3.7-.2-.4a9.8 9.8 0 0 1-1.5-5.2C2.1 6.5 6.5 2.1 12 2.1c2.6 0 5.1 1 7 2.9a9.8 9.8 0 0 1 2.9 7c0 5.4-4.4 9.7-9.9 9.7zm5.4-7.3c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.6-2c-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.8.4 3.6 3.6 0 0 0-1.1 2.6c0 1.5 1.1 3 1.3 3.2s2.2 3.4 5.3 4.7c2.6 1 3.2.8 3.7.8s1.8-.8 2.1-1.5.3-1.3.2-1.5-.3-.2-.6-.3z"/></svg>
          <span className="hidden sm:inline">WhatsApp {WHATSAPP_DISPLAY}</span>
        </a>
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
