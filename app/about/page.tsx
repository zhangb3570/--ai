import { PageHero } from "@/components/page-hero";
import { audiencePoints, values } from "@/lib/site-data";

export const metadata = {
  title: "关于我们"
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Zerodegree"
        title="我们希望让医美决策回到清醒、理性和可验证"
        description="上海零刻度医疗服务有限公司专注于医美决策服务，帮助用户在选择项目、医生、机构和方案前建立判断框架。"
      />
      <section className="section split">
        <div>
          <h2>公司定位</h2>
          <p>
            零刻度不是医美机构，也不是单纯内容平台。我们服务于准备做医美整形的用户，围绕术前决策提供信息梳理、方案对比、风险提示与面诊准备。
          </p>
        </div>
        <div className="plain-panel">
          <strong>服务原则</strong>
          <p>先判断是否需要做，再判断适合做什么，最后判断如何选择更稳妥。</p>
        </div>
      </section>
      <section className="section band">
        <div className="section-heading">
          <p className="eyebrow">Who We Serve</p>
          <h2>我们服务的用户</h2>
        </div>
        <div className="value-grid">
          {audiencePoints.map((item) => {
            const Icon = item.icon;
            return (
              <article className="info-card" key={item.text}>
                <Icon size={28} />
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Standards</p>
          <h2>我们的判断标准</h2>
        </div>
        <div className="value-grid">
          {values.map((item) => {
            const Icon = item.icon;
            return (
              <article className="info-card" key={item.title}>
                <Icon size={28} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
