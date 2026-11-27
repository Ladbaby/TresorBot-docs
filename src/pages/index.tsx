import clsx from "clsx";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import styles from "./index.module.css";

type Card = {
  title: string;
  to: string;
  body: string;
};

const cards: Card[] = [
  {
    title: "Install",
    to: "/docs/user/getting-started",
    body: "Binaries or a source build, which machine gets Sun and which gets Earth, and user-level systemd units.",
  },
  {
    title: "Concepts",
    to: "/docs/user/concepts",
    body: "The five words that carry the design: bot, Earth, task, environment, memory.",
  },
  {
    title: "Telegram in 10 minutes",
    to: "/docs/user/reach-it/telegram",
    body: "The fastest way to see it work — a bot you can message, answering in the same chat.",
  },
  {
    title: "Environments",
    to: "/docs/user/environments/intro",
    body: "Chat, schedules and webhooks, each with its own settings reference.",
  },
  {
    title: "Agents",
    to: "/docs/user/agents/intro",
    body: "pi, Claude Code and Codex — TresorBot runs the agent you already have.",
  },
  {
    title: "Security",
    to: "/docs/user/security",
    body: "What a bot can reach, what stops it, and what is explicitly not defended.",
  },
];

function HomepageHeader() {
  return (
    <header className={clsx("hero hero--primary", styles.hero)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          TresorBot
        </Heading>
        <p className="hero__subtitle">
          Connect the agents you already run into one fleet of bots, each with its
          own memory.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs/user/getting-started">
            Get started
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/docs/user/concepts"
          >
            What is TresorBot?
          </Link>
        </div>
      </div>
    </header>
  );
}

function Flow() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2">How a request flows</Heading>
        <pre className={styles.flow}>
{`chat / webhook / schedule
        │
        ▼
   Sun  ──────────►  Earth  ──────────►  your agent
 (queue,               (runs it in a
  memory)               workspace)
        │                                    │
        └──────────◄─────────────────────────┘
                  the result`}
        </pre>
        <p className={styles.flowNote}>
          An <strong>environment</strong> raises the event. Sun queues it as a task
          for one bot. An <strong>Earth</strong> runs it through an agent adapter.
          The answer goes back where it came from.
        </p>
      </div>
    </section>
  );
}

function Cards() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {cards.map((card) => (
            <Link key={card.title} className={styles.card} to={card.to}>
              <Heading as="h3">{card.title}</Heading>
              <p>{card.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="TresorBot"
      description="Connect the agents you already run into one fleet of bots, each with its own memory."
    >
      <HomepageHeader />
      <main>
        <Flow />
        <Cards />
      </main>
    </Layout>
  );
}
