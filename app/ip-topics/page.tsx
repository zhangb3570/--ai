import { PageHero } from "@/components/page-hero";
import { ipTopicCategories } from "@/lib/ip-topics";

export const metadata = {
  title: "IP选题库"
};

export default function IpTopicsPage() {
  const total = ipTopicCategories.reduce((count, category) => count + category.topics.length, 0);

  return (
    <>
      <PageHero
        eyebrow="Founder IP Topics"
        title={`联合创始人IP选题库 V1：${total}个短视频口播选题`}
        description="围绕“上海医美决策顾问 / 零刻度联合创始人”定位，适配小红书、抖音、视频号、TikTok 和 Instagram Reels，用于行业真相、避坑、案例、医生选择和咨询转化内容。"
      />
      <section className="section faq-list">
        {ipTopicCategories.map((category) => (
          <div key={category.category}>
            <div className="section-heading">
              <p className="eyebrow">{category.topics.length} Topics</p>
              <h2>{category.category}</h2>
              <p>{category.positioning}</p>
            </div>
            <div className="case-grid">
              {category.topics.map((topic) => (
                <article className="case-card" key={`${category.category}-${topic.title}`}>
                  <span>{topic.platforms}</span>
                  <h2>{topic.title}</h2>
                  <p>
                    <strong>爆款开头：</strong>
                    {topic.hook}
                  </p>
                  <p>
                    <strong>核心观点：</strong>
                    {topic.point}
                  </p>
                  <p>
                    <strong>适合拍摄场景：</strong>
                    {topic.scene}
                  </p>
                  <strong>转化引导：{topic.cta}</strong>
                </article>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
