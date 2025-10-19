import type { Metadata } from "next";
import { AppProvider } from "./context/AppContext";

export const metadata: Metadata = {
  title: "Next.js フル機能デモ",
  description: "Next.jsの多機能をふんだんに使用したデモ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body style={{ margin: 0, padding: 0 }}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
