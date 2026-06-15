"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="零刻度首页">
        <span className="brand-mark">0°</span>
        <span>
          <strong>零刻度</strong>
          <small>Medical Decision Service</small>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="主导航">
        {navItems.map((item) => (
          <Link
            className={pathname === item.href ? "active" : ""}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Link className="header-cta" href="/contact">
        联系咨询
      </Link>
      <button className="mobile-menu" aria-label="打开导航">
        <Menu size={20} />
      </button>
    </header>
  );
}
