"use client"

import { useState, useEffect } from "react"
import { ArrowLeft, Home, Search, AlertTriangle, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function NotFoundPage() {
  const [glitchText, setGlitchText] = useState("404")
  const [scanProgress, setScanProgress] = useState(0)

  useEffect(() => {
    // Animation de glitch pour le texte 404
    const glitchInterval = setInterval(() => {
      const glitchChars = ["4", "0", "4", "█", "▓", "▒", "░", "■", "□", "▪", "▫"]
      const randomGlitch = Array.from(
        { length: 3 },
        () => glitchChars[Math.floor(Math.random() * glitchChars.length)],
      ).join("")

      setGlitchText(randomGlitch)

      setTimeout(() => setGlitchText("404"), 100)
    }, 2000)

    // Animation de scan
    const scanInterval = setInterval(() => {
      setScanProgress((prev) => (prev >= 100 ? 0 : prev + 1))
    }, 50)

    return () => {
      clearInterval(glitchInterval)
      clearInterval(scanInterval)
    }
  }, [])

  const suggestions = [
    { text: "Retour à l'accueil", href: "/", icon: Home },
    { text: "Rechercher", href: "/search", icon: Search },
    { text: "Mes réservations", href: "/history", icon: RefreshCw },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a18] overflow-hidden relative">
      {/* Version Mobile */}
      <div className="lg:hidden max-w-[375px] mx-auto w-full">
        {/* Effets cyberpunk */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={`h-${i}`} className="absolute h-px bg-[#ff3860] w-full" style={{ top: `${i * 5}%` }}></div>
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={`v-${i}`} className="absolute w-px bg-[#ff3860] h-full" style={{ left: `${i * 5}%` }}></div>
            ))}
          </div>
          <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[40%] rounded-full bg-[#ff3860] opacity-20 blur-[100px]"></div>
          <div className="absolute bottom-[-10%] right-[-20%] w-[80%] h-[50%] rounded-full bg-[#ff6b8a] opacity-20 blur-[100px]"></div>
        </div>

        {/* Status bar */}
        <div className="px-3 py-1 flex justify-between items-center text-[#8a8aff] text-xs z-10">
          <div className="font-mono">21:37</div>
          <div className="flex items-center">
            <AlertTriangle className="h-3 w-3 text-[#ff3860] mr-1" />
            <span className="text-[#ff3860]">ERROR</span>
          </div>
        </div>

        {/* Header */}
        <header className="pt-2 pb-1 px-4 z-10 flex items-center">
          <Link href="/" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="flex-1 text-center relative">
            <h1
              className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] tracking-wider uppercase"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              GAMING<span className="text-[#ff00d4]">_</span>ZONE
            </h1>
          </div>
        </header>

        {/* Contenu principal mobile */}
        <div className="flex-1 px-4 py-8 z-10 flex flex-col items-center justify-center text-center">
          {/* Code d'erreur avec effet glitch */}
          <div className="mb-8">
            <div
              className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] tracking-wider animate-glitch"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              {glitchText}
            </div>
            <div className="mt-2 text-[#ff3860] font-mono text-sm tracking-widest">
              ERREUR<span className="animate-pulse">_</span>SYSTÈME
            </div>
          </div>

          {/* Message d'erreur */}
          <div className="bg-[#0c0c20] border border-[#ff3860] rounded-md p-6 mb-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#ff3860]"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#ff6b8a]"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#ff6b8a]"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#ff3860]"></div>

            <div className="flex items-center mb-4">
              <AlertTriangle className="h-6 w-6 text-[#ff3860] mr-3" />
              <h2 className="text-[#ff3860] font-mono text-lg uppercase">ACCÈS REFUSÉ</h2>
            </div>

            <p className="text-white font-mono text-sm mb-4">
              La page que vous recherchez n'existe pas dans notre base de données.
            </p>

            <div className="text-[#8a8aff] font-mono text-xs">
              <div>ERREUR: PAGE_NOT_FOUND</div>
              <div>CODE: 0x404</div>
              <div>TIMESTAMP: {new Date().toISOString()}</div>
            </div>
          </div>

          {/* Barre de scan */}
          <div className="w-full mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#8a8aff] font-mono text-xs">SCAN EN COURS...</span>
              <span className="text-[#8a8aff] font-mono text-xs">{scanProgress}%</span>
            </div>
            <div className="w-full h-2 bg-[#0c0c20] border border-[#2a2a50] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] transition-all duration-75"
                style={{ width: `${scanProgress}%` }}
              ></div>
            </div>
          </div>

          {/* Suggestions */}
          <div className="w-full space-y-3">
            {suggestions.map((suggestion, index) => {
              const IconComponent = suggestion.icon
              return (
                <Link key={index} href={suggestion.href}>
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 hover:border-[#ff3860] transition-all duration-300 group">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-md bg-gradient-to-br from-[#ff3860] to-[#ff6b8a] flex items-center justify-center group-hover:from-[#ff6b8a] group-hover:to-[#ff9bb3] transition-all duration-300">
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                      <div className="ml-3">
                        <div className="text-white font-mono text-sm group-hover:text-[#ff3860] transition-colors duration-300">
                          {suggestion.text}
                        </div>
                      </div>
                      <div className="ml-auto text-[#8a8aff] group-hover:text-[#ff3860] transition-colors duration-300">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#ff3860] z-10">
          <div className="text-[#ff3860] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; ERROR_404... &gt; PAGE_NOT_FOUND... &gt; NEURAL_LINK_BROKEN... &gt; SYSTEM_RECOVERY_INITIATED...
          </div>
        </div>
      </div>

      {/* Version Desktop */}
      <div className="hidden lg:flex min-h-screen">
        {/* Effets cyberpunk desktop */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 opacity-3">
            {Array.from({ length: 40 }).map((_, i) => (
              <div key={`h-${i}`} className="absolute h-px bg-[#ff3860] w-full" style={{ top: `${i * 2.5}%` }}></div>
            ))}
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={`v-${i}`} className="absolute w-px bg-[#ff3860] h-full" style={{ left: `${i * 1.67}%` }}></div>
            ))}
          </div>
          <div className="absolute top-[-10%] left-[-5%] w-[30%] h-[40%] rounded-full bg-[#ff3860] opacity-15 blur-[150px]"></div>
          <div className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[50%] rounded-full bg-[#ff6b8a] opacity-15 blur-[150px]"></div>
        </div>

        {/* Header desktop */}
        <div className="w-full flex flex-col">
          <header className="bg-[#0c0c20] border-b border-[#ff3860] p-6 z-10">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              <div className="flex items-center">
                <Link href="/" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors mr-6">
                  <ArrowLeft className="h-6 w-6" />
                </Link>
                <div>
                  <h1
                    className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] tracking-wider uppercase"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    GAMING<span className="text-[#ff00d4]">_</span>ZONE
                  </h1>
                  <p className="text-[#8a8aff] text-sm font-mono">ERREUR SYSTÈME DÉTECTÉE</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">STATUT</div>
                  <div className="text-lg font-mono text-[#ff3860] flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    ERREUR 404
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center min-h-[70vh]">
                {/* Colonne gauche - Erreur */}
                <div className="text-center xl:text-left">
                  {/* Code d'erreur géant */}
                  <div className="mb-8">
                    <div
                      className="text-[12rem] font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] tracking-wider animate-glitch leading-none"
                      style={{ fontFamily: "'Orbitron', sans-serif" }}
                    >
                      {glitchText}
                    </div>
                    <div className="mt-4 text-[#ff3860] font-mono text-xl tracking-widest">
                      ERREUR<span className="animate-pulse">_</span>SYSTÈME<span className="animate-pulse">_</span>
                      CRITIQUE
                    </div>
                  </div>

                  {/* Message d'erreur détaillé */}
                  <div className="bg-[#0c0c20] border border-[#ff3860] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#ff3860]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#ff6b8a]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#ff6b8a]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#ff3860]"></div>

                    <div className="flex items-center mb-6">
                      <AlertTriangle className="h-8 w-8 text-[#ff3860] mr-4" />
                      <h2 className="text-2xl font-bold text-[#ff3860] font-mono uppercase">
                        ACCÈS<span className="animate-pulse">_</span>REFUSÉ
                      </h2>
                    </div>

                    <p className="text-white font-mono text-lg mb-6 leading-relaxed">
                      La page que vous recherchez n'existe pas dans notre base de données neural. Il est possible
                      qu'elle ait été déplacée, supprimée ou que l'URL soit incorrecte.
                    </p>

                    <div className="bg-[#080818] border border-[#2a2a50] rounded-lg p-4">
                      <div className="text-[#8a8aff] font-mono text-sm space-y-1">
                        <div>ERREUR: PAGE_NOT_FOUND</div>
                        <div>CODE: 0x404</div>
                        <div>TIMESTAMP: {new Date().toISOString()}</div>
                        <div>USER_AGENT: NEURAL_INTERFACE_v2.4.7</div>
                        <div>STATUS: CONNEXION_PERDUE</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colonne droite - Actions et scan */}
                <div className="space-y-8">
                  {/* Scan système */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      DIAGNOSTIC<span className="animate-pulse">_</span>SYSTÈME
                    </h3>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[#8a8aff] font-mono text-sm">SCAN EN COURS...</span>
                        <span className="text-[#8a8aff] font-mono text-sm">{scanProgress}%</span>
                      </div>
                      <div className="w-full h-3 bg-[#080818] border border-[#2a2a50] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] transition-all duration-75"
                          style={{ width: `${scanProgress}%` }}
                        ></div>
                      </div>

                      <div className="mt-6 space-y-2 text-sm font-mono">
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-[#00ff7f] rounded-full mr-3"></div>
                          <span className="text-[#8a8aff]">Connexion réseau: </span>
                          <span className="text-[#00ff7f]">STABLE</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-[#00ff7f] rounded-full mr-3"></div>
                          <span className="text-[#8a8aff]">Base de données: </span>
                          <span className="text-[#00ff7f]">OPÉRATIONNELLE</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-[#ff3860] rounded-full mr-3"></div>
                          <span className="text-[#8a8aff]">Page demandée: </span>
                          <span className="text-[#ff3860]">INTROUVABLE</span>
                        </div>
                        <div className="flex items-center">
                          <div className="w-2 h-2 bg-[#ffb347] rounded-full mr-3"></div>
                          <span className="text-[#8a8aff]">Redirection: </span>
                          <span className="text-[#ffb347]">EN ATTENTE</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions de récupération */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      ACTIONS<span className="animate-pulse">_</span>DE RÉCUPÉRATION
                    </h3>

                    <div className="space-y-4">
                      {suggestions.map((suggestion, index) => {
                        const IconComponent = suggestion.icon
                        return (
                          <Link key={index} href={suggestion.href}>
                            <div className="p-4 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#ff3860] transition-all duration-300 group cursor-pointer">
                              <div className="flex items-center">
                                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#ff3860] to-[#ff6b8a] flex items-center justify-center group-hover:from-[#ff6b8a] group-hover:to-[#ff9bb3] transition-all duration-300">
                                  <IconComponent className="w-6 h-6 text-white" />
                                </div>
                                <div className="ml-4 flex-1">
                                  <div className="text-white font-mono text-sm font-bold group-hover:text-[#ff3860] transition-colors duration-300">
                                    {suggestion.text}
                                  </div>
                                  <div className="text-[#8a8aff] font-mono text-xs">Cliquez pour accéder</div>
                                </div>
                                <div className="ml-auto text-[#8a8aff] group-hover:text-[#ff3860] transition-colors duration-300">
                                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M9 5l7 7-7 7"
                                    />
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  </div>

                  {/* Bouton de retour principal */}
                  <div className="text-center">
                    <Link href="/">
                      <button className="px-8 py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#ff3860] to-[#ff6b8a] hover:from-[#ff6b8a] hover:to-[#ff9bb3] hover:scale-105 transition-all duration-300 flex items-center mx-auto">
                        <Home className="h-5 w-5 mr-2" />
                        RETOUR À LA BASE
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#ff3860] p-4 z-10">
            <div className="text-[#ff3860] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; ERROR_404_DETECTED... &gt; PAGE_NOT_FOUND... &gt; NEURAL_LINK_DISRUPTED... &gt;
              SYSTEM_RECOVERY_PROTOCOL_ACTIVE... &gt; REDIRECTING_TO_SAFE_ZONE...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
