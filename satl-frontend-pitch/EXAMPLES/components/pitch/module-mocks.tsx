/**
 * Pure-CSS UI mockups embedded in module deep-dive pages.
 * No images, no real data — just composed shapes that read as "the product".
 * Each mock matches one of the `mockType` values from module-data.ts.
 */

import { motion } from "motion/react"
import {
	ArrowDownLeft,
	ArrowUpRight,
	CheckCircle2,
	Clock,
	Disc,
	Link2,
	MessageSquare,
	Package,
	Star,
	Wrench,
} from "lucide-react"
import type { Module } from "@/lib/module-data"
import { cn } from "@/lib/utils"

type MockProps = { accent: Module["accent"] }

const accentBg: Record<Module["accent"], string> = {
	navy: "from-[#1a365d] to-[#2c5282]",
	royal: "from-[#3182ce] to-[#4299e1]",
	orange: "from-[#ed8936] to-[#f6ad55]",
	green: "from-[#38a169] to-[#48bb78]",
	gold: "from-[#d69e2e] to-[#ecc94b]",
	purple: "from-[#6b46c1] to-[#9f7aea]",
}

const accentText: Record<Module["accent"], string> = {
	navy: "text-[#1a365d]",
	royal: "text-[#3182ce]",
	orange: "text-[#ed8936]",
	green: "text-[#38a169]",
	gold: "text-[#d69e2e]",
	purple: "text-[#6b46c1]",
}

export function ModuleMock({
	type,
	accent,
}: {
	type: Module["mockType"]
	accent: Module["accent"]
}) {
	const Component = {
		dash: DashMock,
		list: ListMock,
		calendar: CalendarMock,
		wallet: WalletMock,
		table: TableMock,
		form: FormMock,
		feed: FeedMock,
	}[type]

	return (
		<div className="relative rounded-2xl overflow-hidden border border-[#e2e8f0] shadow-[var(--shadow-pop)] bg-[#f7f9fc]">
			{/* Faux browser chrome */}
			<div className="bg-white border-b border-[#e2e8f0] h-9 flex items-center px-3 gap-2">
				<div className="flex gap-1.5">
					<span className="size-2.5 rounded-full bg-[#fed7d7]" />
					<span className="size-2.5 rounded-full bg-[#feebc8]" />
					<span className="size-2.5 rounded-full bg-[#c6f6d5]" />
				</div>
				<div className="flex-1 flex justify-center">
					<div className="text-[10px] text-[#a0aec0] font-mono">
						app.example.com
					</div>
				</div>
			</div>
			<div className="p-4 md:p-6 max-h-[420px] overflow-hidden relative">
				<Component accent={accent} />
				<div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#f7f9fc] to-transparent pointer-events-none" />
			</div>
		</div>
	)
}

function DashMock({ accent }: MockProps) {
	return (
		<div>
			<div className="flex items-center justify-between mb-3">
				<div>
					<div className="text-[10px] uppercase tracking-wider text-[#3182ce] font-semibold">
						Today Board
					</div>
					<div className="font-bold text-[#1a365d] text-base">Good morning, Alice</div>
				</div>
				<div className={cn("text-xs px-2 py-0.5 rounded-full text-white font-semibold bg-gradient-to-r", accentBg[accent])}>
					Main St workshop
				</div>
			</div>
			<div className="grid grid-cols-4 gap-2 mb-3">
				{[
					{ v: "14", l: "Jobs due", c: "#ed8936" },
					{ v: "6/9", l: "Slots", c: "#3182ce" },
					{ v: "3", l: "Ready", c: "#38a169" },
					{ v: "2", l: "Low stock", c: "#1a365d" },
				].map((k) => (
					<div
						key={k.l}
						className="bg-white rounded-lg p-2 border-l-2"
						style={{ borderLeftColor: k.c }}
					>
						<div className="text-xs font-bold text-[#1a365d]">{k.v}</div>
						<div className="text-[9px] text-[#718096]">{k.l}</div>
					</div>
				))}
			</div>
			<div className="bg-white rounded-lg p-3 border border-[#e2e8f0]">
				<div className="text-xs font-semibold text-[#1a365d] mb-2">Today's actions</div>
				{["Quote waiting on job #1042", "Call back about a wheel rebuild", "Brake pads low, reorder today"].map((t, i) => (
					<motion.div
						key={t}
						initial={false}
						animate={{ opacity: 1, x: 0 }}
						transition={{ delay: i * 0.1 }}
						className="flex items-center gap-2 py-1.5 border-b border-[#edf2f7] last:border-0"
					>
						<span
							className={cn(
								"size-1.5 rounded-full",
								i === 2 ? "bg-[#ed8936] animate-pulse-subtle" : "bg-[#3182ce]",
							)}
						/>
						<span className="text-[11px] text-[#4a5568] flex-1">{t}</span>
						<span className="text-[10px] text-[#3182ce]">→</span>
					</motion.div>
				))}
			</div>
		</div>
	)
}

function ListMock({ accent }: MockProps) {
	const items = [
		{ t: "Disc brake pads, 4 left", tag: "Reorder", icon: Disc, urgent: true },
		{ t: "Inner tubes 700c, 38 left", tag: "In stock", icon: Package },
		{ t: "Chains 11-speed, 9 left", tag: "In stock", icon: Link2 },
		{ t: "Hydraulic bleed kit, 1 left", tag: "Reorder", icon: Wrench },
	]
	return (
		<div className="space-y-2">
			<div className="flex items-center gap-2 mb-2">
				<div className="text-[10px] uppercase tracking-wider text-[#3182ce] font-semibold">
					Parts Stock
				</div>
				<div className="flex-1 h-px bg-[#e2e8f0]" />
			</div>
			{items.map((item, i) => {
				const Icon = item.icon
				return (
					<motion.div
						key={item.t}
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.08 }}
						className={cn(
							"bg-white rounded-lg p-2.5 border border-[#e2e8f0] flex items-center gap-2.5",
							item.urgent && "border-l-2 border-l-[#ed8936]",
						)}
					>
						<div
							className={cn(
								"size-7 rounded-md grid place-items-center bg-gradient-to-br text-white shrink-0",
								accentBg[accent],
							)}
						>
							<Icon className="size-3.5" strokeWidth={1.75} />
						</div>
						<div className="flex-1 text-xs font-medium text-[#1a365d] truncate">
							{item.t}
						</div>
						<span
							className={cn(
								"text-[10px] px-1.5 py-0.5 rounded-full font-semibold",
								item.tag === "In stock"
									? "bg-[#c6f6d5] text-[#276749]"
									: "bg-[#fed7d7] text-[#c53030]",
							)}
						>
							{item.tag}
						</span>
					</motion.div>
				)
			})}
		</div>
	)
}

function CalendarMock({ accent }: MockProps) {
	const slots = ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30", "1:00", "1:30", "2:00", "2:30"]
	const states = ["a", "n", "a", "a", "u", "a", "u", "a", "a", "n"]
	return (
		<div>
			<div className="flex items-center justify-between mb-3">
				<div>
					<div className="text-[10px] uppercase tracking-wider text-[#3182ce] font-semibold">
						Booking Slots
					</div>
					<div className="font-bold text-[#1a365d] text-sm flex items-center gap-1.5">
						Bob · full service
						<Star className="size-3 text-[#d69e2e] fill-[#d69e2e]" />
					</div>
				</div>
				<div className="text-right">
					<div className="text-[9px] text-[#718096] uppercase tracking-wider">Booked</div>
					<div className="text-xs font-bold text-[#1a365d]">6 / 10</div>
				</div>
			</div>
			<div className="grid grid-cols-5 gap-1 mb-3">
				{["MON", "TUE", "WED", "THU", "FRI"].map((d, i) => (
					<div
						key={d}
						className={cn(
							"py-1.5 text-center rounded text-[10px] font-semibold",
							i === 2
								? cn("bg-gradient-to-br text-white", accentBg[accent])
								: "bg-[#edf2f7] text-[#4a5568]",
						)}
					>
						<div className="opacity-70">{d}</div>
						<div className="text-xs">{27 + i}</div>
					</div>
				))}
			</div>
			<div className="grid grid-cols-5 gap-1">
				{slots.map((s, i) => (
					<motion.div
						key={s}
						initial={false}
						animate={{ opacity: 1 }}
						transition={{ delay: i * 0.03 }}
						className={cn(
							"h-7 rounded text-[10px] font-medium grid place-items-center",
							states[i] === "a" && "bg-white border border-[#cbd5e0] text-[#1a365d]",
							states[i] === "u" && "bg-[#f7f9fc] text-[#cbd5e0]",
							states[i] === "n" && "bg-[#fed7d7] text-[#c53030] line-through opacity-50",
						)}
					>
						{s}
					</motion.div>
				))}
			</div>
		</div>
	)
}

function WalletMock({ accent }: MockProps) {
	const ledger = [
		{ d: "Apr 27", t: "Brake check", a: -1 },
		{ d: "Apr 9", t: "Full service", a: -1 },
		{ d: "Mar 2", t: "Yearly plan renewed", a: 6 },
		{ d: "Feb 14", t: "Gear tune-up", a: -1 },
	]
	return (
		<div>
			<div
				className={cn(
					"rounded-xl p-4 text-white mb-3 bg-gradient-to-br relative overflow-hidden",
					accentBg[accent],
				)}
			>
				<div className="absolute -right-6 -bottom-6 size-24 rounded-full bg-white/10" />
				<div className="text-[10px] uppercase tracking-wider text-white/70 font-semibold relative">
					Services left on plan
				</div>
				<div className="text-3xl font-bold tracking-tight mt-1 relative">4</div>
				<div className="text-[10px] text-white/80 mt-1 relative">+6 at next renewal</div>
			</div>
			<div className="bg-white rounded-lg border border-[#e2e8f0] overflow-hidden">
				<div className="text-[10px] uppercase tracking-wider text-[#718096] font-semibold px-3 py-1.5 bg-[#f7f9fc] border-b border-[#e2e8f0]">
					Ledger
				</div>
				{ledger.map((e, i) => {
					const isCredit = e.a > 0
					return (
						<motion.div
							key={e.t}
							initial={false}
							animate={{ opacity: 1 }}
							transition={{ delay: i * 0.06 }}
							className="flex items-center gap-2 px-3 py-2 border-b border-[#edf2f7] last:border-0 text-xs"
						>
							<div
								className={cn(
									"size-5 rounded grid place-items-center shrink-0",
									isCredit
										? "bg-[#c6f6d5] text-[#276749]"
										: "bg-[#fed7d7] text-[#c53030]",
								)}
							>
								{isCredit ? <ArrowDownLeft className="size-3" /> : <ArrowUpRight className="size-3" />}
							</div>
							<span className="text-[#718096] text-[10px] w-12 shrink-0">{e.d}</span>
							<span className="text-[#1a365d] flex-1 truncate text-[11px]">{e.t}</span>
							<span
								className={cn(
									"font-mono font-bold text-[11px]",
									isCredit ? "text-[#38a169]" : "text-[#1a365d]",
								)}
							>
								{isCredit ? "+" : ""}
								{e.a}
							</span>
						</motion.div>
					)
				})}
			</div>
		</div>
	)
}

function TableMock({ accent }: MockProps) {
	const cols = [
		{ name: "Checked in", count: 5, items: ["#1042", "#1043", "#1047"] },
		{ name: "Waiting parts", count: 3, items: ["#1038", "#1040"] },
		{ name: "In repair", count: 4, items: ["#1035"] },
		{ name: "Ready", count: 2, items: ["#1031"] },
	]
	return (
		<div>
			<div className="text-[10px] uppercase tracking-wider text-[#3182ce] font-semibold mb-3">
				Repair Queue
			</div>
			<div className="grid grid-cols-4 gap-2">
				{cols.map((c, i) => (
					<motion.div
						key={c.name}
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.08 }}
						className="bg-white rounded-lg p-2 border border-[#e2e8f0]"
					>
						<div className="flex items-center justify-between mb-2">
							<span className="text-[10px] font-semibold text-[#1a365d]">{c.name}</span>
							<span className={cn("text-[10px] font-bold", accentText[accent])}>{c.count}</span>
						</div>
						<div className="space-y-1">
							{c.items.map((it) => (
								<div
									key={it}
									className="bg-[#f7f9fc] rounded px-1.5 py-1 text-[10px] text-[#4a5568] border border-[#edf2f7]"
								>
									{it}
								</div>
							))}
						</div>
					</motion.div>
				))}
			</div>
		</div>
	)
}

function FormMock({ accent }: MockProps) {
	const fields = [
		{ l: "Workshop name", v: "Main St workshop", locked: false },
		{ l: "Opening hours", v: "Mon-Sat, 8:00-18:00", locked: false },
		{ l: "Labour rate", v: "$60 / hour", locked: true },
		{ l: "Price list", v: "Head office list", locked: true },
	]
	return (
		<div>
			<div className="flex items-center justify-between mb-3">
				<div className="text-[10px] uppercase tracking-wider text-[#3182ce] font-semibold">
					Shop Settings
				</div>
				<div
					className={cn(
						"text-[10px] px-2 py-0.5 rounded-full text-white font-semibold bg-gradient-to-r",
						accentBg[accent],
					)}
				>
					Save
				</div>
			</div>
			<div className="space-y-2.5">
				{fields.map((f, i) => (
					<motion.div
						key={f.l}
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: i * 0.06 }}
					>
						<div className="flex items-center justify-between mb-1">
							<label className="text-[10px] font-semibold text-[#4a5568]">{f.l}</label>
							{f.locked && (
								<span className="text-[9px] text-[#a0aec0]">Set by head office</span>
							)}
						</div>
						<div
							className={cn(
								"px-2.5 py-1.5 rounded border text-[11px] text-[#1a365d]",
								f.locked ? "bg-[#f7f9fc] border-[#cbd5e0]" : "bg-white border-[#cbd5e0]",
							)}
						>
							{f.v}
						</div>
					</motion.div>
				))}
			</div>
		</div>
	)
}

function FeedMock({ accent }: MockProps) {
	const items = [
		{ who: "Customer · job #1042", msg: "Is my bike ready for pickup today?", t: "2h ago", icon: MessageSquare },
		{ who: "Carol (front desk)", msg: "Yes, ready from 3pm. See you then.", t: "2h ago", icon: CheckCircle2 },
		{ who: "Customer · job #1038", msg: "Approved the quote for the new chain", t: "yesterday", icon: Wrench },
		{ who: "Bob (mechanic)", msg: "Running 20 minutes late to the home visit", t: "yesterday", icon: Clock },
	]
	return (
		<div>
			<div className="text-[10px] uppercase tracking-wider text-[#3182ce] font-semibold mb-3">
				Customer Messages
			</div>
			<div className="space-y-2">
				{items.map((m, i) => {
					const Icon = m.icon
					return (
						<motion.div
							key={i}
							initial={false}
							animate={{ opacity: 1, x: 0 }}
							transition={{ delay: i * 0.08 }}
							className="flex items-start gap-2.5 bg-white rounded-lg p-2 border border-[#e2e8f0]"
						>
							<div
								className={cn(
									"size-7 rounded-full grid place-items-center text-white shrink-0 bg-gradient-to-br",
									accentBg[accent],
								)}
							>
								<Icon className="size-3.5" strokeWidth={1.75} />
							</div>
							<div className="flex-1 min-w-0">
								<div className="text-[11px] font-semibold text-[#1a365d]">{m.who}</div>
								<div className="text-[10px] text-[#4a5568] truncate">{m.msg}</div>
							</div>
							<div className="text-[9px] text-[#a0aec0] shrink-0">{m.t}</div>
						</motion.div>
					)
				})}
			</div>
		</div>
	)
}
