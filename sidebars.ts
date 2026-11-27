import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

// Two sidebars, two doors, exactly like Tresor's docs: a reader chooses User or
// Developer, never between four product areas.
//
// Category labels are user goals ("Reach it", "Environments"), not internal
// vocabulary. Someone looking for a Telegram setting should recognise the shelf it
// sits on without knowing how the system is built.
const sidebars: SidebarsConfig = {
  userSidebar: [
    {
      type: "category",
      label: "Getting Started",
      collapsed: false,
      items: [
        "user/getting-started",
        "user/concepts",
      ],
    },
    {
      type: "category",
      label: "Reach It",
      collapsed: false,
      items: [
        "user/reach-it/telegram",
        "user/reach-it/schedules",
        "user/reach-it/webhooks",
      ],
    },
    {
      type: "category",
      label: "Environments",
      collapsed: false,
      items: [
        "user/environments/intro",
        "user/environments/telegram",
        "user/environments/cron",
        "user/environments/webhook",
      ],
    },
    {
      type: "category",
      label: "Agents",
      collapsed: false,
      items: [
        "user/agents/intro",
        "user/agents/pi",
        "user/agents/claude-code",
        "user/agents/codex",
      ],
    },
    "user/security",
    "user/troubleshooting",
  ],

  devSidebar: [
    "dev/index",
    "dev/workflow",
    "dev/install-from-source",
    "dev/environment-protocol",
    "dev/agent-protocol",
    "dev/authoring-environment",
    "dev/authoring-agent",
  ],
};

export default sidebars;
