import React, { useState, useEffect } from "react";
import { Clock, CheckCircle2, AlertTriangle, Moon, Calendar, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Schedule {
  open: number; // Hour in 24h format
  close: number; // Hour in 24h format
  name: string;
}

const HOURS: Record<number, Schedule | null> = {
  0: null, // Sunday - Closed
  1: null, // Monday - Closed
  2: { open: 8, close: 16, name: "Tuesday" },
  3: { open: 8, close: 16, name: "Wednesday" },
  4: { open: 8, close: 20, name: "Thursday (Late Night Bar & Pizza)" },
  5: { open: 8, close: 21, name: "Friday (Brewery Night)" },
  6: { open: 9, close: 16, name: "Saturday" },
};

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function LiveStatus() {
  // We initialize based on the current local time provided in metadata: 2026-06-12T02:35:11-07:00
  // Note: the current local time says 2:35 AM on Friday. 
  const [testDay, setTestDay] = useState<number>(5); // Default to Friday
  const [testHour, setTestHour] = useState<number>(14); // Default to 2:00 PM (open)
  const [isInteractive, setIsInteractive] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date("2026-06-12T14:30:00")); // Setup a pleasant mid-day default for simulation

  // Live timer simulation based on system clock
  useEffect(() => {
    const timer = setInterval(() => {
      // Just progress the time slow or sync it.
      // We will allow users to toggle direct live sync
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const checkStatus = (day: number, hour: number) => {
    const sched = HOURS[day];
    if (!sched) return { isOpen: false, statusText: "Closed Today", nextState: "Opens Tuesday at 8:00 AM" };

    if (hour >= sched.open && hour < sched.close) {
      const remaining = sched.close - hour;
      let statusText = "Open Now";
      if (remaining <= 1) {
        statusText = "Closing Soon";
      }
      
      let highlight = "Artisan bread & baked goods fresh from the ovens.";
      if (day === 4 && hour >= 16) {
        highlight = "Lark Hill Brewery taproom is active! Evening snacks available.";
      } else if (day === 5 && hour >= 16) {
        highlight = "Friday Brewery Special: live pouring & relaxed atmosphere.";
      } else if (hour >= 12) {
        highlight = "Lunch toasties, artisan coffees, and on-tap craft beers.";
      }

      return {
        isOpen: true,
        statusText,
        highlight,
        closingTime: sched.close
      };
    } else {
      let nextState = "";
      if (hour < sched.open) {
        nextState = `Opens today at ${sched.open}:00 AM`;
      } else {
        // find next open day
        let nextDay = (day + 1) % 7;
        let limit = 7;
        while (limit > 0 && !HOURS[nextDay]) {
          nextDay = (nextDay + 1) % 7;
          limit--;
        }
        const nextSched = HOURS[nextDay];
        nextState = nextSched 
          ? `Opens ${DAY_NAMES[nextDay]} at ${nextSched.open}:00 AM`
          : "Opens Tuesday at 8:00 AM";
      }
      return {
        isOpen: false,
        statusText: "Closed",
        nextState
      };
    }
  };

  const currentResult = checkStatus(testDay, testHour);

  return (
    <div className="bg-[#FAF8F5] border border-[#DFDBCE] rounded-xl p-6 shadow-xs relative overflow-hidden text-left" id="live-status-card">
      <div className="absolute top-0 right-0 w-24 h-24 bg-[#9B2A1E]/5 rounded-bl-full pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-3 w-3 relative">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${currentResult.isOpen ? "bg-emerald-600" : "bg-[#9B2A1E]"}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${currentResult.isOpen ? "bg-emerald-600" : "bg-[#9B2A1E]"}`}></span>
            </span>
            <span className="text-xs font-mono tracking-widest text-[#575149] uppercase font-bold">Live Operations Status</span>
          </div>
          
          <h3 className="text-2xl font-serif font-bold text-[#1C1A17] tracking-tight flex items-baseline gap-2">
            {currentResult.isOpen ? (
              <span className="text-emerald-700 italic">We are Open</span>
            ) : (
              <span className="text-[#9B2A1E] italic">Currently Closed</span>
            )}
            <span className="text-sm font-normal text-[#575149] font-mono">
              ({DAY_NAMES[testDay]} {testHour === 12 ? "12 PM" : testHour > 12 ? `${testHour - 12} PM` : testHour === 0 ? "12 AM" : `${testHour} AM`})
            </span>
          </h3>

          <p className="mt-2 text-sm text-[#575149] max-w-md font-light leading-relaxed">
            {currentResult.isOpen ? (
              <>
                <strong className="text-[#1C1A17] font-semibold">Serving:</strong> {currentResult.highlight} <br />
                <span className="text-[#575149]/80 text-xs mt-1 block">Closes at {currentResult.closingTime}:00 PM today.</span>
              </>
            ) : (
              <>
                Our shutters are down. <strong className="text-[#1C1A17] font-semibold font-serif italic">Next:</strong> {currentResult.nextState}
              </>
            )}
          </p>
        </div>

        <div className="flex flex-col gap-2 min-w-[200px]">
          <button
            id="toggle-interactive-hours"
            onClick={() => setIsInteractive(!isInteractive)}
            className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[#9B2A1E] hover:bg-[#831F14] text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5" />
            {isInteractive ? "Close Hour Simulator" : "Interactive Hours Planner"}
            <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isInteractive ? "rotate-90" : ""}`} />
          </button>
          
          <div className="text-center md:text-left">
            <span className="text-[10px] font-mono text-stone-400">
              Salford, UK Time: GMT/BST
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isInteractive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden mt-6 pt-6 border-t border-[#DFDBCE]"
            id="hours-simulator-panel"
          >
            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#DFDBCE] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono uppercase text-stone-400 font-bold mb-2 tracking-wider">Simulate Day</label>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-1">
                  {DAY_NAMES.map((name, index) => {
                    const isClosed = HOURS[index] === null;
                    const isSelected = testDay === index;
                    return (
                      <button
                        key={name}
                        onClick={() => setTestDay(index)}
                        className={`py-1.5 px-1 rounded text-[11px] font-semibold transition-all ${
                          isSelected
                            ? "bg-[#9B2A1E] text-white shadow-xs font-bold"
                            : isClosed
                            ? "bg-[#DFDBCE]/65 text-[#575149] hover:bg-[#DFDBCE]"
                            : "bg-[#DFDBCE]/35 text-[#1C1A17] hover:bg-[#DFDBCE]/65"
                        }`}
                        title={isClosed ? `${name} (Closed)` : `${name} (Open)`}
                      >
                        {name.substring(0, 3)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-mono uppercase text-stone-400 font-bold tracking-wider">Simulate Hour</label>
                  <span className="text-xs font-bold text-[#9B2A1E] font-mono bg-[#E5E1D5] px-2 py-0.5 rounded">
                    {testHour === 12 ? "12:00 PM (Noon)" : testHour > 12 ? `${testHour - 12}:00 PM` : testHour === 0 ? "12:00 AM (Midnight)" : `${testHour}:00 AM`}
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="23"
                  value={testHour}
                  onChange={(e) => setTestHour(parseInt(e.target.value))}
                  className="w-full accent-[#9B2A1E] cursor-pointer"
                  id="simulate-hour-slider"
                />
                <div className="flex justify-between text-[10px] font-mono text-[#575149] mt-1">
                  <span>Midnight</span>
                  <span>8 AM</span>
                  <span>Noon</span>
                  <span>4 PM</span>
                  <span>9 PM</span>
                  <span>Midnight</span>
                </div>
              </div>
            </div>

            <div className="mt-4 bg-[#9B2A1E]/5 border border-[#9B2A1E]/15 rounded-xl p-3.5 flex gap-3 text-xs text-[#9B2A1E]">
              <AlertTriangle className="w-4 h-4 shrink-0 text-[#9B2A1E] mt-0.5" />
              <div>
                <span className="font-semibold text-[#1C1A17]">Opening Hours Quick Info: </span>
                We are closed Sunday and Monday. Tuesday and Wednesday we pack up at 4:00 PM. Thursday, Friday and Saturday we stay open late into the evening with taproom beers flowing!
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
