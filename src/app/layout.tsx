import type { Metadata } from "next";
import { personalInfo } from "@/data/personal-info";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const title = personalInfo.name + " — Engineering Portfolio";
const description = personalInfo.bio + " Explore interactive engineering demos and internship experience.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | " + personalInfo.name },
  description,
  authors: [{ name: personalInfo.name, url: personalInfo.social.github }],
  creator: personalInfo.name,
  publisher: personalInfo.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: { type: "website", locale: "en_US", title, description },
  twitter: { card: "summary", title, description },
  verification: {
    google: "ZRI2rHXbt55jTljEAx5eVIOjVgFBsbIBn4XhynoI3ws",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
