"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Calendar, Clock, Users, MapPin, Info } from "lucide-react"
import Link from "next/link"

export default function TimeSlotPage() {
  const [selectedDate, setSelectedDate] = useState("2024-05-17")
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null)
  const [selectedDuration, setSelectedDuration] = useState<number>(2)

  const [selectedEquipment, setSelectedEquipment] = useState<string>("")

  useEffect(() => {
    // Récupérer l'équipement sélectionné
    const equipment = localStorage.getItem("selectedEquipment")
    if (equipment) {
      setSelectedEquipment(equipment)
    }
  }, [])

  const handleConfirmReservation = () => {
    if (selectedTime && selectedSeat) {
      // Stocker toutes les informations de réservation
      const reservationData = {
        equipment: selectedEquipment,
        date: selectedDate,
        time: selectedTime,
        seat: selectedSeat,
        duration: selectedDuration,
        price: durations.find((d) => d.hours === selectedDuration)?.price || 0,
      }

      if (typeof window !== "undefined") {
        localStorage.setItem("reservationData", JSON.stringify(reservationData))
        // Utiliser Next.js router au lieu de window.location
        window.location.href = "/confirmation"
      }
    }
  }

  const timeSlots = [
    { time: "10:00", available: true, popularity: "low" },
    { time: "12:00", available: true, popularity: "medium" },
    { time: "14:00", available: true, popularity: "high" },
    { time: "16:00", available: false, popularity: "medium" },
    { time: "18:00", available: true, popularity: "high" },
    { time: "20:00", available: true, popularity: "medium" },
    { time: "22:00", available: false, popularity: "low" },
  ]

  const seats = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    available: ![4, 8, 11].includes(i + 1), // Quelques sièges occupés
    type: i < 4 ? "premium" : "standard",
  }))

  const durations = [
    { hours: 1, price: 9, label: "1 HEURE" },
    { hours: 2, price: 18, label: "2 HEURES" },
    { hours: 3, price: 24, label: "3 HEURES" },
    { hours: 4, price: 32, label: "4 HEURES" },
  ]

  const getPopularityColor = (popularity: string) => {
    switch (popularity) {
      case "high":
        return "border-[#ff6b35]"
      case "medium":
        return "border-[#ffb347]"
      case "low":
        return "border-[#00ff7f]"
      default:
        return "border-[#2a2a50]"
    }
  }

  const getPopularityText = (popularity: string) => {
    switch (popularity) {
      case "high":
        return "FORTE DEMANDE"
      case "medium":
        return "DEMANDE MODÉRÉE"
      case "low":
        return "FAIBLE DEMANDE"
      default:
        return ""
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a18] overflow-hidden relative">
      {/* Version Mobile */}
      <div className="lg:hidden max-w-[375px] mx-auto w-full">
        {/* Effets cyberpunk */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={`h-${i}`} className="absolute h-px bg-[#00eeff] w-full" style={{ top: `${i * 5}%` }}></div>
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={`v-${i}`} className="absolute w-px bg-[#00eeff] h-full" style={{ left: `${i * 5}%` }}></div>
            ))}
          </div>
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[40%] rounded-full bg-[#4d00b4] opacity-20 blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[50%] rounded-full bg-[#0055ff] opacity-20 blur-[100px]"></div>
        </div>

        {/* Status bar */}
        <div className="px-3 py-1 flex justify-between items-center text-[#8a8aff] text-xs z-10">
          <div className="font-mono">21:37</div>
        </div>

        {/* Header */}
        <header className="pt-2 pb-1 px-4 z-10 flex items-center">
          <Link href="/equipment" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex-1 text-center relative">
            <h1
              className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              GAMING<span className="text-[#ff00d4]">_</span>ZONE
            </h1>
          </div>
        </header>

        {/* Titre */}
        <div className="px-4 pt-1 pb-2 z-10">
          <h2 className="text-[#00eeff] font-mono text-lg uppercase tracking-widest text-center">
            CHOISIR<span className="animate-pulse">_</span>CRÉNEAU
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          {/* Sélection de date */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Calendar className="h-4 w-4 text-[#b700ff]" />
              <h3 className="text-[#8a8aff] font-mono text-sm uppercase ml-2">DATE</h3>
            </div>
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-3">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-transparent text-white font-mono text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Sélection d'heure */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Clock className="h-4 w-4 text-[#b700ff]" />
              <h3 className="text-[#8a8aff] font-mono text-sm uppercase ml-2">HEURE</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.map((slot) => (
                <button
                  key={slot.time}
                  onClick={() => slot.available && setSelectedTime(slot.time)}
                  disabled={!slot.available}
                  className={`py-2 px-3 rounded-sm text-sm font-mono transition-colors ${
                    selectedTime === slot.time
                      ? "bg-[#00eeff] text-black"
                      : slot.available
                        ? "bg-[#1a1a30] text-white hover:bg-[#2a2a50] border border-[#2a2a50]"
                        : "bg-[#1a1a30] text-[#666] cursor-not-allowed opacity-50"
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>

          {/* Sélection de siège */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Users className="h-4 w-4 text-[#b700ff]" />
              <h3 className="text-[#8a8aff] font-mono text-sm uppercase ml-2">POSTE</h3>
            </div>
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-3">
              <div className="grid grid-cols-4 gap-2">
                {seats.map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => seat.available && setSelectedSeat(seat.id)}
                    disabled={!seat.available}
                    className={`aspect-square rounded-sm text-xs font-mono transition-colors ${
                      selectedSeat === seat.id
                        ? "bg-[#00eeff] text-black"
                        : seat.available
                          ? "bg-[#1a1a30] text-white hover:bg-[#2a2a50] border border-[#2a2a50]"
                          : "bg-[#ff386020] text-[#ff3860] cursor-not-allowed border border-[#ff3860]"
                    }`}
                  >
                    #{seat.id}
                  </button>
                ))}
              </div>
              <div className="flex justify-between mt-3 text-xs font-mono">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#1a1a30] border border-[#2a2a50] rounded-sm mr-1"></div>
                  <span className="text-[#8a8aff]">Libre</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#ff386020] border border-[#ff3860] rounded-sm mr-1"></div>
                  <span className="text-[#8a8aff]">Occupé</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-[#00eeff] rounded-sm mr-1"></div>
                  <span className="text-[#8a8aff]">Sélectionné</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bouton Confirmer mobile */}
        <div className="px-4 pb-6 z-[9999] relative">
          <button
            onClick={handleConfirmReservation}
            disabled={!selectedTime || !selectedSeat}
            style={{
              pointerEvents: selectedTime && selectedSeat ? "auto" : "none",
              position: "relative",
              zIndex: 9999,
            }}
            className={`w-full py-3 rounded-md font-mono uppercase tracking-wider text-white transition-all duration-300 text-sm ${
              selectedTime && selectedSeat
                ? "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] cursor-pointer"
                : "bg-[#2a2a50] cursor-not-allowed"
            }`}
          >
            CONFIRMER RÉSERVATION
          </button>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; CHECKING_AVAILABILITY... &gt; SYNCHRONIZING_SCHEDULE... &gt; RESERVE_YOUR_SLOT...
          </div>
        </div>
      </div>

      {/* Version Desktop */}
      <div className="hidden lg:flex min-h-screen">
        {/* Effets cyberpunk desktop */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-3">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={`h-${i}`} className="absolute h-px bg-[#00eeff] w-full" style={{ top: `${i * 2.5}%` }}></div>
            ))}
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={`v-${i}`} className="absolute w-px bg-[#00eeff] h-full" style={{ left: `${i * 1.67}%` }}></div>
            ))}
          </div>
          <div className="absolute top-[-10%] left-[-5%] w-[30%] h-[40%] rounded-full bg-[#4d00b4] opacity-15 blur-[150px]"></div>
          <div className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[50%] rounded-full bg-[#0055ff] opacity-15 blur-[150px]"></div>
        </div>

        {/* Header desktop */}
        <div className="w-full flex flex-col">
          <header className="bg-[#0c0c20] border-b border-[#2a2a50] p-6 z-10">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center">
                <Link href="/equipment" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors mr-6">
                  <ArrowLeft className="h-6 w-6" />
                </Link>
                <div>
                  <h1
                    className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    GAMING<span className="text-[#ff00d4]">_</span>ZONE
                  </h1>
                  <p className="text-[#8a8aff] text-sm font-mono">RÉSERVATION DE CRÉNEAU</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">ÉTAPE</div>
                  <div className="text-lg font-mono text-[#00eeff]">2 / 3</div>
                </div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Colonne gauche - Sélection de date et heure */}
                <div className="xl:col-span-2 space-y-8">
                  {/* Sélection de date */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <div className="flex items-center mb-6">
                      <Calendar className="h-6 w-6 text-[#b700ff] mr-3" />
                      <h3 className="text-xl font-bold text-white font-mono uppercase">SÉLECTION DE DATE</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2">DATE DE RÉSERVATION</label>
                        <input
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2">DURÉE DE SESSION</label>
                        <div className="grid grid-cols-2 gap-2">
                          {durations.map((duration) => (
                            <button
                              key={duration.hours}
                              onClick={() => setSelectedDuration(duration.hours)}
                              className={`py-2 px-3 rounded-lg text-sm font-mono transition-colors ${
                                selectedDuration === duration.hours
                                  ? "bg-[#00eeff] text-black"
                                  : "bg-[#080818] text-white hover:bg-[#2a2a50] border border-[#2a2a50]"
                              }`}
                            >
                              {duration.label}
                              <div className="text-xs">{duration.price}€</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sélection d'heure */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <div className="flex items-center mb-6">
                      <Clock className="h-6 w-6 text-[#b700ff] mr-3" />
                      <h3 className="text-xl font-bold text-white font-mono uppercase">CRÉNEAUX HORAIRES</h3>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.time}
                          onClick={() => slot.available && setSelectedTime(slot.time)}
                          disabled={!slot.available}
                          className={`p-4 rounded-lg font-mono transition-all duration-300 relative ${
                            selectedTime === slot.time
                              ? "bg-[#00eeff] text-black scale-105"
                              : slot.available
                                ? `bg-[#080818] text-white hover:bg-[#2a2a50] border ${getPopularityColor(slot.popularity)}`
                                : "bg-[#1a1a30] text-[#666] cursor-not-allowed opacity-50"
                          }`}
                        >
                          <div className="text-lg font-bold">{slot.time}</div>
                          {slot.available && (
                            <div className="text-xs mt-1 opacity-75">{getPopularityText(slot.popularity)}</div>
                          )}
                          {!slot.available && <div className="text-xs mt-1 text-[#ff3860]">COMPLET</div>}
                        </button>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center">
                          <div className="w-3 h-3 border-2 border-[#00ff7f] rounded mr-2"></div>
                          <span className="text-[#8a8aff]">Faible demande</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 border-2 border-[#ffb347] rounded mr-2"></div>
                          <span className="text-[#8a8aff]">Demande modérée</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-3 h-3 border-2 border-[#ff6b35] rounded mr-2"></div>
                          <span className="text-[#8a8aff]">Forte demande</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sélection de poste */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <div className="flex items-center mb-6">
                      <MapPin className="h-6 w-6 text-[#b700ff] mr-3" />
                      <h3 className="text-xl font-bold text-white font-mono uppercase">SÉLECTION DE POSTE</h3>
                    </div>

                    <div className="grid grid-cols-6 gap-3 mb-6">
                      {seats.map((seat) => (
                        <button
                          key={seat.id}
                          onClick={() => seat.available && setSelectedSeat(seat.id)}
                          disabled={!seat.available}
                          className={`aspect-square rounded-lg font-mono transition-all duration-300 relative ${
                            selectedSeat === seat.id
                              ? "bg-[#00eeff] text-black scale-110"
                              : seat.available
                                ? seat.type === "premium"
                                  ? "bg-[#080818] text-white hover:bg-[#2a2a50] border-2 border-[#b700ff]"
                                  : "bg-[#080818] text-white hover:bg-[#2a2a50] border border-[#2a2a50]"
                                : "bg-[#ff386020] text-[#ff3860] cursor-not-allowed border border-[#ff3860]"
                          }`}
                        >
                          <div className="text-sm font-bold">#{seat.id}</div>
                          {seat.type === "premium" && seat.available && (
                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#b700ff] rounded-full"></div>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-[#080818] border border-[#2a2a50] rounded mr-2"></div>
                          <span className="text-[#8a8aff]">Standard</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-[#080818] border-2 border-[#b700ff] rounded mr-2 relative">
                            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#b700ff] rounded-full"></div>
                          </div>
                          <span className="text-[#8a8aff]">Premium</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-[#ff386020] border border-[#ff3860] rounded mr-2"></div>
                          <span className="text-[#8a8aff]">Occupé</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-[#00eeff] rounded mr-2"></div>
                          <span className="text-[#8a8aff]">Sélectionné</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colonne droite - Récapitulatif */}
                <div className="space-y-6">
                  {/* Récapitulatif de réservation */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden sticky top-6">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      RÉCAPITULATIF<span className="animate-pulse">_</span>
                    </h3>

                    <div className="space-y-4">
                      <div className="flex justify-between items-center py-2 border-b border-[#2a2a50]">
                        <span className="text-[#8a8aff] font-mono text-sm">ÉQUIPEMENT:</span>
                        <span className="text-white font-mono text-sm">{selectedEquipment || "Non sélectionné"}</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-[#2a2a50]">
                        <span className="text-[#8a8aff] font-mono text-sm">DATE:</span>
                        <span className="text-white font-mono text-sm">
                          {new Date(selectedDate).toLocaleDateString("fr-FR")}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-[#2a2a50]">
                        <span className="text-[#8a8aff] font-mono text-sm">HEURE:</span>
                        <span className="text-white font-mono text-sm">{selectedTime || "Non sélectionné"}</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-[#2a2a50]">
                        <span className="text-[#8a8aff] font-mono text-sm">DURÉE:</span>
                        <span className="text-white font-mono text-sm">{selectedDuration}H</span>
                      </div>

                      <div className="flex justify-between items-center py-2 border-b border-[#2a2a50]">
                        <span className="text-[#8a8aff] font-mono text-sm">POSTE:</span>
                        <span className="text-white font-mono text-sm">
                          {selectedSeat ? `#${selectedSeat}` : "Non sélectionné"}
                        </span>
                      </div>

                      <div className="flex justify-between items-center py-3 bg-[#080818] rounded-lg px-4">
                        <span className="text-[#00eeff] font-mono text-lg font-bold">TOTAL:</span>
                        <span className="text-[#00eeff] font-mono text-xl font-bold">
                          {durations.find((d) => d.hours === selectedDuration)?.price || 0}€
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleConfirmReservation}
                      disabled={!selectedTime || !selectedSeat}
                      style={{
                        pointerEvents: selectedTime && selectedSeat ? "auto" : "none",
                        position: "relative",
                        zIndex: 9999,
                      }}
                      className={`w-full mt-6 py-4 rounded-xl font-mono uppercase tracking-wider text-white transition-all duration-300 ${
                        selectedTime && selectedSeat
                          ? "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105 cursor-pointer"
                          : "bg-[#2a2a50] cursor-not-allowed"
                      }`}
                    >
                      CONFIRMER RÉSERVATION
                    </button>
                  </div>

                  {/* Informations supplémentaires */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <div className="flex items-start mb-4">
                      <Info className="h-5 w-5 text-[#b700ff] mt-0.5 mr-3 flex-shrink-0" />
                      <div>
                        <h4 className="text-[#00eeff] font-mono text-sm uppercase mb-2">INFORMATIONS</h4>
                        <ul className="text-xs text-[#8a8aff] font-mono space-y-2">
                          <li>• Arrivez 10 minutes avant votre créneau</li>
                          <li>• Annulation gratuite jusqu'à 2h avant</li>
                          <li>• Postes premium avec écrans 4K</li>
                          <li>• Boissons et snacks disponibles</li>
                          <li>• Support technique sur place</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; SLOT_SELECTION_ACTIVE... &gt; REAL_TIME_AVAILABILITY... &gt; NEURAL_SYNC_READY... &gt;
              CHOOSE_YOUR_TIME...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
