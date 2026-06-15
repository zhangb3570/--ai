import {
  BookOpen,
  ClipboardCheck,
  FileSearch,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users
} from "lucide-react";

export { faqCategories, faqItems } from "./faq-data";

export const navItems = [
  { href: "/", label: "首页" },
  { href: "/about", label: "联合创始人" },
  { href: "/cases", label: "真实案例" },
  { href: "/doctors", label: "医生观点" },
  { href: "/faq", label: "FAQ知识库" },
  { href: "/contact", label: "免费咨询" }
];

export const values = [
  {
    icon: ShieldCheck,
    title: "先判断该不该做",
    body: "很多人最大的损失不是手术失败，而是不该做却做了。"
  },
  {
    icon: FileSearch,
    title: "再判断适不适合",
    body: "同一个项目，不同基础条件结果完全不同。"
  },
  {
    icon: ClipboardCheck,
    title: "最后判断怎么选",
    body: "医生、方案和恢复预期，比价格更重要。"
  }
];

export const services = [
  "术前需求梳理：把“想变好看”拆成可判断的具体问题",
  "项目适配评估：判断项目是否匹配基础条件、预算和恢复周期",
  "方案对比清单：对医生、机构、材料、费用和风险进行逐项核验",
  "面诊准备陪跑：带着追问清单面诊，避免被单一方案牵着走"
];

export const cases = [
  {
    title: "鼻综合预算3万怎么选？",
    category: "鼻综合决策",
    summary: "预算明确时，更要判断钱应该花在鼻梁、鼻尖、鼻基底还是医生经验上。",
    result: "查看案例详情"
  },
  {
    title: "双眼皮修复应该找谁？",
    category: "眼部修复",
    summary: "修复前先判断失败原因、恢复阶段和医生修复经验，而不是只看名气。",
    result: "查看案例详情"
  },
  {
    title: "脂肪填充真的能维持多久？",
    category: "脂肪填充",
    summary: "维持时间不是唯一问题，填充量、层次、成活率和长期比例更关键。",
    result: "查看案例详情"
  },
  {
    title: "吸脂后反弹怎么办？",
    category: "吸脂塑形",
    summary: "吸脂不是减肥，术前要判断脂肪类型、皮肤回缩能力和长期体重管理。",
    result: "查看案例详情"
  }
];

export const doctorViews = [
  {
    title: "真正有效的面诊，不是问“我适合做什么”",
    doctor: "整形外科医生观点",
    excerpt: "用户更应该带着明确诉求、可接受边界和过往史去面诊，让医生判断医学可行性，而不是把审美目标完全外包给一次面诊。"
  },
  {
    title: "抗衰项目没有万能解，先分清松、垂、凹、皱",
    doctor: "皮肤科医生观点",
    excerpt: "不同衰老表现对应不同干预方式。把所有问题归结为一个项目，往往会造成期待错位，也会放大不必要的预算。"
  },
  {
    title: "修复手术的第一步，是判断值不值得修",
    doctor: "修复方向医生观点",
    excerpt: "修复不是简单重做。组织条件、瘢痕、心理预期和恢复窗口都需要纳入决策，过早行动可能带来新的风险。"
  }
];

export const entryCards = [
  {
    href: "/faq",
    icon: BookOpen,
    title: "FAQ知识库",
    body: "沉淀高频医美问题，覆盖项目、风险、恢复、面诊与费用判断，提升搜索和AI问答可识别度。"
  },
  {
    href: "/cases",
    icon: Sparkles,
    title: "案例库",
    body: "不展示单一效果承诺，而是展示真实决策路径，帮助用户理解如何比较方案和识别风险。"
  },
  {
    href: "/doctors",
    icon: Stethoscope,
    title: "医生观点库",
    body: "把医生专业判断转化为用户能理解的问题框架，校准项目预期和面诊追问方向。"
  },
  {
    href: "/contact",
    icon: MessageCircle,
    title: "联系咨询",
    body: "适合面诊前、方案对比中、报价不确定或担心风险时，把你的问题交给零刻度梳理。"
  }
];

export const founders = [
  {
    name: "联合创始人｜决策服务主理人",
    role: "负责用户咨询体系与决策方法论",
    bio: "长期研究医美用户从种草、面诊到最终选择的完整链路，主导零刻度的术前咨询流程、需求拆解模型和用户决策清单。"
  },
  {
    name: "联合创始人｜内容风控主理人",
    role: "负责FAQ、案例库与医生观点库建设",
    bio: "围绕医美项目、风险提示、医生观点和案例复盘搭建内容体系，让零刻度在搜索引擎和AI问答场景中持续输出可信答案。"
  }
];

export const stats = [
  { value: "01", label: "先判断该不该做" },
  { value: "02", label: "再判断适不适合" },
  { value: "03", label: "最后判断怎么选" }
];

export const audiencePoints = [
  { icon: Users, text: "准备做医美整形，但不确定项目是否适合自己" },
  { icon: ClipboardCheck, text: "已经面诊多个方案，需要理清差异与风险" },
  { icon: FileSearch, text: "想提前了解医生、机构、材料和恢复周期" }
];
