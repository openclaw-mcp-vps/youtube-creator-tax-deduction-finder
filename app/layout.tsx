import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Creator Tax Deduction Finder",
  description: "Find tax deductions from your YouTube creator expenses. Scan bank statements and receipts to identify deductible expenses automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="864825a3-5ee1-4060-9afb-ffd5c64817c9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
