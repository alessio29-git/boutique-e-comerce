import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TalentBridge SaaS Marketplace",
  description: "Connect companies with top freelancers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
