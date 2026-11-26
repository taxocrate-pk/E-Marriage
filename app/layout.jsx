import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { organization } from "@/lib/brand";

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
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
