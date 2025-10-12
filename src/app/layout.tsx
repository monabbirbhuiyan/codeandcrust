import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Code and Crust - Premium Web Development for Small Businesses",
    template: "%s | Code and Crust",
  },
  description:
    "Transform your small business with stunning, conversion-focused websites. Expert web development, mobile-first design, and SEO optimization. Get your professional online presence today.",
  keywords: [
    "web development",
    "small business websites",
    "responsive web design",
    "SEO optimization",
    "mobile-first design",
    "conversion optimization",
    "restaurant websites",
    "salon websites",
    "gym websites",
    "business website design",
    "professional web development",
    "custom website development",
    "e-commerce development",
    "modern web design",
    "website maintenance",
  ],
  authors: [{ name: "Code and Crust Team" }],
  creator: "Code and Crust",
  publisher: "Code and Crust",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://codeandcrust.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Code and Crust - Premium Web Development for Small Businesses",
    description:
      "Transform your small business with stunning, conversion-focused websites. Expert web development, mobile-first design, and SEO optimization.",
    url: "https://codeandcrust.com",
    siteName: "Code and Crust",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Code and Crust - Premium Web Development Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Code and Crust - Premium Web Development for Small Businesses",
    description:
      "Transform your small business with stunning, conversion-focused websites. Expert web development, mobile-first design, and SEO optimization.",
    images: ["/twitter-image.jpg"],
    creator: "@codeandcrust",
  },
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
  verification: {
    google: "your-google-site-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
  category: "technology",
  classification: "Web Development Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
