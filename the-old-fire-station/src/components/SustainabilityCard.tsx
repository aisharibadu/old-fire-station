import React, { useState, useMemo } from "react";
import { SUSTAINABLE_PRACTICES } from "../data";
import { Leaf, Award, Recycle, HeartHandshake, Coffee, Trophy } from "lucide-react";

export default function SustainabilityCard() {
  const [activeCategory, setActiveCategory] = useState<"all" | "sourcing" | "materials" | "waste" | "community">("all");
  
  // Interactive Calculator State
  const [cupsWeekly, setCupsWeekly] = useState(3);
  const [sourdoughWeekly, setSourdoughWeekly] = useState(1);
  const [pintsWeekly, setPintsWeekly] = useState(2);

  const calculatedImpact = useMemo(() => {
    // 1 reusable cup saves ~ 120g of plastic/paper waste & 240g CO2
    // 1 country sourdough loaf supports 0.8sqm of pesticide-free biodiversity-friendly wheat farming
    // 1 pint of Lark Hill beer diverts 1.2kg of spent grain to livestock compost feed instead of landfill
    const plasticSavedGrams = cupsWeekly * 120 * 52; // annualized
    const co2SavedKg = (cupsWeekly * 0.24 * 52).toFixed(1);
    const farmSqMeterSupported = sourdoughWeekly * 0.8 * 52;
    const spentGrainCompostKg = (pintsWeekly * 1.2 * 52).toFixed(1);

    return {
      plasticSavedGrams,
      co2SavedKg,
      farmSqMeterSupported: farmSqMeterSupported.toFixed(1),
      spentGrainCompostKg
    };
  }, [cupsWeekly, sourdoughWeekly, pintsWeekly]);

  const categoryIcons = {
    sourcing: <Coffee className="w-4 h-4 text-[#9B2A1E]" />,
    materials: <Leaf className="w-4 h-4 text-emerald-700" />,
    waste: <Recycle className="w-4 h-4 text-[#9B2A1E]" />,
    community: <HeartHandshake className="w-4 h-4 text-stone-400" />
  };

  const filteredPractices = SUSTAINABLE_PRACTICES.filter(
    (p) => activeCategory === "all" || p.category === activeCategory
  );

  return (
    <div id="sustainability-portal" className="space-y-8 text-left">
      {/* Header and Mission */}
      <div className="bg-[#9B2A1E]/5 border border-[#DFDBCE] rounded-xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-6 md:items-center justify-between">
          <div className="max-w-2xl space-y-2 text-left">
            <div className="inline-flex items-center gap-1.5 text-[#9B2A1E] text-xs font-mono uppercase tracking-widest font-extrabold">
              <Leaf className="w-3.5 h-3.5" /> Our Green Commitment
            </div>
            <h3 className="text-2xl font-bold font-serif italic text-[#1C1A17] tracking-tight">
              Sustaining Salford, One Hand-Shaped Loaf at a Time
            </h3>
            <p className="text-sm text-[#575149] leading-relaxed font-light">
              We operate with a simple ethos: leave our neighborhood better than we found it. We refuse chemical shorts, buy direct-trade roast coffee, bake on clay stone deck ovens, and run a circular brewery where residuals compost our community gardens.
            </p>
          </div>

          <div className="bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg p-4 shrink-0 flex items-center gap-3 shadow-xs text-left">
            <div className="w-10 h-10 rounded-full bg-[#9B2A1E]/10 flex items-center justify-center text-[#9B2A1E]">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wide text-stone-400 block font-bold">Carbon Rating</span>
              <span className="text-sm font-bold text-[#9B2A1E] font-serif italic">98% Locally Sourced</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Core Pillars & Practices List */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold text-left">
              Our Circular Programs
            </h4>

            {/* Filter buttons */}
            <div className="flex gap-1 overflow-x-auto p-1 bg-[#E5E1D5]/40 border border-[#DFDBCE] rounded-lg">
              {["all", "sourcing", "materials", "waste", "community"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md uppercase transition-all whitespace-nowrap cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#9B2A1E] text-white shadow-xs"
                      : "text-[#575149] hover:text-[#9B2A1E]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredPractices.map((practice) => (
              <div
                key={practice.id}
                className="bg-[#FAF8F5] border border-[#DFDBCE]/80 hover:border-[#9B2A1E]/40 rounded-lg p-4 transition-all text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#E5E1D5]/20 border border-[#DFDBCE] flex items-center justify-center shrink-0">
                    {categoryIcons[practice.category as keyof typeof categoryIcons]}
                  </div>

                  <div className="space-y-1 flex-1 text-left">
                    <div className="flex items-center justify-between gap-2">
                      <h5 className="text-xs font-bold font-serif italic text-[#1C1A17]">{practice.title}</h5>
                      <span className="text-[10px] bg-[#E5E1D5]/50 font-mono px-2 py-0.5 rounded text-[#9B2A1E] font-semibold border border-[#DFDBCE]/20">
                        {practice.impactLabel}
                      </span>
                    </div>

                    <p className="text-[11.5px] text-[#575149] leading-relaxed font-light text-left">
                      {practice.description}
                    </p>

                    {practice.metric && (
                      <div className="flex items-center gap-1 pt-1.5 text-[10.5px]">
                        <span className="text-stone-400 font-light font-sans">Verifiable local impact:</span>
                        <strong className="text-emerald-800 font-mono font-bold">{practice.metric}</strong>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic calculator */}
        <div className="lg:col-span-5">
          <div className="bg-[#E5E1D5]/20 border border-[#DFDBCE] rounded-xl p-6 sticky top-24 space-y-6 text-left">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-[#9B2A1E] font-bold font-serif italic">
                Local Ecological Impact Calculator
              </h4>
              <p className="text-[11px] text-[#575149] mt-1 font-light leading-relaxed">
                Estimate how eating ethically at the Old Fire Station alters Salford's local circular ecosystem over one year.
              </p>
            </div>

            {/* Slider Controls */}
            <div className="space-y-4">
              {/* Slider 1 */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#1C1A17] font-semibold">Weekly Coffee in Reusable Cups</span>
                  <span className="font-mono font-bold text-[#9B2A1E]">{cupsWeekly} cups</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="14"
                  value={cupsWeekly}
                  onChange={(e) => setCupsWeekly(parseInt(e.target.value))}
                  className="w-full h-1 bg-[#DFDBCE] rounded-lg appearance-none cursor-pointer accent-[#9B2A1E]"
                />
              </div>

              {/* Slider 2 */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#1C1A17] font-semibold">Sourdough Country Loaves Purchased</span>
                  <span className="font-mono font-bold text-[#9B2A1E]">{sourdoughWeekly} loaf</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="6"
                  value={sourdoughWeekly}
                  onChange={(e) => setSourdoughWeekly(parseInt(e.target.value))}
                  className="w-full h-1 bg-[#DFDBCE] rounded-lg appearance-none cursor-pointer accent-[#9B2A1E]"
                />
              </div>

              {/* Slider 3 */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-[#1C1A17] font-semibold">Lark Hill Tap Pints Enjoyed</span>
                  <span className="font-mono font-bold text-[#9B2A1E]">{pintsWeekly} pints</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={pintsWeekly}
                  onChange={(e) => setPintsWeekly(parseInt(e.target.value))}
                  className="w-full h-1 bg-[#DFDBCE] rounded-lg appearance-none cursor-pointer accent-[#9B2A1E]"
                />
              </div>
            </div>

            {/* Simulated Live Output Metrics */}
            <div className="bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg p-4 space-y-4 shadow-2xs text-left">
              <span className="text-[10px] font-mono tracking-widest text-stone-400 block uppercase font-bold text-center">
                Annual Ecological Contributions
              </span>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#E5E1D5]/20 border border-[#DFDBCE] p-2.5 rounded-lg text-center">
                  <span className="text-[10px] text-[#575149] block font-light">Carbon Dioxide Saved</span>
                  <strong className="text-base font-serif font-bold text-emerald-800">{calculatedImpact.co2SavedKg} kg</strong>
                </div>
                <div className="bg-[#E5E1D5]/20 border border-[#DFDBCE] p-2.5 rounded-lg text-center">
                  <span className="text-[10px] text-[#575149] block font-light">Single-Use Saved</span>
                  <strong className="text-base font-serif font-bold text-[#9B2A1E]">{(cupsWeekly * 52)} cups</strong>
                </div>
                <div className="bg-[#E5E1D5]/20 border border-[#DFDBCE] p-2.5 rounded-lg text-center">
                  <span className="text-[10px] text-[#575149] block font-light">Biodiverse Farmland</span>
                  <strong className="text-base font-serif font-bold text-emerald-800">{calculatedImpact.farmSqMeterSupported} ㎡</strong>
                </div>
                <div className="bg-[#E5E1D5]/20 border border-[#DFDBCE] p-2.5 rounded-lg text-center">
                  <span className="text-[10px] text-[#575149] block font-light">Brew Grain Recycled</span>
                  <strong className="text-base font-serif font-bold text-[#9B2A1E]">{calculatedImpact.spentGrainCompostKg} kg</strong>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-2.5 text-[10.5px] text-emerald-800 flex gap-2 items-center">
                <Trophy className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="font-light">
                  Amazing! Regular organic consumption actively supports regional Northwest growers and prevents landfill release.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
