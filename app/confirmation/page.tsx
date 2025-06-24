"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Share2, Download, Check, Info, Calendar, Clock, MapPin, CreditCard } from "lucide-react"
import Link from "next/link"

export default function ConfirmationPage() {
  const [animateQR, setAnimateQR] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const [reservationDetails, setReservationDetails] = useState({
    id: "GZ-2405-8F3A",
    equipment: "PS5",
    date: "17/05",
    time: "14:00",
    duration: "2 heures",
    seat: "#7",
    price: "18€",
  })

  useEffect(() => {
    setTimeout(() => {
      setAnimateQR(true)
      setTimeout(() => {
        setShowSuccess(true)
      }, 1000)
    }, 500)

    // Récupérer les données de réservation
    const savedData = localStorage.getItem("reservationData")
    if (savedData) {
      const data = JSON.parse(savedData)
      setReservationDetails({
        id: `GZ-${Date.now().toString(36).toUpperCase()}`,
        equipment: data.equipment || "PS5",
        date: new Date(data.date).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit" }),
        time: data.time || "14:00",
        duration: `${data.duration || 2} heure${data.duration > 1 ? "s" : ""}`,
        seat: `#${data.seat || 7}`,
        price: `${(data.duration || 2) * 9}€`,
      })
    }
  }, [])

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
          <Link href="/time-slot" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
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
            RÉSERVATION<span className="animate-pulse">_</span>CONFIRMÉE
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          {/* Message de confirmation */}
          <div className="mb-4 text-center">
            <div
              className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0c0c20] border-2 border-[#00eeff] mb-2 transition-all duration-500 ${
                showSuccess ? "scale-100" : "scale-0"
              }`}
            >
              <Check className="h-8 w-8 text-[#00eeff]" />
            </div>
            <p className="text-white font-mono text-sm">Votre session de jeu a été réservée avec succès!</p>
            <p className="text-[#8a8aff] text-xs font-mono mt-1">Présentez le QR code ci-dessous à l'accueil</p>
          </div>

          {/* QR Code */}
          <div className="mb-4">
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative flex flex-col items-center">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

              <div
                className={`relative w-48 h-48 bg-white p-2 rounded-md transition-all duration-1000 ${
                  animateQR ? "opacity-100 scale-100" : "opacity-0 scale-90"
                }`}
              >
                <div className="w-full h-full grid grid-cols-10 grid-rows-10 gap-0.5">
                  {Array.from({ length: 100 }).map((_, i) => {
                    const shouldFill =
                      (i < 10 && (i < 3 || i > 6)) ||
                      (i > 89 && (i < 93 || i > 96)) ||
                      (i % 10 < 3 && (i < 30 || i > 69)) ||
                      (i % 10 > 6 && (i < 30 || i > 69)) ||
                      [22, 27, 72, 77].includes(i) ||
                      [44, 45, 54, 55].includes(i) ||
                      Math.random() > 0.7

                    return (
                      <div
                        key={i}
                        className={`${shouldFill ? "bg-black" : "bg-white"} transition-all duration-300`}
                        style={{
                          transitionDelay: `${i * 5}ms`,
                          opacity: animateQR ? 1 : 0,
                        }}
                      ></div>
                    )
                  })}
                </div>

                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white flex items-center justify-center rounded-md border-2 border-black">
                  <span className="text-xs font-black text-black" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                    GZ
                  </span>
                </div>
              </div>

              <div className="text-center mt-3">
                <p className="text-[#00eeff] font-mono text-sm font-bold">{reservationDetails.id}</p>
                <p className="text-[#8a8aff] text-xs font-mono mt-1">Scannez pour accéder à votre session</p>
              </div>
            </div>
          </div>

          {/* Détails de la réservation */}
          <div className="mb-4">
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-3 relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

              <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-2">DÉTAILS DE LA RÉSERVATION</h3>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <span className="text-[#8a8aff]">ÉQUIPEMENT:</span>
                  <div className="text-white">{reservationDetails.equipment}</div>
                </div>
                <div>
                  <span className="text-[#8a8aff]">POSTE:</span>
                  <div className="text-white">{reservationDetails.seat}</div>
                </div>
                <div>
                  <span className="text-[#8a8aff]">DATE:</span>
                  <div className="text-white">{reservationDetails.date}</div>
                </div>
                <div>
                  <span className="text-[#8a8aff]">HEURE:</span>
                  <div className="text-white">{reservationDetails.time}</div>
                </div>
                <div>
                  <span className="text-[#8a8aff]">DURÉE:</span>
                  <div className="text-white">{reservationDetails.duration}</div>
                </div>
                <div>
                  <span className="text-[#8a8aff]">PRIX:</span>
                  <div className="text-white">{reservationDetails.price}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mb-4">
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-3 relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

              <div className="flex items-start">
                <Info className="h-4 w-4 text-[#b700ff] mt-0.5 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-1">INFORMATIONS</h3>
                  <ul className="text-xs text-[#8a8aff] font-mono space-y-1">
                    <li>• Arrivez 10 minutes avant votre créneau</li>
                    <li>• Annulation gratuite jusqu'à 2h avant</li>
                    <li>• Boissons et snacks disponibles sur place</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Boutons d'action mobile */}
        <div className="px-4 pb-6 z-10 grid grid-cols-2 gap-3">
          <button className="py-3 rounded-md font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] transition-all duration-300 flex items-center justify-center text-sm">
            <Download className="w-4 h-4 mr-2" />
            SAUVEGARDER
          </button>
          <button className="py-3 rounded-md font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] transition-all duration-300 flex items-center justify-center text-sm">
            <Share2 className="w-4 h-4 mr-2" />
            PARTAGER
          </button>
        </div>

        {/* Bouton Accueil mobile */}
        <div className="px-4 pb-6 z-10">
          <Link href="/">
            <button className="w-full py-3 rounded-md font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center text-sm">
              RETOUR À L'ACCUEIL
            </button>
          </Link>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; RESERVATION_CONFIRMED... &gt; GENERATING_QR_CODE... &gt; ACCESS_GRANTED...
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
                <Link href="/time-slot" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors mr-6">
                  <ArrowLeft className="h-6 w-6" />
                </Link>
                <div>
                  <h1
                    className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    GAMING<span className="text-[#ff00d4]">_</span>ZONE
                  </h1>
                  <p className="text-[#8a8aff] text-sm font-mono">CONFIRMATION DE RÉSERVATION</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">STATUT</div>
                  <div className="text-lg font-mono text-[#00ff7f]">CONFIRMÉ</div>
                </div>
                <div className="w-3 h-3 bg-[#00ff7f] rounded-full animate-pulse"></div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* Message de succès */}
              <div className="text-center mb-12">
                <div
                  className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#0c0c20] border-4 border-[#00eeff] mb-6 transition-all duration-500 ${
                    showSuccess ? "scale-100" : "scale-0"
                  }`}
                >
                  <Check className="h-12 w-12 text-[#00eeff]" />
                </div>
                <h2 className="text-3xl font-bold text-white font-mono mb-4">
                  RÉSERVATION<span className="animate-pulse">_</span>CONFIRMÉE
                </h2>
                <p className="text-[#8a8aff] font-mono text-lg">Votre session de jeu a été réservée avec succès!</p>
                <p className="text-[#8a8aff] font-mono text-sm mt-2">
                  Présentez le QR code ci-dessous à l'accueil ou utilisez votre smartphone
                </p>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                {/* Colonne gauche - QR Code et actions */}
                <div className="space-y-8">
                  {/* QR Code */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                    <div className="text-center">
                      <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                        CODE<span className="animate-pulse">_</span>D'ACCÈS
                      </h3>

                      <div
                        className={`relative w-80 h-80 bg-white p-4 rounded-xl mx-auto transition-all duration-1000 ${
                          animateQR ? "opacity-100 scale-100" : "opacity-0 scale-90"
                        }`}
                      >
                        <div className="w-full h-full grid grid-cols-16 grid-rows-16 gap-1">
                          {Array.from({ length: 256 }).map((_, i) => {
                            const shouldFill =
                              (i < 16 && (i < 5 || i > 10)) ||
                              (i > 239 && (i < 245 || i > 250)) ||
                              (i % 16 < 5 && (i < 80 || i > 175)) ||
                              (i % 16 > 10 && (i < 80 || i > 175)) ||
                              [34, 45, 210, 221].includes(i) ||
                              [120, 121, 134, 135].includes(i) ||
                              Math.random() > 0.65

                            return (
                              <div
                                key={i}
                                className={`${shouldFill ? "bg-black" : "bg-white"} transition-all duration-300 rounded-sm`}
                                style={{
                                  transitionDelay: `${i * 3}ms`,
                                  opacity: animateQR ? 1 : 0,
                                }}
                              ></div>
                            )
                          })}
                        </div>

                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white flex items-center justify-center rounded-xl border-4 border-black">
                          <span
                            className="text-lg font-black text-black"
                            style={{ fontFamily: "'Orbitron', sans-serif" }}
                          >
                            GZ
                          </span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="text-[#00eeff] font-mono text-xl font-bold">{reservationDetails.id}</p>
                        <p className="text-[#8a8aff] text-sm font-mono mt-2">
                          Scannez ce code à votre arrivée pour accéder à votre session
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <button className="py-4 px-6 rounded-xl font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 flex items-center justify-center">
                      <Download className="w-5 h-5 mr-2" />
                      TÉLÉCHARGER
                    </button>
                    <button className="py-4 px-6 rounded-xl font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 flex items-center justify-center">
                      <Share2 className="w-5 h-5 mr-2" />
                      PARTAGER
                    </button>
                    <button className="py-4 px-6 rounded-xl font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 mr-2" />
                      WALLET
                    </button>
                  </div>
                </div>

                {/* Colonne droite - Détails et informations */}
                <div className="space-y-8">
                  {/* Détails de la réservation */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      DÉTAILS<span className="animate-pulse">_</span>RÉSERVATION
                    </h3>

                    <div className="space-y-6">
                      <div className="flex items-center justify-between py-4 border-b border-[#2a2a50]">
                        <div className="flex items-center">
                          <Calendar className="h-5 w-5 text-[#b700ff] mr-3" />
                          <span className="text-[#8a8aff] font-mono">DATE & HEURE:</span>
                        </div>
                        <span className="text-white font-mono font-bold">
                          {reservationDetails.date} à {reservationDetails.time}
                        </span>
                      </div>

                      <div className="flex items-center justify-between py-4 border-b border-[#2a2a50]">
                        <div className="flex items-center">
                          <Clock className="h-5 w-5 text-[#b700ff] mr-3" />
                          <span className="text-[#8a8aff] font-mono">DURÉE:</span>
                        </div>
                        <span className="text-white font-mono font-bold">{reservationDetails.duration}</span>
                      </div>

                      <div className="flex items-center justify-between py-4 border-b border-[#2a2a50]">
                        <div className="flex items-center">
                          <MapPin className="h-5 w-5 text-[#b700ff] mr-3" />
                          <span className="text-[#8a8aff] font-mono">POSTE:</span>
                        </div>
                        <span className="text-white font-mono font-bold">{reservationDetails.seat}</span>
                      </div>

                      <div className="flex items-center justify-between py-4 border-b border-[#2a2a50]">
                        <div className="flex items-center">
                          <span className="text-[#8a8aff] font-mono">ÉQUIPEMENT:</span>
                        </div>
                        <span className="text-white font-mono font-bold">{reservationDetails.equipment}</span>
                      </div>

                      <div className="flex items-center justify-between py-4 bg-[#080818] rounded-lg px-6">
                        <span className="text-[#00eeff] font-mono text-xl font-bold">TOTAL PAYÉ:</span>
                        <span className="text-[#00eeff] font-mono text-2xl font-bold">{reservationDetails.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Informations importantes */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                    <div className="flex items-start mb-6">
                      <Info className="h-6 w-6 text-[#b700ff] mt-1 mr-4 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-bold text-white font-mono mb-4 uppercase">
                          INFORMATIONS<span className="animate-pulse">_</span>IMPORTANTES
                        </h3>
                        <ul className="text-sm text-[#8a8aff] font-mono space-y-3">
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-[#00eeff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Arrivez 10 minutes avant votre créneau pour l'installation</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-[#00eeff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Annulation gratuite jusqu'à 2 heures avant le début</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-[#00eeff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Casque audio premium et périphériques fournis</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-[#00eeff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Boissons et snacks disponibles à l'accueil</span>
                          </li>
                          <li className="flex items-start">
                            <div className="w-2 h-2 bg-[#00eeff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            <span>Support technique disponible 24/7 sur place</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Contact et support */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-4 uppercase">
                      CONTACT<span className="animate-pulse">_</span>SUPPORT
                    </h3>
                    <div className="space-y-3 text-sm font-mono">
                      <div className="flex justify-between">
                        <span className="text-[#8a8aff]">TÉLÉPHONE:</span>
                        <span className="text-white">+33 1 23 45 67 89</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8a8aff]">EMAIL:</span>
                        <span className="text-white">support@gaming-zone.fr</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#8a8aff]">ADRESSE:</span>
                        <span className="text-white">42 Rue du Gaming, Paris</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Boutons d'action principaux */}
              <div className="flex justify-center mt-12 space-x-6">
                <Link href="/history">
                  <button className="px-8 py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300">
                    MES RÉSERVATIONS
                  </button>
                </Link>
                <Link href="/">
                  <button className="px-8 py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105 transition-all duration-300">
                    RETOUR À L'ACCUEIL
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; RESERVATION_CONFIRMED... &gt; QR_CODE_GENERATED... &gt; ACCESS_GRANTED... &gt;
              NEURAL_LINK_ESTABLISHED... &gt; GAMING_SESSION_READY...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
