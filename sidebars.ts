import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// Two sidebars, two doors: a reader chooses User or Developer, never between four
// product areas.
//
// Each category carries a `link`, so the group header is itself the page. That is
// why no group has an "Intro" child repeating its own name: clicking
// "Environments" opens the Environments page, and the children beneath it are the
// individual environments.
//
// Category labels are user goals, not internal vocabulary.
const sidebars: SidebarsConfig = {
  userSidebar: [
    {
      type: "category",
      label: "Getting Started",
      collapsed: false,
      link: { type: "doc", id: "user/getting-started" },
      items: ["user/concepts"],
    },
    {
      type: "category",
      label: "Environments",
      collapsed: false,
      link: { type: "doc", id: "user/environments/intro" },
      items: [
        "user/environments/telegram",
        "user/environments/cron",
        "user/environments/webhook",
      ],
    },
    {
      type: "category",
      label: "Agents",
      collapsed: false,
      link: { type: "doc", id: "user/agents/intro" },
      items: [
        "user/agents/pi",
        "user/agents/claude-code",
        "user/agents/codex",
      ],
    },
    "user/security",
    "user/troubleshooting",
  ],

  devSidebar: [
    {
      type: "category",
      label: "Development",
      collapsed: false,
      link: { type: "doc", id: "dev/index" },
      items: ["dev/workflow", "dev/install-from-source"],
    },
    {
      type: "category",
      label: "Protocols",
      collapsed: false,
      link: { type: "doc", id: "dev/environment-protocol" },
      items: ["dev/agent-protocol"],
    },
    {
      type: "category",
      label: "Writing Adapters",
      collapsed: false,
      link: { type: "doc", id: "dev/authoring-environment" },
      items: ["dev/authoring-agent"],
    },
  ],
};

export default sidebars;
