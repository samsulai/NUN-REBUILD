"use client"

import { useId, useState, type ReactNode } from "react"

type Tab = { label: string; content: ReactNode }

/** Large text tabs with an underline on the active one (javax.novaworks.net "Our Story" style). */
function VcTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0)
  const id = useId()

  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-x-6 gap-y-1 border-b border-dark/15 md:justify-center md:gap-x-14">
        {tabs.map((tab, i) => {
          const selected = i === active
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${id}-panel-${i}`}
              onClick={() => setActive(i)}
              className={`relative -mb-px shrink-0 whitespace-nowrap pb-3 text-[18px] font-bold uppercase tracking-[0.02em] transition-colors duration-300 [font-family:var(--font-milliard)] md:pb-4 md:text-[30px] ${
                selected ? "text-navy" : "text-dark/35 hover:text-dark/60"
              }`}
            >
              {tab.label}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold transition-[scale] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  selected ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          )
        })}
      </div>

      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="animate-fade-in-up pt-10"
        >
          {tab.content}
        </div>
      ))}
    </div>
  )
}

export default VcTabs
