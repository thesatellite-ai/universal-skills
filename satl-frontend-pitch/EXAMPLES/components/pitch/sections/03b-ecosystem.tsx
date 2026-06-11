"use client"

import { motion } from "motion/react"
import {
	ArrowRight,
	CalendarClock,
	MessageSquare,
	Package,
	Wrench,
} from "lucide-react"
import { useState } from "react"
import { Eyebrow, Headline, Lede, Section } from "../section"
import { cn } from "@/lib/utils"

type Scenario = {
	id: string
	icon: typeof Wrench
	title: string
	subtitle: string
	consoleSide: { label: string; body: string }[]
	fieldSide: { label: string; body: string }[]
	dataExchanged: string
}

const scenarios: Scenario[] = [
	{
		id: "roadside",
		icon: Wrench,
		title: "A mechanic finishes a roadside repair",
		subtitle: "Field App action shows up in Console through the shared database",
		consoleSide: [
			{ label: "Today Board", body: "The job moves to 'Done today' with the mechanic's notes" },
			{
				label: "Repair Queue",
				body: "If the bike needs workshop time, a new job opens in 'Checked in'",
			},
			{
				label: "Customer Messages",
				body: "The customer's thread shows the completion text that went out",
			},
		],
		fieldSide: [
			{
				label: "Close the job",
				body: "Mechanic taps Done and adds two photos",
			},
			{
				label: "Parts used",
				body: "Mechanic picks the parts taken from the van",
			},
		],
		dataExchanged:
			"Job row in the Acme operations database. Console reads it through the same Postgres connection the Field App writes to.",
	},
	{
		id: "booking",
		icon: CalendarClock,
		title: "A customer books a home visit",
		subtitle: "Booked in Console, scheduled in the Field App",
		consoleSide: [
			{
				label: "Booking Slots",
				body: "Customer picks a home-visit slot online; capacity follows the mobile rota",
			},
			{
				label: "Customer Messages",
				body: "Confirmation text sent, reminder queued for the day before",
			},
			{
				label: "Today Board",
				body: "The visit appears in tomorrow's list for the manager",
			},
		],
		fieldSide: [
			{
				label: "Mechanic's day",
				body: "The visit lands on the mobile mechanic's schedule with address and service",
			},
			{
				label: "Route order",
				body: "The day's visits re-order by distance",
			},
			{
				label: "Slot taken",
				body: "The slot is no longer offered to other customers",
			},
		],
		dataExchanged:
			"Booking row in the operations database. The Field App reads the mechanic's bookings from the same table.",
	},
	{
		id: "stock",
		icon: Package,
		title: "A part runs low",
		subtitle: "One stock count for workshops and vans",
		consoleSide: [
			{
				label: "Parts Stock",
				body: "Brake pads drop below the reorder point and get flagged",
			},
			{
				label: "Today Board",
				body: "A 'reorder today' callout pulses for the manager",
			},
			{
				label: "Repair Queue",
				body: "Jobs that need the part show a 'waiting for parts' hint",
			},
		],
		fieldSide: [
			{
				label: "Van stock",
				body: "The mechanic uses the last set of pads in the van",
			},
			{
				label: "Restock list",
				body: "The pads join the mechanic's end-of-day restock list",
			},
			{
				label: "Workshop check",
				body: "The mechanic sees whether the workshop has pads to restock from",
			},
		],
		dataExchanged:
			"One stock_levels table for workshops and vans. Both apps read the same count; no duplication.",
	},
]

export function Ecosystem() {
	const [active, setActive] = useState<string>(scenarios[0].id)
	const current = scenarios.find((s) => s.id === active) ?? scenarios[0]
	const CurrentIcon = current.icon

	return (
		<Section id="ecosystem" tone="cream">
			<Eyebrow tone="gold">Console + Field App</Eyebrow>
			<Headline>
				Two apps,{" "}
				<span className="text-[#ed8936]">one operations database</span>.
			</Headline>
			<Lede>
				Workshop staff live in Console. Mobile mechanics live in the Field App.
				Both read from and write to the same operations database, so changes
				show up in real time without sync jobs or duplicated data. Same design
				system on both. Same shared designer keeping them visually aligned.
			</Lede>

			{/* Data-flow diagram */}
			<div className="mt-10 relative rounded-2xl bg-white border border-[rgba(26,54,93,0.08)] shadow-[var(--shadow-card)] p-6 md:p-8">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
					{/* Console (left) */}
					<motion.div
						initial={false}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5 }}
						className="rounded-xl bg-gradient-to-br from-[#ed8936] to-[#f6ad55] text-white p-5"
					>
						<div className="text-[10px] uppercase tracking-[0.14em] text-white/70 font-bold mb-1">
							Acme Console
						</div>
						<div className="text-xl font-bold">Workshop staff</div>
						<div className="text-xs text-white/85 mt-1.5 leading-snug">
							Web app for the front desk, managers and workshop mechanics
						</div>
					</motion.div>

					{/* Central DB (middle) */}
					<div className="flex flex-col items-center gap-2 py-2">
						<motion.div
							initial={false}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.5, delay: 0.2 }}
							className="rounded-xl navy-gradient text-white px-4 py-3 text-center w-full"
						>
							<div className="text-[10px] uppercase tracking-[0.14em] text-white/60 font-bold">
								Shared foundation
							</div>
							<div className="text-sm font-semibold mt-0.5">
								Acme operations database
							</div>
							<div className="text-[10px] text-white/60 mt-0.5">
								already built, already used by the Field App
							</div>
						</motion.div>

						<motion.svg
							initial={false}
							animate={{ opacity: 1 }}
							transition={{ duration: 0.6, delay: 0.4 }}
							viewBox="0 0 200 32"
							className="w-full max-w-[200px]"
						>
							<title>Bidirectional reads and writes</title>
							<defs>
								<marker
									id="arrowR"
									viewBox="0 0 10 10"
									refX="8"
									refY="5"
									markerWidth="6"
									markerHeight="6"
									orient="auto"
								>
									<path d="M 0 0 L 10 5 L 0 10 z" fill="#3182ce" />
								</marker>
							</defs>
							<line
								x1="10"
								y1="10"
								x2="190"
								y2="10"
								stroke="#3182ce"
								strokeWidth="2"
								strokeDasharray="4 3"
								markerEnd="url(#arrowR)"
							/>
							<line
								x1="190"
								y1="22"
								x2="10"
								y2="22"
								stroke="#3182ce"
								strokeWidth="2"
								strokeDasharray="4 3"
								markerEnd="url(#arrowR)"
							/>
						</motion.svg>
						<div className="text-[10px] text-[#718096] text-center">
							Reads + writes from both apps
						</div>
					</div>

					{/* Field App (right) */}
					<motion.div
						initial={false}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 0.1 }}
						className="rounded-xl bg-gradient-to-br from-[#3182ce] to-[#4299e1] text-white p-5"
					>
						<div className="text-[10px] uppercase tracking-[0.14em] text-white/70 font-bold mb-1">
							Acme Field App
						</div>
						<div className="text-xl font-bold">Mobile mechanic</div>
						<div className="text-xs text-white/85 mt-1.5 leading-snug">
							Phone app for roadside and home visits, current engagement
						</div>
					</motion.div>
				</div>

				{/* Shared vendors strip */}
				<div className="mt-6 pt-5 border-t border-[#edf2f7]">
					<div className="text-[10px] uppercase tracking-[0.14em] text-[#718096] font-semibold mb-3">
						Third-party services used by both
					</div>
					<div className="flex flex-wrap gap-2 text-xs">
						{[
							"Stripe (payments)",
							"Object storage (job photos)",
							"SMS provider (customer texts)",
							"Shared designer (one design system)",
						].map((v) => (
							<span
								key={v}
								className="px-2.5 py-1 rounded-full bg-[#f7f9fc] border border-[#e2e8f0] text-[#4a5568] font-medium"
							>
								{v}
							</span>
						))}
					</div>
				</div>
			</div>

			{/* Scenario selector */}
			<div className="mt-10">
				<div className="text-xs uppercase tracking-[0.16em] text-[#3182ce] font-semibold mb-3">
					Three scenarios · click to expand
				</div>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
					{scenarios.map((s) => {
						const Icon = s.icon
						const isActive = s.id === active
						return (
							<button
								type="button"
								key={s.id}
								onClick={() => setActive(s.id)}
								className={cn(
									"text-left p-4 rounded-xl border transition-all",
									isActive
										? "border-[#1a365d] bg-white shadow-[var(--shadow-card)] -translate-y-0.5"
										: "border-[#e2e8f0] bg-white/60 hover:border-[#3182ce]",
								)}
							>
								<div className="flex items-center gap-2.5">
									<div
										className={cn(
											"size-8 rounded-[8px] grid place-items-center",
											isActive
												? "navy-gradient text-white"
												: "bg-[#edf2f7] text-[#4a5568]",
										)}
									>
										<Icon className="size-4" strokeWidth={1.75} />
									</div>
									<div className="text-sm font-semibold text-[#1a365d] leading-tight">
										{s.title}
									</div>
								</div>
							</button>
						)
					})}
				</div>

				{/* Active scenario detail */}
				<motion.div
					key={current.id}
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.3 }}
					className="rounded-2xl bg-white border border-[rgba(26,54,93,0.08)] shadow-[var(--shadow-card)] overflow-hidden"
				>
					<div className="p-6 border-b border-[#edf2f7]">
						<div className="flex items-center gap-3">
							<div className="size-10 rounded-[10px] navy-gradient grid place-items-center text-white">
								<CurrentIcon className="size-5" strokeWidth={1.75} />
							</div>
							<div>
								<h3 className="text-lg font-bold text-[#1a365d]">
									{current.title}
								</h3>
								<p className="text-xs text-[#718096]">{current.subtitle}</p>
							</div>
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr]">
						{/* Console side */}
						<div className="p-6">
							<div className="flex items-center gap-2 mb-3">
								<span className="size-2 rounded-full bg-[#ed8936]" />
								<span className="text-[10px] uppercase tracking-[0.16em] text-[#ed8936] font-bold">
									Console · Workshop sees
								</span>
							</div>
							<ul className="space-y-3">
								{current.consoleSide.map((item) => (
									<li
										key={item.label}
										className="flex gap-2.5 text-sm"
									>
										<span className="text-[#ed8936] shrink-0 mt-0.5">●</span>
										<div>
											<div className="font-semibold text-[#1a365d]">
												{item.label}
											</div>
											<div className="text-[#4a5568] text-[13px] leading-relaxed">
												{item.body}
											</div>
										</div>
									</li>
								))}
							</ul>
						</div>

						{/* Arrow divider */}
						<div className="hidden md:flex items-center justify-center px-2">
							<div className="h-full w-px bg-[#edf2f7] relative">
								<ArrowRight className="size-5 text-[#3182ce] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-0.5 border border-[#bee3f8]" />
							</div>
						</div>

						{/* Field App side */}
						<div className="p-6 bg-[#f7fbff]">
							<div className="flex items-center gap-2 mb-3">
								<span className="size-2 rounded-full bg-[#3182ce]" />
								<span className="text-[10px] uppercase tracking-[0.16em] text-[#3182ce] font-bold">
									Field App · Mechanic sees
								</span>
							</div>
							<ul className="space-y-3">
								{current.fieldSide.map((item) => (
									<li
										key={item.label}
										className="flex gap-2.5 text-sm"
									>
										<span className="text-[#3182ce] shrink-0 mt-0.5">●</span>
										<div>
											<div className="font-semibold text-[#1a365d]">
												{item.label}
											</div>
											<div className="text-[#4a5568] text-[13px] leading-relaxed">
												{item.body}
											</div>
										</div>
									</li>
								))}
							</ul>
						</div>
					</div>

					<div className="px-6 py-4 border-t border-[#edf2f7] bg-[#fffaf0] flex items-start gap-2.5">
						<MessageSquare
							className="size-4 text-[#dd6b20] mt-0.5 shrink-0"
							strokeWidth={1.75}
						/>
						<div className="text-xs text-[#7b341e] leading-relaxed">
							<strong className="font-semibold">Data location:</strong>{" "}
							{current.dataExchanged}
						</div>
					</div>
				</motion.div>
			</div>
		</Section>
	)
}
