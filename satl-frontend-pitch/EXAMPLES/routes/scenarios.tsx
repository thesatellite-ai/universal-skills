import { createFileRoute, Link } from "@tanstack/react-router"
import { AnimatePresence, motion } from "motion/react"
import {
	ArrowLeft,
	ArrowRight,
	CalendarClock,
	ChevronLeft,
	ChevronRight,
	Pause,
	Play,
	ReceiptText,
	Wrench,
} from "lucide-react"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

type Step = { label: string; body: string }

type Scenario = {
	id: string
	icon: typeof Wrench
	number: string
	title: string
	subtitle: string
	consoleSteps: Step[]
	fieldSteps: Step[]
	dataExchanged: string
	flowAnimation: { from: "console" | "field"; to: "console" | "field"; label: string }[]
}

const scenarios: Scenario[] = [
	{
		id: "roadside",
		number: "01",
		icon: Wrench,
		title: "A mechanic finishes a roadside repair",
		subtitle: "Field App action shows up in Console as soon as it is saved",
		flowAnimation: [
			{ from: "field", to: "console", label: "job.completed" },
			{ from: "field", to: "console", label: "parts.used" },
		],
		consoleSteps: [
			{ label: "Today Board", body: "The job moves to 'Done today' with the mechanic's notes and photos." },
			{ label: "Parts Stock", body: "The van's stock drops by the parts the mechanic used." },
			{ label: "Customer Messages", body: "The completion text that went to the customer shows on the job." },
		],
		fieldSteps: [
			{ label: "Close the job", body: "Mechanic taps Done and adds two photos of the repair." },
			{ label: "Parts used", body: "Mechanic picks the parts taken from the van." },
			{ label: "Customer notified", body: "The app sends the customer a short completion text." },
		],
		dataExchanged:
			"Job row and parts_used rows in the operations database. Console reads the same rows the Field App writes; nothing is copied.",
	},
	{
		id: "booking",
		number: "02",
		icon: CalendarClock,
		title: "A customer books a home visit",
		subtitle: "Booked in Console, on the mechanic's day in the Field App",
		flowAnimation: [
			{ from: "console", to: "field", label: "booking.created" },
			{ from: "field", to: "console", label: "visit.scheduled" },
		],
		consoleSteps: [
			{ label: "Booking Slots", body: "Customer picks a home-visit slot online; capacity follows the mobile rota." },
			{ label: "Confirmation", body: "Confirmation text sent, reminder queued for the day before." },
			{ label: "Today Board", body: "Tomorrow's list shows the visit for the manager." },
		],
		fieldSteps: [
			{ label: "Mechanic's day", body: "The visit appears on the mobile mechanic's schedule with address and service." },
			{ label: "Route order", body: "The day's visits re-order by distance." },
			{ label: "Slot taken", body: "The slot is no longer offered to other customers." },
		],
		dataExchanged:
			"Booking row in the operations database. The Field App reads each mechanic's bookings from the same table.",
	},
	{
		id: "quote",
		number: "03",
		icon: ReceiptText,
		title: "A repair needs more work than booked",
		subtitle: "Quote raised on the road, approved by the customer, tracked in Console",
		flowAnimation: [
			{ from: "field", to: "console", label: "quote.created" },
			{ from: "console", to: "field", label: "quote.approved" },
			{ from: "console", to: "console", label: "job.updated" },
		],
		consoleSteps: [
			{ label: "Quote on the job", body: "The quote appears on the job with its lines and total." },
			{ label: "Customer approves", body: "The customer approves by text; the reply lands in the job's thread." },
			{ label: "Repair Queue", body: "If the bike must come in, a workshop job opens in 'Checked in'." },
		],
		fieldSteps: [
			{ label: "Raise a quote", body: "Mechanic adds the extra parts and labour from the roadside." },
			{ label: "Approval arrives", body: "The app shows the approval and the mechanic carries on." },
		],
		dataExchanged:
			"Quote row goes from pending to approved. Both apps read the same status, and the customer's reply stays on the job.",
	},
]

export const Route = createFileRoute("/scenarios")({ component: ScenariosPage })

function ScenariosPage() {
	const [activeIdx, setActiveIdx] = useState(0)
	const [playing, setPlaying] = useState(true)

	const active = scenarios[activeIdx]

	useEffect(() => {
		if (!playing) return
		const t = setTimeout(() => {
			setActiveIdx((i) => (i + 1) % scenarios.length)
		}, 9000)
		return () => clearTimeout(t)
	}, [playing, activeIdx])

	useEffect(() => {
		const handler = (e: KeyboardEvent) => {
			if (e.key === "ArrowRight") {
				setActiveIdx((i) => (i + 1) % scenarios.length)
			} else if (e.key === "ArrowLeft") {
				setActiveIdx((i) => (i - 1 + scenarios.length) % scenarios.length)
			} else if (e.key === " ") {
				e.preventDefault()
				setPlaying((p) => !p)
			}
		}
		window.addEventListener("keydown", handler)
		return () => window.removeEventListener("keydown", handler)
	}, [])

	const ActiveIcon = active.icon

	return (
		<div className="min-h-screen bg-[#0d1b2f] text-white relative overflow-hidden">
			{/* Background glow */}
			<div className="absolute -top-40 -right-40 size-[600px] rounded-full bg-[#3182ce]/20 blur-[120px] pointer-events-none" />
			<div className="absolute -bottom-40 -left-40 size-[600px] rounded-full bg-[#ed8936]/15 blur-[120px] pointer-events-none" />

			{/* Top bar */}
			<header className="relative z-10 backdrop-blur-md bg-white/5 border-b border-white/10 h-14 flex items-center px-6">
				<Link
					to="/"
					className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
				>
					<ArrowLeft className="size-4" />
					<span>Back to the plan</span>
				</Link>
				<div className="flex-1" />
				<button
					type="button"
					onClick={() => setPlaying((p) => !p)}
					className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors mr-6"
				>
					{playing ? <Pause className="size-4" /> : <Play className="size-4" />}
					<span className="hidden md:inline">
						{playing ? "Pause" : "Play"} auto-advance
					</span>
				</button>
				<div className="text-xs text-white/40 font-mono">
					<span className="text-white font-semibold">{active.number}</span>
					<span> / 0{scenarios.length}</span>
				</div>
			</header>

			<main className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-10 md:py-14">
				{/* Header */}
				<AnimatePresence mode="wait">
					<motion.div
						key={active.id}
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -12 }}
						transition={{ duration: 0.4 }}
					>
						<div className="flex items-center gap-3 mb-5">
							<div className="size-12 rounded-2xl bg-white/10 backdrop-blur-sm grid place-items-center border border-white/15">
								<ActiveIcon className="size-6 text-[#ecc94b]" strokeWidth={1.5} />
							</div>
							<div className="text-xs uppercase tracking-[0.18em] text-white/50 font-semibold">
								Scenario {active.number} · Console × Field App
							</div>
						</div>
						<h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[0.95] tracking-tight">
							{active.title}
						</h1>
						<p className="mt-3 text-[clamp(1rem,1.5vw,1.25rem)] text-white/70 leading-snug max-w-3xl">
							{active.subtitle}
						</p>
					</motion.div>
				</AnimatePresence>

				{/* Split screen */}
				<AnimatePresence mode="wait">
					<motion.div
						key={`${active.id}-split`}
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -16 }}
						transition={{ duration: 0.4, delay: 0.1 }}
						className="mt-10 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 md:gap-6 items-stretch"
					>
						{/* Console side */}
						<div className="rounded-2xl bg-gradient-to-br from-[#ed8936]/20 to-[#ed8936]/5 border border-[#ed8936]/30 p-6 backdrop-blur-sm">
							<div className="flex items-center gap-2 mb-4">
								<span className="size-2.5 rounded-full bg-[#ed8936] animate-pulse-subtle" />
								<span className="text-[10px] uppercase tracking-[0.18em] text-[#fbd38d] font-bold">
									Console · Workshop
								</span>
							</div>
							<ul className="space-y-4">
								{active.consoleSteps.map((s, i) => (
									<motion.li
										key={s.label}
										initial={false}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.3, delay: 0.2 + i * 0.08 }}
										className="flex gap-3"
									>
										<div className="size-6 rounded-full bg-[#ed8936]/30 text-[#ecc94b] grid place-items-center text-[10px] font-bold shrink-0">
											{i + 1}
										</div>
										<div>
											<div className="font-semibold text-white">{s.label}</div>
											<div className="text-xs text-white/65 mt-0.5 leading-relaxed">
												{s.body}
											</div>
										</div>
									</motion.li>
								))}
							</ul>
						</div>

						{/* Flow indicator (center) */}
						<div className="hidden md:flex items-center justify-center min-h-[200px]">
							<div className="flex flex-col items-center gap-3 py-8">
								{active.flowAnimation.map((a, i) => (
									<motion.div
										key={i}
										initial={false}
										animate={{ opacity: 1 }}
										transition={{ duration: 0.3, delay: 0.4 + i * 0.3 }}
										className="flex items-center gap-2 text-[10px] font-mono text-white/60"
									>
										{a.from === "console" && <span className="size-1.5 rounded-full bg-[#ed8936]" />}
										{a.from === "field" && (
											<ArrowLeft className="size-3 text-[#3182ce]" />
										)}
										{a.from === a.to ? (
											<span className="text-[#ecc94b]">↻</span>
										) : a.from === "console" ? (
											<ArrowRight className="size-3 text-[#ed8936]" />
										) : null}
										<span className="text-white/80">{a.label}</span>
										{a.to === "field" && a.from === "console" && (
											<span className="size-1.5 rounded-full bg-[#3182ce]" />
										)}
										{a.from === "field" && (
											<span className="size-1.5 rounded-full bg-[#ed8936]" />
										)}
									</motion.div>
								))}
							</div>
						</div>

						{/* Field App side */}
						<div className="rounded-2xl bg-gradient-to-br from-[#3182ce]/20 to-[#3182ce]/5 border border-[#3182ce]/30 p-6 backdrop-blur-sm">
							<div className="flex items-center gap-2 mb-4">
								<span className="size-2.5 rounded-full bg-[#3182ce] animate-pulse-subtle" />
								<span className="text-[10px] uppercase tracking-[0.18em] text-[#bee3f8] font-bold">
									Field App · Mechanic
								</span>
							</div>
							<ul className="space-y-4">
								{active.fieldSteps.map((s, i) => (
									<motion.li
										key={s.label}
										initial={false}
										animate={{ opacity: 1, x: 0 }}
										transition={{ duration: 0.3, delay: 0.2 + i * 0.08 }}
										className="flex gap-3"
									>
										<div className="size-6 rounded-full bg-[#3182ce]/30 text-[#bee3f8] grid place-items-center text-[10px] font-bold shrink-0">
											{i + 1}
										</div>
										<div>
											<div className="font-semibold text-white">{s.label}</div>
											<div className="text-xs text-white/65 mt-0.5 leading-relaxed">
												{s.body}
											</div>
										</div>
									</motion.li>
								))}
							</ul>
						</div>
					</motion.div>
				</AnimatePresence>

				{/* Data exchanged callout */}
				<AnimatePresence mode="wait">
					<motion.div
						key={`${active.id}-data`}
						initial={false}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.3, delay: 0.4 }}
						className="mt-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-4 flex items-start gap-3"
					>
						<span className="text-[10px] uppercase tracking-[0.18em] text-[#ecc94b] font-bold shrink-0 mt-1">
							Wire
						</span>
						<p className="text-sm text-white/85 leading-relaxed">
							{active.dataExchanged}
						</p>
					</motion.div>
				</AnimatePresence>

				{/* Scenario tabs / progress */}
				<div className="mt-12 flex flex-col gap-4">
					<div className="grid grid-cols-1 md:grid-cols-3 gap-2">
						{scenarios.map((s, i) => {
							const isActive = i === activeIdx
							return (
								<button
									type="button"
									key={s.id}
									onClick={() => {
										setActiveIdx(i)
										setPlaying(false)
									}}
									className={cn(
										"text-left p-3 rounded-xl border transition-all",
										isActive
											? "bg-white/10 border-white/30 -translate-y-0.5"
											: "bg-white/[0.02] border-white/10 hover:bg-white/[0.05]",
									)}
								>
									<div className="text-[10px] uppercase tracking-wider text-white/40 font-mono mb-1">
										{s.number}
									</div>
									<div
										className={cn(
											"text-xs font-medium leading-snug",
											isActive ? "text-white" : "text-white/65",
										)}
									>
										{s.title}
									</div>
								</button>
							)
						})}
					</div>

					{/* Auto-play progress bar */}
					{playing && (
						<motion.div
							key={`progress-${activeIdx}`}
							initial={{ scaleX: 0 }}
							animate={{ scaleX: 1 }}
							transition={{ duration: 9, ease: "linear" }}
							className="h-0.5 bg-[#ecc94b] origin-left rounded-full"
						/>
					)}
				</div>

				{/* Prev / Next */}
				<div className="mt-8 flex items-center justify-between text-sm">
					<button
						type="button"
						onClick={() => {
							setActiveIdx((i) => (i - 1 + scenarios.length) % scenarios.length)
							setPlaying(false)
						}}
						className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
					>
						<ChevronLeft className="size-4" />
						Previous
					</button>
					<div className="text-xs text-white/40">
						<kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[10px]">
							←
						</kbd>
						<kbd className="ml-1 px-1.5 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[10px]">
							→
						</kbd>{" "}
						navigate ·{" "}
						<kbd className="px-1.5 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[10px]">
							space
						</kbd>{" "}
						play/pause
					</div>
					<button
						type="button"
						onClick={() => {
							setActiveIdx((i) => (i + 1) % scenarios.length)
							setPlaying(false)
						}}
						className="flex items-center gap-2 text-white/60 hover:text-white transition-colors"
					>
						Next
						<ChevronRight className="size-4" />
					</button>
				</div>
			</main>
		</div>
	)
}
