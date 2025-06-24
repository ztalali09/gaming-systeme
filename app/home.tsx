"use client"

import { useState } from "react"
import { History, LogOut, User, Gamepad } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function HomePage() {
  const [userName, setUserName] = useState("CYBER_GAMER_42")
  const [userLevel, setUserLevel] = useState(23)
  const [userPoints, setUserPoints] = useState(4750)

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a18] overflow-hidden relative">
      {/* Effets cyberpunk en arrière-plan */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grille cyber */}
        <div className="absolute inset-0 opacity-5">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={`h-${i}`} className="absolute h-px bg-[#00eeff] w-full" style={{ top: `${i * 5}%` }}></div>
          ))}
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={`v-${i}`} className="absolute w-px bg-[#00eeff] h-full" style={{ left: `${i * 5}%` }}></div>
          ))}
        </div>

        {/* Cercles lumineux */}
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
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18 9.5V14.5H21V9.5H18Z" />
            <path d="M13 9.5V14.5H16V9.5H13Z" />
            <path d="M8 9.5V14.5H11V9.5H8Z" />
            <path d="M3 9.5V14.5H6V9.5H3Z" />
          </svg>
          <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.5 7.5H4.5C3.4 7.5 2.5 8.4 2.5 9.5V14.5C2.5 15.6 3.4 16.5 4.5 16.5H19.5C20.6 16.5 21.5 15.6 21.5 14.5V9.5C21.5 8.4 20.6 7.5 19.5 7.5ZM17 14.5H7C6.45 14.5 6 14.05 6 13.5V10.5C6 9.95 6.45 9.5 7 9.5H17C17.55 9.5 18 9.95 18 10.5V13.5C18 14.05 17.55 14.5 17 14.5Z" />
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
          {/* Coins cyberpunk */}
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
          {/* Bouton Réserver */}
          <Link href="/reservation" className="block">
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

          {/* Bouton Mon compte */}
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

          {/* Bouton Historique */}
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
        <Button
          variant="outline"
          className="w-full border border-[#2a2a50] text-[#ff3860] hover:text-white hover:bg-[#ff386020] hover:border-[#ff3860] font-mono flex items-center justify-center gap-2 py-5"
        >
          <LogOut className="w-5 h-5" />
          DÉCONNEXION
        </Button>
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
  )
}
