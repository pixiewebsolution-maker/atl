import type { Metadata } from "next";
// Self-hosted fonts: the build no longer downloads from Google Fonts, whose
// "/l/font?kit=" URLs break Turbopack's next/font/google loader on Vercel.
import "@fontsource-variable/geist/wght.css";
import "./globals.css";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { CategoryProvider } from "@/components/layout/CategoryProvider";
import { getCategoryTree } from "@/lib/category-tree";

export const metadata: Metadata = {
  title: "Accurate Trade Links (ATL) | Enterprise Solutions",
  description: "Precision Weighing, Billing & Industrial Automation Solutions. Trusted by businesses, industries, laboratories, healthcare institutions and government organizations.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getCategoryTree();

  return (
    // data-scroll-behavior: page changes jump straight to the top; smooth scrolling is only for links within a page.
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`font-sans antialiased min-h-screen bg-background text-foreground flex flex-col`}
      >
        <CategoryProvider initial={categories}>{children}</CategoryProvider>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
