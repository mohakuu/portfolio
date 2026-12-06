/**
 * サイト全体の設定。
 * ページの文章は content/ 以下の Markdown で管理し、ここにはナビゲーションなどの共通設定だけを置く。
 */
export const site = {
  name: "MOHAKU",
  title: "MOHAKU — Portfolio",
  description:
    "山梨出身のWebエンジニアのポートフォリオサイト。フロントエンドからバックエンドまで、幅広い技術スタックでWebアプリケーションの開発を行っています。",
  nav: [
    { href: "/about", label: "About" },
    { href: "/works", label: "Works" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ],
  social: [{ label: "GitHub", href: "https://github.com/mohakuu" }],
} as const;
