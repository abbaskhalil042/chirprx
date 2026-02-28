import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import SidebarLeft from "@/components/app-components/home/SidebarLeft";
import Suggestions from "@/components/app-components/home/Suggestions";
import { GoogleOAuthProvider } from "@react-oauth/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChirprX",
  description: "Twitter Clone",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-black text-white antialiased`}
      >
        <div className="min-h-screen">
          <div className="mx-auto flex max-w-7xl">
            <aside className="w-64 sticky top-0 h-screen">
              <SidebarLeft />
            </aside>

            <main className="flex-1 ">
              <GoogleOAuthProvider
                clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
              >
                {children}
              </GoogleOAuthProvider>
            </main>
            {/* 
            <aside className="w-80 hidden lg:block sticky top-0 h-screen">
              <Suggestions />
            </aside> */}
          </div>
        </div>
      </body>
    </html>
  );
}
