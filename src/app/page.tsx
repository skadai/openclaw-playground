"use client";

import { useState } from "react";

const features = [
  {
    icon: "✍️",
    title: "AI智能文案",
    desc: "基于爆款模型，一键生成高互动笔记文案，支持多种风格和品类。",
  },
  {
    icon: "📊",
    title: "数据看板",
    desc: "实时追踪笔记数据表现，粉丝增长趋势，精准洞察运营效果。",
  },
  {
    icon: "🔍",
    title: "竞品监控",
    desc: "自动追踪竞品账号动态，分析爆款内容规律，快速复制成功经验。",
  },
  {
    icon: "📅",
    title: "定时发布",
    desc: "智能推荐最佳发布时间，支持批量排期，高效管理内容日历。",
  },
  {
    icon: "🏷️",
    title: "热点话题",
    desc: "实时抓取平台热门话题和关键词，帮你抢占流量先机。",
  },
  {
    icon: "💬",
    title: "评论管理",
    desc: "AI辅助回复评论和私信，提升粉丝互动率，维护社区关系。",
  },
];

const users = [
  { icon: "🛍️", title: "电商卖家", desc: "通过小红书种草带货，提升店铺转化率" },
  { icon: "💄", title: "美妆博主", desc: "高效产出优质内容，快速涨粉变现" },
  { icon: "🏢", title: "品牌方", desc: "系统化管理品牌矩阵账号，统一内容策略" },
  { icon: "📱", title: "自媒体人", desc: "多平台内容分发，最大化内容价值" },
];

const steps = [
  { num: "1", title: "连接账号", desc: "一键绑定小红书账号，安全授权" },
  { num: "2", title: "AI生成内容", desc: "输入主题，AI自动生成图文笔记" },
  { num: "3", title: "智能优化", desc: "数据驱动优化标题、标签和发布时间" },
  { num: "4", title: "持续增长", desc: "自动化运营，持续提升账号影响力" },
];

const faqs = [
  {
    q: "小红书运营助手安全吗？",
    a: "我们采用官方API接口对接，数据加密传输，不会触发平台风控，您的账号安全有保障。",
  },
  {
    q: "AI生成的内容会不会重复？",
    a: "每次生成的内容都是独一无二的，AI会根据您的品牌调性和目标受众定制专属文案。",
  },
  {
    q: "支持多少个账号同时管理？",
    a: "基础版支持3个账号，专业版支持10个，企业版不限数量，满足不同规模需求。",
  },
  {
    q: "可以免费试用吗？",
    a: "新用户可享受7天免费试用，体验全部功能，无需绑定信用卡。",
  },
];

const plans = [
  {
    name: "基础版",
    price: "99",
    period: "/月",
    features: ["3个账号管理", "AI文案生成 50次/月", "基础数据看板", "邮件支持"],
    highlight: false,
  },
  {
    name: "专业版",
    price: "299",
    period: "/月",
    features: ["10个账号管理", "AI文案生成 无限次", "高级数据分析", "竞品监控", "定时发布", "专属客服"],
    highlight: true,
  },
  {
    name: "企业版",
    price: "联系我们",
    period: "",
    features: ["不限账号数量", "全部功能", "API接口", "定制化开发", "专属客户成功经理"],
    highlight: false,
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-xl font-bold text-red-500">📕 小红书运营助手</span>
          <a href="#pricing" className="rounded-full bg-red-500 text-white px-5 py-2 text-sm font-medium hover:bg-red-600 transition">
            免费试用
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-24 px-6 text-center bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            AI驱动的<span className="text-red-500">小红书</span>运营神器
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            智能文案生成、数据分析、竞品监控，一站式解决小红书运营难题。<br />
            让每一篇笔记都成为爆款。
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#pricing" className="rounded-full bg-red-500 text-white px-8 py-3 text-base font-medium hover:bg-red-600 transition">
              7天免费试用
            </a>
            <a href="#features" className="rounded-full border border-gray-300 text-gray-700 px-8 py-3 text-base font-medium hover:bg-gray-50 transition">
              了解更多
            </a>
          </div>
          <p className="mt-4 text-sm text-gray-400">无需信用卡 · 随时取消</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900">核心功能</h2>
          <p className="mt-3 text-center text-gray-500">全方位赋能你的小红书运营</p>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition">
                <div className="text-3xl">{f.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="mt-2 text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Users */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900">谁在使用</h2>
          <p className="mt-3 text-center text-gray-500">各行各业的运营人都在用</p>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {users.map((u) => (
              <div key={u.title} className="bg-white p-6 rounded-2xl text-center hover:shadow-md transition">
                <div className="text-4xl">{u.icon}</div>
                <h3 className="mt-4 font-semibold text-gray-900">{u.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900">四步开始</h2>
          <p className="mt-3 text-center text-gray-500">简单几步，开启高效运营之旅</p>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-12 h-12 rounded-full bg-red-500 text-white text-xl font-bold flex items-center justify-center mx-auto">{s.num}</div>
                <h3 className="mt-4 font-semibold text-gray-900">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900">选择方案</h2>
          <p className="mt-3 text-center text-gray-500">灵活定价，按需选择</p>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((p) => (
              <div key={p.name} className={`rounded-2xl p-8 ${p.highlight ? "bg-red-500 text-white ring-4 ring-red-200 scale-105" : "bg-white border border-gray-200"} transition`}>
                <h3 className={`text-lg font-semibold ${p.highlight ? "text-white" : "text-gray-900"}`}>{p.name}</h3>
                <div className="mt-4">
                  <span className={`text-4xl font-bold ${p.highlight ? "text-white" : "text-gray-900"}`}>
                    {p.price === "联系我们" ? "" : "¥"}{p.price}
                  </span>
                  <span className={`text-sm ${p.highlight ? "text-red-100" : "text-gray-400"}`}>{p.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {p.features.map((feat) => (
                    <li key={feat} className={`text-sm flex items-center gap-2 ${p.highlight ? "text-red-50" : "text-gray-600"}`}>
                      <span>✓</span> {feat}
                    </li>
                  ))}
                </ul>
                <button className={`mt-8 w-full py-3 rounded-full font-medium text-sm transition ${p.highlight ? "bg-white text-red-500 hover:bg-red-50" : "bg-red-500 text-white hover:bg-red-600"}`}>
                  {p.price === "联系我们" ? "联系销售" : "立即开始"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900">常见问题</h2>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition">
                  <span className="font-medium text-gray-900">{faq.q}</span>
                  <span className="text-gray-400 text-xl">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-sm text-gray-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 bg-gray-900 text-gray-400 text-sm text-center">
        <p>© 2026 小红书运营助手 · 让运营更简单</p>
      </footer>
    </>
  );
}
