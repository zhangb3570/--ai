import { PageHero } from "@/components/page-hero";
import { cases } from "@/lib/site-data";

export const metadata = {
  title: "案例库"
};

export default function CasesPage() {
  return (
    <>
      <PageHero
        eyebrow="Cases"
        title="从真实决策场景里，看见医美选择的复杂度"
        description="案例库用于展示决策过程与判断方法，具体内容已做隐私化和场景化处理。"
      />
      <section className="section case-grid">
        {cases.map((item) => (
          <article className="case-card" key={item.title}>
            <span>{item.category}</span>
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
            <strong>{item.result}</strong>
          </article>
        ))}
      </section>
    </>
  );
}
