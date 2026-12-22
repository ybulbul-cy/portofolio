// All site content lives here. Every fact comes from Yahia's own notes, his earlier site
// and the projects themselves. Inline markup: **bold**, *italic*, `code`, [text](url).
// Internal links start with @ and are resolved relative to the page: [AERION](@work/aerion/).

export const site = {
  name: 'Yahia Bulbul',
  url: 'https://ybulbul-cy.github.io/portofolio/',
  description: 'Cybersecurity Engineering student at UCAS in Gaza, on the DevSecOps track. Case files on network engineering, secure backends, a commerce platform and documentary films about cybersecurity history.',
  email: 'ybulbul@smail.ucas.edu.ps',
  github: 'https://github.com/ybulbul-cy',
  linkedin: 'https://www.linkedin.com/in/yahia-bulbul-cy/',
  youtube: null,
  devpost: null,
  location: 'Gaza, Palestine',
  now: [
    { label: 'LACASA MALL backend', href: '@work/lacasa-mall/' },
    { label: 'NETRIX CHRONOS', href: '@work/netrix-chronos/' },
  ],
};

export const nav = [
  { label: 'Home', href: '@' },
  { label: 'Work', href: '@work/' },
  { label: 'About', href: '@about/' },
  { label: 'Academics', href: '@academics/' },
  { label: 'Lab notebook', href: '@lab/' },
  { label: 'Contact', href: '@#contact' },
];

/* ------------------------------------------------------------------ */
/* Case files                                                          */
/* ------------------------------------------------------------------ */

export const projects = [
  /* ---------------- LACASA MALL ---------------- */
  {
    slug: 'lacasa-mall',
    name: 'LACASA MALL',
    title: 'LACASA MALL',
    area: 'engineering',
    type: 'Commerce platform',
    year: '2026',
    stamp: 'In development',
    cover: 'lacasa',
    summary: `A digital storefront and operations system for a single-floor mall in Gaza, built to stay in step with the accounting system the mall already runs on.`,
    card: `Storefront, operations and money flows for a mall in Gaza, tied into its accounting system.`,
    meta: [
      ['Role', 'Requirements and SRS, product and UX direction, backend architecture, phased build and review'],
      ['Timeline', '2026, ongoing'],
      ['Stack', 'Laravel 13, MySQL, JWT, Spatie Permissions, Flutter'],
      ['Status', 'Front end complete. Backend in a phased build.'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The brief', blocks: [
            { t: 'lead', text: `LACASA MALL is a single-floor mall in Gaza with ten sections under one roof. The platform turns it into a web store with delivery, without creating a second set of books.` },
            { t: 'p', text: `Customers browse and order from their phones. Staff prepare orders, confirm stock and issue invoices. Customer accounts are linked to their records in **Asil**, the accounting system the mall already uses, so the balance a customer sees is the balance the mall's accountants see.` },
          ] },
          { title: 'One mall, one checkout', blocks: [
            { t: 'p', text: `One decision with the mall's owner shaped everything: this is one store, not ten. There is one cashier, one basket, one payment and one delivery fee per order.` },
            { t: 'p', text: `Sections exist to help people browse. They appear as filter chips over a single product feed — not as separate shops with their own staff, preparation queues or reports.` },
            { t: 'callout', title: 'Why it matters', text: `Getting this wrong early would have meant ten carts, ten delivery fees and ten sets of permissions. Getting it right made the whole system simpler.` },
          ] },
          { title: 'What it covers', blocks: [
            { t: 'defs', items: [
              ['[Customer app](@work/lacasa-mall/customer-app/)', 'Sign-in, browsing, cart, checkout, invoice approval, wallet and order history — Arabic first.'],
              ['[Operations](@work/lacasa-mall/operations/)', 'The staff side: orders, preparation, stock checks, invoices, delivery, roles and insights.'],
              ['[Money & integrity](@work/lacasa-mall/money/)', 'Idempotent payments, an append-only ledger and signed sync with the accounting system.'],
              ['[Engineering](@work/lacasa-mall/engineering/)', 'The stack, the phased delivery and the quality gates every phase has to pass.'],
              ['[Design system](@work/lacasa-mall/design/)', 'Brand colors, Arabic typography, dark mode and the review rounds behind them.'],
            ] },
          ] },
          { title: 'Architecture at a glance', wide: true, blocks: [
            { t: 'diagram', id: 'lacasa-arch', caption: 'The Laravel API sits in the middle. A small integration service runs locally next to Asil, and the two sides exchange signed messages through an outbox.' },
          ] },
          { title: 'My role', blocks: [
            { t: 'list', items: [
              `Wrote the Software Requirements Specification (v1.0 draft, 25 November 2026).`,
              `Turned the owner's decisions into requirements — the one-checkout model, item- and category-based insights, mandatory two-factor sign-in for the top admin role.`,
              `Set the stack and the rules: Laravel 13 with MySQL, JWT with Spatie Permissions, an API-only backend, Arabic right-to-left first and English second.`,
              `Planned the backend as a phased build with quality gates on every phase, and review each delivery before the next phase starts.`,
              `Ran repeated design reviews on the app until the screens held up.`,
            ] },
          ] },
          { title: 'Where it stands', blocks: [
            { t: 'p', text: `The front end is complete. The backend is being built phase by phase, each one checked by static analysis, code-style rules and tests before it's accepted. A few external integrations are designed in as slots and will be connected later.` },
          ] },
        ],
      },
      {
        slug: 'customer-app',
        nav: 'Customer app',
        title: 'Customer app',
        intro: `The app the mall's customers hold: Arabic right-to-left by default, English as the second language, light and dark themes, prices in shekels.`,
        sections: [
          { title: 'The journey', wide: true, blocks: [
            { t: 'steps', items: [
              ['Welcome', 'Splash and onboarding screens.'],
              ['Sign in', 'A phone number, verified with a one-time code sent over WhatsApp.'],
              ['Browse', 'One feed for the whole mall; section chips filter it.'],
              ['Cart & checkout', 'One basket and one delivery fee for everything.'],
              ['Final invoice', 'After staff prepare the order, the customer approves the final invoice.'],
              ['Wallet & card', 'The balance linked to the customer’s account, plus a digital customer card.'],
              ['Orders & profile', 'Order history and account details.'],
            ] },
          ] },
          { title: 'Design decisions', blocks: [
            { t: 'defs', items: [
              ['Right-to-left is the default', 'Arabic is the primary layout, not a translation laid over an English one. English is the second language.'],
              ['Sections are filters', 'Ten sections share one feed and one basket, so moving between them never splits an order.'],
              ['Money screens earn trust', 'Balances, invoices and payment steps got their own review passes for clarity and confidence.'],
              ['Two themes', 'Light and dark modes are both designed, not one derived from the other.'],
            ] },
          ] },
          { title: 'Status', blocks: [
            { t: 'p', text: `The customer-facing front end is complete. See the [design system](@work/lacasa-mall/design/) for the visual language behind it.` },
          ] },
        ],
      },
      {
        slug: 'operations',
        nav: 'Operations',
        title: 'Operations',
        intro: `Behind the app: the web tools staff and managers use to turn orders into deliveries.`,
        sections: [
          { title: 'Order lifecycle', wide: true, blocks: [
            { t: 'steps', items: [
              ['Order placed', 'The customer checks out against an estimated invoice.'],
              ['Preparation', 'Staff collect the items.'],
              ['Stock check', 'Availability is confirmed against stock.'],
              ['Final invoice', 'Staff issue the final invoice.'],
              ['Approval', 'The customer approves it in the app.'],
              ['Delivery', 'The order goes out with a single delivery fee.'],
            ] },
          ] },
          { title: 'Who does what', blocks: [
            { t: 'defs', items: [
              ['Staff', 'Handle incoming orders, prepare items, verify stock, manage estimated and final invoices, and deal with customers and delivery.'],
              ['Mall manager', 'Reads insights built around items and categories.'],
              ['Super admin', 'Full control — protected by mandatory two-factor authentication.'],
              ['Access control', 'Role- and permission-based, with Spatie Permissions on top of JWT authentication.'],
            ] },
          ] },
          { title: 'Insights that match the model', blocks: [
            { t: 'p', text: `Because the mall is one store, reporting is too. Insights are organized by item and by category rather than by section, so the numbers answer the questions the owner actually asks.` },
          ] },
        ],
      },
      {
        slug: 'money',
        nav: 'Money & integrity',
        title: 'Money & integrity',
        intro: `The part I care about most: money should move exactly once, leave a trail, and agree with the accounting system.`,
        sections: [
          { title: 'Asil is the source of truth', blocks: [
            { t: 'p', text: `The mall already keeps customer accounts in Asil. Rather than invent a second truth, the platform links each customer to their Asil account and treats Asil as the authority on the balance.` },
          ] },
          { title: 'Never charge twice', blocks: [
            { t: 'p', text: `Payments are idempotent. If a request is repeated — a flaky connection, a double tap, a timeout and a retry — the server recognizes it and returns the original result instead of charging again.` },
          ] },
          { title: 'A ledger you can’t rewrite', blocks: [
            { t: 'p', text: `Money movements are recorded in an append-only ledger. Entries are never edited or deleted; a correction is a new entry. That keeps a complete history for audits and makes every refund something you can verify rather than trust.` },
          ] },
          { title: 'Sync that survives outages', wide: true, blocks: [
            { t: 'p', text: `Changes that must reach Asil are written to an outbox in the same database transaction as the change itself, so a change and its sync message are saved together or not at all. The integration service picks the messages up, and every message is signed with an HMAC so the receiving side can verify it wasn’t forged or altered on the way.` },
            { t: 'diagram', id: 'lacasa-sync', caption: 'The outbox pattern. A change and its sync message are saved together — or not at all — and the message stays in the outbox until Asil’s side acknowledges it.' },
          ] },
          { title: 'The small things that break money', blocks: [
            { t: 'list', items: [
              `**Rounding** is handled deliberately, so the app and the books don’t drift apart by fractions.`,
              `**Refunds** are verified before they are recorded.`,
              `**Financial data** is protected and visible only to the roles that need it.`,
            ] },
          ] },
          { title: 'Where it lives in code', blocks: [
            { t: 'defs', items: [
              ['`LedgerService`', 'Writes ledger entries.'],
              ['`PaymentService`', 'Runs payments idempotently.'],
              ['`AccountLinkService`', 'Links customers to their Asil accounts.'],
              ['`SyncOutbox`', 'Queues and delivers the signed sync messages.'],
            ] },
          ] },
        ],
      },
      {
        slug: 'engineering',
        nav: 'Engineering',
        title: 'Engineering',
        intro: `How the backend is built: the stack, the rules, and the gates every phase has to pass.`,
        sections: [
          { title: 'Stack', blocks: [
            { t: 'facts', items: [
              ['Backend', 'Laravel 13 (PHP) and MySQL, API-only — no Blade or Livewire views'],
              ['Auth', 'JWT, roles and permissions with Spatie Permissions, 2FA for the super admin'],
              ['Customer app', 'Flutter'],
              ['Staff tools', 'Web application'],
              ['Integration', 'Local service next to Asil, signed outbox sync'],
              ['Languages', 'Arabic right-to-left first, English second'],
            ] },
          ] },
          { title: 'Phased delivery', blocks: [
            { t: 'p', text: `The backend is built in phases. Each phase arrives as a complete package with a manifest of what changed, and the next phase starts from that package — never from memory.` },
          ] },
          { title: 'Quality gates', blocks: [
            { t: 'defs', items: [
              ['Static analysis', 'Larastan (PHPStan) at level 6 or higher, with the configuration committed to the repository.'],
              ['Code style', 'Laravel Pint with a committed `pint.json`.'],
              ['Tests', 'Pest — green before a phase is accepted.'],
              ['CI', 'The same checks run in continuous integration.'],
            ] },
            { t: 'p', text: `I run the gates myself on every delivered package and send failures back before anything moves forward.` },
          ] },
          { title: 'Checklists applied each phase', blocks: [
            { t: 'list', items: [
              'Enterprise Laravel standards for structure and financial correctness',
              'OWASP checks on the API surface',
              'Queue and background-job design',
              'Testing patterns',
              'Database optimization',
              'API design conventions',
              'A review for generated-code smells, and a technical-debt audit',
            ] },
          ] },
        ],
      },
      {
        slug: 'design',
        nav: 'Design system',
        title: 'Design system',
        intro: `The visual language of the app — and how it got sharper over many rounds of review.`,
        sections: [
          { title: 'Color', blocks: [
            { t: 'swatches', items: [
              ['Brand Yellow', '#FCDB04', 'Primary brand color'],
              ['Charcoal', '#101010', 'Text and dark surfaces'],
              ['Light Surface', '#F5F5F7', 'Light theme background'],
            ] },
          ] },
          { title: 'Type & direction', blocks: [
            { t: 'p', text: `IBM Plex Sans Arabic carries both languages. Layouts are right-to-left by default, there is a full dark theme, and prices are in shekels.` },
            { t: 'specimen' },
          ] },
          { title: 'Review rounds', blocks: [
            { t: 'p', text: `The app went through repeated design reviews. Every round looked through the same lenses and fixed what it found:` },
            { t: 'list', items: [
              'Visual hierarchy', 'Spacing', 'Color and contrast', 'Readability',
              'Arabic text direction', 'Trust on money screens', 'Overall ease of use',
            ] },
          ] },
          { title: 'Illustration', wide: true, blocks: [
            { t: 'cover', id: 'lacasa', caption: 'An illustration built from the design system for this page — not a screenshot of the app.' },
          ] },
        ],
      },
    ],
  },

  /* ---------------- NETRIX CHRONOS ---------------- */
  {
    slug: 'netrix-chronos',
    name: 'NETRIX CHRONOS',
    title: 'NETRIX CHRONOS',
    area: 'networking',
    type: 'Network security',
    year: '2026',
    stamp: 'Working',
    cover: 'chronos',
    summary: `A security time machine for networks: when a risk appeared, which change caused it, what it touched — and how to stop it before it ships.`,
    card: `A network security time machine in Laravel: find when a risk appeared and which change caused it.`,
    meta: [
      ['Role', 'Product definition, SRS, design and build'],
      ['Timeline', 'Late 2026'],
      ['Stack', 'Laravel 13, PHP 8.3, SQLite and MySQL schema'],
      ['Status', 'Working build, 81 automated tests passing'],
      ['Context', 'Course project, Web Application Development with Laravel'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The idea', blocks: [
            { t: 'lead', text: `Most network tools describe the network as it is right now. NETRIX CHRONOS keeps its history.` },
            { t: 'p', text: `By storing configurations over time and analyzing them again, it can answer the questions that come up after an incident: when did this exposure first appear, which change introduced it, which devices does it affect — and could it have been caught before it went live?` },
          ] },
          { title: 'Where it fits', blocks: [
            { t: 'p', text: `It shares a family name with [NETRIX](@work/netrix/), the configuration platform I contribute to, but it asks a different question. NETRIX is about managing configuration; CHRONOS is about how a network’s security posture changes over time. It’s also my project for the Laravel course.` },
          ] },
          { title: 'What it does', blocks: [
            { t: 'list', items: [
              'Registers network devices and the relationships between them',
              'Represents the network topology',
              'Keeps historical snapshots of device configurations',
              'Compares configurations and highlights changes',
              'Analyzes reachability between parts of the network',
              'Detects violations of security policies',
              'Identifies which changes carry risk',
              'Simulates the impact of a change before it is approved',
              'Suggests remediation steps',
              'Produces security reports',
              'Records responsibilities and decisions',
            ] },
          ] },
          { title: 'My role', blocks: [
            { t: 'p', text: `I defined the product and wrote the full Software Requirements Specification, version 1.0.0, and set the target: one complete, integrated build rather than a demo of a few screens. The build now follows that specification from inventory to report.` },
          ] },
          { title: 'Status', blocks: [
            { t: 'callout', title: 'Honest status', text: `The full pipeline is built and working. 81 automated tests pass (37 unit, 44 feature), and a live run loaded every page. The code is in a private repository. The schema is written for MySQL as well, but it has only been tested on SQLite so far.` },
          ] },
          { title: 'Read the details', blocks: [
            { t: 'related', items: [
              { href: '@work/netrix-chronos/model/', title: 'How it works', text: 'The pipeline, the timeline and the change review.' },
              { href: '@work/netrix-chronos/security/', title: 'Security & testing', text: 'Roles, the audit trail and what the tests cover.' },
              { href: '@work/netrix-chronos/requirements/', title: 'Requirements', text: 'The SRS the build follows.' },
            ] },
          ] },
        ],
      },
      {
        slug: 'model',
        nav: 'How it works',
        title: 'How it works',
        intro: `CHRONOS treats a network as something that changes over time, and every change as evidence.`,
        sections: [
          { title: 'The pipeline', wide: true, blocks: [
            { t: 'steps', items: [
              ['Inventory', 'Devices and the links between them.'],
              ['Snapshots', 'Configurations captured over time.'],
              ['Diff', 'What changed between two points.'],
              ['Reachability', 'Who can reach what, at each point.'],
              ['Policy check', 'Which rules a state violates.'],
              ['Origin', 'The first snapshot where a violation appears, and the line that caused it.'],
              ['Risk', 'How serious each finding and each proposed change is.'],
              ['Simulate', 'Test a proposed change before approval.'],
              ['Report', 'Remediation, reports and a decision trail.'],
            ] },
          ] },
          { title: 'Seeing it on a timeline', wide: true, blocks: [
            { t: 'diagram', id: 'chronos-timeline', caption: 'An example. The risk first appears in one snapshot; CHRONOS points to the change that introduced it.' },
          ] },
          { title: 'An example question', blocks: [
            { t: 'p', text: `Say a server suddenly becomes reachable from a network segment that should never see it. CHRONOS walks back through the snapshots to the first one where that path exists, shows the configuration diff that opened it, lists the devices on the path and flags the policy it breaks.` },
            { t: 'p', text: `The same analysis can run on a proposed change before approval — so the path is caught in review instead of in an incident.` },
            { t: 'p', text: `The demo data does exactly this. A network of eight devices is captured in six snapshots. From the fourth one, a guest segment can reach the database segment on port 5432, and CHRONOS points to the single firewall rule that opened it.` },
          ] },
          { title: 'The change review', blocks: [
            { t: 'list', items: [
              'An engineer drafts a change, and CHRONOS simulates it against every active policy.',
              'A change that would break a policy cannot be submitted.',
              'The person who proposed a change can never approve it.',
              'High and critical risk changes need a written justification to approve.',
              'If the network moves on after the simulation, the change must be simulated again.',
              'Applying a change checks that the device has not changed since the review, then captures a new snapshot.',
            ] },
          ] },
          { title: 'A small configuration language', blocks: [
            { t: 'p', text: `Device configurations are written in a compact, vendor neutral format: interfaces bound to segments, listening services, and ordered filter rules that permit or deny traffic by protocol, source, destination and port. Reachability follows the first matching rule, the way real access lists do, and leans towards reporting a path when in doubt.` },
          ] },
          { title: 'Accountability', blocks: [
            { t: 'p', text: `Every decision is recorded: who proposed a change, who approved it, and what the analysis said at the time. When something goes wrong, the history explains it.` },
          ] },
        ],
      },
      {
        slug: 'security',
        nav: 'Security & testing',
        title: 'Security & testing',
        intro: `A security tool has to be careful with itself first.`,
        sections: [
          { title: 'Who can do what', blocks: [
            { t: 'defs', items: [
              ['Observer', 'Reads the inventory, timeline, findings and reports.'],
              ['Engineer', 'Edits the inventory, captures snapshots, proposes and applies changes.'],
              ['Approver', 'Approves or rejects changes and checks the audit trail.'],
              ['Custodian', 'Manages operators and policies, and can do all of the above.'],
            ] },
          ] },
          { title: 'Protecting the tool', blocks: [
            { t: 'list', items: [
              'The console lives on a random path set at install time. Every other address returns 404.',
              'Accounts get random handles and long random passwords, and must change the password on first sign in.',
              'Sign in is rate limited and gives the same answer for a wrong password and an unknown account.',
              'Strong password rules, CSRF protection, strict security headers and a content security policy with no inline code.',
              'Exported CSV reports are protected against spreadsheet formula injection, and every export carries a checksum.',
            ] },
          ] },
          { title: 'The audit trail', blocks: [
            { t: 'p', text: `Every sign in, change, decision and export is written to a trail where each entry carries the hash of the one before it. The trail is append only: the application refuses to edit or delete entries, and so do triggers in the database. A built in check walks the chain and reports the first entry that does not match.` },
          ] },
          { title: 'What the tests cover', blocks: [
            { t: 'p', text: `81 automated tests with PHPUnit, 37 for the analysis engine and 44 for the application. They render every page for every role, test each permission, follow a full change from draft to applied snapshot, check that the exposure in the demo data is traced to the right line, and tamper with the trail to make sure the check catches it.` },
          ] },
        ],
      },
      {
        slug: 'requirements',
        nav: 'Requirements',
        title: 'Requirements',
        intro: `Before any code: a complete Software Requirements Specification, written in Arabic, version 1.0.0.`,
        sections: [
          { title: 'What the SRS covers', blocks: [
            { t: 'defs', items: [
              ['Functional requirements', 'What the system must do, capability by capability.'],
              ['Non-functional requirements', 'The qualities it must have beyond features.'],
              ['System architecture', 'How the system is structured.'],
              ['Database', 'The data model.'],
              ['Permissions', 'Who may do what.'],
              ['Security', 'How the tool itself is protected.'],
              ['Business rules', 'The rules the analysis has to follow.'],
              ['Acceptance & test criteria', 'How to tell that a requirement is met.'],
            ] },
          ] },
          { title: 'Why write it first', blocks: [
            { t: 'p', text: `A security tool that is vague about its own rules is a liability. Writing the SRS first forced decisions about permissions, business rules and acceptance criteria before any code could make those decisions by accident.` },
          ] },
        ],
      },
    ],
  },

  /* ---------------- DUAL-STACK NETWORK ---------------- */
  {
    slug: 'dual-stack-network',
    name: 'Dual-stack network',
    title: 'DUAL-STACK NETWORK',
    fullTitle: 'Enterprise dual-stack network & high-availability core',
    area: 'networking',
    type: 'Network design',
    year: '2026',
    stamp: 'Complete',
    cover: 'dualstack',
    summary: `A fully redundant IPv4/IPv6 enterprise network on a three-tier model — designed, addressed, hardened and tested end to end in Cisco Packet Tracer.`,
    card: `A redundant IPv4/IPv6 enterprise network with a full-mesh core, built and tested in Packet Tracer.`,
    meta: [
      ['Role', 'Design, addressing, configuration and testing'],
      ['Tool', 'Cisco Packet Tracer'],
      ['Scope', '4 core routers, 4 distribution switches, 12 user VLANs'],
      ['Status', 'Complete, validated end to end'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The design', blocks: [
            { t: 'lead', text: `A hierarchical network with core, distribution and access layers, where every node runs IPv4 and IPv6 at the same time.` },
            { t: 'p', text: `Four routers (R1–R4) form a fully meshed core: six links, so no single link or router failure cuts a site off. Each of the two sites has a pair of multilayer distribution switches — SW11 and SW12 on one side, SW21 and SW22 on the other — feeding six user VLANs each: 11–16 and 21–26.` },
          ] },
          { title: 'Topology', wide: true, blocks: [
            { t: 'cover', id: 'dualstack', caption: 'A redrawn schematic of the topology.' },
            { t: 'figure', src: 'assets/img/topology-packet-tracer.webp', w: 1874, h: 646, alt: 'The full network topology in Cisco Packet Tracer: two blocks of access switches and PCs on the left and right, distribution switches, and four core routers in the middle.', caption: 'The original topology in Cisco Packet Tracer.' },
          ] },
          { title: 'At a glance', blocks: [
            { t: 'defs', items: [
              ['Routing', 'OSPFv2 and OSPFv3, single area 0.'],
              ['Redundancy', 'Full-mesh core, HSRP and HSRPv2 gateways, STP root primary and secondary.'],
              ['Addressing', '/30 and /126 point-to-point links, /24 and /64 user networks.'],
              ['Services', 'DHCPv4 and stateful DHCPv6.'],
              ['Management', 'SSH only — Telnet disabled.'],
            ] },
          ] },
          { title: 'Read the details', blocks: [
            { t: 'related', items: [
              { href: '@work/dual-stack-network/addressing/', title: 'Addressing', text: 'The IPv4 and IPv6 schemes, VLSM and prefix choices.' },
              { href: '@work/dual-stack-network/switching-routing/', title: 'Switching & routing', text: 'VLANs, STP, OSPF, HSRP and the cabling plan.' },
              { href: '@work/dual-stack-network/services-security/', title: 'Services, security & testing', text: 'DHCP, hardening, and the bugs found and fixed.' },
            ] },
          ] },
          { title: 'The file', blocks: [
            { t: 'download', href: 'assets/files/enterprise-dual-stack-network.pkt', label: 'Download the .pkt file', note: 'Cisco Packet Tracer file, about 270 KB.' },
            { t: 'links', items: [
              { label: 'Files and docs on GitHub', href: 'https://github.com/ybulbul-cy/enterprise-dual-stack-network' },
            ] },
          ] },
        ],
      },
      {
        slug: 'addressing',
        nav: 'Addressing',
        title: 'Addressing',
        intro: `An addressing plan you can read: every address tells you which devices it connects.`,
        sections: [
          { title: 'IPv4 scheme', wide: true, blocks: [
            { t: 'table', head: ['Segment', 'Pattern', 'How to read it'], rows: [
              ['Router ↔ router', '`10.0.xx.y`', 'xx is the pair of connected routers; y is 1 for the lower device ID and 2 for the higher.'],
              ['Router ↔ switch', '`10.0.yyx.z`', 'yy is the switch ID and x the router ID; z is 1 for the router and 2 for the switch.'],
              ['User VLANs 11–16, 21–26', '`192.168.xx.y`', 'xx is the VLAN; hosts get y from DHCP.'],
            ] },
            { t: 'p', text: `So \`10.0.12.0/30\` is the link between R1 and R2, and \`10.0.214.0/30\` joins switch 21 to router 4.` },
          ] },
          { title: 'IPv6 scheme', wide: true, blocks: [
            { t: 'table', head: ['Segment', 'Pattern', 'Why'], rows: [
              ['Core links', '`2001:xx::y/126`', 'Structured to conserve address space on point-to-point links.'],
              ['User VLANs', '`2002:xx::/64`', 'The standard LAN prefix length.'],
            ] },
          ] },
          { title: 'Subnetting & VLSM', wide: true, blocks: [
            { t: 'table', head: ['Network', 'Prefix', 'Reason'], rows: [
              ['IPv4 core links', '/30 (255.255.255.252)', 'Exactly two usable addresses — one per end of a point-to-point link.'],
              ['IPv4 user networks', '/24 (255.255.255.0)', '254 usable addresses per VLAN.'],
              ['IPv6 core links', '/126', 'Cisco best practice for point-to-point IPv6; protects against neighbor-cache exhaustion attacks.'],
              ['IPv6 user networks', '/64', 'The universal IPv6 LAN size, needed for SLAAC and NDP.'],
            ] },
          ] },
        ],
      },
      {
        slug: 'switching-routing',
        nav: 'Switching & routing',
        title: 'Switching & routing',
        intro: `Layer 2 that can’t loop, layer 3 that can’t lose its gateway.`,
        sections: [
          { title: 'Layer 2', blocks: [
            { t: 'defs', items: [
              ['VLANs & trunking', 'Access VLANs 11–16 and 21–26; 802.1Q trunks carry them across the backbone.'],
              ['Spanning Tree', 'Distribution switches set as root primary and secondary to balance traffic and prevent loops.'],
              ['PortFast', 'On access edge ports (`switchport mode access`), so PCs skip the STP delay and DHCP doesn’t time out.'],
            ] },
          ] },
          { title: 'Layer 3 & high availability', blocks: [
            { t: 'defs', items: [
              ['OSPFv2', 'Process 1, area 0, on every router and layer-3 switch.'],
              ['OSPFv3', 'Process 1, area 0, enabled per interface; the IPv4 addresses double as the required 32-bit router IDs.'],
              ['HSRP (IPv4)', 'Priority 110 active and 90 standby, with preempt, on the distribution switches.'],
              ['HSRPv2 (IPv6)', '`standby ipv6 autoconfig` generates link-local (FE80::) gateways, so no gateway addresses are typed by hand.'],
            ] },
          ] },
          { title: 'Cabling & serial links', blocks: [
            { t: 'list', items: [
              'Crossover cables between like devices: router to router, switch to switch.',
              'Straight-through cables between unlike devices: router to switch, switch to PC.',
              'R1 is DCE to R2 and R3 (clock rate 4000000); R2 and R3 are DTE.',
              'R2 is DCE to R4; R4 is DTE.',
              'R4 is DCE to R3 (clock rate 4000000); R3 is DTE.',
            ] },
          ] },
        ],
      },
      {
        slug: 'services-security',
        nav: 'Services & testing',
        title: 'Services, security & testing',
        intro: `Addresses that hand themselves out, devices that only talk over SSH, and the bugs found on the way.`,
        sections: [
          { title: 'DHCP', blocks: [
            { t: 'defs', items: [
              ['DHCPv4', 'The distribution switches serve addresses. `ip dhcp excluded-address` reserves the first ten addresses for gateways and infrastructure — which also cleared a `%DHCPD-4-PING_CONFLICT` error.'],
              ['DHCPv6 (stateful)', 'Pools with the domain YAAB.com. `ipv6 nd managed-config-flag` on the SVIs tells hosts to take addresses from DHCPv6 instead of EUI-64, and pools are bound with `ipv6 dhcp server`.'],
            ] },
          ] },
          { title: 'Hardening', blocks: [
            { t: 'list', items: [
              'Privileged mode protected with `enable secret` (Type 5, MD5-hashed).',
              'SSH enabled and Telnet disabled for remote management, with a 1024-bit RSA key.',
              'A local user database at privilege level 15.',
              'A login banner (MOTD) that warns unauthorized users.',
            ] },
          ] },
          { title: 'Testing & fixes', blocks: [
            { t: 'defs', items: [
              ['HSRP group mismatch', 'A distribution switch had `standby 24 preempt` where the group was 23; corrected to `standby 23 preempt`.'],
              ['IPv6 timeouts', 'End-to-end IPv6 pings timed out until the PCs’ IPv6 configuration was set to Automatic, which let stateful DHCPv6 and Router Advertisements do their job.'],
              ['Result', 'Full dual-stack connectivity, with successful PDU pings and routing across the whole domain.'],
            ] },
          ] },
        ],
      },
    ],
  },

  /* ---------------- AERION ---------------- */
  {
    slug: 'aerion',
    name: 'AERION',
    title: 'AERION',
    area: 'engineering',
    type: 'Enterprise system',
    year: '2026',
    stamp: 'In development',
    cover: 'aerion',
    summary: `An enterprise airline management system in Java, designed with Domain-Driven Design and built one module at a time.`,
    card: `An airline management system in Java, designed with DDD and delivered in verified phases.`,
    meta: [
      ['Role', 'Domain design direction, phase planning, implementation briefs, review and integration'],
      ['Timeline', '2026, ongoing'],
      ['Stack', 'Java, Domain-Driven Design'],
      ['Status', 'Seven modules complete through phase 13; phase 14 planned'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The idea', blocks: [
            { t: 'lead', text: `Airlines run on many connected domains — carriers, airports, aircraft, flights, crews — that change for different reasons.` },
            { t: 'p', text: `AERION splits that world into modules with clear boundaries, following Domain-Driven Design. Each module owns its own model and rules, so it can be built, reviewed and reasoned about on its own.` },
          ] },
          { title: 'What’s built', wide: true, blocks: [
            { t: 'modules', items: [
              { name: 'Identity', status: 'done', chip: 'Complete' },
              { name: 'User Management', status: 'done', chip: 'Complete' },
              { name: 'Airline', status: 'done', chip: 'Complete' },
              { name: 'Airport', status: 'done', chip: 'Complete' },
              { name: 'Aircraft', status: 'done', chip: 'Complete' },
              { name: 'Flight', status: 'done', chip: 'Complete in phase 12' },
              { name: 'Crew', status: 'done', chip: 'Complete in phase 13' },
              { name: 'Next modules', status: 'planned', chip: 'Phase 14 planned' },
            ] },
          ] },
          { title: 'My role', blocks: [
            { t: 'p', text: `I ran the build in phases: I wrote the implementation brief for each phase, reviewed what came back, decided when a module was done, moved on to the next one, and integrated every delivered build.` },
          ] },
          { title: 'An honest note', blocks: [
            { t: 'callout', title: 'Scope', text: `AERION is a learning-scale enterprise system. It isn’t certified or used by an airline — the point is the architecture, and the discipline of building it in verified phases.` },
          ] },
        ],
      },
      {
        slug: 'domain-map',
        nav: 'Domain map',
        title: 'Domain map',
        intro: `Seven modules so far, each one a boundary with its own language and rules.`,
        sections: [
          { title: 'The map', wide: true, blocks: [
            { t: 'diagram', id: 'aerion-map', caption: 'Modules in the order they were completed. Dashed: planned.' },
          ] },
          { title: 'Why DDD here', blocks: [
            { t: 'p', text: `An airline system is a good fit for Domain-Driven Design because its parts change for different reasons and at different speeds. Drawing hard boundaries early keeps a change in one module from quietly breaking another, and makes it possible to build the system one module per phase.` },
          ] },
        ],
      },
      {
        slug: 'delivery',
        nav: 'Delivery',
        title: 'Delivery',
        intro: `Thirteen phases so far. Each one scoped, built, reviewed and packaged before the next began.`,
        sections: [
          { title: 'How a phase runs', wide: true, blocks: [
            { t: 'steps', items: [
              ['Brief', 'Scope and instructions for the phase.'],
              ['Build', 'The module is implemented.'],
              ['Review', 'I review the output against the brief.'],
              ['Package', 'The build arrives as a packaged archive.'],
              ['Next', 'Only then does the next module start.'],
            ] },
          ] },
          { title: 'Phase log', blocks: [
            { t: 'table', head: ['Module', 'Status'], rows: [
              ['Identity', 'Complete, per the development reports'],
              ['User Management', 'Complete, per the development reports'],
              ['Airline', 'Complete, per the development reports'],
              ['Airport', 'Complete, per the development reports'],
              ['Aircraft', 'Complete, per the development reports'],
              ['Flight', 'Completed in phase 12'],
              ['Crew', 'Completed in phase 13'],
              ['Phase 14', 'Planned'],
            ] },
          ] },
        ],
      },
    ],
  },

  /* ---------------- NETRIX ---------------- */
  {
    slug: 'netrix',
    name: 'NETRIX',
    title: 'NETRIX',
    area: 'networking',
    type: 'Network platform',
    year: '2026',
    stamp: 'In development',
    cover: 'netrix',
    summary: `A network configuration and compliance platform for small and mid-sized businesses: templates, generated device configs, policy checks and an assistant, in one dashboard.`,
    card: `Network configuration and compliance for SMBs. I contribute engineering review, setup and strategy.`,
    meta: [
      ['Role', 'Contributor — engineering review, self-hosted setup, strategy'],
      ['Timeline', '2026'],
      ['Stack', 'TypeScript, React, tRPC, Drizzle ORM, pnpm monorepo, MySQL'],
      ['Status', 'In development; listed on Devpost (25 Aug 2026)'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'What it does', blocks: [
            { t: 'defs', items: [
              ['Templates', 'Manage network configuration templates.'],
              ['Generation', 'Generate device configurations from them.'],
              ['Customization', 'Adapt each configuration to the user’s needs.'],
              ['Compliance', 'Check configurations against security policies.'],
              ['Access', 'Users, roles and permissions.'],
              ['Assistant', 'An AI assistant for network configuration, with its own usage policies.'],
              ['Dashboard', 'One central view of all of it.'],
            ] },
          ] },
          { title: 'Who it’s for', blocks: [
            { t: 'p', text: `Small and mid-sized businesses that need disciplined network configuration without an enterprise-sized network team.` },
          ] },
          { title: 'My role', blocks: [
            { t: 'list', items: [
              'Contributed to development and engineering review.',
              'Asked for and worked through audits of the source code, the architecture and the tests.',
              'Set the platform up self-hosted on Windows for local development — see [engineering notes](@work/netrix/engineering-notes/).',
              'Wrote a strategic and engineering assessment — see [strategy](@work/netrix/strategy/).',
              'Listed the project on Devpost on 25 August 2026, the day after my first hackathon.',
            ] },
          ] },
          { title: 'One name, three projects', blocks: [
            { t: 'p', text: `**NETRIX** is the configuration platform on this page. **[NETRIX CHRONOS](@work/netrix-chronos/)** is my own Laravel project that adds a time dimension to network security. And the **[automation core](@work/netrix/automation-core/)** is a separate, ground-up build in FastAPI.` },
          ] },
        ],
      },
      {
        slug: 'engineering-notes',
        nav: 'Engineering notes',
        title: 'Engineering notes',
        intro: `Getting a TypeScript monorepo running on Windows from scratch — as a beginner — and what broke along the way.`,
        sections: [
          { title: 'The setup', blocks: [
            { t: 'facts', items: [
              ['System', 'Windows, PowerShell'],
              ['Runtime', 'Node.js v24, pnpm v11'],
              ['Database', 'MySQL 8.0 on localhost:3306'],
            ] },
          ] },
          { title: 'What broke, and the fix', blocks: [
            { t: 'defs', items: [
              ['Docker vs WSL2', 'Docker and WSL2 conflicted on the machine. I dropped the container and installed MySQL 8.0 directly.'],
              ['pnpm build scripts', 'pnpm blocks dependency build scripts until they are approved. Approving the ones the project needs unblocked the install.'],
              ['A broken migration', 'One migration expected a `tenantId` column on `activityLogs` that didn’t exist. Fixing the migration file let the schema build.'],
              ['Environment variables', 'The scripts used Unix-style inline variables (`VAR=value command`), which PowerShell doesn’t understand. I set them the PowerShell way instead.'],
              ['MySQL configuration', 'Matched the server setup to the connection settings the app expects.'],
            ] },
          ] },
        ],
      },
      {
        slug: 'strategy',
        nav: 'Strategy',
        title: 'Strategy',
        intro: `A multi-part assessment of where NETRIX could go, and what to build first.`,
        sections: [
          { title: 'Scope', blocks: [
            { t: 'p', text: `I estimated the development scope to understand what a credible first release would take.` },
          ] },
          { title: 'The differentiator', blocks: [
            { t: 'p', text: `The **Change Plan** — a governance layer for planning and approving configuration changes — stood out as the strongest differentiator for small and mid-sized businesses.` },
          ] },
          { title: 'Where it could grow', blocks: [
            { t: 'defs', items: [
              ['Compliance as code', 'Security policies written and versioned like code.'],
              ['Drift detection', 'Noticing when running configurations drift from the approved ones.'],
              ['Disaster recovery workflows', 'Getting a network back to a known-good state.'],
              ['Multi-vendor support', 'Beyond a single vendor’s syntax.'],
            ] },
          ] },
          { title: 'Recommendation', blocks: [
            { t: 'quote', text: `Start narrow: a focused MVP that does a few things very well, before a wide platform that does everything partly.` },
          ] },
          { title: 'Earlier', blocks: [
            { t: 'p', text: `Before that, I analyzed the NETRIX concept for a funding evaluation and wrote a detailed engineering report in Arabic: the five-stage system workflow, the technical challenges, the competitive landscape and strategic recommendations.` },
          ] },
        ],
      },
      {
        slug: 'automation-core',
        nav: 'Automation core',
        title: 'Automation core',
        intro: `A separate, ground-up build of a network automation platform under the Netrix name — done in strict, verified steps.`,
        sections: [
          { title: 'Step 01: Foundation', blocks: [
            { t: 'p', text: '**Complete and verified.**' },
            { t: 'list', items: [
              'FastAPI backend with root and health endpoints',
              'React, TypeScript and Vite front end that shows the backend connection status',
              'Environment configuration with Pydantic Settings',
              'Centralized logging and a minimal custom exception base',
              'A development Docker Compose setup',
              'A Pytest suite — 3 of 3 passing',
            ] },
          ] },
          { title: 'Step 02: Architecture & contracts', blocks: [
            { t: 'p', text: '**In progress.**' },
            { t: 'list', items: [
              'Four layers: API → Application → Domain → Infrastructure',
              'Routes extracted into `api/routes/system.py` behind a central `api/router.py`, with identical endpoint behavior',
              'Typed, validated Pydantic domain models: Network, Device, Interface, Link, Subnet, VLAN',
              'An exception hierarchy: DomainError, ValidationError, ApplicationError, InfrastructureError',
            ] },
          ] },
          { title: 'Rules of the build', blocks: [
            { t: 'list', items: [
              'Every step is verified before it is packaged — no exceptions.',
              'Read the existing code in full before changing it.',
              'No placeholder code and no premature abstractions.',
              'No business logic during architecture phases.',
              'Documentation describes only what exists, never what is planned.',
            ] },
            { t: 'p', text: `In that spirit: the Docker Compose setup exists but hasn’t been verified end to end yet.` },
          ] },
        ],
      },
    ],
  },

  /* ---------------- SHELVES ---------------- */
  {
    slug: 'shelves',
    name: 'Shelves',
    title: 'SHELVES',
    fullTitle: 'Shelf restocking requests',
    area: 'engineering',
    type: 'Operations app',
    year: '2026',
    stamp: 'Release 1.0.0',
    cover: 'shelves',
    summary: `Replaces paper restocking slips with an Android app: a worker picks a shelf, asks for the items it needs, and a manager processes the request while every step stays on record.`,
    card: `Restocking requests from the shelf to the manager, in an Arabic Android app with a tested API.`,
    meta: [
      ['Role', 'Requirements (SRS), phase planning, review'],
      ['Timeline', '2026'],
      ['Stack', 'Flutter, FastAPI (Python), PostgreSQL 16, Docker Compose'],
      ['Status', 'Release 1.0.0, 58 of 62 requirements passing'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The problem', blocks: [
            { t: 'lead', text: `Restocking in the store ran on paper: what a shelf needed was written down, and nobody could see where a request stood.` },
            { t: 'p', text: `Shelves moves that to an app. Workers send requests from the shelf, managers work through them, and each request keeps a history that can’t be edited.` },
          ] },
          { title: 'How it works', wide: true, blocks: [
            { t: 'steps', items: [
              ['Pick a shelf', 'The worker opens the app and chooses a shelf.'],
              ['Build the request', 'Items and quantities, with + and − buttons.'],
              ['Review and send', 'Sent safely even on a weak connection: a retry never creates a second request.'],
              ['Process', 'The manager moves it from pending to processing.'],
              ['Close', 'Completed, or cancelled with a reason.'],
              ['Follow up', 'The worker sees the status of their own requests.'],
            ] },
          ] },
          { title: 'What’s inside', blocks: [
            { t: 'table', head: ['Part', 'Built with'], rows: [
              ['API', 'FastAPI, SQLAlchemy 2, Alembic, PostgreSQL 16'],
              ['Android app', 'Flutter, Arabic right-to-left interface'],
              ['Deployment', 'Docker Compose, encrypted backups, nginx TLS example'],
            ] },
          ] },
          { title: 'Tested', blocks: [
            { t: 'p', text: `127 API tests (98% coverage), 57 app tests (92% coverage), end-to-end runs against a real API, a load test and a restore drill. GitHub Actions runs lint, tests, a secret scan and a dependency scan, and builds the APK.` },
          ] },
          { title: 'Status', blocks: [
            { t: 'p', text: `Release 1.0.0: 58 of 62 requirements pass. The APK is built but not yet installed on a real device, and the API hasn’t been deployed behind a real TLS certificate.` },
            { t: 'links', items: [
              { label: 'Download v1.0.0', href: 'https://github.com/ybulbul-cy/shelves-restock-requests/releases/tag/v1.0.0' },
              { label: 'Source on GitHub', href: 'https://github.com/ybulbul-cy/shelves-restock-requests' },
            ] },
          ] },
        ],
      },
    ],
  },

  /* ---------------- METRAS ---------------- */
  {
    slug: 'metras',
    name: 'METRAS',
    title: 'METRAS',
    area: 'engineering',
    type: 'Threat intelligence',
    year: '2026',
    stamp: 'Release 1.0.0',
    cover: 'metras',
    summary: `An Arabic-first defensive platform for the MENA region: it explains why an Arabic message looks like phishing or fraud, checks links, shares threat indicators between organizations and runs compliance self-assessments.`,
    card: `Arabic phishing and fraud analysis, link checks, shared threat indicators and compliance self-assessment.`,
    meta: [
      ['Role', 'Requirements (SRS), architecture, review'],
      ['Timeline', '2026'],
      ['Stack', 'FastAPI services, PostgreSQL 16, Next.js, Docker Compose, Kubernetes'],
      ['Status', 'Release 1.0.0, 44 of 48 requirements passing'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The gap', blocks: [
            { t: 'lead', text: `Most threat-intelligence tooling is built around English. A lot of phishing in the MENA region isn’t.` },
            { t: 'p', text: `It’s written in Arabic, often in local dialects, and it impersonates banks and agencies people already trust. Metras — Arabic for *barricade* — reads those messages in their own language and says why they look dangerous.` },
          ] },
          { title: 'What it does', blocks: [
            { t: 'list', items: [
              'Analyses Arabic and English text and explains the risk: urgency, fear, authority, requests for codes',
              'Checks links locally and against reputation sources, without ever calling a link “safe” when a source is missing',
              'Lets organizations report and review indicators of compromise and share the verified ones',
              'Runs compliance self-assessments with evidence uploads, scanned by ClamAV before they are stored',
            ] },
          ] },
          { title: 'What it looks like', wide: true, blocks: [
            { t: 'figure', src: 'assets/img/metras/analysis-result-en.webp', w: 1280, h: 1141, alt: 'METRAS analysis screen: an Arabic SMS asking for a verification code is rated High risk, assessed as phishing, with each warning sign explained.', caption: 'An Arabic SMS rated high risk, with the reasons listed. Screenshots come from the CI browser run on synthetic data.' },
            { t: 'figure', src: 'assets/img/metras/dashboard-ar.webp', w: 1280, h: 900, alt: 'The METRAS dashboard in Arabic, right-to-left, showing counters for analyses, indicators and assessments.', caption: 'The dashboard in Arabic, right to left.' },
            { t: 'figure', src: 'assets/img/metras/compliance-en.webp', w: 1280, h: 900, alt: 'The METRAS compliance screen in English.', caption: 'Compliance self-assessment, on a synthetic demo catalogue.' },
          ] },
          { title: 'Built and tested', blocks: [
            { t: 'p', text: `Eight FastAPI services, each with its own PostgreSQL schema and roles, behind a gateway and a Next.js front end. Nothing ships with a default name, user or secret: setup generates them at random.` },
            { t: 'p', text: `GitHub Actions runs all six jobs green: 462 backend tests, 25 front-end tests, a browser journey in Arabic and English, a supply-chain gate, and a deployment from a clean checkout with a TLS edge and ClamAV. It also deploys on Kubernetes (kind), reads 100,000 indicators at p95 16.7 ms and restores a backup in 3.67 s.` },
          ] },
          { title: 'Honest status', blocks: [
            { t: 'callout', title: 'What isn’t done', text: `44 of 48 requirements pass. The Arabic text model is an experimental baseline trained on synthetic data and below its quality gate, so verdicts come from the rule engine and are marked partial. The compliance catalogue is a synthetic demo; the official NCA/NESA texts are not loaded.` },
            { t: 'links', items: [
              { label: 'Download v1.0.0', href: 'https://github.com/ybulbul-cy/metras-threat-intel/releases/tag/v1.0.0' },
              { label: 'Source on GitHub', href: 'https://github.com/ybulbul-cy/metras-threat-intel' },
            ] },
          ] },
        ],
      },
    ],
  },

  /* ---------------- LARAVEL ON A PHONE ---------------- */
  {
    slug: 'laravel-on-android',
    name: 'Laravel on a phone',
    title: 'LARAVEL ON A PHONE',
    area: 'engineering',
    type: 'Lab',
    year: '2026',
    stamp: 'Working',
    cover: 'android',
    summary: `Running a Laravel app on an Android phone with Termux — no laptop — and working around the file-locking problem that stopped artisan serve.`,
    card: `Laravel on Android with Termux, and a one-line fix for the error that stopped artisan serve.`,
    meta: [
      ['Role', 'Solo'],
      ['Timeline', '2026'],
      ['Stack', 'Android, Termux, Acode, PHP, Composer, Laravel'],
      ['Status', 'Working'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'Why', blocks: [
            { t: 'lead', text: `I wanted to work on Laravel without depending on a traditional computer.` },
            { t: 'p', text: `Termux gives an Android phone a real Linux userland, so I set the whole toolchain up there.` },
          ] },
          { title: 'The environment', blocks: [
            { t: 'table', head: ['Component', 'Job'], rows: [
              ['Android', 'Operating system'],
              ['Termux', 'Terminal and runtime'],
              ['Acode', 'Code editor'],
              ['PHP', 'Runs the app'],
              ['Composer', 'Dependencies'],
              ['Laravel', 'The framework'],
              ['PHP built-in server', 'Local web server'],
            ] },
          ] },
          { title: 'The problem', blocks: [
            { t: 'p', text: `\`php artisan serve\` failed on the phone with file-permission and locking errors.` },
          ] },
          { title: 'The fix', blocks: [
            { t: 'p', text: `Go one layer down. Instead of artisan’s wrapper, run PHP’s built-in server directly against the \`public\` folder — and disable OPcache when it gets in the way:` },
            { t: 'code', label: 'Termux', code: 'php -S 127.0.0.1:8000 -t public' },
            { t: 'p', text: `PHP came up and served the app’s page locally on the phone.` },
          ] },
          { title: 'What it taught me', blocks: [
            { t: 'p', text: `When a tool’s wrapper fails, look at what it wraps. \`artisan serve\` is a convenience around PHP’s own server; knowing that turned a dead end into a one-line fix.` },
          ] },
          { title: 'The guide', blocks: [
            { t: 'p', text: `The full step-by-step guide, from installing PHP to checking models with \`model:show\`, is on GitHub with screenshots taken on the phone.` },
            { t: 'links', items: [
              { label: 'Read the guide on GitHub', href: 'https://github.com/ybulbul-cy/laravel-on-android' },
            ] },
          ] },
        ],
      },
    ],
  },

  /* ---------------- CYBER-HISTORY FILMS ---------------- */
  {
    slug: 'cyber-history-films',
    name: 'Cyber-history films',
    title: 'CYBER-HISTORY FILMS',
    area: 'films',
    type: 'Documentary series',
    year: '2026',
    stamp: 'Ongoing series',
    cover: 'films',
    summary: `A documentary series on the breaches and exploits that changed security — told with tense narration and burned-in Arabic and English subtitles.`,
    card: `Documentaries on Log4Shell, EternalBlue & WannaCry, Heartbleed and Crypto AG.`,
    meta: [
      ['Role', 'Creator'],
      ['Timeline', '2026, ongoing'],
      ['Format', 'Long films in 16:9, short vertical clips'],
      ['Status', 'Ongoing series'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The series', blocks: [
            { t: 'lead', text: `Each film takes one real incident and tells it like a thriller — the setup, the exploit, the fallout.` },
          ] },
          { title: 'The films', wide: true, blocks: [
            { t: 'films' },
          ] },
          { title: 'Format', blocks: [
            { t: 'defs', items: [
              ['Long films', 'Standard 16:9, roughly 20–35 minutes.'],
              ['Shorts', 'Vertical clips of roughly 2–7 minutes.'],
              ['Subtitles', 'Burned into the picture: Arabic, with English beneath it.'],
              ['Narration', 'Tense and suspenseful, in one consistent style across the series.'],
            ] },
          ] },
          { title: 'Also', blocks: [
            { t: 'p', text: `A Log4Shell trailer in an anime style, and experiments in voxel motion design for 3D visual storytelling.` },
          ] },
        ],
      },
      {
        slug: 'production',
        nav: 'Production',
        title: 'Production',
        intro: `How the narration is made — and why a Japanese voice credit appears in one of the films.`,
        sections: [
          { title: 'Synthesized narration', blocks: [
            { t: 'p', text: `The EternalBlue & WannaCry film is narrated in Japanese, generated with VOICEVOX using the voice 剣崎雌雄. Its license requires a credit, so **VOICEVOX:剣崎雌雄** appears in the video description and on the credits screen.` },
          ] },
          { title: 'Teaching it to say “NSA”', blocks: [
            { t: 'p', text: `The engine reads Japanese, so Latin terms have to be written in katakana before it can pronounce them: NSA becomes エヌエスエー.` },
          ] },
          { title: 'Eight ways to say a line', wide: true, blocks: [
            { t: 'p', text: `The narration uses eight delivery presets. Each one sets speed, intonation and pitch, plus a multiplier on the pause after every accent phrase.` },
            { t: 'table', head: ['Preset', 'Speed', 'Intonation', 'Pitch', 'Pause'], rows: [
              ['Calm', '1.07', '1.06', '−0.01', '1.0'],
              ['Slow', '1.00', '1.02', '−0.02', '1.1'],
              ['Tense', '1.02', '0.96', '−0.02', '1.05'],
              ['Drive', '1.12', '1.12', '0', '0.9'],
              ['Climax', '1.01', '1.22', '0', '1.05'],
              ['Quote', '1.03', '1.10', '0', '1.0'],
              ['Whisper', '1.00', '0.88', '−0.03', '1.05'],
              ['Title', '0.98', '1.25', '−0.01', '1.2'],
            ] },
          ] },
          { title: 'Toolchain', blocks: [
            { t: 'list', items: [
              '`voicevox_core` 0.15 (CPU build)',
              'ONNX Runtime 1.13.1',
              'Open JTalk dictionary (UTF-8, 1.11)',
            ] },
          ] },
        ],
      },
    ],
  },

  /* ---------------- SQL INJECTION EXPLAINERS ---------------- */
  {
    slug: 'sql-injection-explainers',
    name: 'SQL injection, explained',
    title: 'SQL INJECTION, EXPLAINED',
    area: 'films',
    type: 'Explainer videos',
    year: '2026',
    stamp: 'Produced',
    cover: 'sqli',
    summary: `Two short Arabic explainers on SQL injection, in two very different styles: pixel art drawn with code, and flat vector animation.`,
    card: `Two short Arabic explainers on SQL injection — one in pixel art drawn with Python.`,
    meta: [
      ['Role', 'Creator'],
      ['Timeline', '2026'],
      ['Tools', 'Python and Pillow (pixel-art film)'],
      ['Status', 'Produced'],
    ],
    pages: [
      {
        slug: '',
        nav: 'Overview',
        sections: [
          { title: 'The idea', blocks: [
            { t: 'lead', text: `When user input is pasted straight into a database query, the input can change what the query means. Both films explain that one idea — fast.` },
          ] },
          { title: 'Pixel art', blocks: [
            { t: 'facts', items: [
              ['Length', 'About 38 seconds'],
              ['Format', 'Vertical, 9:16'],
              ['Resolution', 'Drawn at 180 × 320, scaled ×6 to 1080 × 1920'],
              ['Tools', 'Python and Pillow'],
              ['Language', 'Arabic'],
            ] },
            { t: 'p', text: `It went through several review rounds on composition, lighting, motion, Arabic text placement and scene timing.` },
          ] },
          { title: 'Flat vector', blocks: [
            { t: 'facts', items: [
              ['Length', '66 seconds'],
              ['Style', 'Flat 2D vector animation'],
            ] },
          ] },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Films (used on the series page and the home band)                   */
/* ------------------------------------------------------------------ */

export const films = [
  { title: 'Log4Shell', frame: 'LOG4SHELL', glow: 'rgba(224,130,58,.42)', text: 'The logging-library flaw that put a huge share of the world’s Java software at risk.' },
  { title: 'EternalBlue & WannaCry', frame: 'ETERNALBLUE', glow: 'rgba(70,120,200,.42)', text: 'An exploit attributed to the NSA, leaked, and turned into the 2017 ransomware outbreak.' },
  { title: 'Heartbleed', frame: 'HEARTBLEED', glow: 'rgba(195,41,27,.5)', text: 'The 2014 OpenSSL bug that let attackers read a server’s memory.' },
  { title: 'Crypto AG', frame: 'CRYPTO AG', glow: 'rgba(200,170,90,.38)', text: 'Operation Rubicon: the cipher-machine company secretly owned by intelligence agencies. A long-form film, finished December 2026.' },
];

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const home = {
  hello: 'Hey. I’m Yahia,',
  titleLines: [{ text: 'Cybersecurity' }, { text: '& DevSecOps', italic: true }, { text: 'Engineering' }],
  intro: `Cybersecurity Engineering student at UCAS in Gaza, on the DevSecOps track. I learn how systems work, find where they break, and build them better.`,
  stats: [
    { n: 'cases', label: 'Case files on this site' },
    { n: 13, label: 'Build phases on AERION' },
    { n: 12, label: 'VLANs in my dual-stack network' },
    { n: 4, label: 'Cyber-history films' },
  ],
  focus: [
    ['Secure backends', 'Laravel, FastAPI and Java systems with roles, ledgers and tests built in from the start.'],
    ['Network engineering', 'The CCNA curriculum end to end, applied in Packet Tracer and GNS3.'],
    ['Linux & automation', 'Linux Administration I & II, Bash and Python — and toolchains that run anywhere, even on a phone.'],
    ['Security storytelling', 'Films and explainers on the breaches that changed security, with Arabic and English subtitles.'],
  ],
  stack: [
    ['Linux', 'Ubuntu, Kali, RHEL, Termux'],
    ['Java', 'AERION and coursework'],
    ['Laravel & PHP', 'LACASA MALL, NETRIX CHRONOS'],
    ['Python & FastAPI', 'Shelves, the Netrix core, METRAS'],
    ['Flutter & Dart', 'LACASA app, Shelves'],
    ['TypeScript & React', 'NETRIX'],
    ['SQL', 'MySQL, PostgreSQL, Oracle'],
    ['Packet Tracer & GNS3', 'The dual-stack network'],
  ],
  statement: {
    lines: ['Learn how it works.', 'Find where it breaks.', 'Build it better.'],
    lead: `I’m Yahia — a Cybersecurity Engineering student who would rather build the thing than only read about it.`,
    body: [
      `I started with networks: the whole CCNA curriculum, then Linux Administration I and II. From there my interest moved from SOC work to digital forensics, and finally settled on DevSecOps — where software, infrastructure and security meet.`,
      `Today I write requirements, plan builds in verified phases and ship real systems, while keeping a soft spot for network security, Active Directory and, one day, malware analysis.`,
    ],
  },
  workOrder: [
    ['wide', ['lacasa-mall']],
    ['pair', ['netrix-chronos', 'dual-stack-network']],
    ['pair', ['aerion', 'netrix']],
    ['trio', ['shelves', 'metras', 'laravel-on-android']],
    ['pair', ['cyber-history-films', 'sql-injection-explainers']],
  ],
  toolkit: [
    { title: 'Networking', items: 'TCP/IP and the OSI model; IPv4 and IPv6 addressing, subnetting and VLSM; routing with OSPFv2/v3; switching, VLANs, 802.1Q trunking and STP; HSRP gateway redundancy; DNS, DHCPv4 and DHCPv6; ACLs and device hardening; configuration and automation.', seen: [['Dual-stack network', '@work/dual-stack-network/'], ['NETRIX', '@work/netrix/'], ['NETRIX CHRONOS', '@work/netrix-chronos/']] },
    { title: 'Linux & systems', items: 'Ubuntu, Kali Linux, Red Hat Enterprise Linux, Termux on Android and Windows. Files and permissions, users and groups, services and processes, logs, SSH and VNC, archiving, Vim and Bash.', seen: [['Laravel on a phone', '@work/laravel-on-android/'], ['NETRIX setup', '@work/netrix/engineering-notes/']] },
    { title: 'Languages', items: 'Java, Python, PHP, SQL, Bash, C, HTML, CSS, JavaScript, TypeScript and Dart. Go is next on the list.', seen: [['AERION', '@work/aerion/'], ['Shelves', '@work/shelves/'], ['LACASA MALL', '@work/lacasa-mall/']] },
    { title: 'Software engineering', items: 'Requirements and SRS writing; Domain-Driven Design; REST APIs; modular and monorepo architecture; authentication, RBAC, JWT and 2FA; database design; unit and integration testing; idempotency, HMAC signatures, append-only ledgers and the outbox pattern; static analysis and CI gates; OWASP.', seen: [['LACASA MALL', '@work/lacasa-mall/money/'], ['AERION', '@work/aerion/delivery/'], ['NETRIX CHRONOS', '@work/netrix-chronos/requirements/']] },
    { title: 'Security labs', items: 'Nmap, Nikto, SQLmap and Hydra on Kali Linux — only in environments I’m authorized to test. Wi-Fi security (WPA/WPA2), web application security and authentication protocol analysis.', seen: [['SQL injection explainers', '@work/sql-injection-explainers/'], ['Lab notebook', '@lab/']] },
  ],
  path: [
    { when: 'Foundation', title: 'Networking', text: 'Completed the CCNA curriculum end to end — routing, switching and network security — as applied knowledge. The certification exam is still ahead.' },
    { when: 'Foundation', title: 'Linux Administration I & II', text: 'System management, users and permissions, services and shell scripting, across major distributions.' },
    { when: '2025', title: 'Cybersecurity Engineering at UCAS', text: 'Started the program at University College of Applied Sciences in Gaza, in Engineering & Smart Systems.' },
    { when: '2026', title: 'Assistant cashier, and the Asil course', text: 'Between my first and second year: POS, invoices, barcodes and payments every day — plus a course on the Asil accounting system. That counter is where LACASA MALL started.' },
    { when: 'Aug 2026', title: 'First hackathon', text: 'Took part in my first hackathon on 24 August. NETRIX went up on my Devpost profile the next day.' },
    { when: 'Late 2026', title: 'Two specifications and a film', text: 'Wrote the SRS for LACASA MALL (v1.0, 25 November) and for NETRIX CHRONOS (1.0.0), and finished the Crypto AG film in December.' },
    { when: 'Now', title: 'DevSecOps', text: 'Building secure systems in verified phases, with network security and Active Directory close by.' },
  ],
};

/* ------------------------------------------------------------------ */
/* Evidence board                                                      */
/* ------------------------------------------------------------------ */

export const board = {
  notes: [
    // learning (paper notes)
    { id: 'cashier', kind: 'yellow', x: 2, y: 4, r: -4, w: 186, title: 'Assistant cashier', text: 'POS, invoices, barcodes, cash and card payments' },
    { id: 'ccna', kind: 'blue', x: 23.5, y: 3, r: -2.5, w: 178, title: 'CCNA curriculum', text: 'routing, switching, security' },
    { id: 'linux', kind: 'yellow', x: 78, y: 3, r: 3.5, w: 172, title: 'Linux Admin I & II', text: 'Ubuntu, RHEL, Kali, Bash' },
    { id: 'asil', kind: 'paper', x: 1.5, y: 45, r: 3, w: 176, title: 'Asil course', text: 'keyboard-first, then what’s underneath' },
    { id: 'java', kind: 'paper', x: 84, y: 47, r: -3, w: 160, title: 'Programming 1', text: 'Java and OOP' },
    { id: 'breaches', kind: 'blue', x: 29.5, y: 75, r: -3, w: 196, title: 'Breach stories', text: 'Log4Shell, Heartbleed, WannaCry, Crypto AG' },
    { id: 'laravel', kind: 'yellow', x: 65, y: 76, r: 2.5, w: 170, title: 'Laravel course', text: 'web apps with Laravel' },
    // case files (index cards)
    { id: 'dual', kind: 'case', x: 41, y: 7, r: 2, w: 176, title: 'Dual-stack network', slug: 'dual-stack-network' },
    { id: 'netrix', kind: 'case', x: 59, y: 4, r: -2, w: 150, title: 'NETRIX', slug: 'netrix' },
    { id: 'lacasa', kind: 'case', x: 14, y: 27, r: 2, w: 168, title: 'LACASA MALL', slug: 'lacasa-mall' },
    { id: 'android', kind: 'case', x: 80, y: 26, r: 2, w: 170, title: 'Laravel on a phone', slug: 'laravel-on-android' },
    { id: 'metras', kind: 'case', x: 31.5, y: 49, r: -2.5, w: 140, title: 'METRAS', slug: 'metras' },
    { id: 'chronos', kind: 'case', x: 66, y: 51, r: 2.5, w: 168, title: 'NETRIX CHRONOS', slug: 'netrix-chronos' },
    { id: 'films', kind: 'case', x: 14.5, y: 66, r: -1.5, w: 160, title: 'Cyber-history films', slug: 'cyber-history-films' },
    { id: 'shelves', kind: 'case', x: 1.5, y: 80, r: -2, w: 150, title: 'Shelves', slug: 'shelves' },
    { id: 'sqli', kind: 'case', x: 48.5, y: 77, r: 2, w: 168, title: 'SQL injection explainers', slug: 'sql-injection-explainers' },
    { id: 'aerion', kind: 'case', x: 85, y: 74, r: -2, w: 140, title: 'AERION', slug: 'aerion' },
  ],
  edges: [
    ['cashier', 'lacasa'], ['cashier', 'shelves'], ['asil', 'lacasa'],
    ['ccna', 'dual'], ['ccna', 'netrix'], ['netrix', 'chronos'],
    ['laravel', 'chronos'], ['laravel', 'lacasa'], ['laravel', 'android'], ['linux', 'android'],
    ['java', 'aerion'],
    ['breaches', 'films'], ['breaches', 'sqli'], ['breaches', 'metras'],
  ],
};

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  intro: `Network person first, DevSecOps by choice — and happiest when something I studied turns into something that works.`,
  facts: [
    ['Based in', 'Gaza, Palestine'],
    ['Studying', 'Cybersecurity Engineering, UCAS'],
    ['Track', 'DevSecOps'],
    ['Side interests', 'Network security, Active Directory, malware analysis'],
    ['Languages', 'Arabic (native), English'],
  ],
  sections: [
    { title: 'Who I am', blocks: [
      { t: 'lead', text: `My name is Yahia Bulbul. I’m a Cybersecurity Engineering student at University College of Applied Sciences (UCAS) in Gaza, in Engineering & Smart Systems.` },
      { t: 'p', text: `I started the program in the 2025–2026 academic year. I enjoy learning how systems work and finding where they’re weak, and I learn best by building — turning what I study into practical projects with real constraints.` },
    ] },
    { title: 'How I got here', blocks: [
      { t: 'p', text: `I started with networking. I worked through the whole CCNA curriculum — routing, switching and network security fundamentals — and then studied Linux administration (I and II) across major distributions. I haven’t sat the certification exam yet, but those two foundations shape everything I make.` },
      { t: 'p', text: `My direction changed as I learned more. I first aimed at SOC analysis, moved toward digital forensics and incident response, and then chose **DevSecOps**: the path where software development, systems administration, infrastructure automation, application security and the cloud meet, and where security is built into the software lifecycle instead of added at the end.` },
      { t: 'p', text: `I kept two interests from the earlier stages — network security and Active Directory — and malware analysis is on my long-term list.` },
    ] },
    { title: 'What I build', blocks: [
      { t: 'p', text: `Real systems with real constraints: a [storefront for a mall in Gaza](@work/lacasa-mall/) that has to agree with the mall’s accounting system down to the rounding; a [network security time machine](@work/netrix-chronos/) in Laravel; an [airline management system](@work/aerion/) in Java, designed with DDD; a [redundant dual-stack network](@work/dual-stack-network/) in Packet Tracer. Every one of them has a case file on this site — what it is, what I did and where it stands.` },
    ] },
    { title: 'How I work', blocks: [
      { t: 'defs', items: [
        ['Write it down first', 'Big projects start with a requirements document. LACASA MALL and NETRIX CHRONOS both had a full SRS before the build.'],
        ['Build in verified steps', 'Work moves in scoped phases. Each one is verified before it’s packaged, and the next doesn’t start until it is.'],
        ['No placeholders', 'No fake code, no premature abstractions, no features before they’re needed.'],
        ['Docs describe what exists', 'Documentation reflects the actual state of a system — never the plan.'],
        ['Gates, not good intentions', 'Static analysis, code style and tests run on every delivery.'],
        ['AI-assisted, human-owned', 'I use AI coding tools for implementation. I own the requirements, the architecture decisions, the phase plans and the review of everything that comes back.'],
      ] },
    ] },
    { title: 'Beyond the keyboard', blocks: [
      { t: 'p', text: `Between my first and second year I worked as an **assistant cashier**. POS screens, invoices, barcodes, customer records, cash, card and app payments, invoice discounts and suspended invoices became daily routine — and I learned how sales and stock move together.` },
      { t: 'p', text: `I also took a course on the **Asil** accounting system (the 2025 edition) and learned it keyboard-first, with shortcuts instead of the mouse. Then I got curious about what’s underneath: its database, how other systems integrate with it, and how much data a busy point of sale produces.` },
      { t: 'p', text: `That’s where [LACASA MALL](@work/lacasa-mall/) comes from. I had stood behind the counter, so I could write the requirements for the system that sits behind it.` },
      { t: 'p', text: `And I make [documentary films](@work/cyber-history-films/) about cybersecurity history for my YouTube channel.` },
    ] },
  ],
};

/* ------------------------------------------------------------------ */
/* Academics                                                           */
/* ------------------------------------------------------------------ */

export const academics = {
  intro: `Cybersecurity Engineering at University College of Applied Sciences (UCAS), Gaza.`,
  facts: [
    ['Institution', 'University College of Applied Sciences (UCAS), Gaza'],
    ['Unit', 'Engineering & Smart Systems'],
    ['Program', 'Cybersecurity Engineering'],
    ['Started', '2025–2026 academic year'],
  ],
  courses: [
    ['PHYS 1301', 'General Physics 1', 'Engineering physics foundations'],
    ['MATH 1303', 'Calculus 1', 'Differential and integral calculus'],
    ['ISSE 1201', 'Introduction to Computing', 'Algorithms, control structures and flowcharts'],
    ['ISSE 1002', 'Introduction to Computing — Lab', 'Hands-on computing fundamentals'],
    ['COMP 2311', 'Programming 1', 'Procedural and object-oriented programming in Java'],
    ['COMP 2101', 'Programming 1 — Lab', 'Java lab work'],
    ['COMP 2113', 'Introduction to Database — Lab', 'Relational databases and SQL'],
    ['—', 'Digital Design', 'Digital logic and design'],
    ['—', 'Web Application Development with Laravel', 'Course project: NETRIX CHRONOS'],
    ['UNIB 1302', 'English Language', 'University requirement'],
  ],
  teaserCodes: ['COMP 2311', 'COMP 2113', 'ISSE 1201', 'MATH 1303', 'PHYS 1301'],
  topics: [
    'Algorithms and control structures', 'Flowcharts', 'Procedural programming (POP)', 'Object-oriented programming (OOP)', 'Java',
    'Relational databases and SQL', 'Electronics basics and transistors', 'Digital design and digital logic',
    'Calculus and engineering physics', 'Software engineering and requirements documentation',
  ],
  work: [
    { title: 'NETRIX CHRONOS', text: 'My project for the Laravel course: a network security time machine, starting from a full SRS.', href: '@work/netrix-chronos/' },
    { title: 'Library system in Java', text: 'Started as a lab assignment, rebuilt as a tested 1.0.0 release: Java 21, JDBC and SQLite, 126 tests.', href: 'https://github.com/ybulbul-cy/java-library-system' },
    { title: 'Oracle Database labs', text: 'Experiments with Oracle SQLcl and administering the HR user in Oracle Database.' },
    { title: 'Exercises in Java, C and Python', text: 'Prime-number checks, sums and averages, grade classification, multiplication tables and flowcharts.' },
    { title: 'Educational programming pages', text: 'Pages that explain programming concepts.' },
  ],
  beyond: [
    ['CCNA curriculum', 'Completed end to end; exam still ahead.'],
    ['Linux Administration I & II', 'Completed across major distributions.'],
    ['Asil accounting system', 'A course on the 2025 edition.'],
    ['First hackathon', '24 August 2026.'],
    ['Security labs', 'Nmap, Nikto, SQLmap and Hydra in authorized environments.'],
  ],
};

/* ------------------------------------------------------------------ */
/* Lab notebook                                                        */
/* ------------------------------------------------------------------ */

export const lab = {
  intro: `Smaller builds, studies and exercises. Not everything deserves a case file, but all of it taught me something.`,
  entries: [
    { ctx: 'Networking & sockets → release 1.0.0', title: 'rawiya: a chat over TLS', body: [
      'A terminal chat for one public room, client and server, over TCP with TLS and only the Python standard library. Each message is a length-prefixed frame, so split and merged reads are handled; the server stamps each message with the sender’s session name, so a client can’t claim to be someone else.',
      'It defends itself: heartbeats drop silent clients, a token bucket slows floods, a slow reader is cut without holding up anyone else, and escape sequences from other users are never executed in your terminal. Logs record events, never message text.',
      'Results: 203 tests passing, 50 TLS clients at p95 1.81 ms with all 60,000 messages delivered, and no leaked sockets after 100 reconnects. Linux only in this release.',
    ], stack: 'Python, asyncio, TLS, pytest', links: [
      { label: 'Download v1.0.0', href: 'https://github.com/ybulbul-cy/rawiya-tls-chat/releases/tag/v1.0.0' },
      { label: 'Source on GitHub', href: 'https://github.com/ybulbul-cy/rawiya-tls-chat' },
    ] },
    { ctx: 'Security study', title: 'One-way authentication', body: ['A study of subscriber authentication on MikroTik-based networks: when only the subscriber proves who it is, a rogue network can pretend to be the real one.', 'The defenses I mapped: mutual authentication (mutual TLS), challenge–response, and protection against replayed messages.'], stack: 'MikroTik, authentication protocols' },
    { ctx: 'University lab → release 1.0.0', title: 'Library system in Java', body: [
      'It began as a programming lab assignment. I took it further: a written SRS, then a local, single-operator library system — titles, copies, members, borrowing, returns, renewals, overdue and inventory reports, CSV export, and backup and restore that verifies itself.',
      'Layered OOP (domain, services, repositories, CLI), with JDBC transactions on SQLite so two people can never borrow the same copy. Every query is a `PreparedStatement`, CSV cells that a spreadsheet would run as formulas are neutralised, database files are created owner-only (`0600`), and inventory codes come from `SecureRandom`, not a counter.',
      '126 automated tests and a 35-step end-to-end run of the packaged JAR all pass; on 10,000 books and 50,000 loans the 95th-percentile search takes about 23 ms against a 500 ms target.',
    ], stack: 'Java 21, Maven, JDBC, SQLite, JUnit 5', links: [
      { label: 'Download v1.0.0', href: 'https://github.com/ybulbul-cy/java-library-system/releases/tag/v1.0.0' },
      { label: 'Source on GitHub', href: 'https://github.com/ybulbul-cy/java-library-system' },
    ] },
    { ctx: 'Data processing', title: 'Arabic spreadsheets in Python', body: ['Filtering and transformation rules applied to Arabic Excel files with Python and openpyxl.'], stack: 'Python, openpyxl' },
    { ctx: 'Guide & labs → release 1.0.0', title: 'Linux storage, hands on', body: [
      'An Arabic guide in eleven chapters, from block devices to partitions, ext4, mounts, permissions, LVM, backups and troubleshooting, with nine labs that each set up, verify and clean up after themselves.',
      'Every lab works on image files attached as loop devices inside a disposable VM. The scripts never accept a `/dev/...` path, refuse symlinks, and check the whole ownership chain (image → loop → partition → UUID → mount → volume group) before they change anything. No `eval`, no `rm -rf`, no forced unmounts, no repairing `fsck`.',
      'Results: lint 0 findings, 69/69 unit and 34/34 docs checks, and 44 integration checks passing on real loop devices. The two LVM labs are marked not executed, because the test kernel has no device-mapper.',
    ], stack: 'Bash, util-linux, e2fsprogs, gdisk, LVM2, ACL, ShellCheck', shots: [
      { src: 'assets/img/linux-storage/02-safety-refusals.webp', w: 1200, h: 445, caption: 'Safety barriers: a raw device, a symlinked workdir and a missing confirmation are all refused (exit 3).' },
      { src: 'assets/img/linux-storage/03-lab02-gpt-on-loop.webp', w: 1200, h: 805, caption: 'LAB-02: a GPT partition inside a 512 MiB image on a loop device, verified and cleaned up.' },
      { src: 'assets/img/linux-storage/06-lab09-troubleshooting.webp', w: 1200, h: 850, caption: 'LAB-09: a full disk, inode exhaustion, a permission error, a wrong UUID and a read-only fsck.' },
      { src: 'assets/img/linux-storage/07-test-suites.webp', w: 1200, h: 1503, caption: 'Test suites: lint, unit, docs and the integration run on real loop devices.' },
    ], links: [
      { label: 'Download v1.0.0', href: 'https://github.com/ybulbul-cy/linux-storage-labs/releases/tag/v1.0.0' },
      { label: 'Guide & labs on GitHub', href: 'https://github.com/ybulbul-cy/linux-storage-labs' },
    ] },
    { ctx: 'University lab', title: 'Oracle Database labs', body: ['Experiments with Oracle SQLcl, and administering the HR user in Oracle Database.'], stack: 'Oracle Database, SQL' },
    { ctx: 'Security labs', title: 'Tools, used carefully', body: ['Nmap for discovery, Nikto for web servers, SQLmap for SQL injection testing and Hydra for authentication strength — on Kali Linux and Termux, only in environments I’m authorized to test.', 'Alongside them: Wi-Fi security (WPA/WPA2) and web application security.'], stack: 'Kali Linux, Termux' },
    { ctx: 'Coursework', title: 'Exercises in Java, C and Python', body: ['Prime-number checks, sums and averages, grade classification, multiplication tables and flowcharts — and pages that teach programming concepts.'], stack: 'Java, C, Python' },
  ],
};

/* ------------------------------------------------------------------ */
/* Colophon                                                            */
/* ------------------------------------------------------------------ */

export const colophon = {
  intro: `How this site is made.`,
  sections: [
    { title: 'Design', blocks: [
      { t: 'p', text: `This version replaces an earlier retro CRT-terminal site. It was designed from four mood references: an editorial layout with a big condensed headline and an arched portrait; a dark case-study page with a warm glow; an investigation board with pins and red string; and a clean product layout for skills and calls to action.` },
      { t: 'p', text: `The board is the one loud idea. Everything else stays quiet so the work can speak.` },
    ] },
    { title: 'Type', blocks: [
      { t: 'defs', items: [
        ['Antonio', 'Headlines.'],
        ['Newsreader', 'Everything you read.'],
        ['Kalam', 'Handwriting on the board and on pinned notes.'],
        ['IBM Plex Sans Arabic', 'The LACASA MALL illustrations, because it’s the app’s own typeface.'],
      ] },
    ] },
    { title: 'Color', blocks: [
      { t: 'swatches', items: [
        ['Stone', '#D8D6CF', 'Page'], ['Ink', '#1C1B19', 'Text'], ['Soot', '#1E1B18', 'Case-file heroes'],
        ['Pin red', '#C3291B', 'Pins, string, stamps'], ['Note yellow', '#F2D35A', 'Sticky notes'],
      ] },
    ] },
    { title: 'Motion', blocks: [
      { t: 'p', text: `One orchestrated entrance on the home page; page-to-page transitions where the browser supports them; and the board’s red string. Everything else moves only when you do. If your system asks for reduced motion, the site honors it.` },
    ] },
    { title: 'Build', blocks: [
      { t: 'p', text: `Plain HTML, CSS and JavaScript generated by a small Node script from a single content file, hosted on GitHub Pages. No frameworks, no tracking, fonts self-hosted.` },
    ] },
    { title: 'Credits', blocks: [
      { t: 'p', text: `Content and direction by Yahia Bulbul. Code written with Claude (Anthropic) under my direction. Fonts under the SIL Open Font License.` },
    ] },
  ],
};
