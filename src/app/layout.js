import { Inter } from "next/font/google";
import "./globals.css";
import AuthProvider from "@/components/AuthProvider"; // We will create this

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "My Auth App",
  description: "Next.js + MongoDB Auth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}