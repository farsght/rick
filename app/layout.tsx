import "@/styles/globals.css";
import { cal, inter } from "@/styles/fonts";
import { Analytics } from "@vercel/analytics/react";
import { Providers } from "./providers";
import { Metadata } from "next";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/toaster";

const title =
  "Platforms Starter Kit – The all-in-one starter kit for building multi-tenant applications.";
const description =
  "The Platforms Starter Kit is a full-stack Next.js app with multi-tenancy and custom domain support. Built with Next.js App Router, Vercel Postgres and the Vercel Domains API.";
const image = "https://rick.build/thumbnail.png";

export const metadata: Metadata = {
  title,
  description,
  icons: ["https://rick.build/favicon.ico"],
  openGraph: {
    title,
    description,
    images: [image],
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
    creator: "@farsght_",
  },
  metadataBase: new URL("https://rick.build"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          cal.variable,
          inter.variable,
        )}
      >
        <Providers>
          <ThemeProvider attribute="class" defaultTheme="dark">
            <div className=" relative flex min-h-screen flex-col">
              <main className="grow">{children}</main>
            </div>{" "}
          </ThemeProvider>
          <Analytics />
        </Providers>
        <Toaster />
      </body>
    </html>
  );
}
