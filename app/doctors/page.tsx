import { PageHero } from "@/components/page-hero";
import { doctorViews } from "@/lib/site-data";

export const metadata = {
  title: "医生观点库"
};

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Doctor Views"
        title="用医生视角校准项目期待"
        description="医生观点库聚合医美决策中高频出现的专业判断，帮助用户避免把营销话术当成医学结论。"
      />
      <section className="section article-list">
        {doctorViews.map((item) => (
          <article className="article-card" key={item.title}>
            <p className="eyebrow">{item.doctor}</p>
            <h2>{item.title}</h2>
            <p>{item.excerpt}</p>
          </article>
        ))}
      </section>
    </>
  );
}
