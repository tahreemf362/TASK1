
import "./globals.css";

export const metadata = {
  title: "Digital Health Platform",
  description: "Revolutionizing Health Benefits",
};

import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
