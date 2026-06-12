import React, { useState, useEffect, useMemo } from "react";
import { 
  Flame, 
  MapPin, 
  Sparkles, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  Clock, 
  Compass, 
  Volume2, 
  Phone, 
  Globe, 
  Award,
  ChevronRight,
  Ticket,
  Calendar,
  Layers,
  Heart,
  Dog,
  ShieldCheck,
  UtensilsCrossed
} from "lucide-react";
import LiveStatus from "./components/LiveStatus";
import InteractiveMenu from "./components/InteractiveMenu";
import BrewerySection from "./components/BrewerySection";
import SustainabilityCard from "./components/SustainabilityCard";
import CommunityDogBoard from "./components/CommunityDogBoard";
import HoursAndLocation from "./components/HoursAndLocation";

export default function App() {
  const [activeTab, setActiveTab] = useState<"menu" | "brewery" | "sustainability" | "dogs" | "hours">("menu");
  
  // Menu Category slider state
  const [menuSlideIndex, setMenuSlideIndex] = useState(0);

  // Simulated Inquiry Desk
  const [inquiries, setInquiries] = useState<{ id: string; name: string; email: string; msg: string; date: string }[]>([]);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // Booking events state
  const [selectedEventToBook, setSelectedEventToBook] = useState<string | null>(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingGuests, setBookingGuests] = useState("2");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookedEvents, setBookedEvents] = useState<string[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("firestation_inquiries");
    if (saved) {
      try {
        setInquiries(JSON.parse(saved));
      } catch (e) {}
    }
    const savedBookings = localStorage.getItem("firestation_event_bookings");
    if (savedBookings) {
      try {
        setBookedEvents(JSON.parse(savedBookings));
      } catch (e) {}
    }
  }, []);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryMsg) return;

    const newInquiry = {
      id: `inq-${Date.now()}`,
      name: inquiryName,
      email: inquiryEmail,
      msg: inquiryMsg,
      date: new Date().toLocaleDateString()
    };

    const updated = [...inquiries, newInquiry];
    setInquiries(updated);
    localStorage.setItem("firestation_inquiries", JSON.stringify(updated));

    setInquiryName("");
    setInquiryEmail("");
    setInquiryMsg("");
    setInquirySuccess(true);
    setTimeout(() => setInquirySuccess(false), 3000);
  };

  const handleEventBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail || !selectedEventToBook) return;

    const updatedBookings = [...bookedEvents, selectedEventToBook];
    setBookedEvents(updatedBookings);
    localStorage.setItem("firestation_event_bookings", JSON.stringify(updatedBookings));

    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedEventToBook(null);
      setBookingName("");
      setBookingEmail("");
    }, 2000);
  };

  // Menu items list for the "Our Menu" horizontal sliding display
  const menuSlides = [
    {
      id: "slide-1",
      name: "Classic Country White Sourdough",
      category: "bakery",
      price: "£4.20",
      image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=600",
      desc: "36-hour slow fermented country sourdough with a thick blistered crust."
    },
    {
      id: "slide-2",
      name: "Cardamom & Cinnamon Roll",
      category: "pastry",
      price: "£3.50",
      image: "https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=600",
      desc: "Laminated hand-rolled brioche layered with aromatic cardamom, brown sugar."
    },
    {
      id: "slide-3",
      name: "Lark Hill Porter Toastie",
      category: "lunch",
      price: "£7.90",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=600",
      desc: "Decadent triple-cheese blend melted on porter bread with beer onions."
    },
    {
      id: "slide-4",
      name: "Station Stout Craft Beer",
      category: "brewery",
      price: "£5.20",
      image: "https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?auto=format&fit=crop&q=80&w=600",
      desc: "Velvety espresso oatmeal stout brewed using sourdough breadcrumbs."
    },
    {
      id: "slide-5",
      name: "Station No. 5 Pale Ale",
      category: "brewery",
      price: "£4.80",
      image: "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&q=80&w=600",
      desc: "Crisp and floral golden session ale dry-hopped on-site with Citra."
    }
  ];

  const nextMenuSlide = () => {
    setMenuSlideIndex((prev) => (prev + 1) % (menuSlides.length - 2));
  };

  const prevMenuSlide = () => {
    setMenuSlideIndex((prev) => (prev - 1 + (menuSlides.length - 2)) % (menuSlides.length - 2));
  };

  const events = [
    {
      date: "15 FEB",
      title: "Wine & Sourdough Dinner",
      time: "7:00 PM - 9:00 PM",
      price: "£50",
      description: "Indulge in an evening of elegance as we showcase curated organic wine pairings and slow-fermented bakery artisan dough flights."
    },
    {
      date: "16 FEB",
      title: "Artisan Sourdough Workshop",
      time: "6:00 PM - 8:30 PM",
      price: "£65",
      description: "Learn the secrets of wild yeast cultivation and gain structural dough shaping confidence in our wood-fired brick oven deck."
    },
    {
      date: "20 FEB",
      title: "Brewery Craft Taproom Tour",
      time: "8:00 PM - 10:00 PM",
      price: "£25",
      description: "A comprehensive tour of our courtyard boiling tanks, with sample pours of Station Stout paired with hot brisket sliders."
    }
  ];

  return (
    <div className="min-h-screen bg-[#F5F2EC] text-[#1C1A17] font-sans selection:bg-[#E5E1D5] scroll-smooth py-6 px-4 md:px-8" id="old-fire-station-app">
      
      {/* Upper Browser / Navigation Frame like the Dribbble showcase */}
      <div className="max-w-7xl mx-auto bg-[#FCFAF6] border border-[#DFDBCE] shadow-xl rounded-2xl overflow-hidden mb-12">
        
        {/* Editorial Top Status Border */}
        <div className="bg-[#DFDBCE]/40 px-6 py-3 flex flex-col md:flex-row justify-between items-center text-xs tracking-wider text-[#575149] border-b border-[#DFDBCE] font-mono font-medium gap-3">
          <div className="flex flex-wrap items-center gap-4 text-center md:text-left">
            <span className="flex items-center gap-1.5 font-bold">
              <MapPin className="w-3.5 h-3.5 text-[#9B2A1E]" />
              A6 Crescent, University of Salford Campus, M5 4NL
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline-flex items-center gap-1">
              <Flame className="w-3 h-3 text-[#9B2A1E]" />
              EST. 1903 Engine Station Hub
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="bg-[#9B2A1E]/10 text-[#9B2A1E] px-2 py-0.5 rounded-full text-[10px] font-bold">
              🐕 100% DOG FRIENDLY
            </span>
          </div>
        </div>

        {/* Outer Split Layout - Left side Side A, Right side Side B */}
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#DFDBCE]">
          
          {/* ===================== SIDE A: BRAND CHRONICLES ===================== */}
          <div className="p-6 md:p-10 space-y-10 flex flex-col justify-start">
            
            {/* Elegant Header Block mimicking Coral Cove style */}
            <div className="space-y-4 text-left">
              <div className="inline-flex items-center gap-1.5 text-[#9B2A1E] text-xs font-mono uppercase tracking-widest font-extrabold pb-1">
                <Flame className="w-4 h-4 fill-[#9B2A1E]/20" /> Restored Victoria Landmark No. 5
              </div>
              
              <h1 className="text-5xl sm:text-7xl font-serif italic text-[#1C1A17] tracking-tight leading-[0.95] font-semibold">
                The Old Fire <span className="font-sans font-light not-italic tracking-normal text-[#9B2A1E]">Station</span>
              </h1>
              
              <div className="h-[2px] w-20 bg-[#9B2A1E] mt-4 mb-2" />
              
              <p className="text-[#575149] text-base leading-relaxed font-light max-w-xl">
                The Old Fire Station — Salford's bold culinary solution workspace. Freshly proofed artisanal sourdough loaves, hand-rolled pastries, and home-fermented organic beverages, netting outstanding bold flavors one batch at a time!
              </p>
            </div>

            {/* Giant High-fidelity Oyster-style Hero Graphic */}
            <div className="relative aspect-[4/3] w-full bg-[#E5E1D5] overflow-hidden rounded-lg group border border-[#DFDBCE]">
              <img 
                src="https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&q=80&w=1200" 
                alt="Coral Cove style fine oyster and wine setup" 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1A17]/70 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 text-left text-white space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-stone-300">HISTORIC VICTORIAN CONVERSION</span>
                <h3 className="text-2xl font-serif italic font-medium leading-tight">Serving Salford's Sourdough & Craft Stout</h3>
              </div>
            </div>

            {/* About Narrative Block styled in dual columns */}
            <div className="text-left space-y-6">
              <h3 className="text-3xl sm:text-4xl font-serif italic text-[#1C1A17] font-medium leading-none">
                About our firehouse
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-[13.5px] leading-relaxed text-[#575149] font-light text-justify">
                <p className="indent-4">
                  The baking ovens and nano-breweries at our beautifully restored Accrington brick station are where tradition meets independent innovation. Our craft bakers incorporate hours of slow cold-fermentation with traditional stone-milled flour to formulate crusty loaves and light pastries daily.
                </p>
                <p>
                  To secure outstanding circularity, we source directly from coffee roasters situated right along our Salford canal paths. All our brewing spent ingredients are recycled to enrich community garden soils, avoiding waste. Come experience premium recipes, local beers, and dog-friendly warmth under the high arches.
                </p>
              </div>

              {/* Red-accented dining lounge photo to mirror Coral Cove visual exactly */}
              <div className="aspect-[16/10] w-full rounded-lg overflow-hidden border border-[#DFDBCE]">
                <img 
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" 
                  alt="Elegant red-accented dining room" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Live Operational Clock Widget attached to Side A bottom */}
            <div className="pt-6 border-t border-[#DFDBCE]/80">
              <LiveStatus />
            </div>

          </div>

          {/* ===================== SIDE B: THE ENGINE LAB (INTERACTIVE) ===================== */}
          <div className="p-6 md:p-10 space-y-12 bg-[#FCFAF6] flex flex-col justify-between">
            
            <div className="space-y-12">
              
              {/* Dynamic Menu Carousel Slide mimics "Our Menu" carousel from screenshot */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl sm:text-4xl font-serif italic text-[#1C1A17] font-semibold text-left">
                    Our menu
                  </h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={prevMenuSlide}
                      className="w-9 h-9 rounded-full border border-[#DFDBCE] hover:border-[#9B2A1E] flex items-center justify-center text-[#1C1A17] transition-all duration-200 hover:bg-[#9B2A1E] hover:text-white cursor-pointer hover:shadow-sm"
                      aria-label="Previous dishes"
                    >
                      ←
                    </button>
                    <button 
                      onClick={nextMenuSlide}
                      className="w-9 h-9 rounded-full border border-[#DFDBCE] hover:border-[#9B2A1E] flex items-center justify-center text-[#1C1A17] transition-all duration-200 hover:bg-[#9B2A1E] hover:text-white cursor-pointer hover:shadow-sm"
                      aria-label="Next dishes"
                    >
                      →
                    </button>
                  </div>
                </div>

                {/* Sliding cards list */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 overflow-hidden relative pb-1">
                  {menuSlides.slice(menuSlideIndex, menuSlideIndex + 3).map((item) => (
                    <div 
                      key={item.id} 
                      className="group flex flex-col text-left space-y-2 border border-[#DFDBCE]/60 rounded-lg p-2.5 bg-[#FAF8F5]/50 hover:bg-[#FAF8F5] transition duration-300"
                    >
                      <div className="aspect-square w-full rounded-md overflow-hidden bg-[#E5E1D5] border border-[#DFDBCE]/40 relative">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute top-2 right-2 bg-white/95 backdrop-blur-xs text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded text-[#9B2A1E] border border-[#DFDBCE]/30">
                          {item.price}
                        </span>
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-xs font-serif font-bold italic text-[#1C1A17] line-clamp-1 group-hover:text-[#9B2A1E] transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex justify-between items-center">
                          <span className="text-[9.5px] font-mono uppercase tracking-wider text-[#9B2A1E] font-bold">
                            {item.category}
                          </span>
                          <span className="text-[9px] text-[#575149] font-light">Freshly Baked</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Old Fire Station Events block with table seating image on left */}
              <div className="space-y-6 pt-6 border-t border-[#DFDBCE]">
                <div className="text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9B2A1E] font-extrabold">Active Campus Agenda</span>
                  <h3 className="text-3xl font-serif italic font-semibold text-[#1C1A17] mt-0.5">The Old Fire Station Events</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-[#FAF8F5] border border-[#DFDBCE]/80 rounded-xl p-5 shadow-xs">
                  {/* Table glass setup image on the left side exactly like the screenshot layout */}
                  <div className="md:col-span-5 h-full min-h-[160px] md:min-h-[290px] rounded-lg overflow-hidden border border-[#DFDBCE]">
                    <img 
                      src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600" 
                      alt="Wine glasses table setting setup" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Dates list and simulated reservation on the right of events box */}
                  <div className="md:col-span-7 flex flex-col justify-between text-left space-y-4">
                    <div className="space-y-3 divide-y divide-[#DFDBCE]/50">
                      {events.map((ev, idx) => (
                        <div key={ev.title} className={`text-left pt-2.5 ${idx === 0 ? "pt-0" : ""}`}>
                          <div className="flex justify-between items-baseline gap-2">
                            <span className="text-[10.5px] font-mono text-[#9B2A1E] font-extrabold whitespace-nowrap">
                              {ev.date}
                            </span>
                            <span className="text-xs font-serif italic text-[#1C1A17] font-semibold flex-1">
                              / {ev.title}
                            </span>
                            <span className="text-[11px] font-mono font-bold text-[#575149]">
                              {ev.price}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-[#575149] leading-relaxed mt-1 font-light line-clamp-2">
                            {ev.description}
                          </p>

                          <div className="flex justify-between items-center mt-1 text-[9px] font-mono text-stone-400">
                            <span>Time: {ev.time}</span>
                            {bookedEvents.includes(ev.title) ? (
                              <span className="text-emerald-700 font-bold">✓ Booking Confirmed</span>
                            ) : (
                              <button 
                                onClick={() => setSelectedEventToBook(ev.title)}
                                className="text-[#9B2A1E] font-bold hover:underline cursor-pointer"
                              >
                                Book Now
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => setSelectedEventToBook(events[0].title)}
                      className="w-full py-2.5 border border-[#DFDBCE] hover:border-[#9B2A1E] font-serif italic text-xs font-semibold text-[#1C1A17] rounded-lg transition-all text-center hover:bg-[#9B2A1E]/5 cursor-pointer"
                    >
                      Book Event Reservation Slot
                    </button>
                  </div>
                </div>
              </div>

              {/* Event Booking Sim Modal Overlay */}
              {selectedEventToBook && (
                <div className="fixed inset-0 z-50 bg-[#1C1A17]/65 backdrop-blur-xs flex items-center justify-center p-4">
                  <div className="bg-[#FCFAF6] border border-[#DFDBCE] p-6 rounded-xl max-w-sm w-full text-left space-y-4 shadow-2xl">
                    <div className="flex justify-between items-center border-b border-[#DFDBCE] pb-2">
                      <h4 className="font-serif italic text-lg text-[#1C1A17] font-bold">Event Reservation</h4>
                      <button 
                        onClick={() => setSelectedEventToBook(null)}
                        className="text-xs font-bold text-stone-400 hover:text-[#9B2A1E] cursor-pointer"
                      >
                        ✕ Close
                      </button>
                    </div>

                    <p className="text-[11.5px] text-[#575149] font-light">
                      Reservations for <strong className="text-[#9B2A1E]">{selectedEventToBook}</strong>. Fill in the form to register your seats in session state.
                    </p>

                    {bookingSuccess ? (
                      <div className="bg-emerald-50 text-emerald-800 text-center py-4 rounded-lg space-y-1.5 border border-emerald-200">
                        <CheckCircle className="w-6 h-6 mx-auto text-emerald-700" />
                        <h5 className="font-bold text-xs">Simulated Seat Secured!</h5>
                        <p className="text-[10px]">Your confirmation has been saved to your browser cache.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleEventBooking} className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase text-[#9B2A1E] font-bold block">Attendee Name</label>
                          <input 
                            type="text" 
                            required
                            value={bookingName}
                            onChange={(e) => setBookingName(e.target.value)}
                            placeholder="Rachel Green"
                            className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase text-[#9B2A1E] font-bold block">Email Address</label>
                          <input 
                            type="email" 
                            required
                            value={bookingEmail}
                            onChange={(e) => setBookingEmail(e.target.value)}
                            placeholder="rachel@salford.ac.uk"
                            className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono uppercase text-[#9B2A1E] font-bold block">Number of Guests</label>
                          <select 
                            value={bookingGuests}
                            onChange={(e) => setBookingGuests(e.target.value)}
                            className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1"
                          >
                            <option value="1">1 Person</option>
                            <option value="2">2 People</option>
                            <option value="3">3 People</option>
                            <option value="4">4 People</option>
                          </select>
                        </div>

                        <button 
                          type="submit"
                          className="w-full bg-[#9B2A1E] hover:bg-[#831F14] text-white py-2 text-xs font-serif italic text-center rounded-lg transition cursor-pointer"
                        >
                          Secured Reservation Slot
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              )}

              {/* Interactive Workspace Studio Deck: contains the full modular components */}
              <div className="space-y-6 pt-6 border-t border-[#DFDBCE]">
                <div className="text-left space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#9B2A1E] font-extrabold">Interactive Live Panels</span>
                  <h3 className="text-2xl font-serif italic font-semibold text-[#1C1A17]">Explore the Station</h3>
                  <p className="text-xs text-[#575149] font-light">
                    Switch between the live interactive applets to design custom orders, inspect green carbon savings, review dog lists, or calculate commute travel.
                  </p>
                </div>

                {/* Styled Editorial Tabs selector */}
                <div className="flex flex-wrap gap-2 justify-center py-2 border-y border-[#DFDBCE]/60">
                  {[
                    { id: "menu", label: "Artisan Menu", icon: <UtensilsCrossed className="w-3.5 h-3.5" /> },
                    { id: "brewery", label: "Lark Brewery", icon: <Award className="w-3.5 h-3.5" /> },
                    { id: "sustainability", label: "Eco Impact", icon: <Layers className="w-3.5 h-3.5" /> },
                    { id: "dogs", label: "Companion Dogs", icon: <Dog className="w-3.5 h-3.5" /> },
                    { id: "hours", label: "Schedule Map", icon: <Compass className="w-3.5 h-3.5" /> },
                  ].map((tab) => {
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex-1 min-w-[120px] px-3 py-2.5 rounded-lg border text-xs font-serif italic font-bold tracking-tight text-center flex items-center justify-center gap-1.5 transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? "bg-[#9B2A1E] border-[#9B2A1E] text-white shadow-xs"
                            : "bg-[#FAF8F5] border-[#DFDBCE] hover:border-[#9B2A1E] text-[#575149] hover:text-[#9B2A1E]"
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Applet Display Panel */}
                <div className="bg-[#FAF8F5] p-5 rounded-xl border border-[#DFDBCE]/80 shadow-2xs min-h-[360px] relative transition-all duration-300">
                  {activeTab === "menu" && <InteractiveMenu />}
                  {activeTab === "brewery" && <BrewerySection />}
                  {activeTab === "sustainability" && <SustainabilityCard />}
                  {activeTab === "dogs" && <CommunityDogBoard />}
                  {activeTab === "hours" && <HoursAndLocation />}
                </div>

              </div>
              
              {/* Neighborhood Custom Inquiry Form */}
              <div className="space-y-4 pt-6 border-t border-[#DFDBCE] text-left">
                <h4 className="text-base font-bold text-[#1C1A17] font-serif italic flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#9B2A1E]" />
                  <span>University & Community Booking Inquiry</span>
                </h4>
                
                <p className="text-xs text-[#575149] leading-relaxed font-light">
                  Plan a student society lunch, baking masterclass, or secure local custom wholesale sourdough delivery. Send your query below:
                </p>

                {inquirySuccess ? (
                  <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl p-4 text-center space-y-1.5">
                    <CheckCircle className="w-6 h-6 text-emerald-700 mx-auto" />
                    <h4 className="text-xs font-semibold text-stone-800">Inquiry Logged Securely</h4>
                    <p className="text-[11px] text-[#575149]">
                      Our station front-of-house will simulatedly contact you soon!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9.5px] font-mono text-stone-400 uppercase font-bold tracking-wider block">Your Name</label>
                        <input
                          type="text"
                          required
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Rachel Green"
                          className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9.5px] font-mono text-stone-400 uppercase font-bold tracking-wider block">Email address</label>
                        <input
                          type="email"
                          required
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="rachel@salford.ac.uk"
                          className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[9.5px] font-mono text-stone-400 uppercase font-bold tracking-wider block font-bold">Your Inquiry / Request</label>
                      <textarea
                        required
                        rows={3}
                        value={inquiryMsg}
                        onChange={(e) => setInquiryMsg(e.target.value)}
                        placeholder="We'd love to organize a Salford Baking Club masterclass next Thursday for 12 students..."
                        className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E] resize-none"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="flex items-center gap-1.5 px-4 py-2 bg-[#9B2A1E] hover:bg-[#831F14] text-white rounded-lg text-xs font-serif italic font-bold transition-all cursor-pointer hover:shadow-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Proposal</span>
                      </button>
                    </div>
                  </form>
                )}

                {/* Registered Proposals feed */}
                {inquiries.length > 0 && (
                  <div className="pt-4 border-t border-[#DFDBCE]/55 space-y-2">
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block font-bold">
                      Pending Submissions ({inquiries.length})
                    </span>
                    <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="bg-[#FAF8F5] p-3 rounded-lg border border-[#DFDBCE]/80 text-[11px] space-y-1 hover:border-[#9B2A1E]/40 transition-colors">
                          <div className="flex justify-between text-[#9B2A1E] font-bold">
                            <span>{inq.name} ({inq.email})</span>
                            <span className="font-mono text-[9px] text-[#575149]/70">{inq.date}</span>
                          </div>
                          <p className="text-[#575149] italic font-light">“{inq.msg}”</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Micro FAQ alert indicating strict sustainability */}
            <div className="mt-8 bg-[#9B2A1E]/5 border border-[#9B2A1E]/15 rounded-lg p-3 text-center text-xs text-[#9B2A1E] flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[#9B2A1E]" />
              <span className="font-light">
                Secure local credit: Every flour purchase supports organic farmers.
              </span>
            </div>

          </div>

        </div>

        {/* ===================== FOOTER SECTION ===================== */}
        <footer className="bg-[#FAF8F5] text-[#1C1A17] py-14 px-8 border-t border-[#DFDBCE] text-left">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="text-xl font-serif italic text-[#1C1A17] font-semibold">The Old Fire Station</h4>
              <p className="text-xs text-[#575149]/80 leading-relaxed font-light">
                Crafting crisp organic heritage loaves, on-site independent taproom brews, and fostering cozy community moments in central Salford.
              </p>
              <div className="flex gap-3 text-stone-400 text-xs">
                <span className="cursor-pointer hover:text-[#9B2A1E]">Instagram</span>
                <span>•</span>
                <span className="cursor-pointer hover:text-[#9B2A1E]">Facebook</span>
                <span>•</span>
                <span className="cursor-pointer hover:text-[#9B2A1E]">Journal</span>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="text-xs font-mono uppercase text-[#9B2A1E] tracking-widest font-extrabold">Directions Map</h5>
              <p className="text-xs leading-relaxed text-[#575149] font-light">
                A6 Crescent, Salford, M5 4NL<br />
                Telephone: +44 161 295 5000<br />
                Email: hello@oldfirestationsalford.co.uk
              </p>
            </div>

            <div className="space-y-1.5">
              <h5 className="text-xs font-mono uppercase text-[#9B2A1E] tracking-widest font-extrabold">Quick Navigation</h5>
              <ul className="text-xs space-y-1.5 text-[#575149] font-light">
                <li><button onClick={() => setActiveTab("menu")} className="hover:text-[#9B2A1E] transition-colors text-left cursor-pointer">Artisan Menu & Bakes</button></li>
                <li><button onClick={() => setActiveTab("brewery")} className="hover:text-[#9B2A1E] transition-colors text-left cursor-pointer">Lark Hill Brewery Tap</button></li>
                <li><button onClick={() => setActiveTab("sustainability")} className="hover:text-[#9B2A1E] transition-colors text-left cursor-pointer">Eco Impact Savings</button></li>
                <li><button onClick={() => setActiveTab("hours")} className="hover:text-[#9B2A1E] transition-colors text-left cursor-pointer">Commute & Route Map</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h5 className="text-xs font-mono uppercase text-[#9B2A1E] tracking-widest font-extrabold">Reservations</h5>
              <p className="text-xs text-[#575149]/80 leading-relaxed font-light">
                We accept walk-ins for pastries and pints. Student, staff, and neighbor discount privileges applied at register. Fully dog-friendly.
              </p>
              <span className="text-[10px] text-[#575149]/50 font-mono block mt-2 font-bold">
                © 2026 THE OLD FIRE STATION SALFORD. ALL RIGHTS RESERVED
              </span>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
