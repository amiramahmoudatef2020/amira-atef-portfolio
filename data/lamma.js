// Lamma case study. Every claim was checked against the application, its decision log and its
// validation reports. Keep "implemented", "planned" and "conditional" apart when editing, and do not
// add customers, revenue, funding, prices or results of the evidence review that is still open.
import { EMAIL } from "./site";

const base = "/lamma";

export const lamma = {
  name: "Lamma",
  category: "Engineering Delivery Intelligence",
  product: "Evidence Atlas, Release Evidence Intelligence",
  role: "Co-Founder & Chief Product and Technology Officer (CPTO)",
  period: "Dec 2026 — Present",
  status: "Early-stage venture with a working, hosted prototype undergoing technical and market validation.",
  path: "/lamma",
  demoMailto: `mailto:${EMAIL}?subject=${encodeURIComponent("Request a private Lamma demo")}`,
  question: "The ticket is closed. Did the fix actually reach production?",
  lead: "Evidence Atlas, Lamma’s first product, helps software teams understand whether a reported issue was linked to a fix, merged, published in a release, deployed to a specific environment and independently verified as recovered.",
  principle:
    "It uses explicit evidence. A closed ticket or a merged pull request is never taken as proof of a successful production outcome.",
  synthetic: "Real screens of the working application. The company, Zorvane, and every record in it are invented.",
  now: "First product: Evidence Atlas, Release Evidence Intelligence. It checks one case at a time, on public and synthetic records.",
  vision: "Broader vision: Engineering Readiness, Engineering Memory and Delivery Intelligence, built on the same evidence. Not built yet.",
};

// The five claims Lamma keeps apart, and what each signal really establishes.
export const claims = [
  { id: "link", step: "Linked", signal: "The ticket mentions a fix", assumed: "Someone fixed it", proof: "An explicit reference from the issue to one pull request" },
  { id: "merge", step: "Merged", signal: "The pull request is merged", assumed: "It will be in the next release", proof: "A merge record for that same pull request" },
  { id: "release", step: "Released", signal: "A new version is out", assumed: "The fix is in it", proof: "A publication record for a named version that explicitly includes the change" },
  { id: "deploy", step: "Deployed", signal: "The deployment succeeded", assumed: "Customers have it", proof: "A deployment record that names the exact release and the environment" },
  { id: "recover", step: "Recovered", signal: "The ticket is closed", assumed: "The problem stopped", proof: "An independent observation that the problem stopped in that environment" },
];

export const audiences = [
  { who: "Engineering managers", need: "Say what shipped, and which record shows it, without asking four people." },
  { who: "QA teams", need: "Keep “passed in QA” from being heard as “live in production”." },
  { who: "Release managers", need: "Know which fixes a version really contains, and which are disputed." },
  { who: "Support teams", need: "Tell a customer which version to ask for, and avoid promising recovery nobody has observed." },
];

export const discovery = [
  { title: "Start from one costly question", text: "The first problem is narrow on purpose: did this fix reach a release and an environment, and what could anyone have known on a given date? It has a checkable answer, and a wrong one is embarrassing in front of a customer." },
  { title: "Keep the first scope small", text: "One case at a time, records prepared by hand, no connectors, no AI. If the answer is not worth paying for in this form, integrations will not rescue it." },
  { title: "Validate commercially before expanding", text: "The next step is a fixed-scope paid pilot on a team’s own past cases, not more features. Every later phase needs a real customer case, a buyer and a new decision to go ahead." },
];

// Marty Cagan's four product risks (INSPIRED), with the honest state of each.
export const risks = [
  { risk: "Value", question: "Will a team pay for this?", state: "unknown", label: "Open", text: "A hypothesis. Discovery interviews and a paid pilot are planned to test it. There are no customers yet." },
  { risk: "Usability", question: "Can people read the answer correctly?", state: "unknown", label: "Partly explored", text: "Designed around one plain answer and tested in the browser, with automated accessibility checks. Not yet tested with outside users." },
  { risk: "Feasibility", question: "Can it be built and trusted?", state: "confirmed", label: "Shown on synthetic data", text: "The engine, API and interface work and agree with each other in controlled tests. Real customer records are still untested." },
  { risk: "Business viability", question: "Does it work as a business?", state: "unknown", label: "Open", text: "Pilot scope, price and delivery effort are assumptions to measure in the first pilot, not results." },
];

export const responsibilities = [
  { title: "Product", items: ["Product vision and strategy", "Technical roadmap and prioritization", "Customer discovery and paid pilot planning", "Founder alignment on scope and go / no-go gates"] },
  { title: "Technology", items: ["Software architecture and layer boundaries", "Evidence data contracts and engine behavior", "Engineering execution, validation and release readiness", "Deployment strategy with Docker and Railway"] },
  { title: "Experience", items: ["UX/UI direction of Evidence Atlas", "How confirmed, unknown, conflicting and denied are shown", "Technical demonstrations on synthetic data"] },
];

export const credits = [
  { who: "Me", text: "Product direction, architecture, rulings on how the engine must behave, design direction, acceptance and the decision to merge." },
  { who: "My co-founder", text: "Independent evidence review, shared founder decisions, planned customer discovery, and the product concept behind the later roadmap phases." },
  { who: "AI-assisted engineering", text: "Code, tests and documentation were produced with Claude Code, working to the specification, decisions and acceptance gates I own. I don’t claim to have typed every line." },
];

export const shots = [
  { id: "workspace-dark", title: "Main workspace", src: `${base}/workspace-dark.webp`, width: 1800, height: 1125, alt: "Lamma workspace in dark mode. The case explorer is on the left, the answer reads: Yes, the linked change was published in pay-gateway 7.5.0, with confirmed deployments in four environments and a time ruler below.", caption: "One plain answer first. The older 7.4.0 release stays visible as a separate dispute instead of being hidden." },
  { id: "graph", title: "Evidence graph", src: `${base}/graph.webp`, width: 1488, height: 604, alt: "Evidence graph for case CRM-210. Solid lines run from the issue through pull request 828, the merge and release 2.5.0 to Development, QA and UAT. A dashed red line leads to Production, marked Denied.", caption: "Solid lines are confirmed. The dashed line shows exactly where the proof stops: before production." },
  { id: "conflict", title: "Inspector and conflict", src: `${base}/conflict.webp`, width: 1800, height: 1438, alt: "Case PAY-312 with the Evidence Inspector open on the production environment, marked Conflicting. It lists the supporting pipeline record with its event time, availability time and limitations.", caption: "The pipeline says it deployed, the change register says it did not. Lamma shows both and refuses to pick a side." },
  { id: "environments", title: "Environments", src: `${base}/environments.webp`, width: 1800, height: 1125, alt: "Case CRM-210 showing one tile for each environment: Development, QA and UAT are Confirmed for version 2.5.0, Production is Denied.", caption: "Each environment is judged on its own records. QA never stands in for production." },
  { id: "compare", title: "Compare dates", src: `${base}/compare.webp`, width: 1800, height: 1125, alt: "Comparison of case PAY-308 between 23 October and 28 October 2026. Release publication went from confirmed to conflicting, and deployment went from confirmed to unknown.", caption: "Two dates, two independent answers, and what changed between them." },
  { id: "missing", title: "Missing evidence", src: `${base}/missing.webp`, width: 1800, height: 1125, alt: "Case CRM-214 is published in version 2.6.0, while all four environments are Unknown. A side panel names the deployment and recovery records that are missing.", caption: "Unknown is an answer. The panel names the record that would settle it." },
  { id: "workspace-light", title: "Light mode", src: `${base}/workspace-light.webp`, width: 1800, height: 1125, alt: "The same Lamma workspace in light mode, showing case CRM-210 with production denied.", caption: "The same evidence and the same status marks in light mode. Shape carries the meaning as well as color." },
];

export const mobileShots = [
  { src: `${base}/mobile-dark.webp`, width: 600, height: 1299, alt: "Lamma at phone width in dark mode, with the answer first and the date control at the bottom." },
  { src: `${base}/mobile-light.webp`, width: 600, height: 1299, alt: "Lamma at phone width in light mode, showing the same case." },
];

// "shot" jumps the gallery to the screen that shows the feature.
export const features = [
  { name: "Case Explorer", text: "Search and filter cases, with five status marks for each one.", shot: "workspace-dark" },
  { name: "Evidence Chain", text: "Link, merge and release in order, each with its own records.", shot: "conflict" },
  { name: "Evidence graph", text: "The path from issue to environment, drawn from the engine’s report.", shot: "graph" },
  { name: "Release verification", text: "Names the version that contains the change, or says it is unknown.", shot: "workspace-dark" },
  { name: "Status by environment", text: "Development, QA, UAT and production are judged separately.", shot: "environments" },
  { name: "Evidence Inspector", text: "Source, quote, event time, availability and limitations of a record.", shot: "conflict" },
  { name: "Missing evidence", text: "Names the kind of record that would settle an open question.", shot: "missing" },
  { name: "Conflicts and denials", text: "Shows records that disagree, and records that say it did not happen.", shot: "conflict" },
  { name: "Project Time Machine", text: "Rebuilds the answer from what was available on any past day.", shot: "workspace-dark" },
  { name: "Date comparison", text: "Compares two dates and names what changed.", shot: "compare" },
  { name: "Dark and light modes", text: "Both keep the status marks readable by shape.", shot: "workspace-light" },
  { name: "Responsive interface", text: "The same answers from desktop to phone width.", shot: "mobile" },
];

export const architecture = [
  { id: "sources", name: "Evidence sources", tech: ["JSON files"], does: "Issues, pull requests, releases, deployments and recovery observations arrive as checked files. Each record keeps its source, a short quote and its dates.", decision: "Prepare records by hand first. Connectors wait until a customer needs one." },
  { id: "model", name: "Evidence data model", tech: ["Python"], does: "Defines events, explicit relations, claims and reports. It knows nothing about storage, the web or the interface.", decision: "A relation must be stated by a record. Similar names or close dates never create a link." },
  { id: "validation", name: "Validation", tech: ["Python", "JSON Schema"], does: "Rejects malformed records, evidence that is public before it happened, and references that do not resolve. A bad batch is rolled back whole.", decision: "Refuse at the door, so the engine never has to guess what a record meant." },
  { id: "engine", name: "Deterministic Intelligence Engine", tech: ["Python"], core: true, does: "Keeps only what was available on the chosen day, then judges five separate claims as confirmed, unknown or conflicting.", decision: "Plain rules, no AI model. The same records and date always give the same answer, and each answer can be traced." },
  { id: "services", name: "Application services", tech: ["Python", "SQLite"], does: "Runs the use cases, loads evidence through a storage interface and produces one report format for every consumer.", decision: "SQLite is enough for a prototype. It sits behind an interface, so it can be replaced without touching the rules." },
  { id: "api", name: "FastAPI", tech: ["FastAPI"], does: "Checks requests and serves reports, statuses and comparisons. It is read-only and holds no rules of its own.", decision: "The API contract is exported and generates the TypeScript types, so drift is caught by a test." },
  { id: "ui", name: "React interface", tech: ["React", "TypeScript", "Vite", "Tailwind CSS"], does: "Shows the engine’s conclusions. The chosen case and dates live in the address, so a view can be reopened.", decision: "The interface decides how a status looks and never what it is." },
];

export const delivery = "Source on GitHub. Packaged with Docker and hosted on Railway as a private, sign-in-only demonstration.";

export const challenges = [
  { title: "What was knowable that day?", problem: "A check can run on 22 October and only become readable on 28 October. Using the event date alone would blame people for facts they could not have seen.", decision: "Each record has an event time and an availability time. Both must fall before the end of the chosen day in UTC, before any rule runs.", tradeoff: "Whole days only, and somebody has to record when evidence became available." },
  { title: "One disputed release must not hide a clean one", problem: "In the first full run, a dispute about version 7.4.0 made the engine doubt 7.5.0, which had its own undisputed records.", decision: "Releases are judged one version at a time. The older dispute stays visible beside the confirmed answer.", tradeoff: "An answer can now carry two facts, so the interface has to explain “yes, and”." },
  { title: "Evidence belongs to one environment", problem: "“Deployment confirmed” based on QA alone reads like production.", decision: "Every deployment and recovery status names its environment. Production with no record is unknown.", tradeoff: "More words on the screen, in exchange for fewer wrong promises." },
  { title: "“No” is not the same as “no record”", problem: "A rejected change and a missing record both look like nothing happened, but they need different next steps.", decision: "A denial is its own kind of evidence, with its own mark. Missing evidence is never turned into a denial.", tradeoff: "The data contract needed an extra field and rules for denials that come before the event." },
  { title: "Published, deployed and recovered are three claims", problem: "Teams use one word, “done”, for all of them.", decision: "Each has separate evidence and a separate status. Closing an issue never confirms recovery.", tradeoff: "Recovery often stays unknown. That is uncomfortable, and it is accurate." },
  { title: "One answer in every place", problem: "A second set of rules in the API or the interface would drift from the engine.", decision: "All rules live in the engine, and every consumer reads the same report. Tests fail if an outer layer imports the rules directly.", tradeoff: "Small interface needs sometimes mean extending the report first." },
  { title: "Changing rules without changing answers by accident", problem: "A small rule fix can silently change an old conclusion.", decision: "Reports are compared before and after a change, across cases and dates, and every difference is reviewed before a merge.", tradeoff: "Slower changes to the engine, by design." },
];

export const validation = {
  intro: "These are controlled prototype checks on synthetic data. They show that the software does what it was designed to do. They are not independent, and they say nothing yet about market demand or accuracy on a customer’s records.",
  metrics: [
    { value: "10", label: "synthetic enterprise scenarios", note: "Eight are fully supported and two partially." },
    { value: "21/21", label: "expected scenario results", note: "The first run gave 20 of 21. That miss exposed the disputed-release defect described above." },
    { value: "542/542", label: "hosted answers identical to the local engine", note: "Checked again after the demos had slept and restarted." },
    { value: "140/140", label: "hosted browser checks", note: "Access, isolation, links, themes and screen sizes, in Chromium." },
    { value: "67/67", label: "Atlas interface checks", note: "The ten scenarios, followed on screen." },
  ],
  limits: [
    "The project team wrote both the data and the expected results.",
    "The independent evidence review is not finished.",
    "No customer data, customers, pilots or measured savings yet.",
    "Not production-ready. Safari, Firefox and physical phones are untested.",
  ],
};

// state: confirmed = built, unknown = planned, conditional = only if earlier phases justify it
export const roadmap = [
  { n: 1, name: "Release Evidence Intelligence", state: "confirmed", label: "Implemented", gate: "Completion gate on hold until the independent evidence review is finished.", text: "Shows whether a fix reached a named release and environment, and what was known on a past date." },
  { n: 2, name: "First Paid Pilot", state: "unknown", label: "Planned", gate: "On hold. Needs Phase 1 completion, private evidence import, data handling and a rehearsal.", text: "The same answers on a small set of a team’s own past cases." },
  { n: 3, name: "Engineering Memory", state: "conditional", label: "Conditional", gate: "Not built. Needs an accepted pilot and a buyer with this problem.", text: "Why a technical decision was made, by whom, with its source." },
  { n: 4, name: "Engineering Readiness", state: "conditional", label: "Conditional", gate: "Not built. May swap places with Phase 3 if customers need it more.", text: "What is missing from a requirement before work starts." },
  { n: 5, name: "Delivery Intelligence", state: "conditional", label: "Conditional", gate: "Not built. Needs measured collection effort and approved access to sources.", text: "Release and incident evidence collected through read-only connections." },
  { n: 6, name: "Engineering AI Workspace", state: "conditional", label: "Conditional", gate: "Not built. Needs stable interfaces, accounts and proven repeat use.", text: "The same traceable evidence inside an engineer’s daily tools, with AI assistance." },
];
