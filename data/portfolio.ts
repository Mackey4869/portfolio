export type Locale = "ja" | "en"

export type NavItem = { id: string; label: string }
export type SkillItem = { name: string; level: "Professional" | "Project" | "Academic"; detail: string }
export type SkillGroup = { title: string; items: SkillItem[] }

export type PortfolioContent = {
  meta: { title: string; description: string; updated: string }
  navigation: NavItem[]
  labels: Record<"skip" | "menu" | "contents" | "close" | "language" | "github" | "companyOutcome" | "contribution", string>
  skillLevelLabels: Record<SkillItem["level"], string>
  hero: { eyebrow: string; name: string; role: string; lead: string; profileLabel: string; facts: Array<{ label: string; value: string }>; experienceLabel: string; emailLabel: string }
  experience: {
    kicker: string; title: string; company: string; role: string; period: string; service: string
    serviceDescription: string; outcome: string; contribution: string[]
    links: Array<{ label: string; href: string }>
  }
  research: { kicker: string; title: string; status: string; summary: string; scopes: Array<{ title: string; items: string[] }> }
  projects: { kicker: string; title: string; items: Array<{ title: string; category: string; description: string; facts: string[]; contribution: string; technologies: string[]; result?: string; links?: Array<{ label: string; href: string }> }> }
  skills: { kicker: string; title: string; legendLabel: string; groups: SkillGroup[]; engineeringTitle: string; engineering: string[] }
  qualifications: { kicker: string; title: string; achieved: string; learning: string; items: Array<{ title: string; detail: string; type: "achieved" | "learning" }> }
  leadership: { kicker: string; title: string; items: Array<{ title: string; meta: string; description: string; link?: { label: string; href: string } }> }
  contact: { kicker: string; title: string; githubLabel: string; githubHandle: string; emailLabel: string; email: string }
  footer: { updated: string; copyright: string }
}

const navigation = ["about", "experience", "research", "projects", "skills", "qualifications", "leadership", "contact"]
const experienceLinksJa = [
  { label: "企業サイト", href: "https://nititech.jp/" },
  { label: "製品ページ", href: "https://nititech.jp/lp/brest-ai-academy/" },
  { label: "プレスリリース", href: "https://prtimes.jp/main/html/rd/p/000000015.000151759.html" },
]
const experienceLinksEn = [
  { label: "Company", href: "https://nititech.jp/en/" },
  { label: "Product", href: "https://nititech.jp/lp/brest-ai-academy/" },
  { label: "Press release", href: "https://prtimes.jp/main/html/rd/p/000000015.000151759.html" },
]
export const githubUrl = "https://github.com/Mackey4869"

export const portfolioContent: Record<Locale, PortfolioContent> = {
  ja: {
    meta: { title: "Mackey Tomy | Software Engineer", description: "AI・Webプロダクトの実務開発とコンピュータサイエンス研究に取り組む、ソフトウェアエンジニア兼情報系学生のポートフォリオ。", updated: "2026.12.01" },
    navigation: navigation.map((id) => ({ id, label: ({ about: "自己紹介", experience: "実務経験", research: "研究・技術", projects: "チーム開発", skills: "スキル", qualifications: "資格・学習", leadership: "リーダーシップ", contact: "連絡先" } as Record<string, string>)[id] })),
    labels: { skip: "本文へスキップ", menu: "メニューを開く", contents: "目次", close: "メニューを閉じる", language: "表示言語を切り替える", github: "GitHubを見る", companyOutcome: "導入実績", contribution: "担当" },
    skillLevelLabels: { Professional: "実務", Project: "開発経験", Academic: "研究・授業" },
    hero: {
      eyebrow: "ポートフォリオ / 2026", name: "Mackey Tomy", role: "ソフトウェアエンジニア / 情報系学生",
      lead: "教育分野のWebサービス開発に携わりながら、大学で機械学習を用いた研究に取り組んでいます。",
      profileLabel: "プロフィール概要", facts: [{ label: "実務", value: "教育分野のWebサービス開発" }, { label: "研究", value: "画像分析・機械学習" }, { label: "職種", value: "ソフトウェアエンジニア" }, { label: "学業", value: "情報系学生" }], experienceLabel: "実務経験", emailLabel: "メール",
    },
    experience: {
      kicker: "01", title: "Webサービスの開発と改善",
      company: "NITI Technology", role: "ソフトウェアエンジニア", period: "継続中", service: "ブレストAIアカデミー",
      serviceDescription: "学習塾向けAI学習Webアプリの開発・改善に携わっています。",
      outcome: "ブレストグループ全14校舎の中学3年生約400名に本番導入されています。",
      contribution: ["フロントエンドを中心とした開発・改善", "バックエンドの一部機能の実装・修正", "インフラ環境の更新・保守", "不具合の調査・修正と継続的な改善"],
      links: experienceLinksJa,
    },
    research: {
      kicker: "02", title: "研究で扱う技術と範囲", status: "Research",
      summary: "画像データを対象に、データ収集・実装・評価までの一連の工程を扱っています。",
      scopes: [
        { title: "技術", items: ["Python", "機械学習", "画像分析"] },
        { title: "データ・実装", items: ["回答収集UI", "画像データ管理", "少量データを用いた判定"] },
        { title: "評価", items: ["データ分割", "評価方法の設計", "実験結果の分析"] },
      ],
    },
    projects: {
      kicker: "03", title: "チーム開発",
      items: [
        { title: "SAGA IGNITE / AKATSUKIプロジェクト", category: "チーム開発 / アプリケーション開発", description: "経済産業省「AKATSUKIプロジェクト」佐賀エリアのSAGA IGNITEに、4名のチームで参加しています。", facts: ["2026年8月〜現在", "4名チーム", "佐賀エリア"], contribution: "アプリケーション開発を担当しています。", technologies: ["アプリケーション開発"], links: [{ label: "SAGA IGNITE", href: "https://saga-ignite.studio.site/" }, { label: "AKATSUKIプロジェクト", href: "https://mitouteki.jp/r7/" }] },
        { title: "ガバイソン2025春", category: "ハッカソン / チーム開発", description: "5名のチームでWebアプリケーションを開発したハッカソンプロジェクトです。", facts: ["2025年2月", "5名チーム", "短期開発"], contribution: "チームメンバーとして、企画から実装・発表までの開発に参加しました。", technologies: ["Webアプリケーション", "チーム開発"], result: "特別賞", links: [{ label: "GitHub", href: "https://github.com/sgupge2545/gabaithon202502saga2" }, { label: "開催概要", href: "https://note.com/kimura_it/n/nd8185c1ccd2d" }] },
      ],
    },
    skills: {
      kicker: "04", title: "スキル", legendLabel: "経験区分",
      groups: [
        { title: "FE", items: [
          { name: "TypeScript", level: "Professional", detail: "1年以上。Reactを用いたWeb開発とAPI連携。" }, { name: "React", level: "Professional", detail: "本番Webサービスの機能開発・改善。" }, { name: "Vite / Tailwind CSS", level: "Professional", detail: "1年以上。開発環境とUI実装で使用。" }, { name: "Next.js / Vue.js", level: "Project", detail: "個人・チーム開発で使用。" },
        ] },
        { title: "BE", items: [
          { name: "Node.js / Hono", level: "Professional", detail: "API開発、外部サービスとの連携。" }, { name: "REST API", level: "Professional", detail: "半年以上。設計・実装・デバッグを経験。" }, { name: "PostgreSQL / Drizzle", level: "Professional", detail: "本番・個人開発でのデータ管理。" }, { name: "Python / SQL", level: "Academic", detail: "研究、データ処理、授業で使用。" },
        ] },
        { title: "AI", items: [
          { name: "Prompt Engineering", level: "Professional", detail: "1年以上。用途に応じた応答設計と改善。" }, { name: "LLM Application", level: "Professional", detail: "OpenAI API・Gemini APIを使った機能開発。" }, { name: "RAG / Embedding", level: "Professional", detail: "検索と生成を組み合わせた機能開発。" }, { name: "Multimodal AI", level: "Professional", detail: "画像を扱うAI機能の開発。" },
        ] },
        { title: "その他", items: [
          { name: "AWS", level: "Professional", detail: "S3、Lambda、RDS、CloudWatchなどを利用。" }, { name: "Git / GitHub", level: "Professional", detail: "ブランチ・PRベースのチーム開発。" }, { name: "Vitest / Playwright", level: "Professional", detail: "自動テストと品質確認。" }, { name: "Docker / CI", level: "Project", detail: "環境構築と継続的インテグレーション。" },
        ] },
      ], engineeringTitle: "開発経験", engineering: ["REST API設計", "外部API連携", "LLM連携", "テスト・デバッグ", "アジャイル・スクラム", "本番環境の保守"],
    },
    qualifications: { kicker: "05", title: "資格・学習", achieved: "取得済み", learning: "学習中", items: [
      { title: "G検定", detail: "日本ディープラーニング協会", type: "achieved" }, { title: "TOEIC L&R 760", detail: "英語での技術情報収集にも活用", type: "achieved" }, { title: "応用情報技術者試験", detail: "体系的なCS・IT知識を学習中", type: "learning" }, { title: "AtCoder Beginner Contest", detail: "アルゴリズムとデータ構造の学習を継続", type: "learning" },
    ] },
    leadership: { kicker: "06", title: "リーダーシップ・学習支援", items: [
      { title: "写真部 部長", meta: "約100名規模", description: "イベントの企画・運営、メンバー管理、企業との調整を担当。参加しやすい活動づくりに取り組みました。", link: { label: "写真部の活動を見る（Instagram）", href: "https://www.instagram.com/sagauni_photo/" } }, { title: "学習アドバイザー", meta: "大学", description: "演習を支援し、学生からの質問に対応。相手の理解度に合わせて技術的な内容を説明しています。" },
    ] },
    contact: { kicker: "07", title: "連絡先", githubLabel: "GitHub", githubHandle: "@Mackey4869", emailLabel: "メール", email: "tomytech626@gmail.com" },
    footer: { updated: "最終更新", copyright: "Mackey Tomy. All rights reserved." },
  },
  en: {
    meta: { title: "Mackey Tomy | Software Engineer", description: "Portfolio of a software engineer and computer science student working on production AI and web products and computer science research.", updated: "2026.12.01" },
    navigation: navigation.map((id) => ({ id, label: id.charAt(0).toUpperCase() + id.slice(1) })),
    labels: { skip: "Skip to content", menu: "Open menu", contents: "Contents", close: "Close menu", language: "Switch display language", github: "View GitHub", companyOutcome: "Public product outcome", contribution: "My responsibilities" },
    skillLevelLabels: { Professional: "Professional", Project: "Development", Academic: "Research / Coursework" },
    hero: { eyebrow: "PORTFOLIO / 2026", name: "Mackey Tomy", role: "Software Engineer / Computer Science Student", lead: "I contribute to web service development in education while pursuing machine learning research at university.", profileLabel: "Profile summary", facts: [{ label: "Work", value: "Web service development in education" }, { label: "Research", value: "Image analysis and machine learning" }, { label: "Profession", value: "Software Engineer" }, { label: "Study", value: "Computer Science Student" }], experienceLabel: "Experience", emailLabel: "Email" },
    experience: {
      kicker: "01", title: "Web Service Development & Improvement", company: "NITI Technology", role: "Software Engineer", period: "Ongoing", service: "Brest AI Academy", serviceDescription: "I contribute to the development and improvement of an AI learning web app for tutoring schools.", outcome: "The service is in production for around 400 ninth-grade students across all 14 Brest Group locations.",
      contribution: ["Frontend-focused development and improvement", "Implementation and maintenance of selected backend features", "Infrastructure updates and maintenance", "Bug investigation, fixes, and continuous improvement"],
      links: experienceLinksEn,
    },
    research: { kicker: "02", title: "Research Technologies & Scope", status: "Research", summary: "I work across the full workflow for image data, from data collection and implementation to evaluation.", scopes: [
      { title: "Technologies", items: ["Python", "Machine Learning", "Image Analysis"] },
      { title: "Data & Implementation", items: ["Response Collection UI", "Image Data Management", "Methods for Limited Data"] },
      { title: "Evaluation", items: ["Data Splitting", "Evaluation Design", "Result Analysis"] },
    ] },
    projects: { kicker: "03", title: "Team Development", items: [
      { title: "SAGA IGNITE / AKATSUKI Project", category: "Team Development / Application Development", description: "Participating as part of a four-person team in SAGA IGNITE, the Saga-area program of METI's AKATSUKI Project.", facts: ["August 2026–Present", "Four-person team", "Saga Area"], contribution: "Responsible for application development.", technologies: ["Application Development"], links: [{ label: "SAGA IGNITE", href: "https://saga-ignite.studio.site/" }, { label: "AKATSUKI Project", href: "https://mitouteki.jp/r7/" }] },
      { title: "Gabaithon Spring 2025", category: "Hackathon / Team Development", description: "A hackathon project where a five-person team developed a web application.", facts: ["February 2025", "Five-person team", "Rapid development"], contribution: "I participated in the project as a team member, from planning through implementation and presentation.", technologies: ["Web Application", "Team Development"], result: "Special Prize", links: [{ label: "GitHub", href: "https://github.com/sgupge2545/gabaithon202502saga2" }, { label: "Event Overview", href: "https://note.com/kimura_it/n/nd8185c1ccd2d" }] },
    ] },
    skills: { kicker: "04", title: "Skills", legendLabel: "Experience", groups: [
      { title: "FE", items: [{ name: "TypeScript", level: "Professional", detail: "1+ year in React development and API integration." }, { name: "React", level: "Professional", detail: "Production feature development and improvement." }, { name: "Vite / Tailwind CSS", level: "Professional", detail: "1+ year in tooling and UI implementation." }, { name: "Next.js / Vue.js", level: "Project", detail: "Personal and team projects." }] },
      { title: "BE", items: [{ name: "Node.js / Hono", level: "Professional", detail: "API development and external integrations." }, { name: "REST API", level: "Professional", detail: "6+ months of design and implementation." }, { name: "PostgreSQL / Drizzle", level: "Professional", detail: "Production and personal project data." }, { name: "Python / SQL", level: "Academic", detail: "Research, data processing, and coursework." }] },
      { title: "AI", items: [{ name: "Prompt Engineering", level: "Professional", detail: "1+ year designing task-specific responses." }, { name: "LLM Application", level: "Professional", detail: "OpenAI and Gemini API features." }, { name: "RAG / Embedding", level: "Professional", detail: "Retrieval combined with generation." }, { name: "Multimodal AI", level: "Professional", detail: "AI features that process images." }] },
      { title: "Other", items: [{ name: "AWS", level: "Professional", detail: "S3, Lambda, RDS, CloudWatch, and more." }, { name: "Git / GitHub", level: "Professional", detail: "Branch- and PR-based teamwork." }, { name: "Vitest / Playwright", level: "Professional", detail: "Automated quality checks." }, { name: "Docker / CI", level: "Project", detail: "Environment setup and integration." }] },
    ], engineeringTitle: "Engineering Experience", engineering: ["REST API Design", "External API Integration", "LLM Integration", "Testing & Debugging", "Agile / Scrum", "Production Maintenance"] },
    qualifications: { kicker: "05", title: "Qualifications & Learning", achieved: "Qualifications", learning: "Currently Learning", items: [{ title: "JDLA Deep Learning for GENERAL", detail: "Japan Deep Learning Association", type: "achieved" }, { title: "TOEIC L&R 760", detail: "Also used for technical information", type: "achieved" }, { title: "Applied Information Technology Engineer", detail: "Studying structured CS and IT knowledge", type: "learning" }, { title: "AtCoder Beginner Contest", detail: "Algorithms and data structures", type: "learning" }] },
    leadership: { kicker: "06", title: "Leadership & Teaching", items: [{ title: "Photography Club President", meta: "Around 100 members", description: "Led event planning, operations, member coordination, and communication with partner companies.", link: { label: "View club activities on Instagram", href: "https://www.instagram.com/sagauni_photo/" } }, { title: "Teaching Assistant", meta: "University", description: "Support exercises and student questions, adapting explanations to each learner." }] },
    contact: { kicker: "07", title: "Contact", githubLabel: "GitHub", githubHandle: "@Mackey4869", emailLabel: "Email", email: "tomytech626@gmail.com" },
    footer: { updated: "Last updated", copyright: "Mackey Tomy. All rights reserved." },
  },
}
