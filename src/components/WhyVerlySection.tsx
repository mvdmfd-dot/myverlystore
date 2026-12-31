import { Check } from 'lucide-react';
import { COMPARISON_ROWS, EXPECTATIONS, WHY_STEPS } from '../data/verlyCatalog';

export function WhyVerlySection() {
  return (
    <section
      id="why"
      className="py-20 sm:py-24 bg-[#FAF5EE] border-t-2 border-[#0A0A0A]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Heading + Dual Pillars: Less, but better & Made for India */}
        <div>
          <p className="text-xs font-semibold text-[#6B3F26] mb-2">
            Why VERLY?
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b-2 border-[#0A0A0A]">
            <h2
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-3xl sm:text-4xl lg:text-5xl text-[#0A0A0A] leading-[1.05]"
            >
              Less, but better.
              <span className="block text-[#6B3F26] mt-1">Made for India.</span>
            </h2>
            <p className="text-sm text-[#6E4F26] max-w-sm leading-relaxed">
              No jargon. No 10-step clutter. Just five high-performance washes and bars
              crafted specifically for Indian skin types, sun, and weather.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-10">
            <div className="p-7 sm:p-8 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-2xl flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-[#6B3F26]">Philosophy · 01</p>
                <h3
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-2xl sm:text-3xl text-[#0A0A0A] mt-2"
                >
                  Less, but better
                </h3>
                <p className="text-sm leading-relaxed text-[#0A0A0A]/80 mt-3 max-w-lg">
                  Instead of crowding your bathroom shelf with half-used serums and harsh
                  scrubs, VERLY focuses on five purposeful, high-performance formulas.
                  Every tube and bar targets one real concern cleanly — powered by
                  purpose-built actives like Salicylic Acid, Tea Tree, Neem, Licorice,
                  Saffron, and Vitamin C.
                </p>
              </div>
              <div className="pt-4 border-t border-[#E5D4BA] grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-mono text-base font-medium text-[#0A0A0A]">5</span>
                  <span className="text-[#6E4F26]">Focused formulas</span>
                </div>
                <div>
                  <span className="block font-mono text-base font-medium text-[#0A0A0A]">3</span>
                  <span className="text-[#6E4F26]">Daily problems</span>
                </div>
                <div>
                  <span className="block font-mono text-base font-medium text-[#0A0A0A]">2 min</span>
                  <span className="text-[#6E4F26]">AM &amp; PM habit</span>
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-8 bg-[#6B3F26] text-[#FAF5EE] border-2 border-[#0A0A0A] rounded-2xl flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono text-xs text-[#E5D4BA]">Origin · 02</p>
                <h3
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-2xl sm:text-3xl text-[#FAF5EE] mt-2"
                >
                  Made for India
                </h3>
                <p className="text-sm leading-relaxed text-[#FAF5EE]/90 mt-3 max-w-lg">
                  Generic global routines aren&apos;t built for harsh Indian summers,
                  monsoon humidity, hard water, and city dust. Every VERLY cleanser and
                  soap is tuned specifically for local melanin-rich skin types and daily
                  weather — gentle enough for all ages, effective enough for long outdoor
                  days, and shipped door to door across every state.
                </p>
              </div>
              <div className="pt-4 border-t border-white/20 grid grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block font-mono text-base font-medium text-white">Heat</span>
                  <span className="text-[#E5D4BA]">Sweat &amp; oil ready</span>
                </div>
                <div>
                  <span className="block font-mono text-base font-medium text-white">Sun</span>
                  <span className="text-[#E5D4BA]">Daily tan relief</span>
                </div>
                <div>
                  <span className="block font-mono text-base font-medium text-white">All-India</span>
                  <span className="text-[#E5D4BA]">Door-to-door ship</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Step Routine */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 pt-8">
            {WHY_STEPS.map((step) => (
              <div
                key={step.n}
                className="p-6 sm:p-8 bg-[#FCFAF8] border-2 border-[#0A0A0A] rounded-2xl flex flex-col"
              >
                <span className="font-mono text-sm font-medium text-[#6B3F26]">
                  {step.n}
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-heading)' }}
                  className="text-xl text-[#0A0A0A] mt-4"
                >
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6E4F26] mt-2.5">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div>
          <div className="pb-6 border-b border-[#E5D4BA]">
            <h3
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-2xl sm:text-3xl text-[#0A0A0A]"
            >
              Typical skincare vs. VERLY
            </h3>
            <p className="text-sm text-[#6E4F26] mt-1.5">
              Why a tight range of washes and bars beats a shelf full of maybes.
            </p>
          </div>

          <div className="overflow-x-auto mt-2">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b-2 border-[#0A0A0A] text-xs font-bold text-[#0A0A0A]">
                  <th className="py-3.5 pr-4 w-[18%]">Concern</th>
                  <th className="py-3.5 pr-4 w-[40%] text-[#6E4F26]">Typical Skincare</th>
                  <th className="py-3.5 w-[42%] text-[#6B3F26]">VERLY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5D4BA] text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.concern}>
                    <td className="py-4 pr-4 font-bold text-[#0A0A0A]">{row.concern}</td>
                    <td className="py-4 pr-4 text-[#6E4F26]">{row.typical}</td>
                    <td className="py-4 font-medium text-[#0A0A0A]">
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 text-[#6B6426] shrink-0 mt-0.5" />
                        <span>{row.verly}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Honest Timeline */}
        <div className="p-6 sm:p-10 bg-[#0A0A0A] text-[#FAF5EE] rounded-2xl border-2 border-[#0A0A0A]">
          <div className="pb-6 border-b border-white/15">
            <h3
              style={{ fontFamily: 'var(--font-heading)' }}
              className="text-2xl sm:text-3xl text-[#FAF5EE]"
            >
              What to expect, and when
            </h3>
            <p className="text-sm text-[#E5D4BA] mt-1.5">
              Real skin changes take a few weeks of consistent use. Here&apos;s an honest
              timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pt-8">
            {EXPECTATIONS.map((item) => (
              <div key={item.when} className="space-y-2">
                <span className="font-mono text-xs text-[#E5D4BA]">{item.when}</span>
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-xs leading-relaxed text-[#FAF5EE]/80">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
