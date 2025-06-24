"use client"

import type React from "react"
import { useState } from "react"
import {
  ArrowLeft,
  Clock,
  Calendar,
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  ExternalLink,
  Filter,
  Search,
  Download,
} from "lucide-react"
import Link from "next/link"

export default function ReservationsHistoryPage() {
  const [expandedReservations, setExpandedReservations] = useState<string[]>([])
  const [showExtendOptions, setShowExtendOptions] = useState<string | null>(null)
  const [showCancelConfirm, setShowCancelConfirm] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")

  const upcomingReservations = [
    {
      id: "GZ-2405-8F3A",
      equipment: "PS5",
      date: "17/05",
      time: "14:00",
      duration: "2 heures",
      seat: "#7",
      price: "18€",
      status: "cancelled",
      canExtend: false,
      canCancel: false,
    },
    {
      id: "GZ-2505-9B2C",
      equipment: "PC Gaming",
      date: "25/05",
      time: "18:00",
      duration: "3 heures",
      seat: "#3",
      price: "24€",
      status: "confirmed",
      canExtend: true,
      canCancel: true,
    },
  ]

  const pastReservations = [
    {
      id: "GZ-1005-3D7E",
      equipment: "Xbox Series X",
      date: "10/05",
      time: "20:00",
      duration: "2 heures",
      seat: "#12",
      price: "18€",
      status: "completed",
      canExtend: false,
      canCancel: false,
    },
    {
      id: "GZ-0505-1A4F",
      equipment: "PS5",
      date: "05/05",
      time: "16:00",
      duration: "1 heure",
      seat: "#5",
      price: "10€",
      status: "completed",
      canExtend: false,
      canCancel: false,
    },
    {
      id: "GZ-0105-5C9D",
      equipment: "PC Gaming",
      date: "01/05",
      time: "10:00",
      duration: "4 heures",
      seat: "#8",
      price: "32€",
      status: "cancelled",
      canExtend: false,
      canCancel: false,
    },
  ]

  const toggleExpand = (id: string) => {
    setExpandedReservations((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
    if (showExtendOptions !== id) setShowExtendOptions(null)
    if (showCancelConfirm !== id) setShowCancelConfirm(null)
  }

  const toggleExtendOptions = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setShowExtendOptions(showExtendOptions === id ? null : id)
    setShowCancelConfirm(null)
  }

  const toggleCancelConfirm = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setShowCancelConfirm(showCancelConfirm === id ? null : id)
    setShowExtendOptions(null)
  }

  const extendReservation = (id: string, duration: number, e: React.MouseEvent) => {
    e.stopPropagation()
    console.log(`Prolonger la réservation ${id} de ${duration} heure(s)`)

    // Simulation de l'extension
    alert(`Réservation ${id} prolongée de ${duration}h`)
    setShowExtendOptions(null)
  }

  const cancelReservation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()

    if (confirm("Êtes-vous sûr de vouloir annuler cette réservation ?")) {
      console.log(`Annuler la réservation ${id}`)
      alert(`Réservation ${id} annulée avec succès`)
    }

    setShowCancelConfirm(null)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "text-[#00eeff]"
      case "in-progress":
        return "text-[#00ff7f]"
      case "completed":
        return "text-[#8a8aff]"
      case "cancelled":
        return "text-[#ff3860]"
      default:
        return "text-white"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "confirmed":
        return "CONFIRMÉE"
      case "in-progress":
        return "EN COURS"
      case "completed":
        return "TERMINÉE"
      case "cancelled":
        return "ANNULÉE"
      default:
        return status.toUpperCase()
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-[#00eeff20] border-[#00eeff]"
      case "in-progress":
        return "bg-[#00ff7f20] border-[#00ff7f]"
      case "completed":
        return "bg-[#8a8aff20] border-[#8a8aff]"
      case "cancelled":
        return "bg-[#ff386020] border-[#ff3860]"
      default:
        return "bg-[#2a2a50] border-[#2a2a50]"
    }
  }

  const allReservations = [...upcomingReservations, ...pastReservations]
  const filteredReservations = allReservations.filter((reservation) => {
    const matchesStatus = filterStatus === "all" || reservation.status === filterStatus
    const matchesSearch =
      reservation.equipment.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reservation.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  const handleFilterChange = (status: string) => {
    setFilterStatus(status)
    console.log(`Filtre appliqué: ${status}`)
  }

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    console.log(`Recherche: ${term}`)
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
        <div className="px-4 pt-1 pb-2 z-10">
          <h2 className="text-[#00eeff] font-mono text-lg uppercase tracking-widest text-center">
            MES<span className="animate-pulse">_</span>RÉSERVATIONS
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          {/* Réservations à venir */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Calendar className="h-4 w-4 text-[#b700ff]" />
              <h3 className="text-[#8a8aff] font-mono text-sm uppercase ml-2">RÉSERVATIONS À VENIR</h3>
            </div>

            <div className="space-y-3">
              {upcomingReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="bg-[#0c0c20] border border-[#2a2a50] rounded-md relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

                  <div
                    className="p-3 flex items-center justify-between cursor-pointer"
                    onClick={() => toggleExpand(reservation.id)}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-2 h-2 rounded-full mr-2 ${
                          reservation.status === "cancelled" ? "bg-[#ff3860]" : "bg-[#00eeff]"
                        }`}
                      ></div>
                      <div>
                        <div className="text-white font-mono text-sm">{reservation.equipment}</div>
                        <div className="text-[#8a8aff] text-xs font-mono">
                          {reservation.date} • {reservation.time}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`text-xs font-mono mr-2 ${getStatusColor(reservation.status)}`}>
                        {getStatusText(reservation.status)}
                      </span>
                      {expandedReservations.includes(reservation.id) ? (
                        <ChevronUp className="h-4 w-4 text-[#8a8aff]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#8a8aff]" />
                      )}
                    </div>
                  </div>

                  {expandedReservations.includes(reservation.id) && (
                    <div className="px-3 pb-3 border-t border-[#2a2a50]">
                      <div className="pt-3 grid grid-cols-2 gap-2 text-xs font-mono">
                        <div>
                          <span className="text-[#8a8aff]">ID:</span>
                          <div className="text-white">{reservation.id}</div>
                        </div>
                        <div>
                          <span className="text-[#8a8aff]">POSTE:</span>
                          <div className="text-white">{reservation.seat}</div>
                        </div>
                        <div>
                          <span className="text-[#8a8aff]">DURÉE:</span>
                          <div className="text-white">{reservation.duration}</div>
                        </div>
                        <div>
                          <span className="text-[#8a8aff]">PRIX:</span>
                          <div className="text-white">{reservation.price}</div>
                        </div>
                      </div>

                      <div className="mt-3 flex gap-2">
                        {reservation.canExtend && (
                          <div className="relative">
                            <button
                              onClick={(e) => toggleExtendOptions(reservation.id, e)}
                              className="py-1.5 px-3 rounded-sm text-xs font-mono bg-[#1a1a30] text-[#00eeff] border border-[#2a2a50] hover:border-[#00eeff] transition-colors flex items-center"
                            >
                              <Plus className="h-3 w-3 mr-1" />
                              PROLONGER
                            </button>

                            {showExtendOptions === reservation.id && (
                              <div className="absolute top-full left-0 mt-1 bg-[#0c0c20] border border-[#2a2a50] rounded-md p-2 z-20 w-32">
                                <div className="text-xs text-[#8a8aff] font-mono mb-1">Durée:</div>
                                <div className="grid grid-cols-2 gap-1">
                                  <button
                                    onClick={(e) => extendReservation(reservation.id, 1, e)}
                                    className="py-1 px-2 text-xs font-mono bg-[#1a1a30] text-white hover:bg-[#2a2a50] rounded-sm"
                                  >
                                    +1h
                                  </button>
                                  <button
                                    onClick={(e) => extendReservation(reservation.id, 2, e)}
                                    className="py-1 px-2 text-xs font-mono bg-[#1a1a30] text-white hover:bg-[#2a2a50] rounded-sm"
                                  >
                                    +2h
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {reservation.canCancel && (
                          <div className="relative">
                            <button
                              onClick={(e) => toggleCancelConfirm(reservation.id, e)}
                              className="py-1.5 px-3 rounded-sm text-xs font-mono bg-[#1a1a30] text-[#ff3860] border border-[#2a2a50] hover:border-[#ff3860] transition-colors flex items-center"
                            >
                              <Trash2 className="h-3 w-3 mr-1" />
                              ANNULER
                            </button>

                            {showCancelConfirm === reservation.id && (
                              <div className="absolute top-full right-0 mt-1 bg-[#0c0c20] border border-[#2a2a50] rounded-md p-2 z-20 w-48">
                                <div className="text-xs text-[#8a8aff] font-mono mb-2">Confirmer l'annulation?</div>
                                <div className="flex gap-2">
                                  <button
                                    onClick={(e) => cancelReservation(reservation.id, e)}
                                    className="py-1 px-2 text-xs font-mono bg-[#ff386020] text-[#ff3860] border border-[#ff3860] rounded-sm flex-1 hover:bg-[#ff386030]"
                                  >
                                    OUI
                                  </button>
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation()
                                      setShowCancelConfirm(null)
                                    }}
                                    className="py-1 px-2 text-xs font-mono bg-[#1a1a30] text-white hover:bg-[#2a2a50] rounded-sm flex-1"
                                  >
                                    NON
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        <Link href={`/reservation/${reservation.id}`} className="ml-auto">
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="py-1.5 px-3 rounded-sm text-xs font-mono bg-[#1a1a30] text-white border border-[#2a2a50] hover:border-[#8a8aff] transition-colors flex items-center"
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            DÉTAILS
                          </button>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Historique des réservations */}
          <div className="mb-4">
            <div className="flex items-center mb-2">
              <Clock className="h-4 w-4 text-[#b700ff]" />
              <h3 className="text-[#8a8aff] font-mono text-sm uppercase ml-2">HISTORIQUE</h3>
            </div>

            <div className="space-y-3">
              {pastReservations.map((reservation) => (
                <div
                  key={reservation.id}
                  className="bg-[#0c0c20] border border-[#2a2a50] rounded-md relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
                  <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
                  <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

                  <div
                    className="p-3 flex items-center justify-between cursor-pointer"
                    onClick={() => toggleExpand(reservation.id)}
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-2 h-2 rounded-full mr-2 ${
                          reservation.status === "cancelled" ? "bg-[#ff3860]" : "bg-[#8a8aff]"
                        }`}
                      ></div>
                      <div>
                        <div className="text-white font-mono text-sm">{reservation.equipment}</div>
                        <div className="text-[#8a8aff] text-xs font-mono">
                          {reservation.date} • {reservation.time}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <span className={`text-xs font-mono mr-2 ${getStatusColor(reservation.status)}`}>
                        {getStatusText(reservation.status)}
                      </span>
                      {expandedReservations.includes(reservation.id) ? (
                        <ChevronUp className="h-4 w-4 text-[#8a8aff]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#8a8aff]" />
                      )}
                    </div>
                  </div>

                  {expandedReservations.includes(reservation.id) && (
                    <div className="px-3 pb-3 border-t border-[#2a2a50]">
                      <div className="pt-3 grid grid-cols-2 gap-2 text-xs font-mono">
                        <div>
                          <span className="text-[#8a8aff]">ID:</span>
                          <div className="text-white">{reservation.id}</div>
                        </div>
                        <div>
                          <span className="text-[#8a8aff]">POSTE:</span>
                          <div className="text-white">{reservation.seat}</div>
                        </div>
                        <div>
                          <span className="text-[#8a8aff]">DURÉE:</span>
                          <div className="text-white">{reservation.duration}</div>
                        </div>
                        <div>
                          <span className="text-[#8a8aff]">PRIX:</span>
                          <div className="text-white">{reservation.price}</div>
                        </div>
                      </div>

                      <div className="mt-3 flex justify-end">
                        <Link href={`/reservation/${reservation.id}`}>
                          <button
                            onClick={(e) => e.stopPropagation()}
                            className="py-1.5 px-3 rounded-sm text-xs font-mono bg-[#1a1a30] text-white border border-[#2a2a50] hover:border-[#8a8aff] transition-colors flex items-center"
                          >
                            <ExternalLink className="h-3 w-3 mr-1" />
                            DÉTAILS
                          </button>
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bouton Nouvelle réservation mobile */}
        <div className="px-4 pb-6 z-10">
          <Link href="/equipment">
            <button className="w-full py-3 rounded-md font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center text-sm">
              NOUVELLE RÉSERVATION
            </button>
          </Link>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; LOADING_RESERVATIONS... &gt; CHECKING_STATUS... &gt; DATA_RETRIEVED...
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
                  <p className="text-[#8a8aff] text-sm font-mono">GESTION DES RÉSERVATIONS</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">TOTAL RÉSERVATIONS</div>
                  <div className="text-lg font-mono text-[#00eeff]">{allReservations.length}</div>
                </div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* Barre de recherche et filtres */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <div className="flex items-center space-x-4">
                      <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#8a8aff]" />
                        <input
                          type="text"
                          placeholder="Rechercher par équipement ou ID..."
                          value={searchTerm}
                          onChange={(e) => handleSearch(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                        />
                      </div>
                      <div className="relative">
                        <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#8a8aff]" />
                        <select
                          value={filterStatus}
                          onChange={(e) => handleFilterChange(e.target.value)}
                          className="pl-10 pr-8 py-3 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors appearance-none"
                        >
                          <option value="all">Tous les statuts</option>
                          <option value="confirmed">Confirmées</option>
                          <option value="completed">Terminées</option>
                          <option value="cancelled">Annulées</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>

                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-mono text-lg font-bold">ACTIONS RAPIDES</h3>
                      <p className="text-[#8a8aff] text-sm font-mono">Gestion des données</p>
                    </div>
                    <button className="p-3 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors">
                      <Download className="h-5 w-5 text-[#8a8aff]" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Liste des réservations */}
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                {/* Header du tableau */}
                <div className="p-6 border-b border-[#2a2a50]">
                  <h3 className="text-xl font-bold text-white font-mono uppercase">
                    HISTORIQUE<span className="animate-pulse">_</span>COMPLET
                  </h3>
                  <p className="text-[#8a8aff] text-sm font-mono mt-1">
                    {filteredReservations.length} réservation(s) trouvée(s)
                  </p>
                </div>

                {/* Tableau des réservations */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-[#080818] border-b border-[#2a2a50]">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          ID
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Équipement
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Date & Heure
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Durée
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Poste
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Prix
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Statut
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2a2a50]">
                      {filteredReservations.map((reservation) => (
                        <tr key={reservation.id} className="hover:bg-[#080818] transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-white">{reservation.id}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-white">{reservation.equipment}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-white">
                              {reservation.date} à {reservation.time}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-white">{reservation.duration}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-white">{reservation.seat}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-mono text-white font-bold">{reservation.price}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-3 py-1 text-xs font-mono rounded-full border ${getStatusBadgeColor(reservation.status)} ${getStatusColor(reservation.status)}`}
                            >
                              {getStatusText(reservation.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center space-x-2">
                              {reservation.canExtend && (
                                <div className="relative">
                                  <button
                                    onClick={(e) => toggleExtendOptions(reservation.id, e)}
                                    className="p-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors"
                                    title="Prolonger"
                                  >
                                    <Plus className="h-4 w-4 text-[#00eeff]" />
                                  </button>

                                  {showExtendOptions === reservation.id && (
                                    <div className="absolute top-full right-0 mt-2 bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-3 z-20 w-40">
                                      <div className="text-xs text-[#8a8aff] font-mono mb-2">Prolonger de:</div>
                                      <div className="grid grid-cols-2 gap-2">
                                        <button
                                          onClick={(e) => extendReservation(reservation.id, 1, e)}
                                          className="py-2 px-3 text-xs font-mono bg-[#080818] text-white hover:bg-[#2a2a50] rounded border border-[#2a2a50]"
                                        >
                                          +1h
                                        </button>
                                        <button
                                          onClick={(e) => extendReservation(reservation.id, 2, e)}
                                          className="py-2 px-3 text-xs font-mono bg-[#080818] text-white hover:bg-[#2a2a50] rounded border border-[#2a2a50]"
                                        >
                                          +2h
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}

                              {reservation.canCancel && (
                                <div className="relative">
                                  <button
                                    onClick={(e) => toggleCancelConfirm(reservation.id, e)}
                                    className="p-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#ff3860] transition-colors"
                                    title="Annuler"
                                  >
                                    <Trash2 className="h-4 w-4 text-[#ff3860]" />
                                  </button>

                                  {showCancelConfirm === reservation.id && (
                                    <div className="absolute top-full right-0 mt-2 bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-3 z-20 w-48">
                                      <div className="text-xs text-[#8a8aff] font-mono mb-3">
                                        Confirmer l'annulation?
                                      </div>
                                      <div className="flex gap-2">
                                        <button
                                          onClick={(e) => cancelReservation(reservation.id, e)}
                                          className="py-2 px-3 text-xs font-mono bg-[#ff386020] text-[#ff3860] border border-[#ff3860] rounded flex-1 hover:bg-[#ff386030]"
                                        >
                                          CONFIRMER
                                        </button>
                                        <button
                                          onClick={(e) => {
                                            e.stopPropagation()
                                            setShowCancelConfirm(null)
                                          }}
                                          className="py-2 px-3 text-xs font-mono bg-[#080818] text-white hover:bg-[#2a2a50] border border-[#2a2a50] rounded flex-1"
                                        >
                                          ANNULER
                                        </button>
                                      </div>
                                    </div>
                                  )}
                                </div>
                              )}

                              <Link href={`/reservation/${reservation.id}`}>
                                <button
                                  className="p-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#8a8aff] transition-colors"
                                  title="Voir détails"
                                >
                                  <ExternalLink className="h-4 w-4 text-[#8a8aff]" />
                                </button>
                              </Link>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {filteredReservations.length === 0 && (
                  <div className="p-12 text-center">
                    <div className="text-[#8a8aff] font-mono text-lg mb-4">AUCUNE RÉSERVATION TROUVÉE</div>
                    <p className="text-[#8a8aff] font-mono text-sm">
                      Aucune réservation ne correspond à vos critères de recherche.
                    </p>
                  </div>
                )}
              </div>

              {/* Bouton Nouvelle réservation desktop */}
              <div className="flex justify-center mt-8">
                <Link href="/equipment">
                  <button className="px-8 py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105 transition-all duration-300 flex items-center">
                    <Plus className="h-5 w-5 mr-2" />
                    NOUVELLE RÉSERVATION
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; RESERVATION_HISTORY_LOADED... &gt; DATA_SYNCHRONIZED... &gt; NEURAL_INTERFACE_ACTIVE... &gt;
              MANAGE_YOUR_SESSIONS...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
