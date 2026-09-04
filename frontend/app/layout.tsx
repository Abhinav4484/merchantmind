import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MerchantMind | AI Commerce Intelligence",
  description: "Buyer intent analysis and merchant-safe product recommendations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
