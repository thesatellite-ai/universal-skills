import { Link } from "@tanstack/react-router"
import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import {
	CalendarClock,
	LayoutDashboard,
	MessageSquare,
	Package,
	Settings,
	Wrench,
} from "lucide-react"
import { modules, v15Modules, v1Modules, v2Modules } from "@/lib/module-data"
import { Eyebrow, Headline, Lede, Section } from "../section"

const surfaces = [
	{ slug: "today-board", icon: LayoutDashboard, label: "Today Board", caption: "The workshop's morning screen" },
	{ slug: "repair-queue", icon: Wrench, label: "Repair Queue", caption: "Every bike, by stage" },
	{ slug: "booking-slots", icon: CalendarClock, label: "Booking Slots", caption: "Slots that match real capacity" },
	{ slug: "parts-stock", icon: Package, label: "Parts Stock", caption: "Live counts, reorder alerts" },
	{ slug: "customer-messages", icon: MessageSquare, label: "Customer Messages", caption: "One thread per job" },
	{ slug: "shop-settings", icon: Settings, label: "Shop Settings", caption: "Hours, closures, services" },
]

export function Solution() {
	return (
		<Section id="solution">
			<Eyebrow>Console modules</Eyebrow>
			<Headline>
				{v1Modules.length} v1 modules,{" "}
				<span className="text-[#ed8936]">one console for every workshop</span>.
			</Headline>
			<Lede>
				Acme Console is the web app workshop staff use to run the day, built on
				the Acme operations database. v1 covers the morning board, the repair
				queue, bookings, parts stock, customer messages and shop settings. Each
				module reads from (and writes to) the same database the Field App uses,
				with Console-specific tables added for workshop work. Click any tile to
				see flows, data shape, integration points, and the matching screen in
				the clickable prototype.
			</Lede>

			<div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
				{surfaces.map((s, i) => {
					const Icon = s.icon
					return (
						<motion.div
							key={s.label}
							initial={false}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, delay: 0.05 + i * 0.03 }}
						>
							<Link
								to="/module/$slug"
								params={{ slug: s.slug }}
								className="group block rounded-xl bg-white border border-[rgba(26,54,93,0.08)] p-4 shadow-[var(--shadow-card)] hover-lift h-full"
							>
								<div className="size-9 rounded-[10px] bg-gradient-to-br from-[#3182ce] to-[#4299e1] grid place-items-center text-white">
									<Icon className="size-4" strokeWidth={1.75} />
								</div>
								<div className="mt-3 text-sm font-semibold text-[#1a365d] leading-tight">
									{s.label}
								</div>
								<div className="mt-1 text-[11px] text-[#718096] leading-snug">
									{s.caption}
								</div>
								<div className="mt-3 pt-2 border-t border-[#edf2f7] flex items-center justify-between text-[10px]">
									<span className="text-[#a0aec0] uppercase tracking-wider font-semibold">
										v1
									</span>
									<span className="flex items-center gap-1 text-[#3182ce] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
										Open
										<ArrowRight className="size-3" />
									</span>
								</div>
							</Link>
						</motion.div>
					)
				})}
			</div>

			<div className="mt-10 flex flex-wrap items-center justify-between gap-3 text-sm text-[#4a5568]">
				<div>
					<span className="font-semibold text-[#1a365d]">
						{v1Modules.length} modules in v1.
					</span>{" "}
					{v15Modules.length} more in v1.5. {v2Modules.length} more in v2.
				</div>
				<Link
					to="/modules"
					className="inline-flex items-center gap-1.5 text-[#3182ce] hover:text-[#1a365d] font-medium transition-colors"
				>
					See all {modules.length} modules
					<ArrowRight className="size-4" />
				</Link>
			</div>
		</Section>
	)
}
