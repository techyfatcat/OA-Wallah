import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "OA Wallah — Placement prep for Chitkara students",
  description:
    "Company-wise OA questions, interview questions, employability test prep, JDs and the batch ’27 company calendar. One payment of ₹500.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{`.loader{display:none!important}.words .wi{transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
