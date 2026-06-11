// All content for the Acme Console plan-and-roadmap deck.
// Fictional reference implementation: Acme Co is an invented regional chain
// of bike-repair workshops. Replace every string here with the real client's
// content when you port the deck.

export const sections = [
	{ id: "cover", number: 0, label: "Cover" },
	{ id: "solution", number: 1, label: "Console modules" },
	{ id: "ecosystem", number: 2, label: "Console + Field App" },
	{ id: "architecture", number: 3, label: "Architecture" },
	{ id: "scope", number: 4, label: "Phasing" },
	{ id: "features", number: 5, label: "Clarifications" },
	{ id: "timeline", number: 6, label: "Timeline" },
	{ id: "team", number: 7, label: "Team" },
	{ id: "risks", number: 8, label: "Risks" },
	{ id: "fomo", number: 9, label: "Timing rationale" },
	{ id: "ask", number: 10, label: "Next steps" },
	{ id: "close", number: 11, label: "Close" },
] as const

export type SectionId = (typeof sections)[number]["id"]

// === Section 2 — Problem (optional, not in the default deck) ===
export const currentSystems = [
	{
		name: "Paper job cards",
		role: "Bike details, work requested, mechanic notes",
		pain: "Lost or smudged cards, no history per customer",
	},
	{
		name: "Shared spreadsheet",
		role: "Parts stock counts per workshop",
		pain: "Counts drift, reorders happen too late",
	},
	{
		name: "Phone bookings",
		role: "Service slots taken by the front desk",
		pain: "Double-bookings, no reminders to customers",
	},
]

// No invented numbers: each stat is a plain count of the current setup.
export const problemStats = [
	{ stat: "3", label: "places a job's status lives today" },
	{ stat: "0", label: "live views of the repair queue" },
	{ stat: "Phone", label: "is how customers ask if a bike is ready" },
]

// === Section 4 — Architecture building blocks (optional detail) ===
export const consoleBuildingBlocks = [
	{ name: "Console web app (TanStack Start)", tone: "new" },
	{ name: "Booking and stock service", tone: "new" },
	{ name: "Staff sign-in with workshop roles", tone: "new" },
	{ name: "Acme operations database", tone: "ported" },
	{ name: "Shared design tokens (from the Field App)", tone: "ported" },
	{ name: "Stripe (payments, v1.5)", tone: "vendor" },
	{ name: "Object storage (job photos)", tone: "vendor" },
	{ name: "SMS provider (customer updates)", tone: "vendor" },
]

// Used by the optional Reuse section (05) as the per-layer bars.
export const platformLayers = [
	{ name: "Design tokens + Tailwind theme", reuse: 100 },
	{ name: "UI component patterns", reuse: 80 },
	{ name: "Operations database schema", reuse: 75 },
	{ name: "Job and customer domain model", reuse: 70 },
	{ name: "Notification templates", reuse: 50 },
	{ name: "Field App team domain knowledge", reuse: 100 },
	{ name: "Booking engine", reuse: 0 },
	{ name: "Stock and reorder logic", reuse: 0 },
	{ name: "Workshop-role permissions", reuse: 0 },
]

// === Section 5 — Reuse donut (optional) ===
// A judgment call, labeled as one in the section copy.
export const reuseSplit = [
	{ name: "Reused (design + data model)", value: 45, color: "#1a365d" },
	{ name: "Built for Console", value: 55, color: "#ed8936" },
]

// === Section 6 — Scope phasing ===
export const scopePhases = {
	v1: {
		label: "v1",
		when: "Jun 15",
		caption: "Every workshop runs its day in Console",
		features: [
			"Today Board",
			"Repair Queue",
			"Booking Slots",
			"Parts Stock",
			"Customer Messages",
			"Shop Settings",
		],
	},
	v15: {
		label: "v1.5",
		when: "Q3",
		caption: "Payments and purchasing move in",
		features: ["Service Plans", "Supplier Orders"],
	},
	v2: {
		label: "v2",
		when: "Next year",
		caption: "Strategic themes, not vendor picks",
		features: [
			"One view across every workshop",
			"Self-service for business customers",
		],
	},
}

// === Section 7 — Clarifications we asked ===
export const featureAnswers = [
	{
		q: "Walk-in customers: do they get a job card too?",
		a: "Yes. The front desk opens the job in Console while the customer waits. The customer gets a text with the job number and a link to check status.",
		phase: "v1",
	},
	{
		q: "Parts prices: who sets them?",
		a: "Head office sets list prices and workshops read them in v1. Local discounts per workshop arrive in v1.5.",
		phase: "v1 + v1.5",
	},
	{
		q: "Payments: does Console take card payments?",
		a: "Not in v1. Workshops keep their current card terminals. Payments move into Console together with Service Plans in v1.5.",
		phase: "v1.5",
	},
	{
		q: "Mobile mechanics: do they use Console?",
		a: "No. Mechanics on the road stay in the Field App. Console shows their jobs and status from the same database.",
		phase: "v1",
	},
	{
		q: "Opening hours: per workshop or one set?",
		a: "Per workshop. Each manager sets hours and holiday closures in Shop Settings, and booking slots follow them.",
		phase: "v1",
	},
	{
		q: "Reports across all workshops?",
		a: "Each workshop sees its own numbers in v1. A combined view for head office is a v2 theme.",
		phase: "v2",
	},
]

// === Section 8 — Timeline gantt ===
// 15 weeks: kickoff, Sprint 0, four feature sprints, a two-week pilot, GA.
export const sprints = [
	{ id: "kickoff", label: "Kickoff", start: 0, weeks: 2, color: "#cbd5e0", deliverable: "Team assigned · stories cut · designs agreed" },
	{ id: "s0", label: "Sprint 0", start: 2, weeks: 2, color: "#a0aec0", deliverable: "Repo · staff sign-in · schema · deploy · CI" },
	{ id: "s1", label: "Sprint 1", start: 4, weeks: 2, color: "#3182ce", deliverable: "Today Board · Shop Settings" },
	{ id: "s2", label: "Sprint 2", start: 6, weeks: 2, color: "#4299e1", deliverable: "Repair Queue · Parts Stock" },
	{ id: "s3", label: "Sprint 3", start: 8, weeks: 2, color: "#38a169", deliverable: "Booking Slots · Customer Messages" },
	{ id: "s4", label: "Sprint 4", start: 10, weeks: 2, color: "#ed8936", deliverable: "Polish · reports · pilot prep" },
	{ id: "pilot", label: "Pilot", start: 12, weeks: 2, color: "#d69e2e", deliverable: "Two workshops live, monitor, iterate" },
	{ id: "ga", label: "GA", start: 14, weeks: 1, color: "#1a365d", deliverable: "Every workshop on Console · Jun 15" },
]

export const timelineDates = [
	{ week: 0, date: "Mar 2" },
	{ week: 4, date: "Mar 30" },
	{ week: 9, date: "May 4" },
	{ week: 13, date: "Jun 1" },
	{ week: 15, date: "Jun 15" },
]

// === Section 9 — Team ===
// One team assigned from Example Studio. The Field App engineers stay on the
// Field App; designer and QA are shared so both apps stay aligned.
export const squad = [
	{ role: "Full-stack engineer", count: 1, fte: 1.0, source: "Assigned from Example Studio, Console-focused", color: "#1a365d" },
	{ role: "Mobile engineer", count: 1, fte: 0.5, source: "Shared with the Field App team", color: "#3182ce" },
	{ role: "Product lead (alice)", count: 1, fte: 0.5, source: "Scope, sprint planning, day-to-day contact with Acme", color: "#6b46c1" },
	{ role: "Product designer", count: 1, fte: 0.3, source: "Keeps Console and the Field App visually aligned", color: "#ed8936" },
	{ role: "QA engineer", count: 1, fte: 0.4, source: "Shared with the Field App team", color: "#38a169" },
	{ role: "Tech lead (bob)", count: 1, fte: 0.3, source: "Architecture, data model and code review", color: "#d69e2e" },
]

export const existingTeamImpact = {
	engineersReallocated: 0,
	sharedBackend: "The Field App team keeps its engineers and its release plan. Example Studio assigns the Console team in parallel.",
	verdict: "No conflict with the Field App work Acme already approved. A shared designer keeps both apps visually aligned.",
}

// === Section 10 — Risks ===
// Risk register. Each item has a written mitigation.
export const risks = [
	{ id: "R1", title: "Shop-floor wifi drops during busy hours", likelihood: 2, impact: 2, mitigation: "Console keeps the repair queue on the device and syncs when the connection returns. Tested at both pilot workshops." },
	{ id: "R2", title: "Parts catalog data is inconsistent", likelihood: 3, impact: 2, mitigation: "A cleanup script runs in Sprint 0. Parts it cannot match are flagged for a manager instead of guessed." },
	{ id: "R3", title: "Staff adoption at the busiest workshops", likelihood: 2, impact: 3, mitigation: "Pilot at two workshops first, one floor training session each, and the Today Board kept to a single screen." },
	{ id: "R4", title: "Field App release overlaps Console kickoff", likelihood: 2, impact: 2, mitigation: "Shared designer and QA bridge both. Field App engineers stay on the Field App." },
	{ id: "R5", title: "New requests arrive mid-sprint", likelihood: 3, impact: 3, mitigation: "The v1 list is agreed in writing. New items go to v1.5 by default." },
	{ id: "R6", title: "Customer texts arrive late", likelihood: 1, impact: 2, mitigation: "Each update also goes by email, and staff see the delivery status next to the message." },
	{ id: "R7", title: "Bookings counted twice during the switch", likelihood: 2, impact: 3, mitigation: "The old booking form goes read-only for two weeks, with a nightly comparison report." },
	{ id: "R8", title: "Concept screens mistaken for the finished product", likelihood: 1, impact: 2, mitigation: "Every concept screen is labeled as a mockup, not connected to live data." },
]

// === Section 11 — Timing rationale ===
// Calm reasons, no fabricated numbers or charts.
export const timingPoints = [
	{
		title: "Quieter weeks before spring",
		body: "Repair volume picks up when the weather turns. Training staff on a new console is easier in the quieter weeks before that, but the date is a soft target, not a deadline.",
	},
	{
		title: "The booking widget renews mid-year",
		body: "The current online booking widget is on a yearly subscription. Moving bookings into Console before the renewal avoids paying for another year of it.",
	},
	{
		title: "The data foundation already exists",
		body: "The Field App already writes jobs, customers and bikes to the operations database. Console reads and writes the same tables instead of starting over.",
	},
]

// === Section 12 — Next steps ===
export const asks = [
	{
		n: 1,
		title: "Confirm the v1 list",
		detail: "Walk through the six v1 modules and agree the list. Anything new moves to v1.5.",
	},
	{
		n: 2,
		title: "Pick the two pilot workshops",
		detail: "Choose which workshops try Console first and a start date that suits them. Example Studio assigns the team to that date.",
	},
]

// === Section 1 — Cover meta ===
export const meta = {
	productName: "Acme Console",
	tagline: "Development plan and roadmap",
	byline: "Example Studio team",
	deadline: "Ready to walk through whenever suits the Acme team",
}

// === Section 13 — Close ===
export const closeContact = {
	to: "Acme team",
	from: "alice and carol, Example Studio",
	next: "Happy to walk through any section live whenever it works for your team.",
}

// === Headline numbers used across multiple sections ===
export const headlineNumbers = {
	weeks: 15,
	v1Features: 6,
	v15Features: 2,
	v2Features: 2,
	reusePercent: 45,
	newPercent: 55,
	dedicatedFTE: 3,
	fieldAppEngineersMoved: 0,
}
