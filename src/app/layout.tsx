import type { Metadata } from "next"
import { Playfair_Display } from "next/font/google"
import { DM_Sans } from "next/font/google"
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider"
import { CursorFollower } from "@/components/primitives/CursorFollower"
import "./globals.css"

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
})

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Havana Lounge | Kyanja's Premier Tropical Lounge",
  description: "Experience Havana in the heart of Kyanja. Premium cocktails, warm ambiance, and unforgettable nights. Behind Kensington Apartments.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <SmoothScrollProvider>
          <CursorFollower />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}