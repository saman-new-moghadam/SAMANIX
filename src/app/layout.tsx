import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/footer/footer";
import { ClerkProvider } from "@clerk/nextjs";
import FavoriteProvider from "@/context/FavoriteProvide";

export const metadata: Metadata = {
  title: "SAMANIX",
  description: "Movie App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full antialiased`}>
      <body className="">
        <ClerkProvider>
          <FavoriteProvider>
            <Navbar />
            {children}
            <Footer />
          </FavoriteProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
