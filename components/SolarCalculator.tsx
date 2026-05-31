"use client"

import { useState, useEffect, useRef } from "react"

function AnimatedNumber({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(0)

  useEffect(() => {
    const start = ref.current
    const diff = value - start
    const duration = 600
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + diff * ease)
      setDisplay(current)
      if (progress < 1) requestAnimationFrame(tick)
      else ref.current = value
    }
    requestAnimationFrame(tick)
  }, [value])

  return <span>{prefix}{display.toLocaleString("en-IN")}{suffix}</span>
}

export default function SolarCalculator() {
  const [bill, setBill] = useState(3000)

  // Calculations (Indian market context)
  const kW = Math.max(1, Math.ceil(bill / 1200))
  const systemCost = kW * 55000

  // PM Surya Ghar Yojana subsidy tiers
  let subsidy = 0
  if (kW <= 3) {
    subsidy = kW * 78000
  } else if (kW <= 10) {
    subsidy = 3 * 78000 + (kW - 3) * 39000
  } else {
    subsidy = 3 * 78000 + 7 * 39000
  }
  subsidy = Math.min(subsidy, systemCost)

  const netCost = systemCost - subsidy
  const newBill = Math.min(200, bill)
  const monthlySavings = bill - newBill
  const annualSavings = monthlySavings * 12
  const co2 = parseFloat((kW * 1.5).toFixed(1))

  const progress = ((bill - 500) / (15000 - 500)) * 100

  return (
    <div className="relative">
      {/* Glow border effect */}
      <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-br from-cyan/30 via-cyan/10 to-transparent blur-sm" />

      <div className="relative glass rounded-3xl p-6 sm:p-8 md:p-10 border border-cyan/10 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan/[0.03] rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan/[0.02] rounded-full blur-[60px] pointer-events-none" />

        <div className="relative z-10">
          <h3 className="text-2xl md:text-3xl font-clash font-semibold text-white mb-2">
            Solar Savings Calculator
          </h3>
          <p className="text-silver text-sm mb-8">
            See how much you can save by switching to solar energy
          </p>

          {/* Slider */}
          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <label className="text-sm text-silver">Monthly Electricity Bill</label>
              <div className="text-3xl md:text-4xl font-clash font-bold text-cyan">
                <AnimatedNumber value={bill} prefix="₹" />
              </div>
            </div>
            <input
              type="range"
              min={500}
              max={15000}
              step={100}
              value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              className="w-full h-1 appearance-none bg-transparent calculator-slider focus:outline-none"
              style={{ "--slider-progress": `${progress}%` } as React.CSSProperties}
            />
            <div className="flex justify-between text-xs text-silver/50 mt-2">
              <span>₹500</span>
              <span>₹15,000</span>
            </div>
          </div>

          {/* Results grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            <ResultCard
              label="System Size"
              value={<AnimatedNumber value={kW} suffix=" kW" />}
              icon={<SunIcon />}
            />
            <ResultCard
              label="Govt. Subsidy"
              value={<AnimatedNumber value={subsidy} prefix="₹" />}
              icon={<SubsidyIcon />}
              highlight
            />
            <ResultCard
              label="System Cost (Net)"
              value={<AnimatedNumber value={netCost} prefix="₹" />}
              icon={<CostIcon />}
            />
            <ResultCard
              label="New Monthly Bill"
              value={<AnimatedNumber value={newBill} prefix="₹" />}
              icon={<BillIcon />}
              highlight
            />
            <ResultCard
              label="Annual Savings"
              value={<AnimatedNumber value={annualSavings} prefix="₹" />}
              icon={<SavingsIcon />}
            />
            <ResultCard
              label="CO₂ Offset"
              value={<>{co2} tons/yr</>}
              icon={<LeafIcon />}
            />
          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="/contact"
              className="flex-1 text-center px-6 py-3.5 bg-cyan text-obsidian font-semibold rounded-xl hover:bg-cyan-300 transition-all duration-300 hover:shadow-glow text-sm"
            >
              Get Free Site Survey →
            </a>
            <a
              href="/services#solar"
              className="flex-1 text-center px-6 py-3.5 border border-white/10 text-white font-medium rounded-xl hover:border-cyan/30 hover:bg-white/[0.02] transition-all duration-300 text-sm"
            >
              Learn About Solar
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function ResultCard({ label, value, icon, highlight }: {
  label: string; value: React.ReactNode; icon: React.ReactNode; highlight?: boolean
}) {
  return (
    <div className={`rounded-xl p-4 border transition-colors duration-300 ${
      highlight
        ? "bg-cyan/[0.06] border-cyan/20"
        : "bg-white/[0.02] border-white/[0.04] hover:border-white/[0.08]"
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <span className="text-cyan/60">{icon}</span>
        <span className="text-xs text-silver uppercase tracking-wider">{label}</span>
      </div>
      <div className="text-xl md:text-2xl font-clash font-semibold text-white">{value}</div>
    </div>
  )
}

// Mini SVG icons
const SunIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
)
const SubsidyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
)
const CostIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>
)
const BillIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>
)
const SavingsIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/><polyline points="17,6 23,6 23,12"/></svg>
)
const LeafIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75"/></svg>
)
