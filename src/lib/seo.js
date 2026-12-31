import { defaultLocale, locales } from "./i18n.js";

export const siteUrl = "https://atlasclaw.ai";
export const siteLastModified = "2026-12-31";

const defaultSocialImagePath = "/og/atlasclaw-social.svg";
const brandLogoPath = "/images/brand/atlasclaw-icon.png";

const localeMetadata = {
  en: {
    ogLocale: "en_US",
    languageName: "English",
    keywords: [
      "AtlasClaw",
      "open source AI agent framework",
      "enterprise AI agent framework",
      "multi-user AI agent",
      "governed AI agent execution",
      "provider extension platform",
      "provider-based integrations",
      "Provider Management model routing",
      "embedded AI agent",
      "floating AI assistant",
      "dynamic context matching",
      "OS and software EOL EOS CVE analysis",
      "Ops Advisory provider",
      "Document Audit provider",
      "local document desensitization",
      "tokenless startup",
      "self-service access tokens",
      "webhook AI integration",
      "SSO",
      "RBAC",
      "enterprise-approved LLM",
      "SmartCMP provider",
      "Jira provider"
    ],
    softwareFeatures: [
      "Multi-user deployment with per-user workspace, session, memory, and attachment isolation",
      "SSO, OIDC, DingTalk, host-cookie, and local authentication with fine-grained RBAC and self-service personal access tokens",
      "Provider Extension Platform supporting sandboxed UI extensions, typed HTTP APIs, Agent Host, cluster-shared cache, and Core-managed relational storage",
      "Provider Management with global instance activation, three-tier model routing, tokenless startup, and per-Key x Model usage analytics",
      "Embedded menu, context-aware floating assistant, and config surfaces with host-cookie session isolation",
      "Reference providers including SmartCMP cloud operations, Ops Advisory for OS and software EOS/EOL/ELS and High/Critical CVE reviews, and Document Audit with local CPU desensitization"
    ]
  },
  zh: {
    ogLocale: "zh_CN",
    languageName: "Chinese",
    keywords: [
      "AtlasClaw",
      "开源 AI Agent 框架",
      "企业级 AI Agent 框架",
      "多用户 AI Agent",
      "受控执行",
      "权限治理",
      "Provider 扩展平台",
      "Provider 集成",
      "Provider 管理与模型路由",
      "嵌入式 AI Agent",
      "悬浮 AI 助手",
      "动态 Context 匹配",
      "操作系统与软件 EOL EOS ELS CVE 分析",
      "Ops Advisory",
      "AtlasClaw 文档智鉴",
      "本地离线文档脱敏",
      "零 Token 启动",
      "个人访问令牌",
      "Webhook AI 集成",
      "企业受控大模型",
      "SmartCMP",
      "Jira"
    ],
    softwareFeatures: [
      "多用户统一部署，会话、记忆、附件与产物按用户工作区物理隔离",
      "支持 SSO、OIDC、钉钉、host-cookie 与本地认证，提供细粒度 RBAC 与全用户自助访问令牌",
      "Provider 扩展平台支持左侧导航 UI 工作台、托管 HTTP API、Agent Host、跨节点共享缓存与核心托管关系存储",
      "Provider 管理支持全局启停、三层模型路由、零 Token 启动与按 API Key x 模型维度的真实 Token 统计",
      "支持独立菜单、上下文感知悬浮助手与配置内嵌形态，提供 host-cookie 会话与多租户隔离",
      "内置 SmartCMP 云管、Ops Advisory 操作系统/软件 EOS·EOL·ELS 与 High/Critical CVE 分析，以及文档智鉴（audit-report）本地脱敏审核参考实现"
    ]
  }
};

/**
 * Returns an absolute site URL while preserving AtlasClaw's trailing-slash route contract.
 *
 * @param {string} pathname Route pathname beginning with a slash.
 * @returns {string} Fully qualified atlasclaw.ai URL.
 */
export function absoluteUrl(pathname) {
  return new URL(pathname, siteUrl).href;
}

/**
 * Builds the language-specific path for the current page.
 *
 * @param {string} pathname Current route pathname.
 * @param {string} currentLocale Locale currently rendering the page.
 * @param {string} targetLocale Locale that should replace the current prefix.
 * @returns {string} Route pathname for the target locale.
 */
export function localizePath(pathname, currentLocale, targetLocale) {
  const prefix = `/${currentLocale}/`;
  if (!pathname.startsWith(prefix)) {
    return `/${targetLocale}/`;
  }
  return pathname.replace(prefix, `/${targetLocale}/`);
}

/**
 * Creates canonical and alternate URLs for a localized AtlasClaw route.
 *
 * @param {string} pathname Current localized route pathname.
 * @param {string} currentLocale Locale currently rendering the page.
 * @returns {{canonicalUrl: string, alternates: Array<{locale: string, href: string}>, xDefaultUrl: string}}
 * SEO URLs for canonical, hreflang alternates, and the page-specific x-default.
 */
export function buildLocalizedSeoUrls(pathname, currentLocale) {
  const alternates = locales.map((locale) => ({
    locale,
    href: absoluteUrl(locale === currentLocale ? pathname : localizePath(pathname, currentLocale, locale))
  }));

  return {
    canonicalUrl: absoluteUrl(pathname),
    alternates,
    xDefaultUrl: absoluteUrl(localizePath(pathname, currentLocale, defaultLocale))
  };
}

/**
 * Returns Open Graph language metadata for a page locale.
 *
 * @param {string} locale Page locale.
 * @returns {{ogLocale: string, languageName: string, keywords: string[], softwareFeatures: string[]}} Locale SEO metadata.
 */
export function getLocaleSeoMetadata(locale) {
  return localeMetadata[locale] ?? localeMetadata[defaultLocale];
}

/**
 * Converts a localized route into schema.org breadcrumb items.
 *
 * @param {object} params Breadcrumb parameters.
 * @param {string} params.lang Page locale.
 * @param {string} params.pathname Current route pathname.
 * @param {object} params.content Locale content bundle from siteContent.
 * @returns {Array<{name: string, item: string}>} Ordered breadcrumb entries.
 */
export function buildBreadcrumbItems({ lang, pathname, content }) {
  const routePath = pathname.replace(new RegExp(`^/${lang}/?`), "").replace(/\/$/, "");
  const segments = routePath ? routePath.split("/") : [];
  const labels = buildRouteLabels(content);
  const items = [{ name: content.nav.home, item: absoluteUrl(`/${lang}/`) }];

  let currentPath = `/${lang}/`;
  for (const segment of segments) {
    currentPath += `${segment}/`;
    items.push({
      name: labels[segment] ?? titleCase(segment),
      item: absoluteUrl(currentPath)
    });
  }

  return items;
}

/**
 * Builds JSON-LD graph data for search engines and generative AI answer engines (SEO + GEO).
 *
 * @param {object} params Structured data parameters.
 * @param {string} params.lang Page locale.
 * @param {string} params.pathname Current route pathname.
 * @param {string} params.title Rendered page title.
 * @param {string} params.description Rendered page description.
 * @param {object} params.content Locale content bundle from siteContent.
 * @param {string[]} [params.keywords] Page-specific search keywords.
 * @param {string} [params.socialImagePath] Page-specific social preview image path.
 * @param {string} [params.dateModified] ISO date string for the page's latest update.
 * @param {Array<{
 *   headline: string,
 *   description: string,
 *   datePublished: string,
 *   url: string,
 *   keywords?: string[]
 * }>} [params.articles] Article-like entries represented as TechArticle nodes.
 * @param {Array<{question: string, answer: string}>} [params.faqs] Visible page FAQ pairs for FAQPage JSON-LD.
 * @returns {string} JSON-LD graph serialized for an application/ld+json script tag.
 */
export function buildStructuredData({
  lang,
  pathname,
  title,
  description,
  content,
  keywords,
  socialImagePath,
  dateModified = siteLastModified,
  articles = [],
  faqs = []
}) {
  const canonicalUrl = absoluteUrl(pathname);
  const localeSeo = getLocaleSeoMetadata(lang);
  const pageKeywords = keywords ?? localeSeo.keywords;
  const breadcrumbItems = buildBreadcrumbItems({ lang, pathname, content });
  const pageId = `${canonicalUrl}#webpage`;
  const softwareId = `${siteUrl}/#software`;
  const articleNodes = articles.map((article) => ({
    "@type": "TechArticle",
    "@id": `${article.url}#techarticle`,
    headline: article.headline,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    url: article.url,
    inLanguage: localeSeo.languageName,
    keywords: (article.keywords ?? pageKeywords).join(", "),
    isPartOf: { "@id": pageId },
    about: { "@id": softwareId },
    publisher: { "@id": `${siteUrl}/#organization` }
  }));
  const faqNode =
    faqs.length > 0
      ? {
          "@type": "FAQPage",
          "@id": `${canonicalUrl}#faq`,
          url: canonicalUrl,
          inLanguage: localeSeo.languageName,
          isPartOf: { "@id": pageId },
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer
            }
          }))
        }
      : null;

  const graph = [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: content.meta.siteName,
      description: content.meta.defaultDescription,
      inLanguage: localeSeo.languageName,
      about: { "@id": softwareId },
      publisher: { "@id": `${siteUrl}/#organization` }
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: content.meta.siteName,
      url: siteUrl,
      logo: absoluteUrl(brandLogoPath),
      sameAs: [
        "https://github.com/CloudChef/atlasclaw",
        "https://github.com/CloudChef/atlasclaw-providers",
        "https://github.com/CloudChef/atlasclaw-doc",
        "https://github.com/CloudChef/atlasclaw-web"
      ]
    },
    {
      "@type": "SoftwareApplication",
      "@id": softwareId,
      name: content.meta.siteName,
      applicationCategory: "DeveloperApplication",
      applicationSubCategory: "Enterprise AI Agent Framework",
      operatingSystem: "Linux, macOS, Windows",
      url: siteUrl,
      description: content.meta.defaultDescription,
      inLanguage: localeSeo.languageName,
      license: "https://opensource.org/licenses/Apache-2.0",
      isAccessibleForFree: true,
      codeRepository: "https://github.com/CloudChef/atlasclaw",
      featureList: localeSeo.softwareFeatures,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD"
      },
      publisher: { "@id": `${siteUrl}/#organization` }
    },
    {
      "@type": articleNodes.length > 0 ? "CollectionPage" : "WebPage",
      "@id": pageId,
      url: canonicalUrl,
      name: title,
      description,
      dateModified,
      keywords: pageKeywords.join(", "),
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": softwareId },
      inLanguage: localeSeo.languageName,
      primaryImageOfPage: absoluteUrl(socialImagePath ?? defaultSocialImagePath),
      breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
      ...(articleNodes.length > 0
        ? { mainEntity: articleNodes.map((article) => ({ "@id": article["@id"] })) }
        : {})
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: item.item
      }))
    },
    ...(faqNode ? [faqNode] : []),
    ...articleNodes
  ];

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}

/**
 * Returns the absolute Open Graph and Twitter card image URL.
 *
 * @param {string} [pathname] Page-specific social image path.
 * @returns {string} Fully qualified social preview image URL.
 */
export function socialImageUrl(pathname = defaultSocialImagePath) {
  return absoluteUrl(pathname);
}

function buildRouteLabels(content) {
  return {
    architecture: content.nav.architecture,
    integrations: content.nav.integrations,
    "embedded-agent": content.nav.embedded,
    releases: content.nav.releases,
    docs: content.nav.docs,
    "getting-started": content.docs.items[0].title,
    providers: content.docs.items[1].title,
    deployment: content.docs.items[2].title
  };
}

function titleCase(value) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
