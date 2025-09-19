import type { Metadata } from "next";
import "./globals.css";
import { Alexandria } from "next/font/google";
import SideMenu from "../components/SideMenu";
import { Toaster } from "@/components/ui/sonner";
const alexandria = Alexandria({
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "مكتبة فهرس",
  description: "نظام إدارة مكتبة فهرس للكتب",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <body className={alexandria.className + " bg-gray-50"}>
        <div className="flex flex-row h-screen">
          <SideMenu />
          <main className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 p-4 overflow-y-auto">{children}</div>
            <footer className="px-8 py-4 flex justify-center border-t border-gray-200 bg-white flex-shrink-0">
              <p className="text-xs text-gray-500">
                © Developed by{" "}
                <a
                  href="https://github.com/alaaahmed149"
                  target="_blank"
                  className="text-gray-400 text-center hover:text-primary transition-colors underline"
                >
                  Alaa Ahmed
                </a>
              </p>
            </footer>
          </main>
        </div>
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
