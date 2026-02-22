import type { Metadata } from "next";
import { Mitr } from "next/font/google";
import "./globals.css";

const mitr = Mitr({
  variable: "--font-mitr",
  subsets: ["latin", "thai"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Beefriendz - Line Official Chatbot สำหรับการทำงานเป็นกลุ่ม",
  description: "Beefriendz คือ Line Official Chatbot ที่ช่วยให้การทำงานเป็นกลุ่มง่ายและมีประสิทธิภาพมากขึ้น",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body
        className={`${mitr.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
