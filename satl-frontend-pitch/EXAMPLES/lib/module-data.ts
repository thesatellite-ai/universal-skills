// Full module catalog for Acme Console (fictional example client) — used by
// /module/$slug routes and surfaced from section 03 of the main deck.
//
// 10 modules total: 6 in v1, 2 in v1.5, 2 in v2. Content density varies —
// v1 modules get the full template, v1.5 / v2 modules get summaries.

export type Phase = "v1" | "v1.5" | "v2"

export type IconKey =
	| "dash"
	| "queue"
	| "booking"
	| "stock"
	| "messages"
	| "settings"
	| "plans"
	| "orders"
	| "insights"
	| "business"

export type Flow = { title: string; body: string }
export type SchemaEntity = { name: string; fields: string[] }
export type Integration = { name: string; role: string }
export type CrossProduct = { trigger: string; effect: string }

export type Module = {
	slug: string
	name: string
	tagline: string
	description: string
	icon: IconKey
	accent: "navy" | "royal" | "orange" | "green" | "gold" | "purple"
	phase: Phase
	when: string
	hero: string
	flows: Flow[]
	dataShape: SchemaEntity[]
	integrations: Integration[]
	crossProduct: CrossProduct[]
	clientBenefit: string
	mockType: "dash" | "list" | "calendar" | "wallet" | "table" | "form" | "feed"
	prototypeRef?: string // matching screen name in the client's clickable prototype, if one exists
}

// Base URL of the client's clickable prototype. Placeholder: set it to the
// real prototype, or leave every prototypeRef unset to hide the links.
export const prototypeUrl = "https://prototype.example.com"

export const modules: Module[] = [
	// =================== v1 ===================
	{
		slug: "today-board",
		name: "Today Board",
		tagline: "The workshop's morning screen",
		description:
			"The first screen a workshop manager opens. Jobs due today, quotes waiting for approval, bikes ready for pickup and parts running low, all on one page.",
		icon: "dash",
		accent: "navy",
		phase: "v1",
		when: "Jun 15",
		hero: "If we only ship one screen, this is it. The Today Board is what turns Console into the place the workshop starts its day.",
		flows: [
			{
				title: "Morning open",
				body: "The manager signs in and sees today's jobs, the actions waiting on them and four headline numbers. No clicks needed to know where the day stands.",
			},
			{
				title: "Single-click drill-in",
				body: "Each action links straight to its module (Repair Queue, Booking Slots, Parts Stock). No nested navigation.",
			},
			{
				title: "Ready for pickup",
				body: "Bikes marked ready show with the customer's name and whether they have been notified, so the front desk can follow up.",
			},
			{
				title: "Time-sensitive callouts",
				body: "Quotes waiting more than a day and parts below their reorder point get a subtle pulse so they are not missed.",
			},
		],
		dataShape: [
			{ name: "today_actions_view", fields: ["workshop_id", "ranked actions joined from jobs + quotes + stock (live SQL view)"] },
			{ name: "today_kpis_view", fields: ["workshop_id", "jobs_due_today", "slots_booked_today", "bikes_ready", "parts_below_reorder"] },
		],
		integrations: [
			{ name: "Operations database", role: "Jobs, quotes and stock levels" },
			{ name: "Customer Messages", role: "Shows whether a ready bike's owner was notified" },
		],
		crossProduct: [
			{
				trigger: "A mobile mechanic closes a roadside job in the Field App",
				effect: "The job moves to 'Done today' on the Today Board with the mechanic's notes and photos.",
			},
		],
		clientBenefit:
			"Managers stop walking the shop floor to find out what is due. The state of the day is visible the moment they sign in.",
		mockType: "dash",
		prototypeRef: "Home",
	},
	{
		slug: "repair-queue",
		name: "Repair Queue",
		tagline: "Every bike in the workshop, by stage",
		description:
			"A board of every open job, from checked in to ready for pickup. Mechanics move a job forward as they work; the front desk sees where any bike is without asking.",
		icon: "queue",
		accent: "royal",
		phase: "v1",
		when: "Jun 15",
		hero: "Replaces the paper job card. Every bike has one record with its history, its parts and its status.",
		flows: [
			{
				title: "Check a bike in",
				body: "The front desk opens a job with the bike, the customer and the work requested. A job number prints on a tag for the bike.",
			},
			{
				title: "Move a job forward",
				body: "Drag a job between stages: Checked in, Waiting for parts, In repair, Ready. Each move is stamped with who and when.",
			},
			{
				title: "Quote and approve",
				body: "If the work grows, the mechanic adds a quote. The customer approves by text before the work continues.",
			},
		],
		dataShape: [
			{ name: "jobs", fields: ["id", "workshop_id", "customer_id", "bike_id", "stage", "assigned_mechanic_id", "opened_at", "ready_at"] },
			{ name: "job_events", fields: ["job_id", "from_stage", "to_stage", "by_user_id", "at"] },
			{ name: "quotes", fields: ["job_id", "lines", "total", "status: pending | approved | declined"] },
		],
		integrations: [
			{ name: "Parts Stock", role: "Parts used on a job are taken out of stock" },
			{ name: "Customer Messages", role: "Stage changes can text the customer" },
		],
		crossProduct: [
			{
				trigger: "A mechanic in the Field App books a bike into the workshop for a bigger repair",
				effect: "The job appears in 'Checked in' with the roadside notes already attached.",
			},
		],
		clientBenefit:
			"No more lost job cards, and a full repair history per bike that any workshop in the chain can read.",
		mockType: "table",
		prototypeRef: "Jobs",
	},
	{
		slug: "booking-slots",
		name: "Booking Slots",
		tagline: "Service slots that match real capacity",
		description:
			"Customers book a service slot online or at the desk. Slots follow each workshop's opening hours and how many mechanics are on shift that day.",
		icon: "booking",
		accent: "green",
		phase: "v1",
		when: "Jun 15",
		hero: "Bookings stop living in a phone notebook. Capacity is real, so the workshop is never booked beyond what its mechanics can do.",
		flows: [
			{
				title: "Customer books online",
				body: "The customer picks a service type and a free slot. They get a confirmation and a reminder the day before.",
			},
			{
				title: "Desk books by phone",
				body: "The front desk uses the same calendar, so online and phone bookings can never collide.",
			},
			{
				title: "Capacity follows the rota",
				body: "When a mechanic is off, that day's slots shrink automatically.",
			},
		],
		dataShape: [
			{ name: "bookings", fields: ["id", "workshop_id", "customer_id", "service_type", "starts_at", "status"] },
			{ name: "shifts", fields: ["workshop_id", "mechanic_id", "date", "hours"] },
		],
		integrations: [
			{ name: "Shop Settings", role: "Opening hours and holiday closures" },
			{ name: "SMS provider", role: "Confirmations and day-before reminders" },
		],
		crossProduct: [
			{
				trigger: "A customer books a home visit",
				effect: "The visit lands on the mobile mechanic's day in the Field App with the address and service type.",
			},
		],
		clientBenefit:
			"Fewer double-bookings and no-shows, and a workshop calendar that matches the people actually on shift.",
		mockType: "calendar",
	},
	{
		slug: "parts-stock",
		name: "Parts Stock",
		tagline: "Know what is on the shelf",
		description:
			"Live stock counts per workshop. Parts used on a job come off automatically, and anything below its reorder point is flagged.",
		icon: "stock",
		accent: "orange",
		phase: "v1",
		when: "Jun 15",
		hero: "Stock counts stop drifting. A part used on a job is a part taken off the shelf, in the same click.",
		flows: [
			{
				title: "Use a part on a job",
				body: "The mechanic adds the part to the job; the count drops at once.",
			},
			{
				title: "Reorder point alert",
				body: "Each part has a reorder point. Below it, the part shows on the Today Board.",
			},
			{
				title: "Monthly count",
				body: "A guided count screen for the monthly stock check, with differences logged.",
			},
		],
		dataShape: [
			{ name: "parts", fields: ["id", "sku", "name", "list_price"] },
			{ name: "stock_levels", fields: ["workshop_id", "part_id", "on_hand", "reorder_point"] },
		],
		integrations: [
			{ name: "Repair Queue", role: "Parts used per job" },
			{ name: "Today Board", role: "Low-stock callouts" },
		],
		crossProduct: [
			{
				trigger: "A mobile mechanic uses a part from the van",
				effect: "The van's stock drops in Console, and the workshop sees what to restock at day end.",
			},
		],
		clientBenefit:
			"Fewer jobs stuck waiting for a part that everyone thought was in stock.",
		mockType: "list",
		prototypeRef: "Inventory",
	},
	{
		slug: "customer-messages",
		name: "Customer Messages",
		tagline: "One thread per job",
		description:
			"Every text and email with a customer, attached to the job it is about. Staff answer from Console; customers reply from their phone.",
		icon: "messages",
		accent: "purple",
		phase: "v1",
		when: "Jun 15",
		hero: "The front desk stops answering 'is my bike ready?' by phone. The answer goes out before the question is asked.",
		flows: [
			{
				title: "Automatic updates",
				body: "Stage changes the workshop chooses (ready, quote waiting) text the customer.",
			},
			{
				title: "Reply in the thread",
				body: "Customer replies land on the job, so any staff member can pick them up.",
			},
		],
		dataShape: [
			{ name: "messages", fields: ["id", "job_id", "direction: in | out", "channel: sms | email", "body", "delivery_status", "at"] },
		],
		integrations: [
			{ name: "SMS provider", role: "Sends and receives texts" },
			{ name: "Email", role: "Copy of each update for customers without a mobile number" },
		],
		crossProduct: [
			{
				trigger: "A mobile mechanic is running late",
				effect: "One tap in the Field App texts the customer a new arrival time, and the message shows on the job in Console.",
			},
		],
		clientBenefit:
			"Fewer phone calls to the front desk, and a written record of what each customer was told.",
		mockType: "feed",
	},
	{
		slug: "shop-settings",
		name: "Shop Settings",
		tagline: "Each workshop's own details",
		description:
			"Opening hours, holiday closures, services offered and contact details per workshop. Head office keeps prices and labour rates; managers keep the rest.",
		icon: "settings",
		accent: "gold",
		phase: "v1",
		when: "Jun 15",
		hero: "Each manager runs their own workshop's details without waiting on head office, while chain-wide prices stay in one place.",
		flows: [
			{
				title: "Edit hours and closures",
				body: "The manager updates hours or adds a closure; booking slots follow straight away.",
			},
			{
				title: "Head-office fields",
				body: "Labour rate and list prices are visible but locked, with a note on who can change them.",
			},
		],
		dataShape: [
			{ name: "workshops", fields: ["id", "name", "address", "phone", "opening_hours", "closures"] },
			{ name: "workshop_services", fields: ["workshop_id", "service_type", "enabled"] },
		],
		integrations: [
			{ name: "Booking Slots", role: "Hours and closures drive availability" },
		],
		crossProduct: [],
		clientBenefit:
			"Accurate hours everywhere customers look, kept by the people who know them.",
		mockType: "form",
		prototypeRef: "Settings",
	},

	// =================== v1.5 ===================
	{
		slug: "service-plans",
		name: "Service Plans",
		tagline: "Prepaid servicing, tracked per customer",
		description:
			"Customers buy a yearly plan with a set number of services. Console tracks what is left and takes the payment, the first module to handle money.",
		icon: "plans",
		accent: "navy",
		phase: "v1.5",
		when: "Q3",
		hero: "Regular customers pay once a year and book without thinking about price each time.",
		flows: [],
		dataShape: [],
		integrations: [{ name: "Stripe", role: "Plan payments and renewals" }],
		crossProduct: [],
		clientBenefit:
			"Predictable income through the quieter months and more repeat visits.",
		mockType: "wallet",
	},
	{
		slug: "supplier-orders",
		name: "Supplier Orders",
		tagline: "Reorders straight from low stock",
		description:
			"Turn the low-stock list into a purchase order per supplier, and receive deliveries back into stock.",
		icon: "orders",
		accent: "orange",
		phase: "v1.5",
		when: "Q3",
		hero: "Reordering stops being a weekly spreadsheet job.",
		flows: [],
		dataShape: [],
		integrations: [],
		crossProduct: [],
		clientBenefit:
			"Less time spent ordering, fewer emergency orders at full price.",
		mockType: "list",
	},

	// =================== v2 ===================
	{
		slug: "multi-shop-insights",
		name: "One view across every workshop",
		tagline: "Head office sees the whole chain",
		description:
			"Combined numbers across workshops: turnaround times, busiest services, stock value. A strategic theme for v2 rather than a fixed feature list.",
		icon: "insights",
		accent: "royal",
		phase: "v2",
		when: "Next year",
		hero: "Decisions about staffing and stock made from the same numbers every workshop sees.",
		flows: [],
		dataShape: [],
		integrations: [],
		crossProduct: [],
		clientBenefit:
			"Head office can compare workshops and spot what the best ones do differently.",
		mockType: "dash",
	},
	{
		slug: "business-customers",
		name: "Self-service for business customers",
		tagline: "Courier and rental fleets book and track their own bikes",
		description:
			"Business customers with many bikes see their jobs, approve quotes and pay invoices in one place. A strategic theme for v2.",
		icon: "business",
		accent: "green",
		phase: "v2",
		when: "Next year",
		hero: "Fleet customers stop emailing for status; they see it.",
		flows: [],
		dataShape: [],
		integrations: [],
		crossProduct: [],
		clientBenefit:
			"Makes the chain easier to work with for its largest customers.",
		mockType: "list",
	},
]

export function getModule(slug: string): Module | undefined {
	return modules.find((m) => m.slug === slug)
}

export function getModuleIndex(slug: string): number {
	return modules.findIndex((m) => m.slug === slug)
}

export function getModuleNeighbors(slug: string): {
	prev: Module | null
	next: Module | null
} {
	const i = getModuleIndex(slug)
	return {
		prev: i > 0 ? modules[i - 1] : null,
		next: i < modules.length - 1 ? modules[i + 1] : null,
	}
}

export const v1Modules = modules.filter((m) => m.phase === "v1")
export const v15Modules = modules.filter((m) => m.phase === "v1.5")
export const v2Modules = modules.filter((m) => m.phase === "v2")
