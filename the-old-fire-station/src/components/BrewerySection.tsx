import React, { useState } from "react";
import { BEER_ITEMS } from "../data";
import { BeerItem } from "../types";
import { Beer, Star, Sparkles, Flame, Cookie, GlassWater } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function BrewerySection() {
  const [selectedBeer, setSelectedBeer] = useState<string>(BEER_ITEMS[0].id);
  const [eatingVibe, setEatingVibe] = useState<string>("toastie");

  const beerMap = BEER_ITEMS.reduce((acc, b) => {
    acc[b.id] = b;
    return acc;
  }, {} as Record<string, BeerItem>);

  const activeBeer = beerMap[selectedBeer] || BEER_ITEMS[0];

  // Food Pairing Matrix
  const getPairingRecommendation = (food: string) => {
    switch (food) {
      case "sourdough":
        return {
          beer: BEER_ITEMS[3], // German Pilsner
          reason: "The crisp carbonation and clean, peppery noble-hop snap of Lark Hill Pils cuts through the rich starch of fresh sourdough, acting as a clean palate cleanser."
        };
      case "toastie":
        return {
          beer: BEER_ITEMS[1], // Oatmeal Stout
          reason: "A heavy, rich triple-cheese melt calls for the roasted malts of Salford City Stout. The stout's chocolatey undertones marry with the caramelized porter onions."
        };
      case "breakfast":
        return {
          beer: BEER_ITEMS[0], // Pale Ale
          reason: "The bright floral and grapefruit citrus notes of Station No. 5 Pale Ale contrast cleanly with smoky bacon and organic eggs, balancing the hearty breakfast oils."
        };
      case "bun":
        return {
          beer: BEER_ITEMS[2], // West Coast IPA
          reason: "A daring but stunning pairing! The resinous pine and assertive grapefruit in our Engine House IPA bounce off the aromatic cardamom and sweet caramelized brown sugars."
        };
      default:
        return {
          beer: BEER_ITEMS[0],
          reason: "Pairs excellently with everything!"
        };
    }
  };

  const pairing = getPairingRecommendation(eatingVibe);

  return (
    <div className="bg-[#FAF8F5] text-[#1C1A17] rounded-xl overflow-hidden border border-[#DFDBCE] shadow-xs text-left" id="brewery-showcase">
      {/* Hero Header */}
      <div className="p-8 md:p-12 border-b border-[#DFDBCE] relative bg-[#FAF8F5]">
        <div className="absolute top-10 right-10 w-24 h-24 bg-[#9B2A1E]/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative">
          <div className="max-w-xl text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#9B2A1E]/10 text-[#9B2A1E] border border-[#9B2A1E]/20 rounded-full text-[10px] font-mono uppercase tracking-widest mb-4">
              <Beer className="w-3 h-3 animate-pulse" /> On-site micro-brewery
            </div>
            
            <h3 className="text-3xl font-bold font-serif italic tracking-tight text-[#1C1A17]">
              Lark Hill Brewery
            </h3>
            
            <p className="mt-3 text-sm text-[#575149] leading-relaxed font-light">
              We operate an independent, custom-commissioned nano-brewery right in the back room of the Old Fire Station. We source regional hops & English malts, creating circular connections by combining unsold sourdough toast crumbs directly into our malt grain mixtures.
            </p>
          </div>

          <div className="bg-[#E5E1D5]/40 border border-[#DFDBCE] p-5 rounded-xl shrink-0 md:w-80 space-y-4 text-left">
            <h4 className="text-xs font-mono uppercase tracking-wide text-[#9B2A1E] font-bold flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-[#9B2A1E]" /> Taproom Ethos
            </h4>
            <ul className="text-xs text-[#575149] space-y-2 font-light">
              <li className="flex items-start gap-2">
                <span className="text-[#9B2A1E] font-semibold">✓</span> 
                <span>Micro-Batched steps away from your seat.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9B2A1E] font-semibold">✓</span> 
                <span>Zero-waste yeast recycling with Salford Farms.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#9B2A1E] font-semibold">✓</span> 
                <span>Discounted pints for University students & staff.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Beer List Selector */}
        <div className="lg:col-span-4 p-8 border-r border-[#DFDBCE] bg-[#FAF8F5]">
          <h4 className="text-xs font-mono uppercase tracking-widest text-stone-400 font-bold mb-4 text-left">
            Now Pouring On-Tap
          </h4>
          <div className="space-y-2">
            {BEER_ITEMS.map((beer) => {
              const isSelected = selectedBeer === beer.id;
              return (
                <button
                  key={beer.id}
                  onClick={() => setSelectedBeer(beer.id)}
                  className={`w-full text-left p-3.5 rounded-lg border transition-all duration-200 flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? "bg-[#9B2A1E]/10 border-[#9B2A1E] text-[#9B2A1E]"
                      : "bg-[#FAF8F5] border-[#DFDBCE] hover:border-[#9B2A1E]/40 text-[#575149] hover:text-[#9B2A1E]"
                  }`}
                >
                  <div className="text-left">
                    <h5 className="text-xs font-bold font-serif italic">{beer.name}</h5>
                    <p className="text-[10px] text-stone-400 font-mono mt-0.5">
                      {beer.style} • {beer.abv}% ABV
                    </p>
                  </div>
                  <span className="text-[10.5px] font-mono font-semibold text-[#1C1A17]">
                    £{beer.price.split(" / ")[0].replace("£", "")}pt
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-[#DFDBCE] text-left">
            <h5 className="text-[11px] font-mono tracking-widest text-[#9B2A1E] uppercase mb-4 font-bold">
              Also behind the bar
            </h5>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-semibold text-[#1C1A17] block">Curated Natural Wines</span>
                <p className="text-[11px] text-[#575149] font-light mt-0.5">Starting at £5.80 / glass. Rotating organic red blend, hand-crafted orange & crisp local options.</p>
              </div>
              <div>
                <span className="text-xs font-semibold text-[#1C1A17] block">Organic Soft Brews</span>
                <p className="text-[11px] text-[#575149] font-light mt-0.5">Ginger press, chilled elderflower waters, and locally-fermented Salford Kombucha.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Selected Beer Display & Pairing Tool */}
        <div className="lg:col-span-8 p-8 flex flex-col justify-between gap-8 h-full">
          {/* Active Beer Details with nice visual styling */}
          <div className="space-y-4 text-left">
            <div className="flex flex-wrap items-center gap-3">
              <h4 className="text-2xl font-bold font-serif italic text-[#1C1A17]">
                {activeBeer.name}
              </h4>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-[#9B2A1E]/20 bg-[#9B2A1E]/10 text-[#9B2A1E]">
                {activeBeer.style}
              </span>
              <span className="bg-[#E5E1D5] text-[#1C1A17] px-2 py-0.5 rounded-sm font-mono text-[10px] border border-[#DFDBCE]">
                {activeBeer.abv}% ABV
              </span>
            </div>

            <p className="text-[#9B2A1E] font-serif text-xs italic">
              &ldquo; {activeBeer.tagline} &rdquo;
            </p>

            <p className="text-[#575149] text-sm leading-relaxed max-w-2xl font-light">
              {activeBeer.description}
            </p>

            <div className="bg-[#E5E1D5]/20 p-4 border border-[#DFDBCE] rounded-xl space-y-2">
              <span className="text-[10px] font-mono text-[#575149] uppercase tracking-widest block font-bold">Prices</span>
              <div className="flex gap-4">
                <div className="flex flex-baseline gap-1">
                  <span className="text-xs text-stone-400">Pint:</span>
                  <span className="text-sm font-bold font-mono text-[#9B2A1E]">{activeBeer.price.split(" / ")[0]}</span>
                </div>
                <div className="flex flex-baseline gap-1">
                  <span className="text-xs text-stone-400">Half:</span>
                  <span className="text-sm font-bold font-mono text-[#1C1A17]">{activeBeer.price.split(" / ")[1]}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Beer Pairing Tool */}
          <div className="border-t border-[#DFDBCE] pt-6 text-left">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#1C1A17] font-bold mb-4 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#9B2A1E] animate-pulse" /> Sourdough & Hops Circular Pairing Guide
            </h4>
            
            <p className="text-xs text-[#575149] mb-4 font-light">
              Choose your food choice craving to find the ultimate artisan beer partner on the Lark Hill taps:
            </p>

            {/* Eating Selection Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
              {[
                { id: "sourdough", label: "Fresh Country Sourdough Loaf", icon: Cookie },
                { id: "toastie", label: "Stout Cheese Toastie", icon: Flame },
                { id: "breakfast", label: "Engine House Breakfast", icon: Flame },
                { id: "bun", label: "Cinnamon Cardamom Bun", icon: Cookie },
              ].map((foodItem) => {
                const Icon = foodItem.icon;
                const isSelected = eatingVibe === foodItem.id;
                return (
                  <button
                    key={foodItem.id}
                    onClick={() => {
                      setEatingVibe(foodItem.id);
                      setSelectedBeer(getPairingRecommendation(foodItem.id).beer.id);
                    }}
                    className={`py-2 px-3 rounded-lg border text-left text-xs font-semibold space-y-1 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#9B2A1E] border-[#9B2A1E] text-white"
                        : "bg-[#FAF8F5] border-[#DFDBCE] hover:border-[#9B2A1E] text-[#575149]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <div className="font-semibold block truncate">{foodItem.label.split(" ").slice(-2).join(" ")}</div>
                  </button>
                );
              })}
            </div>

            {/* Pairing Output Display */}
            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#DFDBCE] flex flex-col md:flex-row gap-4 items-start justify-between">
              <div className="space-y-1.5 flex-1 col">
                <span className="text-[10px] font-mono text-stone-400 font-bold">RECOMMENDED PAIRING</span>
                <h5 className="text-xs font-bold font-serif italic text-[#9B2A1E]">
                  {pairing.beer.name} ({pairing.beer.style}, {pairing.beer.abv}%)
                </h5>
                <p className="text-[11px] text-[#575149] leading-relaxed font-light">
                  {pairing.reason}
                </p>
              </div>

              <div className="shrink-0 flex items-center justify-center p-2.5 bg-[#9B2A1E]/10 rounded-lg text-[#9B2A1E] border border-[#DFDBCE]">
                <Beer className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
