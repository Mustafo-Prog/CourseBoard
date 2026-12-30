"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  Bookmark,
  CalendarDays,
  LayoutGrid,
  Moon,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";
export default function Navbar() {
  const path = usePathname();
  const [dark, set] = useState(false);
  useEffect(() => {
    set(localStorage.theme === "dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <header>
      <div className="nav">
        <Link href="/" className="logo">
          <i>
            <Layers />
          </i>
          CourseBoard
        </Link>
        <nav>
          {[
            ["tasks", "Topshiriqlar", LayoutGrid],
            ["calendar", "Taqvim", CalendarDays],
            ["saved", "Saqlangan", Bookmark],
          ].map(([url, label, Icon]) => (
            <Link
              key={String(url)}
              className={path.startsWith("/" + url) ? "current" : ""}
              href={"/" + url}
            >
              <Icon size={17} />
              {String(label)}
            </Link>
          ))}
        </nav>
        <div className="profile">
          <button
            aria-label="Mavzuni almashtirish"
            onClick={() => {
              localStorage.theme = dark ? "light" : "dark";
              set(!dark);
            }}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <b>MP</b>
        </div>
      </div>
    </header>
  );
}
