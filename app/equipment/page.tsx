"use client"

import { useState } from "react"
import { ArrowLeft, Monitor, Gamepad2, Cpu, Star, Wifi, Volume2 } from "lucide-react"
import Link from "next/link"

export default function EquipmentSelectionPage() {
  const [selectedEquipment, setSelectedEquipment] = useState<string | null>(null)

  const handleContinue = () => {
    if (selectedEquipment) {
      // Stocker la sélection dans localStorage pour la page suivante
      if (typeof window !== "undefined") {
        localStorage.setItem("selectedEquipment", selectedEquipment)
        // Utiliser Next.js router au lieu de window.location
        window.location.href = "/time-slot"
      }
    }
  }

  const equipments = [
    {
      id: "ps5",
      name: "PlayStation 5",
      icon: Gamepad2,
      price: "9€/h",
      description: "Console nouvelle génération",
      available: 8,
      total: 12,
      color: "from-[#0055ff] to-[#0099ff]",
      features: ["4K Gaming", "Ray Tracing", "SSD Ultra-rapide", "Manette DualSense"],
      specs: {
        cpu: "AMD Zen 2",
        gpu: "AMD RDNA 2",
        ram: "16GB GDDR6",
        storage: "825GB SSD",
      },
    },
    {
      id: "pc",
      name: "PC Gamer",
      icon: Monitor,
      price: "12€/h",
      description: "RTX 4080 • 32GB RAM",
      available: 5,
      total: 8,
      color: "from-[#00ff7f] to-[#00cc66]",
      features: ["RTX 4080", "32GB RAM", "1TB NVMe", "Écran 144Hz"],
      specs: {
        cpu: "Intel i7-13700K",
        gpu: "RTX 4080",
        ram: "32GB DDR5",
        storage: "1TB NVMe",
      },
    },
    {
      id: "xbox",
      name: "Xbox Series X",
      icon: Cpu,
      price: "9€/h",
      description: "Console Microsoft",
      available: 3,
      total: 6,
      color: "from-[#ff6b35] to-[#ff8c42]",
      features: ["4K Gaming", "Quick Resume", "Game Pass", "Smart Delivery"],
      specs: {
        cpu: "AMD Zen 2",
        gpu: "AMD RDNA 2",
        ram: "16GB GDDR6",
        storage: "1TB SSD",
      },
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a18] overflow-hidden relative">
      {/* Version Mobile */}
      <div className="lg:hidden max-w-[375px] mx-auto w-full">
        {/* Effets cyberpunk */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <div className="absolute inset-0 opacity-5 z-0">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={`h-${i}`} className="absolute h-px bg-[#00eeff] w-full z-0" style={{ top: `${i * 5}%` }}></div>
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={`v-${i}`} className="absolute w-px bg-[#00eeff] h-full z-0" style={{ left: `${i * 5}%` }}></div>
            ))}
          </div>
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[40%] rounded-full bg-[#4d00b4] opacity-20 blur-[100px] z-0"></div>
          <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[50%] rounded-full bg-[#0055ff] opacity-20 blur-[100px] z-0"></div>
        </div>

        {/* Status bar */}
        <div className="px-3 py-1 flex justify-between items-center text-[#8a8aff] text-xs z-10">
          <div className="font-mono">21:37</div>
        </div>

        {/* Header */}
        <header className="pt-2 pb-1 px-4 z-10 flex items-center">
          <Link href="/" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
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
        <div className="px-4 pt-1 pb-4 z-10">
          <h2 className="text-[#00eeff] font-mono text-lg uppercase tracking-widest text-center">
            CHOISIR<span className="animate-pulse">_</span>ÉQUIPEMENT
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Sélection d'équipement mobile */}
        <div className="flex-1 px-4 py-2 z-10">
          <div className="space-y-4">
            {equipments.map((equipment) => {
              const IconComponent = equipment.icon
              const isSelected = selectedEquipment === equipment.id
              const isAvailable = equipment.available > 0

              return (
                <div
                  key={equipment.id}
                  onClick={() => isAvailable && setSelectedEquipment(equipment.id)}
                  className={`bg-[#0c0c20] border rounded-md p-4 relative overflow-hidden cursor-pointer transition-all duration-300 ${
                    isSelected
                      ? "border-[#00eeff] shadow-lg shadow-[#00eeff20]"
                      : isAvailable
                        ? "border-[#2a2a50] hover:border-[#8a8aff]"
                        : "border-[#2a2a50] opacity-50 cursor-not-allowed"
                  }`}
                >
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

                  <div className="flex items-center">
                    <div
                      className={`w-16 h-16 rounded-md bg-gradient-to-br ${equipment.color} flex items-center justify-center`}
                    >
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className="text-white font-mono text-lg">{equipment.name}</h3>
                      <p className="text-[#8a8aff] text-sm font-mono">{equipment.description}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[#00eeff] font-mono text-lg font-bold">{equipment.price}</span>
                        <div className="text-right">
                          <div className={`text-sm font-mono ${isAvailable ? "text-[#00ff7f]" : "text-[#ff3860]"}`}>
                            {equipment.available}/{equipment.total} disponibles
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="absolute top-2 right-2">
                      <div className="w-6 h-6 rounded-full bg-[#00eeff] flex items-center justify-center">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Bouton Continuer mobile */}
        <div className="px-4 pb-6 z-50 relative">
          <button
            onClick={handleContinue}
            disabled={!selectedEquipment}
            className={`w-full py-3 rounded-md font-mono uppercase tracking-wider text-white transition-all duration-300 flex items-center justify-center text-sm relative z-50 ${
              selectedEquipment
                ? "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] cursor-pointer"
                : "bg-[#2a2a50] cursor-not-allowed"
            }`}
            style={{
              pointerEvents: selectedEquipment ? "auto" : "none",
              position: "relative",
              zIndex: 9999,
            }}
          >
            CONTINUER
          </button>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; SCANNING_EQUIPMENT... &gt; CHECKING_AVAILABILITY... &gt; SELECT_YOUR_WEAPON...
          </div>
        </div>
      </div>

      {/* Version Desktop */}
      <div className="hidden lg:flex min-h-screen">
        {/* Effets cyberpunk desktop */}
        <div className="absolute inset-0 overflow-hidden z-0">
          <div className="absolute inset-0 opacity-3 z-0">
            {Array.from({ length: 40 }).map((_, i) => (
              <div
                key={`h-${i}`}
                className="absolute h-px bg-[#00eeff] w-full z-0"
                style={{ top: `${i * 2.5}%` }}
              ></div>
            ))}
            {Array.from({ length: 60 }).map((_, i) => (
              <div
                key={`v-${i}`}
                className="absolute w-px bg-[#00eeff] h-full z-0"
                style={{ left: `${i * 1.67}%` }}
              ></div>
            ))}
          </div>
          <div className="absolute top-[-10%] left-[-5%] w-[30%] h-[40%] rounded-full bg-[#4d00b4] opacity-15 blur-[150px] z-0"></div>
          <div className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[50%] rounded-full bg-[#0055ff] opacity-15 blur-[150px] z-0"></div>
        </div>

        {/* Header desktop */}
        <div className="w-full flex flex-col">
          <header className="bg-[#0c0c20] border-b border-[#2a2a50] p-6 z-10">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center">
                <Link href="/" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors mr-6">
                  <ArrowLeft className="h-6 w-6" />
                </Link>
                <div>
                  <h1
                    className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    GAMING<span className="text-[#ff00d4]">_</span>ZONE
                  </h1>
                  <p className="text-[#8a8aff] text-sm font-mono">SÉLECTION D'ÉQUIPEMENT</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">DISPONIBILITÉ</div>
                  <div className="text-lg font-mono text-[#00ff7f]">EN TEMPS RÉEL</div>
                </div>
                <div className="w-3 h-3 bg-[#00ff7f] rounded-full animate-pulse"></div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* Grille d'équipements desktop */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
                {equipments.map((equipment) => {
                  const IconComponent = equipment.icon
                  const isSelected = selectedEquipment === equipment.id
                  const isAvailable = equipment.available > 0

                  return (
                    <div
                      key={equipment.id}
                      onClick={() => isAvailable && setSelectedEquipment(equipment.id)}
                      className={`bg-[#0c0c20] border rounded-xl p-6 relative overflow-hidden cursor-pointer transition-all duration-300 ${
                        isSelected
                          ? "border-[#00eeff] shadow-2xl shadow-[#00eeff20] scale-105"
                          : isAvailable
                            ? "border-[#2a2a50] hover:border-[#8a8aff] hover:scale-102"
                            : "border-[#2a2a50] opacity-50 cursor-not-allowed"
                      }`}
                    >
                      {/* Coins cyberpunk */}
                      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>
                      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#b700ff]"></div>
                      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00eeff]"></div>

                      {/* Header de la carte */}
                      <div className="flex items-center justify-between mb-6">
                        <div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${equipment.color} flex items-center justify-center`}
                        >
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-[#00eeff] font-mono">{equipment.price}</div>
                          <div className={`text-sm font-mono ${isAvailable ? "text-[#00ff7f]" : "text-[#ff3860]"}`}>
                            {equipment.available}/{equipment.total} disponibles
                          </div>
                        </div>
                      </div>

                      {/* Nom et description */}
                      <div className="mb-6">
                        <h3 className="text-xl font-bold text-white font-mono mb-2">{equipment.name}</h3>
                        <p className="text-[#8a8aff] text-sm font-mono">{equipment.description}</p>
                      </div>

                      {/* Caractéristiques */}
                      <div className="mb-6">
                        <h4 className="text-[#00eeff] font-mono text-sm uppercase mb-3">CARACTÉRISTIQUES</h4>
                        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                          <div>
                            <span className="text-[#8a8aff]">CPU:</span>
                            <div className="text-white">{equipment.specs.cpu}</div>
                          </div>
                          <div>
                            <span className="text-[#8a8aff]">GPU:</span>
                            <div className="text-white">{equipment.specs.gpu}</div>
                          </div>
                          <div>
                            <span className="text-[#8a8aff]">RAM:</span>
                            <div className="text-white">{equipment.specs.ram}</div>
                          </div>
                          <div>
                            <span className="text-[#8a8aff]">STOCKAGE:</span>
                            <div className="text-white">{equipment.specs.storage}</div>
                          </div>
                        </div>
                      </div>

                      {/* Fonctionnalités */}
                      <div className="mb-6">
                        <h4 className="text-[#00eeff] font-mono text-sm uppercase mb-3">FONCTIONNALITÉS</h4>
                        <div className="flex flex-wrap gap-2">
                          {equipment.features.map((feature, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-[#080818] border border-[#2a2a50] rounded text-xs font-mono text-[#8a8aff]"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Indicateurs de qualité */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center">
                            <Wifi className="w-4 h-4 text-[#00ff7f] mr-1" />
                            <span className="text-xs font-mono text-[#8a8aff]">Fibre</span>
                          </div>
                          <div className="flex items-center">
                            <Volume2 className="w-4 h-4 text-[#00ff7f] mr-1" />
                            <span className="text-xs font-mono text-[#8a8aff]">Audio HD</span>
                          </div>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-[#00eeff] fill-current" />
                          ))}
                        </div>
                      </div>

                      {/* Indicateur de sélection */}
                      {isSelected && (
                        <div className="absolute top-4 right-4">
                          <div className="w-8 h-8 rounded-full bg-[#00eeff] flex items-center justify-center">
                            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Informations supplémentaires desktop */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
                  <h3 className="text-xl font-bold text-white font-mono mb-4">
                    SERVICES<span className="animate-pulse">_</span>INCLUS
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-[#00eeff] rounded-full mr-3"></div>
                      <span className="text-[#8a8aff] font-mono text-sm">Connexion Internet haut débit</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-[#00eeff] rounded-full mr-3"></div>
                      <span className="text-[#8a8aff] font-mono text-sm">Casque audio premium</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-[#00eeff] rounded-full mr-3"></div>
                      <span className="text-[#8a8aff] font-mono text-sm">Support technique 24/7</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-[#00eeff] rounded-full mr-3"></div>
                      <span className="text-[#8a8aff] font-mono text-sm">Boissons et snacks disponibles</span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
                  <h3 className="text-xl font-bold text-white font-mono mb-4">
                    HORAIRES<span className="animate-pulse">_</span>D'OUVERTURE
                  </h3>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="flex justify-between">
                      <span className="text-[#8a8aff]">Lundi - Jeudi:</span>
                      <span className="text-white">10h00 - 23h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8a8aff]">Vendredi - Samedi:</span>
                      <span className="text-white">10h00 - 02h00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#8a8aff]">Dimanche:</span>
                      <span className="text-white">12h00 - 22h00</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bouton Continuer desktop */}
              <div className="flex justify-center relative z-50">
                <button
                  onClick={handleContinue}
                  disabled={!selectedEquipment}
                  className={`px-12 py-4 rounded-xl font-mono uppercase tracking-wider text-white transition-all duration-300 flex items-center justify-center text-lg relative z-50 ${
                    selectedEquipment
                      ? "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105 cursor-pointer"
                      : "bg-[#2a2a50] cursor-not-allowed"
                  }`}
                  style={{
                    pointerEvents: selectedEquipment ? "auto" : "none",
                    position: "relative",
                    zIndex: 9999,
                  }}
                >
                  CONTINUER VERS LA RÉSERVATION
                </button>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; EQUIPMENT_SCAN_COMPLETE... &gt; AVAILABILITY_UPDATED... &gt; NEURAL_INTERFACE_READY... &gt;
              SELECT_YOUR_GAMING_WEAPON...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
