import React, { useState } from "react";
import { MapPin, Compass, Train, Bike, ExternalLink } from "lucide-react";

export default function HoursAndLocation() {
  const [routeType, setRouteType] = useState<"train" | "bike" | "walk">("train");

  const getRouteExplanation = () => {
    switch (routeType) {
      case "train":
        return {
          title: "From Salford Crescent Station",
          steps: [
            "Exit Salford Crescent Station and turn right onto the main University campus walk path.",
            "Walk past the University of Salford Clifford Whitworth Library - about 300 meters.",
            "You will see the red-brick iconic tower of the The Old Fire Station straight ahead on your left.",
            "Total travel time: 4 minutes walking."
          ],
          note: "Very convenient! Trains arrive regularly from Manchester Piccadilly, Victoria, and Oxford Road."
        };
      case "bike":
        return {
          title: "Via River Irwell Canal Cycle Route",
          steps: [
            "Join the scenic Irwell Canal Cycleway from Manchester City Centre or MediaCityUK.",
            "Exit the canal ramp near Peel Park / University of Salford campus.",
            "Ride past the Salford Museum and Art Gallery, following the red brick road toward Crescent.",
            "Park your bike at one of our 18 secure on-site bike racks right in front of the café patio."
          ],
          note: "Sustainable and beautifully natural. Plus we offer 10% off for cyclists who ride over!"
        };
      case "walk":
        return {
          title: "From Central Manchester (Spinningfields)",
          steps: [
            "Walk west along Chapel Street (A6) out of Spinningfields crossing the Irwell border.",
            "Continue straight down Chapel Street, passing historic Salford Cathedral.",
            "As the road merges into the University of Salford campus, look for our outdoor wood patio and large open red fire engine garage gates.",
            "Total travel time: 20 minutes walking."
          ],
          note: "A pleasant historic stroll exploring industrial architectural gems."
        };
    }
  };

  const activeRoute = getRouteExplanation();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left" id="hours-and-location">
      {/* Structural Hours Widget */}
      <div className="lg:col-span-5 space-y-6">
        <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold text-left">
          The Weekly Schedule
        </h4>

        <div className="bg-[#FAF8F5] border border-[#DFDBCE] rounded-xl divide-y divide-[#DFDBCE] overflow-hidden shadow-2xs">
          {[
            { day: "Tuesday", hours: "8:00 AM - 4:00 PM", notes: "Sourdough batches live instantly. Fresh pastries." },
            { day: "Wednesday", hours: "8:00 AM - 4:00 PM", notes: "Acoustic lunch workspace vibe. Roaster specials." },
            { day: "Thursday", hours: "8:00 AM - 8:00 PM", notes: "Evening food previews. Lark Hill beer pouring late!" },
            { day: "Friday", hours: "8:00 AM - 9:00 PM", notes: "Brewery Night. Weekend sourdough starter sales." },
            { day: "Saturday", hours: "9:00 AM - 4:00 PM", notes: "Saturday Brunch Club. Dog gatherings welcome." },
            { day: "Sunday", hours: "Closed", notes: "Resting the sourdough ovens & yeast starters.", isClosed: true },
            { day: "Monday", hours: "Closed", notes: "Flour milling and grain stock maintenance.", isClosed: true },
          ].map((item) => (
            <div
              key={item.day}
              className={`p-4 flex justify-between gap-4 items-center text-left ${
                item.isClosed ? "bg-[#E5E1D5]/20" : "bg-[#FAF8F5]"
              }`}
            >
              <div>
                <span className={`text-xs font-bold font-serif italic ${item.isClosed ? "text-stone-400" : "text-[#1C1A17]"}`}>
                  {item.day}
                </span>
                <p className="text-[10.5px] text-[#575149] mt-0.5 font-light">{item.notes}</p>
              </div>

              <div className="text-right">
                <span className={`text-xs font-mono font-bold ${item.isClosed ? "text-stone-400" : "text-[#9B2A1E]"}`}>
                  {item.hours}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Location & Directions Widget */}
      <div className="lg:col-span-7 space-y-6">
        <h4 className="text-xs font-mono uppercase tracking-wider text-stone-400 font-bold text-left">
          Where to Find Us & Directions
        </h4>

        <div className="bg-[#E5E1D5]/10 border border-[#DFDBCE] p-6 rounded-xl space-y-6">
          <div className="flex gap-4 items-start pb-4 border-b border-[#DFDBCE] text-left">
            <div className="w-10 h-10 rounded-lg bg-[#9B2A1E]/10 text-[#9B2A1E] flex items-center justify-center shrink-0 border border-[#9B2A1E]/15">
              <MapPin className="w-5 h-5 fill-[#9B2A1E]/20" />
            </div>

            <div className="space-y-1">
              <h5 className="text-xs font-bold text-[#1C1A17] font-serif italic">The Old Fire Station</h5>
              <p className="text-xs text-[#575149] font-light leading-relaxed">
                A6 Crescent, University of Salford Campus, Salford, M5 4NL
              </p>
              <a
                href="https://maps.google.com/?q=The+Old+Fire+Station+Salford+University+Campus"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[10.5px] text-[#9B2A1E] hover:underline font-semibold cursor-pointer"
                referrerPolicy="no-referrer"
              >
                Open in Google Maps <ExternalLink className="w-3" />
              </a>
            </div>
          </div>

          {/* Interactive Routing selector */}
          <div className="space-y-4">
            <span className="text-[10.5px] font-mono uppercase tracking-widest text-[#1C1A17] block font-bold text-left">
              Directions Guide
            </span>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setRouteType("train")}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  routeType === "train"
                    ? "bg-[#9B2A1E] text-white border-[#9B2A1E] shadow-2xs"
                    : "bg-[#FAF8F5] text-[#575149] border-[#DFDBCE] hover:bg-[#E5E1D5]/30"
                }`}
              >
                <Train className="w-3.5 h-3.5" />
                <span>Train / Rail</span>
              </button>

              <button
                onClick={() => setRouteType("bike")}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  routeType === "bike"
                    ? "bg-[#9B2A1E] text-white border-[#9B2A1E] shadow-2xs"
                    : "bg-[#FAF8F5] text-[#575149] border-[#DFDBCE] hover:bg-[#E5E1D5]/30"
                }`}
              >
                <Bike className="w-3.5 h-3.5" />
                <span>Cycling</span>
              </button>

              <button
                onClick={() => setRouteType("walk")}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  routeType === "walk"
                    ? "bg-[#9B2A1E] text-white border-[#9B2A1E] shadow-2xs"
                    : "bg-[#FAF8F5] text-[#575149] border-[#DFDBCE] hover:bg-[#E5E1D5]/30"
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Walking</span>
              </button>
            </div>

            {/* Display Active Steps */}
            <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#DFDBCE] space-y-3">
              <h6 className="text-xs font-bold text-[#1C1A17] flex items-center gap-2 font-serif italic text-left">
                <Compass className="w-4 h-4 text-[#9B2A1E]" />
                <span>{activeRoute.title}</span>
              </h6>

              <ol className="list-decimal list-inside space-y-2 text-xs text-[#575149] text-left">
                {activeRoute.steps.map((step, idx) => (
                  <li key={idx} className="leading-relaxed pl-1 font-light">
                    <span className="text-[#1C1A17]">{step}</span>
                  </li>
                ))}
              </ol>

              <div className="pt-3 border-t border-[#DFDBCE] text-[10.5px] text-stone-400 font-mono italic text-left">
                Note: {activeRoute.note}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
