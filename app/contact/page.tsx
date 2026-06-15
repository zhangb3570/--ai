import Link from "next/link";
import { Mail, MessageSquare, Phone } from "lucide-react";
import { PageHero } from "@/components/page-hero";

export const metadata = {
  title: "联系我们"
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="把你的医美问题交给零刻度梳理"
        description="适合在面诊前、方案对比时、准备做项目但不确定风险和边界时联系咨询。"
      />
      <section className="section contact-layout">
        <div className="contact-panel">
          <h2>咨询入口</h2>
          <div className="contact-row">
            <MessageSquare size={22} />
            <div>
              <strong>微信咨询</strong>
              <p>请替换为公司官方微信或企微二维码。</p>
            </div>
          </div>
          <div className="contact-row">
            <Phone size={22} />
            <div>
              <strong>联系电话</strong>
              <p>请替换为公司客服电话。</p>
            </div>
          </div>
          <div className="contact-row">
            <Mail size={22} />
            <div>
              <strong>邮箱</strong>
              <p>contact@zerodegree-med.com</p>
            </div>
          </div>
        </div>
        <form className="contact-form">
          <label>
            称呼
            <input placeholder="请输入你的称呼" />
          </label>
          <label>
            关注项目
            <input placeholder="例如：鼻整形、抗衰、眼修复" />
          </label>
          <label>
            当前阶段
            <select defaultValue="">
              <option value="" disabled>
                请选择
              </option>
              <option>准备了解</option>
              <option>已经面诊</option>
              <option>正在对比方案</option>
              <option>术后或修复咨询</option>
            </select>
          </label>
          <label>
            你的问题
            <textarea placeholder="请简单描述你的诉求、预算、已面诊方案或担心的问题。" />
          </label>
          <Link className="primary-button form-button" href="mailto:contact@zerodegree-med.com">
            发送咨询邮件
          </Link>
        </form>
      </section>
    </>
  );
}
