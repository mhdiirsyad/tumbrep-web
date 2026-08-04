import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Lexend } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});
const lexend = Lexend({subsets:['latin'],variable:'--font-lexend'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tumbrep",
  description: "Sistem Informasi Desa Tumbrep",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", lexend.variable)}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster toastOptions={
          {classNames: {
            success: 'bg-green-500 text-white',
            error: 'bg-red-500 text-white'
          }}
        }/>
      </body>
    </html>
  );
}
