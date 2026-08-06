import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { ClerkProvider } from "@clerk/nextjs";
import FavoriteProvider from "@/context/FavoriteProvide";

export const metadata: Metadata = {
  title: {
    default: "TMDB Explorer",
    template: "%s | TMDB Explorer",
  },
  description:
    "Explore movies, TV shows, trailers, cast, reviews and more.",
  keywords: [
    "movies",
    "TV shows",
    "TMDB",
    "movie database",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html style={{scrollBehavior: "smooth"}} lang="en" className={`h-full antialiased`}>
      <body className="flex flex-col min-h-screen">
        <ClerkProvider>
          <FavoriteProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </FavoriteProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
