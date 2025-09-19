"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideMenu() {
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md border-l border-gray-200 flex flex-col p-6">
        <div className="mb-5 flex justify-center">
          <Image src={"/fahras.png"} alt="fahras" width={180} height={100} />
        </div>
        <hr className="opacity-20 mb-5" />
        <nav className="flex flex-col gap-4">
          <Link
            href="/"
            className={`flex items-center gap-3 w-full rounded-md px-3 py-2 transition duration-300 ${
              pathname === "/"
                ? "bg-[#fff2e0] text-amber-900"
                : "text-primary hover:bg-gray-100"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M13 9V3h8v6h-8zM3 13V3h8v10H3zm10 8V11h8v10h-8zM3 21v-6h8v6H3z" />
            </svg>
            <span className="text-lg font-medium">لوحة التحكم</span>
          </Link>
          <Link
            href="/books"
            className={`flex items-center gap-3 w-full rounded-md px-3 py-2 transition duration-300 ${
              pathname === "/books"
                ? "bg-[#fff2e0] text-amber-900"
                : "text-primary hover:bg-gray-100"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z" />
            </svg>
            <span className="text-lg font-medium">الكتب</span>
          </Link>
          <Link
            href="/borrowers"
            className={`flex items-center gap-3 w-full rounded-md px-3 py-2 transition duration-300 ${
              pathname === "/borrowers"
                ? "bg-[#fff2e0] text-amber-900"
                : "text-primary hover:bg-gray-100"
            }`}
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 7H16.5c-.86 0-1.54.68-1.54 1.54v.89c0 .34-.14.67-.37.91L12 13.5l-2.59-3.16c-.23-.24-.37-.57-.37-.91v-.89C9.04 7.68 9.72 7 10.58 7h2.96c.86 0 1.54.68 1.54 1.54V9.5L12 12l-3.08-2.5V8.54C8.92 7.68 8.24 7 7.38 7H5.46c-.73 0-1.37.49-1.54 1.21L1.38 16H4v6h2v-6h2v6h2v-6h2v6h2z" />
            </svg>
            <span className="text-lg font-medium">المستعيرون</span>
          </Link>
        </nav>
      </aside>
    </>
  );
}
