import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jean Supply — American Made Denim",
  description: "Premium American-made denim, built for the long haul.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
