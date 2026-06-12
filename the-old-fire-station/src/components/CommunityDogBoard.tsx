import React, { useState, useEffect } from "react";
import { PRESET_DOG_VISITORS } from "../data";
import { DogVisitor } from "../types";
import { Plus, Check, Heart, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CommunityDogBoard() {
  const [dogs, setDogs] = useState<DogVisitor[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [pettingFeedback, setPettingFeedback] = useState<Record<string, boolean>>({});

  // Form states
  const [name, setName] = useState("");
  const [breed, setBreed] = useState("");
  const [imageEmoji, setImageEmoji] = useState("🐕");
  const [caption, setCaption] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [success, setSuccess] = useState(false);

  // Load from local storage + preset
  useEffect(() => {
    const saved = localStorage.getItem("firestation_dogs");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as DogVisitor[];
        setDogs([...PRESET_DOG_VISITORS, ...parsed]);
      } catch (e) {
        setDogs(PRESET_DOG_VISITORS);
      }
    } else {
      setDogs(PRESET_DOG_VISITORS);
    }
  }, []);

  const handleRegisterDog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !breed || !caption || !ownerName) return;

    const newDog: DogVisitor = {
      id: `custom-dog-${Date.now()}`,
      name,
      breed,
      imageEmoji,
      caption,
      ownerName,
      dateVisited: "Visited: Just Now"
    };

    const currentSaved = localStorage.getItem("firestation_dogs");
    let currentParsed: DogVisitor[] = [];
    if (currentSaved) {
      try {
        currentParsed = JSON.parse(currentSaved);
      } catch (e) {}
    }

    const updatedSaved = [...currentParsed, newDog];
    localStorage.setItem("firestation_dogs", JSON.stringify(updatedSaved));

    setDogs([...PRESET_DOG_VISITORS, ...updatedSaved]);
    setSuccess(true);

    // Reset fields
    setTimeout(() => {
      setName("");
      setBreed("");
      setCaption("");
      setOwnerName("");
      setShowAddForm(false);
      setSuccess(false);
    }, 1500);
  };

  const triggerPetDog = (id: string) => {
    setPettingFeedback((prev) => ({ ...prev, [id]: true }));
    // reset after 2 seconds
    setTimeout(() => {
      setPettingFeedback((prev) => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const EMOJI_OPTIONS = ["🐕", "🐕‍🦺", "🐶", "🐩", "🦊", "🦮", "🐾"];

  return (
    <div className="space-y-6 text-left" id="community-dog-board">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-left">
          <h3 className="text-xl font-bold text-[#1C1A17] font-serif italic tracking-tight flex items-center gap-2">
            <span>The Firehouse Dog Club</span>
            <span className="bg-[#9B2A1E]/10 text-[#9B2A1E] text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold border border-[#9B2A1E]/20">
              100% Dog Friendly
            </span>
          </h3>
          <p className="text-xs text-[#575149] mt-1 font-light leading-relaxed">
            Dogs are more than welcome inside. They walk free, snooze by the stone hearth, and get fresh sourdough crust scrap treats! Meet our regulars or add your companion below.
          </p>
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center justify-center gap-1.5 px-4 py-2 bg-[#9B2A1E] hover:bg-[#831F14] text-white rounded-lg text-xs font-semibold shadow-xs active:scale-95 transition-all cursor-pointer"
          id="btn-register-pup"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Register Your Pup</span>
        </button>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 z-50 bg-[#1C1A17]/65 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#FCFAF6] border border-[#DFDBCE] rounded-xl max-w-md w-full p-6 shadow-2xl relative"
            id="register-pup-modal"
          >
            <button
              onClick={() => setShowAddForm(false)}
              className="absolute top-4 right-4 p-1 rounded-full text-stone-400 hover:bg-[#E5E1D5]/40 hover:text-[#9B2A1E] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h4 className="text-lg font-bold text-[#1C1A17] font-serif italic mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#9B2A1E]" /> Add Your Companion of the Station
            </h4>
            <p className="text-xs text-[#575149] mb-4 font-light text-left">
              Add your dog's profile so everyone visiting Salford can celebrate their presence! This profile is saved to your browser session.
            </p>

            {success ? (
              <div className="text-center py-12 space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h5 className="font-semibold text-stone-800 font-serif">Successfully Registered!</h5>
                <p className="text-xs text-stone-400 font-light">Your pup has joined the Firehouse Hall of Fame.</p>
              </div>
            ) : (
              <form onSubmit={handleRegisterDog} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-left">
                    <label className="block text-[10.5px] font-mono text-[#9B2A1E] uppercase mb-1 font-bold">Dog's Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Charlie"
                      className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                    />
                  </div>

                  <div className="text-left">
                    <label className="block text-[10.5px] font-mono text-[#9B2A1E] uppercase mb-1 font-bold">Breed *</label>
                    <input
                      type="text"
                      required
                      value={breed}
                      onChange={(e) => setBreed(e.target.value)}
                      placeholder="e.g. Labradoodle"
                      className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <label className="block text-[10.5px] font-mono text-[#9B2A1E] uppercase mb-1.5 font-bold">Pick Avatars / Emojis *</label>
                  <div className="flex gap-2 p-2 bg-[#E5E1D5]/20 rounded-lg border border-[#DFDBCE] overflow-x-auto">
                    {EMOJI_OPTIONS.map((emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => setImageEmoji(emoji)}
                        className={`text-xl p-1.5 rounded-lg transition-transform cursor-pointer ${
                          imageEmoji === emoji ? "bg-[#9B2A1E]/15 scale-110 border border-[#9B2A1E]/30" : "hover:bg-[#E5E1D5]"
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-left">
                  <label className="block text-[10.5px] font-mono text-[#9B2A1E] uppercase mb-1 font-bold">Owner Name / Handler *</label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Aisha (Student)"
                    className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E]"
                  />
                </div>

                <div className="text-left">
                  <label className="block text-[10.5px] font-mono text-[#9B2A1E] uppercase mb-1 font-bold">Favorite Treats & Vibe *</label>
                  <textarea
                    required
                    rows={2}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="e.g. Loves bacon rinds, sleeping under central radiators, friendly with toddlers."
                    className="w-full text-xs px-3 py-2 bg-[#FAF8F5] border border-[#DFDBCE] rounded-lg focus:outline-hidden focus:ring-1 focus:ring-[#9B2A1E] resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border border-[#DFDBCE] rounded-lg text-xs font-semibold text-stone-400 hover:bg-[#E5E1D5]/40 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#9B2A1E] hover:bg-[#831F14] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Register Pup
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}

      {/* Dogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {dogs.map((dog) => {
          const isPetting = pettingFeedback[dog.id];
          return (
            <div
              key={dog.id}
              className="bg-[#FAF8F5] border border-[#DFDBCE]/80 rounded-xl p-5 hover:border-[#9B2A1E]/40 hover:shadow-xs relative group overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-4">
                  <div className="flex gap-3 items-center">
                    <span className="text-3xl bg-[#E5E1D5]/30 border border-[#DFDBCE]/40 rounded-lg p-2 flex items-center justify-center w-12 h-12 select-none group-hover:scale-105 transition-transform">
                      {dog.imageEmoji}
                    </span>
                    <div className="text-left">
                      <h4 className="font-bold text-[#1C1A17] font-serif italic text-sm">{dog.name}</h4>
                      <p className="text-[10px] font-mono text-stone-400 capitalize font-medium">{dog.breed}</p>
                    </div>
                  </div>

                  <span className="text-[9px] font-mono text-[#9B2A1E] font-semibold bg-[#E5E1D5]/50 px-2 py-0.5 rounded border border-[#DFDBCE]/40">
                    {dog.dateVisited}
                  </span>
                </div>

                <p className="text-xs text-[#575149] italic leading-relaxed mb-4 text-left font-serif">
                  “{dog.caption}”
                </p>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-[#DFDBCE]/70">
                <span className="text-[9.5px] font-mono text-stone-400">
                  By: {dog.ownerName}
                </span>

                <button
                  onClick={() => triggerPetDog(dog.id)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded transition-all duration-200 flex items-center gap-1 cursor-pointer ${
                    isPetting
                      ? "bg-[#9B2A1E] text-white animate-bounce"
                      : "bg-[#E5E1D5]/50 hover:bg-[#E5E1D5] text-[#575149] border border-[#DFDBCE]/40"
                  }`}
                >
                  <Heart className={`w-3 h-3 ${isPetting ? "fill-white text-white font-bold" : "text-[#9B2A1E]"}`} />
                  <span>{isPetting ? "Wagging!" : "Pet Me"}</span>
                </button>
              </div>

              {/* Heart floating animation on pet */}
              <AnimatePresence>
                {isPetting && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: -20 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#9B2A1E] font-bold pointer-events-none text-xs flex flex-col items-center gap-1"
                  >
                    <span>❤️ ❤️</span>
                    <span className="bg-[#9B2A1E] text-white px-2 py-0.5 rounded text-[9px] uppercase font-mono shadow-md tracking-wider">
                      Wag!
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
