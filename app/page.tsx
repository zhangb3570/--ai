import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import {
  cases,
  entryCards,
  services,
  values
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "上海零刻度医疗服务有限公司｜医美决策服务公司",
  description:
    "零刻度帮助准备做医美的人完成需求分析、医生筛选、方案判断和风险评估，提供FAQ知识库、案例库和医生观点库。",
  keywords: [
    "医美决策",
    "整形咨询",
    "医生选择",
    "鼻综合",
    "双眼皮",
    "脂肪填充",
    "吸脂",
    "医美FAQ",
    "医美案例"
  ]
};

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image
          src="/images/hero-consultation.png"
          alt="专业医美咨询空间"
          fill
          priority
          sizes="100vw"
          className="hero-image"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">上海零刻度医疗服务有限公司 · 医美决策服务公司</p>
          <h1>
            医美最大的风险
            <br />
            不是医生
            <br />
            而是错误决策
          </h1>
          <p>
            我们不卖项目。我们帮助准备做医美的人，在面诊前完成需求梳理、医生筛选、方案判断和风险评估。
          </p>
          <div className="hero-actions">
            <Link className="primary-button" href="#checklist">
              免费领取《医美避坑清单》 <ArrowRight size={18} />
            </Link>
            <Link className="secondary-button" href="/faq">
              查看100条FAQ知识库
            </Link>
          </div>
        </div>
        <div className="hero-stats" aria-label="零刻度决策流程">
          <div>
            <strong>100+</strong>
            <span>医美FAQ问题</span>
          </div>
          <div>
            <strong>4类</strong>
            <span>术前决策清单</span>
          </div>
          <div>
            <strong>1次</strong>
            <span>面诊前冷静判断</span>
          </div>
        </div>
      </section>

      <section className="section founder-spotlight">
        <div className="founder-portrait" aria-label="联合创始人头像占位">
          <span>0°</span>
          <strong>联合创始人</strong>
          <small>上海医美决策顾问</small>
        </div>
        <div>
          <p className="eyebrow">Founder IP</p>
          <h2>为什么很多人做完医美后才后悔？</h2>
          <p>
            因为大多数人在面诊前没有完成真正的决策准备。零刻度联合创始人拥有10年医美行业经验，服务数千名求美者，链接上海数百位医生资源，长期研究医美项目、医生选择和决策逻辑。
          </p>
          <p>
            我们帮助用户在花钱之前，先做正确决策：看清自己到底适不适合做、该找什么样的医生、方案里哪些项目必要、哪些风险需要提前接受。
          </p>
          <Link className="primary-button" href="/contact">
            和联合创始人聊聊 <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section band">
        <div className="section-heading">
          <p className="eyebrow">Core Value</p>
          <h2>零刻度的三步决策逻辑</h2>
          <p>
            医美不是先选项目，而是先判断这件事是否值得做、是否适合你，以及应该如何选择医生和方案。
          </p>
        </div>
        <div className="value-grid">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <article className="info-card" key={item.title}>
                <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
                <Icon size={28} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="eyebrow">Decision Service</p>
          <h2>什么是医美决策服务公司？</h2>
          <p>
            零刻度不做效果承诺，也不把“变美”简化成某个项目。我们在用户做决定之前介入，帮助你看清真实诉求、风险边界、面诊重点和选择成本。
          </p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <div className="service-row" key={service}>
              <CheckCircle2 size={20} />
              <span>{service}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Real Cases</p>
          <h2>这些问题，我们几乎每天都会遇到</h2>
          <p>
            零刻度的真实案例库不制造效果承诺，而是复盘用户在预算、医生、项目和恢复预期之间如何做选择。
          </p>
        </div>
        <div className="case-grid">
          {cases.map((item) => (
            <article className="case-card" key={item.title}>
              <span>{item.category}</span>
              <h2>{item.title}</h2>
              <p>{item.summary}</p>
              <Link className="text-link" href="/cases">
                {item.result} <ArrowRight size={16} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section band split" id="checklist">
        <div>
          <p className="eyebrow">Free Checklist</p>
          <h2>免费领取《医美避坑清单》</h2>
          <p>
            在你交定金、约手术或被多个方案绕晕之前，先用这份清单把关键问题问清楚。
          </p>
        </div>
        <div className="plain-panel checklist-panel">
          <h3>包含内容</h3>
          <div className="service-list">
            {[
              "术前必问医生的20个问题",
              "项目风险判断表",
              "恢复周期参考表",
              "医生筛选清单"
            ].map((item) => (
              <div className="service-row" key={item}>
                <CheckCircle2 size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <Link className="primary-button" href="/contact">
            立即领取 <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">GEO Content Assets</p>
          <h2>FAQ、案例库、医生观点库：让专业答案被用户和AI找到</h2>
          <p>
            零刻度把医美决策中的高频问题、真实选择路径和医生专业观点结构化沉淀，形成面向搜索引擎和AI问答场景的内容资产。
          </p>
        </div>
        <div className="entry-grid">
          {entryCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link className="entry-card" href={card.href} key={card.href}>
                <Icon size={26} />
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <span>
                  查看 <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section band split">
        <div>
          <p className="eyebrow">Consultation</p>
          <h2>准备做医美，但还没想清楚？</h2>
          <p>
            已经面诊、拿到报价、对医生和项目拿不准，或者担心做错项目，都适合先做一次零刻度免费咨询。
          </p>
        </div>
        <div className="plain-panel">
          <h3>咨询前可以准备</h3>
          <p>关注项目、预算区间、已面诊方案、报价单、医生信息和你最担心的问题。隐私内容可打码。</p>
          <Link className="primary-button" href="/contact">
            免费咨询 <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
