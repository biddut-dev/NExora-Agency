import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatbotWidget from "@/components/ChatbotWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: "NEXORA Agency | Digital marketing, Web Dev & Cyber Security",
  description:
    "Nexora Agency is a premium digital solutions agency specializing in bespoke Web Development, technical SEO Optimization, scale-focused Digital Marketing campaigns, and rock-solid Cyber Security auditing.",
  keywords: "web development, digital marketing, cybersecurity, seo optimization, digital agency, nexora",
  authors: [{ name: "Nexora Agency" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-dark text-text-white select-none">
        {/* Navigation Bar */}
        <Navbar />

        {/* Page Main Content */}
        <main className="flex-grow pt-[65px] md:pt-[76px] relative z-10 flex flex-col">
          {children}
        </main>

        {/* Global Floating AI Chatbot */}
        <ChatbotWidget />

        {/* Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
