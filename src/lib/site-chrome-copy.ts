export type SiteChromeLanguage = "pt-BR" | "en" | "pt-PT" | "es" | "ja" | "zh";

export type SiteChromeCopy = {
  installApp: string;
  installAppShort: string;
  lightTheme: string;
  darkTheme: string;
  openMenu: string;
  closeMenu: string;
  signInOrCreateAccount: string;
};

const siteChromeCopy: Record<SiteChromeLanguage, SiteChromeCopy> = {
  "pt-BR": {
    installApp: "Instalar aplicativo",
    installAppShort: "Instalar app",
    lightTheme: "Tema claro",
    darkTheme: "Tema escuro",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    signInOrCreateAccount: "Entrar ou criar conta",
  },
  en: {
    installApp: "Install app",
    installAppShort: "Install app",
    lightTheme: "Light theme",
    darkTheme: "Dark theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    signInOrCreateAccount: "Sign in or create an account",
  },
  "pt-PT": {
    installApp: "Instalar aplicação",
    installAppShort: "Instalar app",
    lightTheme: "Tema claro",
    darkTheme: "Tema escuro",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    signInOrCreateAccount: "Iniciar sessão ou criar conta",
  },
  es: {
    installApp: "Instalar aplicación",
    installAppShort: "Instalar app",
    lightTheme: "Tema claro",
    darkTheme: "Tema oscuro",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    signInOrCreateAccount: "Iniciar sesión o crear una cuenta",
  },
  ja: {
    installApp: "アプリをインストール",
    installAppShort: "インストール",
    lightTheme: "ライトテーマ",
    darkTheme: "ダークテーマ",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
    signInOrCreateAccount: "ログインまたはアカウントを作成",
  },
  zh: {
    installApp: "安装应用",
    installAppShort: "安装应用",
    lightTheme: "浅色主题",
    darkTheme: "深色主题",
    openMenu: "打开菜单",
    closeMenu: "关闭菜单",
    signInOrCreateAccount: "登录或创建账号",
  },
};

export function getSiteChromeCopy(language: SiteChromeLanguage): SiteChromeCopy {
  return siteChromeCopy[language];
}
