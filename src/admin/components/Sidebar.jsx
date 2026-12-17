"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/messages", label: "Messages" },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="h-screen w-64 bg-gray-900 text-white fixed">
      <h1 className="text-xl font-bold p-5 border-b border-gray-700">
        Admin Panel
      </h1>

      <nav className="mt-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-5 py-2 ${
                isActive ? "bg-gray-800" : "hover:bg-gray-800"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
