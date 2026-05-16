import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "MasterCoder | Sci-Fi Story Universe",
    template: "%s | MasterCoder"
  },
  description:
    "A dark futuristic sci-fi story universe by M. A. Vale. Read episodes, explore characters, and follow the next part.",
  openGraph: {
    title: "MasterCoder",
    description: "A dark futuristic sci-fi story universe by M. A. Vale.",
    type: "website",
    images: ["/og-image.svg"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
