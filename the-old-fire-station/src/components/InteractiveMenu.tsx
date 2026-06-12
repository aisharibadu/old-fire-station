import React, { useState, useMemo } from "react";
import { Search, Sparkles, ShoppingBag, Plus, Minus, Trash2, Heart, ShieldAlert } from "lucide-react";
import { MENU_ITEMS } from "../data";
import { MenuItem } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function InteractiveMenu() {
  const [activeTab, setActiveTab] = useState<"all" | "bakery" | "breakfast_lunch" | "evening_preview">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietaryFilter, setDietaryFilter] = useState<"all" | "vegan" | "vegetarian">("all");
  
  // Virtual Tray State
  const [tray, setTray] = useState<{ item: MenuItem; count: number }[]>([]);
  const [showTray, setShowTray] = useState(false);

  // Filter logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      const matchesCategory = activeTab === "all" || item.category === activeTab;
      
      // Search text filter
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      // Dietary filter
      const tagsString = item.tags.map(t => t.toLowerCase()).join(" ");
      const isVegan = tagsString.includes("vegan");
      const isVeggie = tagsString.includes("vegetarian") || isVegan;

      let matchesDietary = true;
      if (dietaryFilter === "vegan") {
        matchesDietary = isVegan;
      } else if (dietaryFilter === "vegetarian") {
        matchesDietary = isVeggie;
      }

      return matchesCategory && matchesSearch && matchesDietary;
    });
  }, [activeTab, searchQuery, dietaryFilter]);

  // Tray helpers
  const addToTray = (item: MenuItem) => {
    setTray((prev) => {
      const existing = prev.find((t) => t.item.id === item.id);
      if (existing) {
        return prev.map((t) => (t.item.id === item.id ? { ...t, count: t.count + 1 } : t));
      }
      return [...prev, { item, count: 1 }];
    });
  };

  const removeFromTray = (itemId: string) => {
    setTray((prev) => {
      const existing = prev.find((t) => t.item.id === itemId);
      if (existing && existing.count > 1) {
        return prev.map((t) => (t.item.id === itemId ? { ...t, count: t.count - 1 } : t));
      }
      return prev.filter((t) => t.item.id !== itemId);
    });
  };

  const clearTray = () => setTray([]);

  const trayMetrics = useMemo(() => {
    const itemCount = tray.reduce((sum, t) => sum + t.count, 0);
    const totalCost = tray.reduce((sum, t) => sum + t.item.price * t.count, 0);
    // Loyalty stamps: buy any bakery items, gain stamps. 
    const bakeryItemCount = tray.reduce((sum, t) => t.item.category === "bakery" ? sum + t.count : sum, 0);
    return { itemCount, totalCost, bakeryItemCount };
  }, [tray]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left" id="menu-explorer-container">
      {/* Menu Filter and Explorer */}
      <div className="lg:col-span-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-[#1C1A17] font-serif italic tracking-tight flex items-center gap-2">
              <span>Artisan Food & Bakery Menu</span>
              <span className="bg-[#9B2A1E]/10 text-[#9B2A1E] text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold border border-[#9B2A1E]/20">
                Fresh Daily
              </span>
            </h3>
            <p className="text-xs text-[#575149] mt-1 font-light">
              Stone-ground heritage flour, natural wild culture, salt, water & passion.
            </p>
          </div>

          {/* Tray Badge for Mobile/Tablet */}
          {trayMetrics.itemCount > 0 && (
            <button
              onClick={() => setShowTray(true)}
              className="lg:hidden flex items-center gap-2 bg-[#9B2A1E] text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-md active:scale-95 transition-transform cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Simulated Tray ({trayMetrics.itemCount})</span>
              <span className="font-mono bg-[#831F14] px-1.5 py-0.5 rounded">
                £{trayMetrics.totalCost.toFixed(2)}
              </span>
            </button>
          )}
        </div>

        {/* Filters Panel */}
        <div className="bg-[#DFDBCE]/20 p-4 rounded-xl border border-[#DFDBCE] space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search sourdough, morning buns, toasties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF8F5] pl-9 pr-4 py-2 rounded-lg text-sm border border-[#DFDBCE] focus:outline-hidden focus:border-[#9B2A1E] focus:ring-1 focus:ring-[#9B2A1E] transition-colors"
                id="menu-search-input"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setDietaryFilter("all")}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  dietaryFilter === "all"
                    ? "bg-[#9B2A1E] text-white border-[#9B2A1E]"
                    : "bg-[#FAF8F5] text-[#575149] border-[#DFDBCE] hover:bg-[#DFDBCE]/30"
                }`}
              >
                All Diets
              </button>
              <button
                onClick={() => setDietaryFilter("vegan")}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  dietaryFilter === "vegan"
                    ? "bg-[#9B2A1E] text-white border-[#9B2A1E]"
                    : "bg-[#FAF8F5] text-[#575149] border-[#DFDBCE] hover:bg-[#DFDBCE]/30"
                }`}
              >
                Vegan
              </button>
              <button
                onClick={() => setDietaryFilter("vegetarian")}
                className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  dietaryFilter === "vegetarian"
                    ? "bg-[#9B2A1E]/85 text-white border-[#9B2A1E]"
                    : "bg-[#FAF8F5] text-[#575149] border-[#DFDBCE] hover:bg-[#DFDBCE]/30"
                }`}
              >
                Vegetarian
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex border-b border-[#DFDBCE] overflow-x-auto gap-2 scrollbar-none pb-1">
            {[
              { id: "all", label: "Full Menu" },
              { id: "bakery", label: "Bakery & Sweets" },
              { id: "breakfast_lunch", label: "Breakfast & Lunch" },
              { id: "evening_preview", label: "Evening Prep (In Dev)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-2 px-3 border-b-2 text-xs font-semibold transition-all mr-2 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? "border-[#9B2A1E] text-[#9B2A1E] font-bold"
                    : "border-transparent text-[#575149] hover:text-[#9B2A1E]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-[#DFDBCE]/20 rounded-xl border border-[#DFDBCE]">
            <p className="text-sm text-[#575149]">No menu items match your search filters.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setDietaryFilter("all");
                setActiveTab("all");
              }}
              className="mt-2 text-xs font-bold text-[#9B2A1E] hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredItems.map((item) => {
              const isEveningItem = item.category === "evening_preview";
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  key={item.id}
                  className="bg-[#FAF8F5] border border-[#DFDBCE]/80 rounded-xl p-4 hover:border-[#9B2A1E]/55 hover:shadow-xs transition-all flex flex-col justify-between group"
                >
                  <div className="text-left">
                    <div className="flex justify-between items-start gap-2 mb-1.5 text-left">
                      <h4 className="font-semibold text-[#1C1A17] group-hover:text-[#9B2A1E] text-sm transition-colors font-serif italic text-left">
                        {item.name}
                      </h4>
                      <span className="font-mono text-sm font-bold text-[#1C1A17] shrink-0">
                        £{item.price.toFixed(2)}
                      </span>
                    </div>
                    
                    <p className="text-xs text-[#575149] line-clamp-3 leading-relaxed mb-3 font-light text-left">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                            tag.includes("In Development")
                              ? "bg-[#9B2A1E]/10 text-[#9B2A1E] border border-[#9B2A1E]/20"
                              : tag.includes("Vegan")
                              ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              : "bg-[#E5E1D5] text-[#575149] border border-[#DFDBCE]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-[#DFDBCE]">
                      <span className="text-[10px] font-mono text-stone-400 capitalize font-medium">
                        {item.category.replace("_", " ")}
                      </span>
                      
                      {isEveningItem ? (
                        <span className="text-[10px] text-[#9B2A1E] font-semibold flex items-center gap-1">
                          <Sparkles className="w-3 h-3 animate-pulse" /> Previewing soon
                        </span>
                      ) : (
                        <button
                          onClick={() => addToTray(item)}
                          className="flex items-center gap-1 px-3 py-1 bg-[#9B2A1E]/10 text-[#9B2A1E] hover:bg-[#9B2A1E] hover:text-white transition-colors duration-200 rounded-lg text-xs font-semibold cursor-pointer border border-[#9B2A1E]/20"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to Tray</span>
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Simulated Tray Sidebar / Order Sandbox */}
      <div className={`lg:col-span-4 ${showTray ? "fixed inset-0 z-50 bg-[#1C1A17]/75 flex justify-end" : "hidden lg:block"}`}>
        <div className={`bg-[#FAF8F5] border-[#DFDBCE] p-6 flex flex-col justify-between h-full lg:sticky lg:top-8 max-w-sm w-full shadow-lg lg:shadow-none lg:rounded-xl lg:border ${showTray ? "animate-slide-in" : ""}`} id="simulated-tray-card">
          <div>
            <div className="flex justify-between items-center pb-4 border-b border-[#DFDBCE]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#9B2A1E]" />
                <h4 className="font-bold text-[#1C1A17] font-serif italic text-sm">Your Salford Tray</h4>
              </div>
              {showTray && (
                <button
                  onClick={() => setShowTray(false)}
                  className="text-stone-400 hover:text-[#9B2A1E] text-xs font-semibold cursor-pointer"
                >
                  Close Tray
                </button>
              )}
            </div>

            {tray.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#DFDBCE]/40 flex items-center justify-center mx-auto text-stone-400">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <h5 className="font-medium text-[#1C1A17] text-sm font-serif italic">Your tray is empty!</h5>
                <p className="text-xs text-[#575149] max-w-[220px] mx-auto font-light leading-relaxed">
                  Add artisan sourdough, morning buns, and stout toasties to simulate an order.
                </p>
              </div>
            ) : (
              <div className="overflow-y-auto max-h-[300px] lg:max-h-[380px] divide-y divide-[#DFDBCE] mt-4 pr-1">
                {tray.map(({ item, count }) => (
                  <div key={item.id} className="py-3 flex justify-between gap-2">
                    <div className="flex-1 text-left">
                      <h5 className="text-xs font-semibold text-[#1C1A17]">{item.name}</h5>
                      <span className="text-[10px] text-[#575149] font-mono">
                        £{item.price.toFixed(2)} each
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => removeFromTray(item.id)}
                        className="p-1 rounded-sm bg-[#DFDBCE]/60 hover:bg-[#DFDBCE] text-[#1C1A17] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-xs font-bold text-[#1C1A17] min-w-[12px] text-center">
                        {count}
                      </span>
                      <button
                        onClick={() => addToTray(item)}
                        className="p-1 rounded-sm bg-[#DFDBCE]/60 hover:bg-[#DFDBCE] text-[#1C1A17] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-4 pt-4 border-t border-[#DFDBCE] mt-4 text-left">
            {trayMetrics.itemCount > 0 && (
              <>
                <div className="bg-emerald-50 text-emerald-900 border border-emerald-200 rounded-xl p-3 text-[11px] text-[#1C1A17]">
                  <div className="flex items-center gap-2 font-bold text-emerald-800 mb-1">
                    <Heart className="w-3.5 h-3.5 fill-emerald-700 text-emerald-700" />
                    <span className="font-serif italic text-xs">Salford Sourdough Club Stamp Card</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-light">Bakery Stamps Earned:</span>
                    <strong className="font-mono font-bold text-xs">
                      {trayMetrics.bakeryItemCount} / 6
                    </strong>
                  </div>
                  <div className="w-full bg-emerald-100 h-1.5 rounded-full mt-1 overflow-hidden">
                    <div
                      className="bg-emerald-700 h-full transition-all duration-300"
                      style={{ width: `${Math.min((trayMetrics.bakeryItemCount / 6) * 100, 100)}%` }}
                    />
                  </div>
                  {trayMetrics.bakeryItemCount >= 6 ? (
                    <span className="text-[10px] font-semibold text-emerald-800 block mt-1.5">
                      🎉 Sourdough unlocked! Present this simulated ticket at checkout for a free country white loaf.
                    </span>
                  ) : (
                    <span className="text-[10px] text-emerald-700 block mt-1 font-light">
                      Purchase 6 bakery pieces to redeem a complimentary artisan sourdough on us.
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-xs text-[#575149]">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">£{trayMetrics.totalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Salford Student/Staff Discount (10%)</span>
                    <span className="font-mono text-emerald-800">-£{(trayMetrics.totalCost * 0.1).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-[#1C1A17] border-t border-[#DFDBCE] pt-2 text-sm">
                    <span>Simulated Total</span>
                    <span className="font-mono text-[#9B2A1E]">£{(trayMetrics.totalCost * 0.9).toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={clearTray}
                    className="p-2 border border-[#DFDBCE] hover:bg-[#DFDBCE]/50 rounded-lg text-stone-400 cursor-pointer"
                    title="Empty tray"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      alert("Excellent! This simulations logs your tray order in state. Simply present this at the firehouse bay counter to place your direct request.");
                    }}
                    className="flex-1 py-2 bg-[#9B2A1E] hover:bg-[#831F14] text-white rounded-lg text-xs font-semibold font-sans flex items-center justify-center gap-1 transition-colors cursor-pointer"
                  >
                    Generate Register QR Code
                  </button>
                </div>
                
                <span className="text-[9px] text-stone-400 block text-center mt-1">
                  *Compiling your tray on-device avoids platform commission.
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
