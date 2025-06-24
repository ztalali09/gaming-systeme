"use client"

import { useState } from "react"
import { History, LogOut, User, Gamepad, Settings, Trophy, Clock, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  const [userName, setUserName] = useState("CYBER_GAMER_42")
  const [userLevel, setUserLevel] = useState(23)
  const [userPoints, setUserPoints] = useState(4750)

  // Données pour la version desktop
  const recentActivity = [
    { id: 1, action: "Session PS5 terminée", time: "Il y a 2h", points: "+150 PTS" },
    { id: 2, action: "Niveau 23 atteint", time: "Il y a 1 jour", points: "+500 PTS" },
    { id: 3, action: "Session PC Gaming", time: "Il y a 3 jours", points: "+200 PTS" },
  ]

  const stats = [
    { label: "Sessions totales", value: "47", icon: Gamepad },
    { label: "Temps de jeu", value: "156h", icon: Clock },
    { label: "Rang mensuel", value: "#12", icon: Trophy },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a18] overflow-hidden relative">
      {/* Version Mobile (max-width: 375px) */}
      <div className="lg:hidden max-w-[375px] mx-auto w-full">
        {/* Effets cyberpunk en arrière-plan */}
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
        <div className="px-4 py-2 flex justify-between items-center text-[#8a8aff] text-xs z-10">
          <div className="font-mono">21:37</div>
          <div className="flex items-center gap-1">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 20.5C16.4183 20.5 20 16.9183 20 12.5C20 8.08172 16.4183 4.5 12 4.5C7.58172 4.5 4 8.08172 4 12.5C4 16.9183 7.58172 20.5 12 20.5Z" />
            </svg>
          </div>
        </div>

        {/* Header avec logo */}
        <header className="pt-4 pb-6 px-6 z-10">
          <div className="text-center relative">
            <h1
              className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
              style={{ fontFamily: "'Orbitron', sans-serif", letterSpacing: "0.1em" }}
            >
              GAMING<span className="text-[#ff00d4]">_</span>ZONE
            </h1>
            <div className="absolute -inset-1 bg-gradient-to-r from-[#00eeff] to-[#b700ff] opacity-30 blur-sm -z-10"></div>
            <p className="mt-1 text-[#8a8aff] text-xs font-mono tracking-wider">SYSTEM.ACCESS.GRANTED</p>
          </div>
        </header>

        {/* Profil utilisateur */}
        <div className="px-6 z-10">
          <div className="bg-[#0c0c20] rounded-md border border-[#2a2a50] p-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00eeff]"></div>

            <div className="flex items-center">
              <div className="w-16 h-16 rounded-md bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
              <div className="ml-4">
                <div className="flex items-center">
                  <h2 className="text-[#00eeff] font-mono text-lg">{userName}</h2>
                  <span className="ml-2 text-xs text-[#8a8aff] font-mono border border-[#2a2a50] px-1 rounded-sm">
                    LVL {userLevel}
                  </span>
                </div>
                <div className="mt-1 flex items-center">
                  <div className="w-32 h-2 bg-[#080818] rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#00eeff] to-[#b700ff]" style={{ width: "65%" }}></div>
                  </div>
                  <span className="ml-2 text-xs text-[#8a8aff] font-mono">{userPoints} PTS</span>
                </div>
                <p className="text-xs text-[#8a8aff] font-mono mt-1">
                  STATUS: <span className="text-[#00eeff]">ONLINE</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu principal */}
        <div className="flex-1 px-6 py-8 z-10">
          <h2 className="text-[#8a8aff] font-mono text-sm mb-4 uppercase tracking-wider">
            MENU<span className="animate-pulse">_</span>PRINCIPAL
          </h2>

          <div className="grid gap-4">
            <Link href="/equipment" className="block">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden group hover:border-[#00eeff] transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055ff20] to-[#b700ff20] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center group-hover:from-[#00eeff] group-hover:to-[#d24dff] transition-all duration-300">
                    <Gamepad className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-[#00eeff] font-mono text-lg group-hover:text-white transition-colors duration-300">
                      RÉSERVER
                    </h3>
                    <p className="text-xs text-[#8a8aff] font-mono">Réserver une session de jeu</p>
                  </div>
                  <div className="ml-auto text-[#8a8aff] group-hover:text-[#00eeff] transition-colors duration-300">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#00eeff] to-[#b700ff] w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            </Link>

            <Link href="/account" className="block">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden group hover:border-[#00eeff] transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055ff20] to-[#b700ff20] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center group-hover:from-[#00eeff] group-hover:to-[#d24dff] transition-all duration-300">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-[#00eeff] font-mono text-lg group-hover:text-white transition-colors duration-300">
                      MON COMPTE
                    </h3>
                    <p className="text-xs text-[#8a8aff] font-mono">Gérer votre profil et paramètres</p>
                  </div>
                  <div className="ml-auto text-[#8a8aff] group-hover:text-[#00eeff] transition-colors duration-300">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#00eeff] to-[#b700ff] w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            </Link>

            <Link href="/history" className="block">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden group hover:border-[#00eeff] transition-all duration-300">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055ff20] to-[#b700ff20] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center group-hover:from-[#00eeff] group-hover:to-[#d24dff] transition-all duration-300">
                    <History className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-[#00eeff] font-mono text-lg group-hover:text-white transition-colors duration-300">
                      HISTORIQUE
                    </h3>
                    <p className="text-xs text-[#8a8aff] font-mono">Vos sessions précédentes</p>
                  </div>
                  <div className="ml-auto text-[#8a8aff] group-hover:text-[#00eeff] transition-colors duration-300">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-[#00eeff] to-[#b700ff] w-0 group-hover:w-full transition-all duration-500"></div>
              </div>
            </Link>
          </div>
        </div>

        {/* Bouton Déconnexion */}
        <div className="px-6 pb-8 z-10">
          <Link href="/">
            <Button
              variant="outline"
              className="w-full border border-[#2a2a50] text-[#ff3860] hover:text-white hover:bg-[#ff386020] hover:border-[#ff3860] font-mono flex items-center justify-center gap-2 py-5"
            >
              <LogOut className="w-5 h-5" />
              DÉCONNEXION
            </Button>
          </Link>
        </div>

        {/* Effet de scan */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00eeff10] to-transparent h-40 animate-scan"></div>
        </div>

        {/* Ligne de code décorative en bas */}
        <div className="w-full py-2 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; SESSION_ACTIVE... &gt; SYSTEM_ONLINE... &gt; WELCOME_USER_{userName}... &gt; GAMING_ZONE_V2.4.7...
          </div>
        </div>
      </div>

      {/* Version Desktop (lg et plus) */}
      <div className="hidden lg:flex min-h-screen">
        {/* Effets cyberpunk en arrière-plan pour desktop */}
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
          <div className="absolute top-[20%] right-[10%] w-[25%] h-[30%] rounded-full bg-[#b700ff] opacity-10 blur-[120px]"></div>
        </div>

        {/* Sidebar gauche */}
        <div className="w-80 bg-[#0c0c20] border-r border-[#2a2a50] flex flex-col relative z-10">
          {/* Header sidebar */}
          <div className="p-6 border-b border-[#2a2a50]">
            <h1
              className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase text-center"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              GAMING<span className="text-[#ff00d4]">_</span>ZONE
            </h1>
            <p className="text-[#8a8aff] text-xs font-mono text-center mt-1">NEURAL INTERFACE v2.4.7</p>
          </div>

          {/* Profil utilisateur étendu */}
          <div className="p-6 border-b border-[#2a2a50]">
            <div className="bg-[#080818] rounded-lg border border-[#2a2a50] p-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

              <div className="flex items-center mb-4">
                <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className="ml-3">
                  <h2 className="text-[#00eeff] font-mono text-sm font-bold">{userName}</h2>
                  <div className="flex items-center mt-1">
                    <span className="text-xs text-[#8a8aff] font-mono border border-[#2a2a50] px-2 py-0.5 rounded-sm">
                      LVL {userLevel}
                    </span>
                    <span className="ml-2 text-xs text-[#00ff7f] font-mono">ONLINE</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#8a8aff]">EXPÉRIENCE</span>
                  <span className="text-white">{userPoints} / 7500 PTS</span>
                </div>
                <div className="w-full h-2 bg-[#0a0a18] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#00eeff] to-[#b700ff]" style={{ width: "63%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation principale */}
          <div className="flex-1 p-6">
            <h3 className="text-[#8a8aff] font-mono text-xs uppercase tracking-wider mb-4">
              NAVIGATION<span className="animate-pulse">_</span>PRINCIPALE
            </h3>
            <nav className="space-y-2">
              <Link href="/equipment">
                <div className="flex items-center p-3 rounded-lg bg-[#080818] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 group">
                  <Gamepad className="w-5 h-5 text-[#8a8aff] group-hover:text-[#00eeff]" />
                  <span className="ml-3 text-white font-mono text-sm group-hover:text-[#00eeff]">RÉSERVER</span>
                </div>
              </Link>
              <Link href="/history">
                <div className="flex items-center p-3 rounded-lg bg-[#080818] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 group">
                  <History className="w-5 h-5 text-[#8a8aff] group-hover:text-[#00eeff]" />
                  <span className="ml-3 text-white font-mono text-sm group-hover:text-[#00eeff]">HISTORIQUE</span>
                </div>
              </Link>
              <Link href="/account">
                <div className="flex items-center p-3 rounded-lg bg-[#080818] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 group">
                  <User className="w-5 h-5 text-[#8a8aff] group-hover:text-[#00eeff]" />
                  <span className="ml-3 text-white font-mono text-sm group-hover:text-[#00eeff]">MON COMPTE</span>
                </div>
              </Link>
              <Link href="/settings">
                <div className="flex items-center p-3 rounded-lg bg-[#080818] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 group">
                  <Settings className="w-5 h-5 text-[#8a8aff] group-hover:text-[#00eeff]" />
                  <span className="ml-3 text-white font-mono text-sm group-hover:text-[#00eeff]">PARAMÈTRES</span>
                </div>
              </Link>
            </nav>
          </div>

          {/* Bouton déconnexion */}
          <div className="p-6 border-t border-[#2a2a50]">
            <Link href="/">
              <Button
                variant="outline"
                className="w-full border border-[#2a2a50] text-[#ff3860] hover:text-white hover:bg-[#ff386020] hover:border-[#ff3860] font-mono flex items-center justify-center gap-2 py-3"
              >
                <LogOut className="w-4 h-4" />
                DÉCONNEXION
              </Button>
            </Link>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="flex-1 flex flex-col">
          {/* Header principal */}
          <header className="bg-[#0c0c20] border-b border-[#2a2a50] p-6 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white font-mono">TABLEAU DE BORD</h1>
                <p className="text-[#8a8aff] text-sm font-mono mt-1">
                  Bienvenue, <span className="text-[#00eeff]">{userName}</span>
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">SYSTÈME</div>
                  <div className="text-lg font-mono text-[#00ff7f]">OPÉRATIONNEL</div>
                </div>
                <div className="w-3 h-3 bg-[#00ff7f] rounded-full animate-pulse"></div>
              </div>
            </div>
          </header>

          {/* Contenu principal dashboard */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
              {/* Statistiques */}
              {stats.map((stat, index) => {
                const IconComponent = stat.icon
                return (
                  <div
                    key={index}
                    className="bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-6 relative overflow-hidden hover:border-[#00eeff] transition-all duration-300"
                  >
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="ml-4">
                        <div className="text-2xl font-bold text-white font-mono">{stat.value}</div>
                        <div className="text-sm text-[#8a8aff] font-mono">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Actions rapides */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              <Link href="/equipment">
                <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-6 relative overflow-hidden group hover:border-[#00eeff] transition-all duration-300 cursor-pointer">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055ff10] to-[#b700ff10] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center mb-4 group-hover:from-[#00eeff] group-hover:to-[#d24dff] transition-all duration-300">
                      <Gamepad className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-mono mb-2 group-hover:text-[#00eeff]">
                      NOUVELLE RÉSERVATION
                    </h3>
                    <p className="text-[#8a8aff] text-sm font-mono">Réservez votre session de jeu maintenant</p>
                  </div>
                </div>
              </Link>

              <Link href="/history">
                <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-6 relative overflow-hidden group hover:border-[#00eeff] transition-all duration-300 cursor-pointer">
                  <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055ff10] to-[#b700ff10] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center mb-4 group-hover:from-[#00eeff] group-hover:to-[#d24dff] transition-all duration-300">
                      <History className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white font-mono mb-2 group-hover:text-[#00eeff]">
                      MES RÉSERVATIONS
                    </h3>
                    <p className="text-[#8a8aff] text-sm font-mono">Gérez vos sessions en cours et passées</p>
                  </div>
                </div>
              </Link>

              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-6 relative overflow-hidden group hover:border-[#00eeff] transition-all duration-300 cursor-pointer">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#0055ff10] to-[#b700ff10] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center mb-4 group-hover:from-[#00eeff] group-hover:to-[#d24dff] transition-all duration-300">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono mb-2 group-hover:text-[#00eeff]">
                    STATISTIQUES
                  </h3>
                  <p className="text-[#8a8aff] text-sm font-mono">Analysez vos performances de jeu</p>
                </div>
              </div>
            </div>

            {/* Activité récente */}
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-lg p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

              <h3 className="text-xl font-bold text-white font-mono mb-6">
                ACTIVITÉ<span className="animate-pulse">_</span>RÉCENTE
              </h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div
                    key={activity.id}
                    className="flex items-center justify-between p-4 bg-[#080818] rounded-lg border border-[#2a2a50]"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-[#00eeff] rounded-full mr-4"></div>
                      <div>
                        <div className="text-white font-mono text-sm">{activity.action}</div>
                        <div className="text-[#8a8aff] font-mono text-xs">{activity.time}</div>
                      </div>
                    </div>
                    <div className="text-[#00ff7f] font-mono text-sm font-bold">{activity.points}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer avec ligne de code */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; DASHBOARD_LOADED... &gt; SYSTEM_ONLINE... &gt; USER_AUTHENTICATED... &gt; NEURAL_INTERFACE_ACTIVE...
              &gt; GAMING_ZONE_V2.4.7_OPERATIONAL...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
