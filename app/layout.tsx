import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "ThePiyushLabs - Transform Product Photos into Cinematic Videos",
  description: "AI-powered Telegram bot that transforms product photos into stunning cinematic videos using GPT-4o, NanoBanana, and Veo-3. Create professional video content in seconds.",
  keywords: ["AI video generation", "product photography", "cinematic videos", "GPT-4o", "Veo-3", "Telegram bot", "video marketing", "e-commerce videos"],
  authors: [{ name: "ThePiyushLabs" }],
  openGraph: {
    title: "ThePiyushLabs - Transform Product Photos into Cinematic Videos",
    description: "AI-powered Telegram bot that transforms product photos into stunning cinematic videos in seconds.",
    type: "website",
    url: "https://thepiyushlabs.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThePiyushLabs - Transform Product Photos into Cinematic Videos",
    description: "AI-powered Telegram bot that transforms product photos into stunning cinematic videos in seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "ThePiyushLabs",
              "description": "AI-powered video generation platform",
              "url": "https://thepiyushlabs.com",
              "logo": "https://thepiyushlabs.com/logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "thatsocialmediamarketer@gmail.com",
                "contactType": "Customer Support"
              },
              "sameAs": [
                "https://t.me/ThePiyushLabsBot"
              ]
            })
          }}
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
