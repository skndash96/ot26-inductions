
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/use-auth";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Header from "./components/header";
import { GoogleAnalytics } from '@next/third-parties/google';

export const metadata: Metadata = {
  title: "OT'26 Inductions",
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL!),
  description: "A million memories await you at the OT'26 Inductions. Join us for an unforgettable journey and be a part of the legacy.",
  keywords: ["OT'26", "Inductions", "Memories"],
  icons: [
    "/logo_white.png"
  ],
  authors: [{ name: "skndash96", url: "https://dashskndash.me" }],
  openGraph: {
    title: "OT'26 Inductions",
    description: "A million memories await you at the OT'26 Inductions. Join us for an unforgettable journey and be a part of the legacy.",
    url: "https://nittorientation.in",
    siteName: "OT'26 Inductions",
    images: [
      {
        url: "/logo_white.png",
        width: 200,
        height: 200,
        alt: "OT'26 Inductions",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OT'26 Inductions",
    description: "Million memories awaits.",
    images: ["/logo_white.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div>
            <Header />
            {children}
          </div>
          <ToastContainer />
        </AuthProvider>

        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GTAG!} />
      </body>
    </html>
  );
}
