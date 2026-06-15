import Link from "next/link";
import { navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <div className="footer-brand">上海零刻度医疗服务有限公司</div>
        <p>帮助用户在医美整形前，看清需求、风险、医生与方案。</p>
      </div>
      <div className="footer-links">
        {navItems.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
