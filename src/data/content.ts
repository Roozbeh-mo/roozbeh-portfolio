export type Lang = "en" | "fa";

const en = {
  meta: {
    title: "Roozbeh Mohammadi — Odoo Developer & Backend Engineer",
    description:
      "Roozbeh Mohammadi — Odoo developer and backend engineer building custom modules, APIs and AI-assisted business workflows.",
  },
  langLabel: "EN",
  nav: [
    { label: "Home", href: "#home", icon: "home" },
    { label: "Projects", href: "#projects", icon: "grid" },
    { label: "Modules", href: "#modules", icon: "box" },
    { label: "About", href: "#about", icon: "user" },
    { label: "Contact", href: "#contact", icon: "mail" },
  ],
  hero: {
    eyebrow: "Hello, I'm",
    name: "Roozbeh Mohammadi",
    roleA: "Odoo Developer",
    amp: "&",
    roleB: "Backend Engineer",
    description:
      "Building business solutions with Odoo, Python and AI — from the first workflow sketch to a module running in production.",
    primary: "View projects",
    secondary: "Contact me",
    status: "Open to new projects",
    stack: "Python · Odoo · AI",
  },
  portrait: {
    alt: "Roozbeh Mohammadi",
    badge: "Odoo 19 ready",
  },
  skills: [
    { icon: "code", name: "Python", detail: "Django & FastAPI", tone: "blue" },
    { icon: "box", name: "Odoo", detail: "Custom modules", tone: "violet" },
    { icon: "server", name: "Backend", detail: "APIs & systems", tone: "teal" },
    { icon: "cloud", name: "DevOps", detail: "Docker & Linux", tone: "sky" },
  ],
  projectsSection: {
    title: "Featured Projects",
    seeAll: "See all",
  },
  projects: [
    {
      name: "ABAN AI",
      description: "AI assistant integration for Odoo workflows, powered by a provider-agnostic LLM layer.",
      mark: "A",
      href: "https://github.com/Roozbeh-mo",
      tags: ["Odoo", "AI", "Python"],
    },
    {
      name: "EDMS",
      description: "Engineering document management with revisions, approvals and role-based access.",
      mark: "ED",
      href: "https://github.com/Roozbeh-mo",
      tags: ["Odoo", "Documents", "Workflow"],
    },
    {
      name: "Persian Calendar",
      description: "Native Persian (Jalali) dates for Odoo views, reports and automation rules.",
      mark: "۱۴",
      href: "https://github.com/Roozbeh-mo",
      tags: ["Odoo", "Localization"],
    },
    {
      name: "Module Toolkit",
      description: "Reusable scaffolding, migrations and CI helpers that keep Odoo modules maintainable.",
      mark: "MT",
      href: "https://github.com/Roozbeh-mo",
      tags: ["Odoo", "DevOps", "Tooling"],
    },
  ],
  modulesSection: {
    overline: "Tools I've built",
    title: "Odoo Modules",
    intro: "Small, focused modules that remove friction from everyday Odoo work.",
    store: "Module store",
    ask: "Ask about this module",
    status: "Coming soon",
  },
  modules: [
    {
      name: "Persian Calendar",
      description: "Persian date support across Odoo forms, lists and reports, without breaking standard filters.",
      version: "Odoo 19",
      icon: "calendar",
    },
    {
      name: "User Font Switcher",
      description: "Let each user pick the interface font that is easiest for them to read.",
      version: "Odoo 19",
      icon: "doc",
    },
  ],
  about: {
    overline: "A little about me",
    title: "Engineering with a business mindset.",
    body: "I start by understanding how a team actually works, then shape that process into software people trust. Most of my work lives in Odoo customization, Python services and the glue between them.",
    stats: [
      { value: "Odoo", label: "Module development" },
      { value: "Python", label: "Backend systems" },
      { value: "AI", label: "Practical integrations" },
    ],
  },
  contact: {
    overline: "Let's connect",
    title: "Have a project in mind?",
    body: "Tell me about the workflow that is slowing you down — I'll tell you how I'd approach it.",
    button: "Send me an email",
    links: { github: "GitHub", linkedin: "LinkedIn", email: "Email" },
  },
  footer: {
    rights: "All rights reserved.",
    backToTop: "Back to top",
  },
};

const fa: typeof en = {
  meta: {
    title: "روزبه محمدی — توسعه‌دهنده اودو و مهندس بک‌اند",
    description:
      "روزبه محمدی — توسعه‌دهنده اودو و مهندس بک‌اند؛ ساخت ماژول‌های اختصاصی، API و راهکارهای هوش مصنوعی برای جریان‌های کاری واقعی.",
  },
  langLabel: "فا",
  nav: [
    { label: "خانه", href: "#home", icon: "home" },
    { label: "پروژه‌ها", href: "#projects", icon: "grid" },
    { label: "ماژول‌ها", href: "#modules", icon: "box" },
    { label: "درباره من", href: "#about", icon: "user" },
    { label: "تماس", href: "#contact", icon: "mail" },
  ],
  hero: {
    eyebrow: "سلام، من",
    name: "روزبه محمدی",
    roleA: "توسعه‌دهنده اودو",
    amp: "و",
    roleB: "مهندس بک‌اند",
    description:
      "ساخت راهکارهای کسب‌وکار با Odoo، Python و هوش مصنوعی — از اولین طرح جریان کار تا ماژولی که در محیط واقعی اجرا می‌شود.",
    primary: "مشاهده پروژه‌ها",
    secondary: "تماس با من",
    status: "پذیرای پروژه‌های جدید",
    stack: "Python · Odoo · AI",
  },
  portrait: {
    alt: "روزبه محمدی",
    badge: "آماده برای Odoo 19",
  },
  skills: [
    { icon: "code", name: "Python", detail: "Django و FastAPI", tone: "blue" },
    { icon: "box", name: "Odoo", detail: "ماژول‌های اختصاصی", tone: "violet" },
    { icon: "server", name: "بک‌اند", detail: "API و سیستم‌ها", tone: "teal" },
    { icon: "cloud", name: "DevOps", detail: "داکر و لینوکس", tone: "sky" },
  ],
  projectsSection: {
    title: "پروژه‌های شاخص",
    seeAll: "مشاهده همه",
  },
  projects: [
    {
      name: "ABAN AI",
      description: "دستیار هوش مصنوعی متصل به جریان‌های کاری اودو، با لایه‌ای مستقل از ارائه‌دهنده مدل.",
      mark: "A",
      href: "https://github.com/Roozbeh-mo",
      tags: ["اودو", "هوش مصنوعی", "پایتون"],
    },
    {
      name: "EDMS",
      description: "مدیریت اسناد مهندسی با نسخه‌بندی، گردش تأیید و دسترسی نقش‌محور.",
      mark: "ED",
      href: "https://github.com/Roozbeh-mo",
      tags: ["اودو", "اسناد", "گردش کار"],
    },
    {
      name: "تقویم شمسی",
      description: "تاریخ شمسی بومی در نماها، گزارش‌ها و قواعد خودکار اودو.",
      mark: "۱۴",
      href: "https://github.com/Roozbeh-mo",
      tags: ["اودو", "بومی‌سازی"],
    },
    {
      name: "جعبه‌ابزار ماژول",
      description: "ابزارهای آماده‌سازی، مهاجرت و CI برای نگه‌داشتن ماژول‌های اودو قابل نگهداری.",
      mark: "MT",
      href: "https://github.com/Roozbeh-mo",
      tags: ["اودو", "DevOps", "ابزار"],
    },
  ],
  modulesSection: {
    overline: "ابزارهایی که ساخته‌ام",
    title: "ماژول‌های اودو",
    intro: "ماژول‌های کوچک و متمرکز که اصطکاک کار روزمره با اودو را کم می‌کنند.",
    store: "فروشگاه ماژول",
    ask: "درباره این ماژول بپرسید",
    status: "به‌زودی",
  },
  modules: [
    {
      name: "تقویم شمسی",
      description: "پشتیبانی از تاریخ شمسی در فرم‌ها، لیست‌ها و گزارش‌های اودو، بدون شکستن فیلترهای استاندارد.",
      version: "Odoo 19",
      icon: "calendar",
    },
    {
      name: "تغییر فونت کاربر",
      description: "هر کاربر فونتی را انتخاب کند که خواندن رابط کاربری برایش راحت‌تر است.",
      version: "Odoo 19",
      icon: "doc",
    },
  ],
  about: {
    overline: "کمی درباره من",
    title: "مهندسی با نگاه کسب‌وکاری",
    body: "کار را با شناخت روش واقعی کار تیم شروع می‌کنم و بعد آن فرایند را به نرم‌افزاری تبدیل می‌کنم که بشود به آن اعتماد کرد. بیشتر کارم در سفارشی‌سازی اودو، سرویس‌های پایتون و اتصال این دو می‌گذرد.",
    stats: [
      { value: "اودو", label: "توسعه ماژول" },
      { value: "پایتون", label: "سیستم‌های بک‌اند" },
      { value: "هوش مصنوعی", label: "یکپارچه‌سازی کاربردی" },
    ],
  },
  contact: {
    overline: "بیایید در ارتباط باشیم",
    title: "پروژه‌ای در ذهن دارید؟",
    body: "از جریان کاری‌ای بگویید که سرعتتان را گرفته؛ من می‌گویم چطور به آن نزدیک می‌شوم.",
    button: "برای من ایمیل بفرست",
    links: { github: "گیت‌هاب", linkedin: "لینکدین", email: "ایمیل" },
  },
  footer: {
    rights: "همه حقوق محفوظ است.",
    backToTop: "بازگشت به بالا",
  },
};

export const content: Record<Lang, typeof en> = { en, fa };
