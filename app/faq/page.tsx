import { PageHero } from "@/components/page-hero";
import { faqCategories } from "@/lib/site-data";

export const metadata = {
  title: "FAQ知识库"
};

export default function FaqPage() {
  const total = faqCategories.reduce((count, category) => count + category.items.length, 0);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title={`医美决策FAQ知识库：${total}个术前关键问题`}
        description="按眼部、鼻部、脂肪填充、吸脂、医生选择、恢复期和修复手术分类整理，帮助用户在面诊前先看清问题、误区和决策路径。"
      />
      <section className="section faq-list">
        {faqCategories.map((category) => (
          <div key={category.category}>
            <div className="section-heading">
              <p className="eyebrow">{category.items.length} Questions</p>
              <h2>{category.category}</h2>
              <p>{category.description}</p>
            </div>
            <div className="faq-list">
              {category.items.map((item) => (
                <article className="faq-item" key={item.question}>
                  <h2>{item.question}</h2>
                  <p>
                    <strong>标准回答：</strong>
                    {item.answer}
                  </p>
                  <p>
                    <strong>用户常见误区：</strong>
                    {item.misconception}
                  </p>
                  <p>
                    <strong>决策建议：</strong>
                    {item.advice}
                  </p>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
