export type Lang = "en" | "fa";

const email = "roozbehmohammadi1384@gmail.com";

export type SkillItem = {
  name: string;
  logo?: string;
  icon?: string;
  color?: string;
};

const en = {
  meta: {
    title: "Roozbeh Mohammadi — Odoo Developer & Backend Engineer",
    description:
      "Roozbeh Mohammadi — Odoo developer and backend engineer specialising in custom module development, API integration and AI-assisted business workflows.",
  },
  langLabel: "EN",
  nav: [
    { label: "Home", href: "#home", icon: "home" },
    { label: "Skills", href: "#skills", icon: "code" },
    { label: "Projects", href: "#projects", icon: "grid" },
    { label: "Modules", href: "#modules", icon: "box" },
    { label: "Contact", href: "#contact", icon: "mail" },
  ],
  hero: {
    eyebrow: "Introduction",
    name: "Roozbeh Mohammadi",
    roleA: "Odoo Developer",
    amp: "&",
    roleB: "Backend Engineer",
    description:
      "I design and deliver business systems built on Odoo, Python and artificial intelligence — from requirements analysis through to production deployment.",
    primary: "View projects",
    secondary: "Contact me",
    status: "Available for new projects",
    stack: "Python · Odoo · AI",
  },
  skills: [
    { icon: "code", name: "Python", detail: "Django & FastAPI", tone: "blue" },
    { icon: "box", name: "Odoo", detail: "Custom development", tone: "violet" },
    { icon: "server", name: "Backend", detail: "APIs & integration", tone: "teal" },
    { icon: "cloud", name: "DevOps", detail: "Docker & Linux", tone: "sky" },
  ],
  projectsSection: {
    title: "Selected Projects",
  },
  skillsSection: {
    overline: "Technical skills",
    title: "Skills & Tools",
  },
  skillLevels: [
    {
      label: "Expert",
      count: "4",
      items: [
        { name: "Python", logo: "python" },
        { name: "Odoo", logo: "odoo" },
        { name: "Odoo ORM & Views", icon: "grid", color: "#714B67" },
        { name: "AI & LLM", icon: "spark", color: "#7C5CFF" },
      ] as SkillItem[],
    },
    {
      label: "Proficient",
      count: "12",
      items: [
        { name: "Django", logo: "django" },
        { name: "PostgreSQL", logo: "postgresql" },
        { name: "SQL Server", icon: "database", color: "#CC2927" },
        { name: "Docker", logo: "docker" },
        { name: "Git & GitHub", logo: "git" },
        { name: "Nginx", logo: "nginx" },
        { name: "PowerShell", icon: "terminal", color: "#5391FE" },
        { name: "HTML", logo: "html5" },
        { name: "CSS", logo: "css" },
        { name: "JavaScript", logo: "javascript" },
        { name: "XML", icon: "code", color: "#E37933" },
        { name: "QWeb", icon: "browser", color: "#714B67" },
      ] as SkillItem[],
    },
    {
      label: "Daily use",
      count: "7",
      items: [
        { name: "Linux", logo: "linux" },
        { name: "Bash", logo: "gnubash" },
        { name: "Windows", icon: "window", color: "#0078D4" },
        { name: "VS Code", icon: "code", color: "#007ACC" },
        { name: "Excel", icon: "table", color: "#217346" },
        { name: "Word", icon: "doc", color: "#2B579A" },
        { name: "VMware", logo: "vmware" },
      ] as SkillItem[],
    },
  ],
  projects: [
    {
      name: "ABAN AI",
      description:
        "An AI agent for Odoo that operates either on local models or through external language-model APIs. It supports voice commands, complex reporting and a live-chat widget on the Odoo website, and integrates with every installed module.",
      icon: "code",
      tags: ["Odoo", "AI", "Python"],
    },
    {
      name: "EDMS",
      description:
        "An engineering document management system with configurable approval workflows and role-based access control, developed as a complete document platform for technical teams.",
      icon: "doc",
      tags: ["Odoo", "Documents", "Workflow"],
    },
    {
      name: "Persian Calendar",
      description:
        "Converts every Gregorian date in Odoo to the Jalali calendar, covering views, reports, automation rules and the date picker.",
      icon: "calendar",
      tags: ["Odoo", "Localization"],
    },
    {
      name: "Stage Access",
      description:
        "Defines access restrictions for each stage of any kanban view through the user interface, without requiring code changes.",
      icon: "grid",
      tags: ["Odoo", "Access control"],
    },
  ],
  modulesSection: {
    overline: "Developed in-house",
    title: "Odoo Modules",
    compat: {
      label: "Odoo 19 compatible",
      note: "Extendable to other versions",
    },
    ask: "Request details",
    showAll: "Show all modules",
    showLess: "Show fewer modules",
  },
  modules: [
    {
      name: "ABAN AI",
      description:
        "An AI agent for Odoo. It runs on local models or external APIs, supports voice commands and complex reporting, and can be embedded as a live-chat widget on the Odoo website. Compatible with all installed modules.",
      version: "Odoo 19",
      icon: "code",
      status: "Available",
    },
    {
      name: "EDMS",
      description:
        "An engineering document archive with configurable approval workflows and role-based access control.",
      version: "Odoo 19",
      icon: "doc",
      status: "Available",
    },
    {
      name: "Persian Calendar",
      description:
        "Displays Jalali dates across forms, lists, reports and the date picker, while preserving standard filters.",
      version: "Odoo 19",
      icon: "calendar",
      status: "Available",
    },
    {
      name: "User Font Switcher",
      description:
        "Applies Persian fonts to the Odoo interface, with the preference stored for each user.",
      version: "Odoo 19",
      icon: "type",
      status: "Available",
    },
    {
      name: "Stage Access",
      description:
        "Defines access restrictions for each stage of any kanban view, configured from the interface.",
      version: "Odoo 19",
      icon: "grid",
      status: "Available",
    },
    {
      name: "App Icon Theme",
      description:
        "Displays each application with its icon on a glass background and a blue palette, with reorderable icon positions.",
      version: "Odoo 19",
      icon: "box",
      status: "Available",
    },
    {
      name: "Barber Package",
      description:
        "A complete barbershop management suite covering appointments, staff, services and payments for multi-barber businesses.",
      version: "Odoo 19",
      icon: "scissors",
      status: "Available",
    },
    {
      name: "Gym Package",
      description:
        "Gym management with memberships and scheduling, supporting multiple halls within a single database.",
      version: "Odoo 19",
      icon: "dumbbell",
      status: "Available",
    },
    {
      name: "Real Estate Package",
      description:
        "Property and listing management supporting multiple agents within one workspace.",
      version: "Odoo 19",
      icon: "home",
      status: "Available",
    },
    {
      name: "Matrix Access",
      description:
        "Defines access rights for all models through a matrix interface, without writing code.",
      version: "Odoo 19",
      icon: "key",
      status: "In development",
    },
  ],
  contact: {
    overline: "Contact",
    title: "Let's discuss your project.",
    body: "Describe the workflow that is limiting your operations, and I will outline how I would approach it.",
    button: "Send an email",
    email,
    phone: "0901 440 6647",
    links: { github: "GitHub", email: "Email", phone: "Phone" },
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
      "روزبه محمدی — توسعه‌دهنده اودو و مهندس بک‌اند، متخصص توسعه ماژول‌های اختصاصی، یکپارچه‌سازی API و راهکارهای هوش مصنوعی برای جریان‌های کاری سازمانی.",
  },
  langLabel: "فا",
  nav: [
    { label: "خانه", href: "#home", icon: "home" },
    { label: "مهارت‌ها", href: "#skills", icon: "code" },
    { label: "پروژه‌ها", href: "#projects", icon: "grid" },
    { label: "ماژول‌ها", href: "#modules", icon: "box" },
    { label: "تماس", href: "#contact", icon: "mail" },
  ],
  hero: {
    eyebrow: "معرفی",
    name: "روزبه محمدی",
    roleA: "توسعه‌دهنده اودو",
    amp: "و",
    roleB: "مهندس بک‌اند",
    description:
      "راهکارهای کسب‌وکار را بر پایه Odoo، پایتون و هوش مصنوعی طراحی و پیاده‌سازی می‌کنم؛ از تحلیل نیازمندی‌ها تا استقرار در محیط عملیاتی.",
    primary: "مشاهده پروژه‌ها",
    secondary: "تماس با من",
    status: "آماده همکاری در پروژه‌های جدید",
    stack: "Python · Odoo · AI",
  },
  skills: [
    { icon: "code", name: "Python", detail: "Django و FastAPI", tone: "blue" },
    { icon: "box", name: "Odoo", detail: "توسعه اختصاصی", tone: "violet" },
    { icon: "server", name: "بک‌اند", detail: "API و یکپارچه‌سازی", tone: "teal" },
    { icon: "cloud", name: "DevOps", detail: "داکر و لینوکس", tone: "sky" },
  ],
  projectsSection: {
    title: "پروژه‌های منتخب",
  },
  skillsSection: {
    overline: "مهارت‌های فنی",
    title: "مهارت‌ها و ابزارها",
  },
  skillLevels: [
    {
      label: "متخصص",
      count: "۴",
      items: [
        { name: "Python", logo: "python" },
        { name: "Odoo", logo: "odoo" },
        { name: "Odoo ORM & Views", icon: "grid", color: "#714B67" },
        { name: "AI & LLM", icon: "spark", color: "#7C5CFF" },
      ] as SkillItem[],
    },
    {
      label: "مسلط",
      count: "۱۲",
      items: [
        { name: "Django", logo: "django" },
        { name: "PostgreSQL", logo: "postgresql" },
        { name: "SQL Server", icon: "database", color: "#CC2927" },
        { name: "Docker", logo: "docker" },
        { name: "Git & GitHub", logo: "git" },
        { name: "Nginx", logo: "nginx" },
        { name: "PowerShell", icon: "terminal", color: "#5391FE" },
        { name: "HTML", logo: "html5" },
        { name: "CSS", logo: "css" },
        { name: "JavaScript", logo: "javascript" },
        { name: "XML", icon: "code", color: "#E37933" },
        { name: "QWeb", icon: "browser", color: "#714B67" },
      ] as SkillItem[],
    },
    {
      label: "استفاده روزانه",
      count: "۷",
      items: [
        { name: "Linux", logo: "linux" },
        { name: "Bash", logo: "gnubash" },
        { name: "Windows", icon: "window", color: "#0078D4" },
        { name: "VS Code", icon: "code", color: "#007ACC" },
        { name: "Excel", icon: "table", color: "#217346" },
        { name: "Word", icon: "doc", color: "#2B579A" },
        { name: "VMware", logo: "vmware" },
      ] as SkillItem[],
    },
  ],
  projects: [
    {
      name: "ABAN AI",
      description:
        "یک عامل هوش مصنوعی برای اودو که به‌صورت محلی یا از طریق API مدل‌های زبانی فعالیت می‌کند. این ماژول از فرمان صوتی، گزارش‌گیری پیچیده و ویجت گفت‌وگوی زنده در وب‌سایت پشتیبانی می‌کند و با تمام ماژول‌های نصب‌شده یکپارچه می‌شود.",
      icon: "code",
      tags: ["اودو", "هوش مصنوعی", "پایتون"],
    },
    {
      name: "EDMS",
      description:
        "سامانه مدیریت اسناد مهندسی با گردش تأیید قابل تعریف و کنترل دسترسی مبتنی بر نقش که به‌صورت یک سکوی کامل مدیریت اسناد برای تیم‌های فنی توسعه یافته است.",
      icon: "doc",
      tags: ["اودو", "اسناد", "گردش کار"],
    },
    {
      name: "تقویم شمسی",
      description:
        "تمام تاریخ‌های میلادی اودو را به تقویم شمسی تبدیل می‌کند؛ شامل نماها، گزارش‌ها، قواعد خودکار و انتخاب‌کننده تاریخ.",
      icon: "calendar",
      tags: ["اودو", "بومی‌سازی"],
    },
    {
      name: "دسترسی مرحله",
      description:
        "برای هر مرحله از نمای کانبان محدودیت دسترسی تعریف می‌کند؛ از طریق رابط کاربری و بدون نیاز به تغییر کد.",
      icon: "grid",
      tags: ["اودو", "کنترل دسترسی"],
    },
  ],
  modulesSection: {
    overline: "توسعه اختصاصی",
    title: "ماژول‌های اودو",
    compat: {
      label: "سازگار با Odoo 19",
      note: "قابل توسعه برای نسخه‌های دیگر",
    },
    ask: "درخواست اطلاعات",
    showAll: "نمایش همه ماژول‌ها",
    showLess: "نمایش کمتر",
  },
  modules: [
    {
      name: "ABAN AI",
      description:
        "عامل هوش مصنوعی برای اودو که روی مدل‌های محلی یا APIهای بیرونی اجرا می‌شود، از فرمان صوتی و گزارش‌گیری پیچیده پشتیبانی می‌کند و به‌صورت ویجت گفت‌وگوی زنده در وب‌سایت اودو قابل جای‌گذاری است. سازگار با تمام ماژول‌های نصب‌شده.",
      version: "Odoo 19",
      icon: "code",
      status: "موجود",
    },
    {
      name: "EDMS",
      description: "بایگانی اسناد مهندسی با گردش تأیید قابل تعریف و کنترل دسترسی مبتنی بر نقش.",
      version: "Odoo 19",
      icon: "doc",
      status: "موجود",
    },
    {
      name: "تقویم شمسی",
      description:
        "تاریخ شمسی را در فرم‌ها، لیست‌ها، گزارش‌ها و انتخاب‌کننده تاریخ نمایش می‌دهد و فیلترهای استاندارد را حفظ می‌کند.",
      version: "Odoo 19",
      icon: "calendar",
      status: "موجود",
    },
    {
      name: "تغییر فونت کاربر",
      description: "فونت‌های فارسی را روی رابط اودو اعمال می‌کند و ترجیح هر کاربر را ذخیره می‌کند.",
      version: "Odoo 19",
      icon: "type",
      status: "موجود",
    },
    {
      name: "دسترسی مرحله",
      description: "برای هر مرحله از نمای کانبان محدودیت دسترسی تعریف می‌کند؛ از طریق رابط کاربری.",
      version: "Odoo 19",
      icon: "grid",
      status: "موجود",
    },
    {
      name: "تم آیکون برنامه‌ها",
      description:
        "آیکون هر برنامه را با پس‌زمینه شیشه‌ای و پالت آبی نمایش می‌دهد و امکان تغییر ترتیب آیکون‌ها را فراهم می‌کند.",
      version: "Odoo 19",
      icon: "box",
      status: "موجود",
    },
    {
      name: "بسته آرایشگاه",
      description:
        "راهکار کامل مدیریت آرایشگاه شامل نوبت‌دهی، پرسنل، خدمات و پرداخت برای کسب‌وکارهای چند آرایشگری.",
      version: "Odoo 19",
      icon: "scissors",
      status: "موجود",
    },
    {
      name: "بسته باشگاه",
      description: "مدیریت باشگاه با عضویت و برنامه‌ریزی، با پشتیبانی از چند سالن در یک پایگاه داده.",
      version: "Odoo 19",
      icon: "dumbbell",
      status: "موجود",
    },
    {
      name: "بسته املاک",
      description: "مدیریت املاک و فایل‌های ملکی با پشتیبانی از چند مشاور در یک محیط کاری.",
      version: "Odoo 19",
      icon: "home",
      status: "موجود",
    },
    {
      name: "دسترسی ماتریسی",
      description: "دسترسی همه مدل‌ها را از طریق یک رابط ماتریسی و بدون نیاز به کدنویسی تعریف می‌کند.",
      version: "Odoo 19",
      icon: "key",
      status: "در حال توسعه",
    },
  ],
  contact: {
    overline: "تماس",
    title: "درباره پروژه خود گفت‌وگو کنیم.",
    body: "جریان کاری‌ای را که روند عملیات را محدود کرده است شرح دهید تا رویکرد پیشنهادی خود را ارائه کنم.",
    button: "ارسال ایمیل",
    email,
    phone: "0901 440 6647",
    links: { github: "گیت‌هاب", email: "ایمیل", phone: "تلفن" },
  },
  footer: {
    rights: "همه حقوق محفوظ است.",
    backToTop: "بازگشت به بالا",
  },
};

export const content: Record<Lang, typeof en> = { en, fa };
