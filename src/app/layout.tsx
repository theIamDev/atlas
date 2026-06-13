import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/toaster"
import { ScreenSizeProvider } from "@/packages/responsiveLib/useResponsive"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CRM",
  description: "A CRM system",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ScreenSizeProvider>
          {children}
          <Toaster />
        </ScreenSizeProvider>
      </body>
    </html>
  )
}
