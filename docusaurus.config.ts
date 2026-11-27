import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// GitHub Pages organization project site: served from /<repo>/, not /.
// Getting this wrong is silent locally and breaks after deployment, so it is
// named once here and used by every url/baseUrl below.
const organizationName = "Ladbaby";
const projectName = "TresorBot-docs";

const config: Config = {
  title: "TresorBot",
  tagline:
    "Connect the agents you already run into one fleet of bots, each with its own memory.",
  favicon: "img/favicon.svg",

  url: `https://${organizationName.toLowerCase()}.github.io`,
  baseUrl: `/${projectName}/`,

  organizationName,
  projectName,
  trailingSlash: false,

  // A broken internal link is a documentation defect, not a warning to live with.
  // CI fails on one, so a rename cannot silently orphan a page.
  onBrokenLinks: "throw",
  onBrokenAnchors: "throw",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          path: "./docs-content",
          routeBasePath: "docs",
          sidebarPath: "./sidebars.ts",
          editUrl: `https://github.com/${organizationName}/${projectName}/edit/main/docs-content/`,
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    "@docusaurus/theme-mermaid",
    // Docusaurus has no built-in local search. This plugin builds a static index
    // at build time, so search works on GitHub Pages with no server, no API key and
    // no third party indexing documentation about private machines.
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      {
        hashed: true,
        language: ["en"],
        indexBlog: false,
        docsRouteBasePath: ["/docs"],
        // Named explicitly rather than relying on a "default" instance that does
        // not exist under the classic preset's own docs option.
        docsPluginIdForPreferredVersion: "default",
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
      },
    ],
  ],

  markdown: {
    mermaid: true,
    // Markdown link handling moved here in v4; set now so the build behaves the
    // same after the upgrade instead of silently relaxing to a warning.
    hooks: {
      onBrokenMarkdownLinks: "throw",
    },
    // .md files are parsed as MDX, so Tabs imports and JSX work in them.
    format: "mdx",
  },

  themeConfig: {
    image: "img/social-card.png",
    colorMode: {
      defaultMode: "dark",
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: "TresorBot",
      logo: { alt: "TresorBot", src: "img/logo.svg" },
      items: [
        {
          type: "docSidebar",
          sidebarId: "userSidebar",
          position: "left",
          label: "User Guide",
        },
        {
          type: "docSidebar",
          sidebarId: "devSidebar",
          position: "left",
          label: "Developer Guide",
        },
        {
          href: "https://github.com/Ladbaby/TresorBot",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            { label: "Getting Started", to: "/docs/user/getting-started" },
            { label: "Concepts", to: "/docs/user/concepts" },
            { label: "Security", to: "/docs/user/security" },
          ],
        },
        {
          title: "Components",
          items: [
            { label: "Environments", to: "/docs/user/environments/intro" },
            { label: "Agents", to: "/docs/user/agents/intro" },
            { label: "Developer Guide", to: "/docs/dev/intro" },
          ],
        },
        {
          title: "Projects",
          items: [
            { label: "TresorBot", href: "https://github.com/Ladbaby/TresorBot" },
            {
              label: "Environments repo",
              href: "https://github.com/Ladbaby/TresorBot-environments",
            },
            {
              label: "Agents repo",
              href: "https://github.com/Ladbaby/TresorBot-agents",
            },
          ],
        },
      ],
      copyright: `TresorBot — not ready for everyday use; interfaces are stabilising.`,
    },
    prism: {
      theme: { plain: { color: "#e6edf3", backgroundColor: "#0d1117" }, styles: [] },
      darkTheme: { plain: { color: "#e6edf3", backgroundColor: "#0d1117" }, styles: [] },
      additionalLanguages: ["bash", "yaml", "json", "go", "ini"],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
