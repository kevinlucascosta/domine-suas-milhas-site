export type SiteLanguage = "pt-BR" | "en" | "pt-PT" | "es" | "ja" | "zh";

type LocalizedRoute = {
  path: string;
  title: string;
  titles: Record<SiteLanguage, string>;
};

export const siteRoutes: readonly LocalizedRoute[] = [
  { path: "/", title: "Milhas Rotadas — Domine suas Milhas", titles: { "pt-BR": "Milhas Rotadas — Domine suas Milhas", en: "Milhas Rotadas — Master Your Miles", "pt-PT": "Milhas Rotadas — Domine as suas Milhas", es: "Milhas Rotadas — Domina tus Millas", ja: "Milhas Rotadas — マイルを使いこなそう", zh: "Milhas Rotadas — 精通里程" } },
  { path: "/como-funciona", title: "Como funciona", titles: { "pt-BR": "Como funciona", en: "How it works", "pt-PT": "Como funciona", es: "Cómo funciona", ja: "使い方", zh: "使用方法" } },
  { path: "/cadastro", title: "Comece sua jornada", titles: { "pt-BR": "Comece sua jornada", en: "Start your journey", "pt-PT": "Comece a sua jornada", es: "Comienza tu viaje", ja: "学習を始める", zh: "开始学习" } },
  { path: "/boas-vindas", title: "Boas-vindas", titles: { "pt-BR": "Boas-vindas", en: "Welcome", "pt-PT": "Boas-vindas", es: "Te damos la bienvenida", ja: "ようこそ", zh: "欢迎" } },
  { path: "/painel", title: "Painel do aluno", titles: { "pt-BR": "Painel do aluno", en: "Student dashboard", "pt-PT": "Painel do aluno", es: "Panel del alumno", ja: "学習ダッシュボード", zh: "学员面板" } },
  { path: "/curso", title: "Conteúdo do curso", titles: { "pt-BR": "Conteúdo do curso", en: "Course content", "pt-PT": "Conteúdo do curso", es: "Contenido del curso", ja: "コース内容", zh: "课程内容" } },
  { path: "/aula", title: "Sala de aula", titles: { "pt-BR": "Sala de aula", en: "Classroom", "pt-PT": "Sala de aula", es: "Aula", ja: "レッスン", zh: "课堂" } },
  { path: "/ferramentas", title: "Simulador de pontos", titles: { "pt-BR": "Simulador de pontos", en: "Points simulator", "pt-PT": "Simulador de pontos", es: "Simulador de puntos", ja: "ポイントシミュレーター", zh: "积分模拟器" } },
  { path: "/comparador", title: "Comparador", titles: { "pt-BR": "Comparador", en: "Comparison tool", "pt-PT": "Comparador", es: "Comparador", ja: "比較ツール", zh: "比较工具" } },
  { path: "/missoes", title: "Missões", titles: { "pt-BR": "Missões", en: "Missions", "pt-PT": "Missões", es: "Misiones", ja: "ミッション", zh: "任务" } },
  { path: "/quiz", title: "Quiz", titles: { "pt-BR": "Quiz", en: "Quiz", "pt-PT": "Quiz", es: "Cuestionario", ja: "クイズ", zh: "测验" } },
  { path: "/projeto-final", title: "Projeto final", titles: { "pt-BR": "Projeto final", en: "Final project", "pt-PT": "Projeto final", es: "Proyecto final", ja: "最終プロジェクト", zh: "结业项目" } },
  { path: "/progresso", title: "Seu progresso", titles: { "pt-BR": "Seu progresso", en: "Your progress", "pt-PT": "O seu progresso", es: "Tu progreso", ja: "学習の進捗", zh: "学习进度" } },
  { path: "/perfil", title: "Perfil", titles: { "pt-BR": "Perfil", en: "Profile", "pt-PT": "Perfil", es: "Perfil", ja: "プロフィール", zh: "个人资料" } },
  { path: "/certificado", title: "Certificado", titles: { "pt-BR": "Certificado", en: "Certificate", "pt-PT": "Certificado", es: "Certificado", ja: "修了証", zh: "证书" } },
  { path: "/checkout", title: "Checkout", titles: { "pt-BR": "Checkout", en: "Checkout", "pt-PT": "Checkout", es: "Pago", ja: "お支払い", zh: "结账" } },
  { path: "/redefinir-senha", title: "Redefinir senha", titles: { "pt-BR": "Redefinir senha", en: "Reset password", "pt-PT": "Redefinir palavra-passe", es: "Restablecer contraseña", ja: "パスワードを再設定", zh: "重置密码" } },
] as const;

const localizedLegalTitles: Record<string, Record<SiteLanguage, string>> = {
  "/privacidade": { "pt-BR": "Privacidade", en: "Privacy", "pt-PT": "Privacidade", es: "Privacidad", ja: "プライバシー", zh: "隐私" },
  "/cookies": { "pt-BR": "Cookies", en: "Cookies", "pt-PT": "Cookies", es: "Cookies", ja: "Cookie", zh: "Cookie" },
  "/termos": { "pt-BR": "Termos de uso", en: "Terms of use", "pt-PT": "Termos de utilização", es: "Términos de uso", ja: "利用規約", zh: "使用条款" },
  "/reembolso": { "pt-BR": "Reembolso", en: "Refunds", "pt-PT": "Reembolsos", es: "Reembolsos", ja: "返金", zh: "退款" },
  "/direitos": { "pt-BR": "Seus direitos", en: "Your rights", "pt-PT": "Os seus direitos", es: "Tus derechos", ja: "お客様の権利", zh: "你的权利" },
};

export function localizedRouteTitle(path: string, language: SiteLanguage) {
  return localizedLegalTitles[path]?.[language] ?? siteRoutes.find((route) => route.path === path)?.titles[language] ?? siteRoutes[0].titles[language];
}

export function localizedSiteTitle(language: SiteLanguage) {
  const brand = "Milhas Rotadas";
  const descriptor: Record<SiteLanguage, string> = {
    "pt-BR": "Domine suas Milhas",
    en: "Master Your Miles",
    "pt-PT": "Domine as suas Milhas",
    es: "Domina tus Millas",
    ja: "マイルを使いこなそう",
    zh: "精通里程",
  };
  return `${brand} — ${descriptor[language]}`;
}

export function localizedSiteDescription(language: SiteLanguage) {
  const descriptions: Record<SiteLanguage, string> = {
    "pt-BR": "Milhas Rotadas — Domine suas Milhas: aulas, ferramentas e uma jornada de aprendizagem do básico ao avançado.",
    en: "Milhas Rotadas — Master Your Miles: lessons, tools, and a learning journey from beginner to advanced.",
    "pt-PT": "Milhas Rotadas — Domine as suas Milhas: aulas, ferramentas e um percurso de aprendizagem do básico ao avançado.",
    es: "Milhas Rotadas — Domina tus Millas: clases, herramientas y un recorrido de aprendizaje desde lo básico hasta lo avanzado.",
    ja: "Milhas Rotadas — マイルを使いこなそう。基礎から応用まで学べるレッスンとツールを提供します。",
    zh: "Milhas Rotadas — 精通里程：课程、工具和从入门到进阶的学习之旅。",
  };
  return descriptions[language];
}

export const publicSiteRoutes = siteRoutes.filter(
  (route) => route.path !== "/painel",
);
