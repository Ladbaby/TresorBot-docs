import clsx from "clsx";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Layout from "@theme/Layout";
import Heading from "@theme/Heading";
import styles from "./index.module.css";
import { Mark } from "../components/marks";

/* Decorative only: three blurred colour fields that drift. Hidden from assistive
   tech because it carries no meaning. */
function Aurora() {
  return (
    <div className={styles.aurora} aria-hidden="true">
      <span className={styles.auroraA} />
      <span className={styles.auroraB} />
      <span className={styles.auroraC} />
      <div className={styles.grid} />
    </div>
  );
}

function Badge() {
  return (
    <p className={styles.badge}>
      <span className={styles.badgeDot} aria-hidden="true" />
      Self-hosted · one binary · your own agents
    </p>
  );
}

/* A phone showing a real exchange. Bubbles are staggered by CSS so the
   conversation appears to arrive after load. */
function Phone() {
  return (
    <div className={styles.phone}>
      <div className={styles.phoneTop}>
        <span className={styles.phoneAvatar} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 9h12M12 9v9" />
          </svg>
        </span>
        <div>
          <p className={styles.phoneName}>personal</p>
          <p className={styles.phoneStatus}>
            <span className={styles.liveDot} aria-hidden="true" />
            online
          </p>
        </div>
      </div>

      <div className={styles.chat}>
        <p className={clsx(styles.bubble, styles.incoming)}>what changed in the repo today?</p>
        <p className={clsx(styles.bubble, styles.outgoing)}>
          3 pull requests merged. One flaky test in <code>api/</code> — want the diff?
        </p>
        <p className={clsx(styles.bubble, styles.incoming)}>yes please</p>
        <div className={clsx(styles.bubble, styles.outgoing, styles.typing)} aria-label="The bot is typing">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className={styles.phoneInput} aria-hidden="true">
        <span>Message…</span>
        <span className={styles.sendButton}>↑</span>
      </div>
    </div>
  );
}

/* Sun holds several bots, not one. The hub is the process; the chips are bots,
   each with its own memory. The ring suggests they are independent but governed
   in one place. */
function Sun() {
  const bots = ["personal", "work", "research"];
  return (
    <div className={styles.sunWrap}>
      <div className={styles.sun}>
        <div className={styles.orbit} aria-hidden="true">
          {[0, 72, 144, 216, 288].map((deg) => (
            <span key={deg} style={{ transform: `rotate(${deg}deg) translateY(-58px)` }} />
          ))}
        </div>
        <span className={styles.sunCore}>Sun</span>
      </div>
      <ul className={styles.botList}>
        {bots.map((bot) => (
          <li key={bot} className={styles.bot}>
            <span className={styles.botAvatar} aria-hidden="true">
              {bot[0].toUpperCase()}
            </span>
            {bot}
          </li>
        ))}
        <li className={styles.botMore}>+ more</li>
      </ul>
      <p className={styles.sunCaption}>
        bots, each with its own memory
        <br />
        <span>always on</span>
      </p>
    </div>
  );
}

function Beam() {
  return (
    <div className={styles.beam} aria-hidden="true">
      <span />
    </div>
  );
}

function Earths() {
  const rows = [
    { name: "Earth · laptop", agent: "pi", mark: "pi" },
    { name: "Earth · server", agent: "Claude Code", mark: "claudecode" },
    { name: "Earth · anywhere", agent: "Codex", mark: "codex" },
  ];
  return (
    <div className={styles.earths}>
      {rows.map((r) => (
        <div key={r.name} className={styles.earth}>
          <span className={styles.earthName}>{r.name}</span>
          <span className={styles.earthAgent}>
            <Mark name={r.mark} className={styles.agentMark} />
            {r.agent}
          </span>
        </div>
      ))}
    </div>
  );
}

function Stage() {
  return (
    <div className={styles.stage}>
      <div className={styles.stageCol}>
        <p className={styles.stageLabel}>You, from anywhere</p>
        <Phone />
      </div>
      <Beam />
      <div className={styles.stageCol}>
        <p className={styles.stageLabel}>One place that decides</p>
        <Sun />
      </div>
      <Beam />
      <div className={styles.stageCol}>
        <p className={styles.stageLabel}>Where the work runs</p>
        <Earths />
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header className={styles.hero}>
      <Aurora />
      <div className={clsx("container", styles.heroInner)}>
        <img
          className={styles.heroLogo}
          src={useBaseUrl("/img/logo.png")}
          alt=""
          width={148}
          height={148}
        />
        <Badge />
        <Heading as="h1" className={styles.title}>
          Your fleet of bots,
          <br />
          <span className={styles.titleAccent}>reachable from anywhere</span>
        </Heading>
        <p className={styles.subtitle}>
          Turn the agents you already run into a fleet of bots.
        </p>
        <div className={styles.buttons}>
          <Link className={clsx(styles.button, styles.primary)} to="/docs/user/getting-started">
            Get started
            <span aria-hidden="true">→</span>
          </Link>
          <Link className={clsx(styles.button, styles.ghost)} to="/docs/user/concepts">
            How it works
          </Link>
        </div>
        <Stage />
      </div>
    </header>
  );
}

const marqueeItems = [
  "Telegram",
  "Webhook",
  "Cron",
  "pi",
  "Claude Code",
  "Codex",
  "Schedules",
  "Your own",
];

function Marquee() {
  // The list is rendered twice so the scroll can loop without a visible jump.
  const run = (key: string) => (
    <ul className={styles.marqueeRun} key={key} aria-hidden={key === "b"}>
      {marqueeItems.map((item) => (
        <li key={item}>
          <span className={styles.marqueeDot} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.marquee}>
      <div className={styles.marqueeTrack}>
        {run("a")}
        {run("b")}
      </div>
    </div>
  );
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z" />
    </svg>
  );
}

function IconChip() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
    </svg>
  );
}

function IconDevices() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="14" height="10" rx="2" />
      <path d="M6 18h8" />
      <rect x="18" y="9" width="4" height="11" rx="1.5" />
    </svg>
  );
}

function IconMemory() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 6a2 2 0 0 1 2-2h9l5 5v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
      <path d="M14 4v6h6M8 14h8M8 17h5" />
    </svg>
  );
}

function Bento() {
  return (
    <section className={styles.section}>
      <div className={clsx("container", styles.bento)}>
        <article className={clsx(styles.tile, styles.tileWide)}>
          <span className={styles.tileIcon}>
            <IconChat />
          </span>
          <Heading as="h3" className={styles.tileTitle}>
            Talk from whatever you already use
          </Heading>
          <p className={styles.tileBody}>
            Telegram ships today. The same interface takes a webhook from GitHub, a
            nightly schedule, or a chat client you write yourself.
          </p>
          <div className={styles.chips}>
            {["Telegram", "Webhook", "Cron", "Your own"].map((c) => (
              <span key={c} className={styles.chip}>
                {c}
              </span>
            ))}
          </div>
        </article>

        <article className={styles.tile}>
          <span className={styles.tileIcon}>
            <IconChip />
          </span>
          <Heading as="h3" className={styles.tileTitle}>
            Run the agent you already have
          </Heading>
          <p className={styles.tileBody}>
            pi, Claude Code or Codex, with the logins and permissions you already set
            up. No bundled model, no keys to hand over.
          </p>
          <div className={styles.pills}>
            {[
              { label: "pi", mark: "pi" },
              { label: "Claude Code", mark: "claudecode" },
              { label: "Codex", mark: "codex" },
            ].map(({ label, mark }) => (
              <span key={label} className={styles.pill}>
                <Mark name={mark} className={styles.pillMark} />
                {label}
              </span>
            ))}
          </div>
        </article>

        <article className={styles.tile}>
          <span className={styles.tileIcon}>
            <IconDevices />
          </span>
          <Heading as="h3" className={styles.tileTitle}>
            Put each bot on whatever machine
          </Heading>
          <p className={styles.tileBody}>
            Earth dials out to Sun, so a laptop behind a home router, a server in a
            rack, or a box on your desk all work without port forwarding.
          </p>
        </article>

        <article className={clsx(styles.tile, styles.tileWide)}>
          <span className={styles.tileIcon}>
            <IconMemory />
          </span>
          <Heading as="h3" className={styles.tileTitle}>
            Memory that outlives the task
          </Heading>
          <p className={styles.tileBody}>
            Each bot keeps Markdown notes in its own workspace. Restart the agent, move
            the Earth, come back a week later — the bot still knows what you told it.
          </p>
          <div className={styles.memory}>
            <span className={styles.memoryFile}>
              <span className={styles.memoryDot} />
              memory/preferences.md
            </span>
            <span className={styles.memoryFile}>
              <span className={styles.memoryDot} />
              memory/projects/tresorbot.md
            </span>
            <span className={styles.memoryFile}>
              <span className={styles.memoryDot} />
              memory/people.md
            </span>
          </div>
        </article>
      </div>
    </section>
  );
}

type Step = { title: string; body: string };

const steps: Step[] = [
  {
    title: "Something starts a conversation",
    body: "A message arrives on Telegram, a pull request opens, or a schedule reaches 7am. It becomes one task for one bot.",
  },
  {
    title: "Sun decides, and remembers",
    body: "Sun checks who is allowed in, which bot the task belongs to, and what that bot may do. Memory lives here, so it survives restarts.",
  },
  {
    title: "An Earth runs it, and the answer returns",
    body: "An Earth picks up the task, runs your agent in a workspace, and sends the result back to the chat or pull request that asked.",
  },
];

function Steps() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.kicker}>The same three steps, every time</p>
        <Heading as="h2" className={styles.sectionTitle}>
          One round trip
        </Heading>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <Heading as="h3" className={styles.stepTitle}>
                  {s.title}
                </Heading>
                <p className={styles.stepBody}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type Adapter = { name: string; kind: string; note: string };

const adapters: (Adapter & { mark?: string })[] = [
  { name: "Telegram", kind: "environment", note: "messages in, replies and tools out", mark: "telegram" },
  { name: "Webhook", kind: "environment", note: "a signed HTTP POST becomes a task" },
  { name: "Cron", kind: "environment", note: "a schedule, and jobs a bot makes itself" },
  { name: "pi", kind: "agent", note: "the reference adapter", mark: "pi" },
  { name: "Claude Code", kind: "agent", note: "your existing Claude login", mark: "claudecode" },
  { name: "Codex", kind: "agent", note: "your existing Codex setup", mark: "codex" },
];

function Adapters() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.kicker}>Small modules, pinned by checksum</p>
        <Heading as="h2" className={styles.sectionTitle}>
          What ships today
        </Heading>
        <div className={styles.adapterGrid}>
          {adapters.map((a) => (
            <div key={a.name} className={styles.adapter}>
              <span className={styles.adapterKind}>{a.kind}</span>
              <span className={styles.adapterName}>
                {a.mark ? <Mark name={a.mark} className={styles.adapterMark} /> : null}
                {a.name}
              </span>
              <span className={styles.adapterNote}>{a.note}</span>
            </div>
          ))}
        </div>
        <p className={styles.adapterFoot}>
          <Link to="/docs/user/environments/intro">Environments</Link>
          <span aria-hidden="true">·</span>
          <Link to="/docs/user/agents/intro">Agents</Link>
          <span aria-hidden="true">·</span>
          <Link to="/docs/dev/intro">Build your own</Link>
        </p>
      </div>
    </section>
  );
}

type Card = { title: string; to: string; body: string };

const cards: Card[] = [
  {
    title: "Getting started",
    to: "/docs/user/getting-started",
    body: "Five steps, each with a checkpoint, from nothing to a bot that answers you.",
  },
  {
    title: "Concepts",
    to: "/docs/user/concepts",
    body: "The five words the rest of the docs use: bot, Earth, task, environment, memory.",
  },
  {
    title: "Telegram in 10 minutes",
    to: "/docs/user/environments/telegram",
    body: "The fastest way to see it work — a bot you can message from your phone.",
  },
  {
    title: "Security",
    to: "/docs/user/security",
    body: "What a bot can reach, what stops it, and what it does not protect you from.",
  },
  {
    title: "Troubleshooting",
    to: "/docs/user/troubleshooting",
    body: "Organised by which step failed: did the message arrive, did a task run, did the answer leave.",
  },
  {
    title: "Developer guide",
    to: "/docs/dev/intro",
    body: "The protocols, and how to write an environment or an agent adapter of your own.",
  },
];

function ReadNext() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={styles.kicker}>Where to go next</p>
        <Heading as="h2" className={styles.sectionTitle}>
          Read next
        </Heading>
        <div className={styles.cardGrid}>
          {cards.map((c) => (
            <Link key={c.title} className={styles.card} to={c.to}>
              <Heading as="h3" className={styles.cardTitle}>
                {c.title}
              </Heading>
              <p className={styles.cardBody}>{c.body}</p>
              <span className={styles.cardArrow} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuickStart() {
  return (
    <section className={clsx(styles.section, styles.quickSection)}>
      <div className="container">
        <p className={styles.kicker}>Linux and macOS · amd64 or arm64</p>
        <Heading as="h2" className={styles.sectionTitle}>
          In two commands
        </Heading>
        <p className={styles.sectionLead}>
          Sun and Earth can share one machine. When you are ready to split them, point
          Earth at Sun and it dials out.
        </p>
        <div className={styles.terminalWrap}>
          <div className={styles.terminal}>
            <div className={styles.terminalBar} aria-hidden="true">
              <span />
              <span />
              <span />
              <em>~/tresorbot</em>
            </div>
            <pre className={styles.terminalBody}>
              <code>
                <span className={styles.prompt}>$</span>{" "}
                <span className={styles.cmd}>
                  curl -fsSL https://raw.githubusercontent.com/Ladbaby/TresorBot/main/setup.sh | bash -s -- both
                </span>
                {"\n"}
                <span className={styles.prompt}>$</span>{" "}
                <span className={styles.cmd}>tresorbot-sun --config sun.yaml</span>
                {"\n\n"}
                <span className={styles.comment}># open http://127.0.0.1:11520 and create a bot</span>
                <span className={styles.caret} aria-hidden="true" />
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="TresorBot"
      description="Turn the agents you already run into a fleet of bots that keep their own memory, reachable from any client, running on any machine."
    >
      <Hero />
      <main>
        <Marquee />
        <Bento />
        <Steps />
        <Adapters />
        <ReadNext />
        <QuickStart />
      </main>
    </Layout>
  );
}
