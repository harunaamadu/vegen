import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

import { TooltipProvider } from "@/components/ui/tooltip";
import Header, { CurrencyInitializer } from "@/components/shared/header/Header";
import Footer from "@/components/shared/footer/Footer";
import NavActions from "@/components/shared/header/NavActions";

// Montserrat for headings (sans-serif, bold, modern)
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

// Lato for body text (clean, readable)
const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  display: "swap",
  weight: ["100", "300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Vegen - Fresh Farm Vegetables & Fruits",
    template: "%s | Vegen",
  },
  description: "Fresh vegetables and fruits directly from local farms. Farm-to-table delivery for your daily needs.",
  keywords: ["organic vegetables", "fresh fruits", "farm delivery", "vegen", "farmers market"],
  authors: [{ name: "Vegen" }],
  creator: "Vegen",
  publisher: "Vegen",
  icons: {
    icon: [
      { url: "/carrot-icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Vegen - Fresh from Farm",
    description: "Farm-fresh vegetables and fruits delivered to your doorstep",
    siteName: "Vegen",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vegen - Fresh Farm Produce",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vegen - Fresh from Farm",
    description: "Farm-fresh vegetables and fruits delivered to your doorstep",
    images: ["/twitter-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${montserrat.variable} ${lato.variable} antialiased`}
        suppressHydrationWarning
      >
        <TooltipProvider>
          <Header />
          
          <NavActions/>

          {children}

          <CurrencyInitializer />
          
          <Footer />
          
          <Toaster 
            position="top-right"
            richColors
            closeButton
            theme="light"
            toastOptions={{
              style: {
                fontFamily: 'var(--font-lato), sans-serif',
                fontSize: '14px',
              },
              className: "border border-green-100",
              duration: 4000,
            }}
          />
        </TooltipProvider>
      </body>
    </html>
  );
}