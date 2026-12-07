import type { ReactNode } from "react";
import { FileText, BookOpen, TableProperties, Wrench, ShieldCheck, Layers } from "lucide-react";
import airportsData from "../data/airports.json";
import { neutralGuides } from "../data/guides";
import type { AirportItem } from "../types";

interface LayoutProps {
  currentPath: string;
  children: ReactNode;
}

const airports = (airportsData as AirportItem[]).filter(
  (a) => a.publishStatus === "published"
);

const navItems = [
  { href: "/", label: "文档首页", icon: FileText },
  { href: "/compare", label: "比价总表", icon: TableProperties },
  { href: "/tools", label: "工具导航", icon: Wrench },
  { href: "/guides", label: "客户端文档", icon: BookOpen },
  { href: "/about", label: "核验说明", icon: ShieldCheck }
];

export function Layout({ currentPath, children }: LayoutProps) {
  const normalized = currentPath.replace(/\/+$/, "") || "/";

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900">
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-neutral-900 transition-all duration-200 ease-out hover:text-emerald-700"
          >
            <Layers className="h-4 w-4 text-emerald-600" strokeWidth={1.25} />
            <span>机场说明</span>
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-normal text-emerald-700">
              Docs
            </span>
          </a>

          <nav aria-label="主导航" className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? normalized === "/"
                  : normalized.startsWith(item.href);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs sm:text-sm transition-all duration-200 ease-out border ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700 border-emerald-200 font-medium"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 border-transparent"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.25} />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block border-r border-neutral-200 pr-5">
          <div className="sticky top-20 space-y-6 text-xs">
            <div className="space-y-1.5">
              <div className="font-semibold text-neutral-900">快速导航</div>
              <div className="space-y-0.5">
                <a href="/" className={`block rounded-md px-2 py-1.5 ${normalized === "/" ? "bg-emerald-50 text-emerald-700 font-medium" : "text-neutral-600 hover:bg-neutral-100"}`}>
                  总览与入门说明
                </a>
                <a href="/compare" className={`block rounded-md px-2 py-1.5 ${normalized === "/compare" ? "bg-emerald-50 text-emerald-700 font-medium" : "text-neutral-600 hover:bg-neutral-100"}`}>
                  15 家机场比价总表
                </a>
                <a href="/tools" className={`block rounded-md px-2 py-1.5 ${normalized === "/tools" ? "bg-emerald-50 text-emerald-700 font-medium" : "text-neutral-600 hover:bg-neutral-100"}`}>
                  官方客户端与测速工具
                </a>
                <a href="/about" className={`block rounded-md px-2 py-1.5 ${normalized === "/about" ? "bg-emerald-50 text-emerald-700 font-medium" : "text-neutral-600 hover:bg-neutral-100"}`}>
                  核验方法论与免责
                </a>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-neutral-900">客户端中立文档</div>
              <div className="space-y-0.5">
                {neutralGuides.map((g) => (
                  <a
                    key={g.slug}
                    href={`/guides/${g.slug}`}
                    className={`block truncate rounded-md px-2 py-1.5 ${
                      normalized === `/guides/${g.slug}`
                        ? "bg-emerald-50 text-emerald-700 font-medium"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    {g.slug}
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-semibold text-neutral-900">15 家机场资费文档</div>
              <div className="space-y-0.5">
                {airports.map((a) => (
                  <a
                    key={a.slug}
                    href={`/reviews/${a.slug}`}
                    className={`block truncate rounded-md px-2 py-1.5 ${
                      normalized === `/reviews/${a.slug}`
                        ? "bg-emerald-50 text-emerald-700 font-medium"
                        : "text-neutral-600 hover:bg-neutral-100"
                    }`}
                  >
                    {a.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>

      <footer className="border-t border-neutral-200 bg-neutral-50 py-10 text-xs text-neutral-500">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <div className="text-sm font-medium text-neutral-900">机场说明</div>
              <p className="leading-relaxed text-neutral-600">
                2026 年 12 月核验更新。开发者文档风机场资费说明与纯中立客户端配置手册。
              </p>
            </div>
            <div className="space-y-2">
              <div className="font-medium text-neutral-900">热门机场文档</div>
              <ul className="space-y-1.5">
                <li><a href="/reviews/shenxingjiasu" className="hover:text-neutral-900">神行加速文档</a></li>
                <li><a href="/reviews/dalaoyun" className="hover:text-neutral-900">大佬云文档</a></li>
                <li><a href="/reviews/shandianshu" className="hover:text-neutral-900">闪电鼠文档</a></li>
                <li><a href="/reviews/guangsuyun" className="hover:text-neutral-900">光速云文档</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium text-neutral-900">客户端中立文档</div>
              <ul className="space-y-1.5">
                <li><a href="/guides/clash-verge-rev" className="hover:text-neutral-900">Clash Verge Rev 文档</a></li>
                <li><a href="/guides/mihomo-party" className="hover:text-neutral-900">Mihomo Party 文档</a></li>
                <li><a href="/guides/shadowrocket" className="hover:text-neutral-900">Shadowrocket 文档</a></li>
                <li><a href="/guides#error-table" className="hover:text-neutral-900">10054 报错速查</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <div className="font-medium text-neutral-900">工具与核验</div>
              <ul className="space-y-1.5">
                <li><a href="/compare" className="hover:text-neutral-900">15 家比价总表</a></li>
                <li><a href="/tools" className="hover:text-neutral-900">官方工具导航</a></li>
                <li><a href="/about" className="hover:text-neutral-900">核验方法论</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-200 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 机场说明 (jichangshuoming.click) · 资料核验日期 2026-12-07</p>
            <p>部分“去官网”外链含推广参数，实际购买价格与官网一致</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
