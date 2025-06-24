"use client"

import type React from "react"
import { useState } from "react"
import { Eye, EyeOff, User, Lock, Shield, Zap, Users } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    setTimeout(() => {
      setIsLoading(false)
      window.location.href = "/home"
    }, 1500)
  }

  const features = [
    {
      icon: Shield,
      title: "SÉCURITÉ AVANCÉE",
      description: "Authentification biométrique et chiffrement neural",
    },
    {
      icon: Zap,
      title: "ACCÈS INSTANTANÉ",
      description: "Connexion ultra-rapide à votre profil gaming",
    },
    {
      icon: Users,
      title: "COMMUNAUTÉ",
      description: "Rejoignez 50,000+ gamers connectés",
    },
  ]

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
        <header className="pt-8 pb-12 px-4 z-10 text-center">
          <h1
            className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            GAMING<span className="text-[#ff00d4]">_</span>ZONE
          </h1>
          <p className="mt-2 text-[#8a8aff] text-sm font-mono">NEURAL INTERFACE LOGIN</p>
        </header>

        {/* Formulaire de connexion mobile */}
        <div className="flex-1 px-6 z-10">
          <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-6 relative overflow-hidden">
            {/* Coins cyberpunk */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00eeff]"></div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1">
                <label htmlFor="username" className="block text-[#8a8aff] text-sm font-mono uppercase">
                  Nom d'utilisateur
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <User className="h-5 w-5 text-[#8a8aff]" />
                  </div>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="w-full py-3 pl-12 pr-4 bg-[#080818] border border-[#2a2a50] rounded-md text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                    placeholder="Entrez votre nom d'utilisateur"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="password" className="block text-[#8a8aff] text-sm font-mono uppercase">
                  Mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <Lock className="h-5 w-5 text-[#8a8aff]" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full py-3 pl-12 pr-12 bg-[#080818] border border-[#2a2a50] rounded-md text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                    placeholder="Entrez votre mot de passe"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#8a8aff] hover:text-[#00eeff] transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 rounded-md font-mono uppercase tracking-wider text-white transition-all duration-300 ${
                  isLoading
                    ? "bg-gradient-to-r from-[#0055ff80] to-[#b700ff80]"
                    : "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff]"
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <svg
                      className="animate-spin h-5 w-5 text-white mr-2"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    CONNEXION...
                  </div>
                ) : (
                  "SE CONNECTER"
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                href="/forgot-password"
                className="text-[#8a8aff] text-sm font-mono hover:text-[#00eeff] transition-colors"
              >
                Mot de passe oublié?
              </Link>
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-[#8a8aff] text-sm font-mono">
              Pas encore de compte?{" "}
              <Link href="/signup" className="text-[#00eeff] hover:underline">
                S'inscrire
              </Link>
            </p>
          </div>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-2 bg-[#080818] border-t border-[#2a2a50] z-10 mt-8">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; AUTHENTICATING_USER... &gt; CHECKING_CREDENTIALS... &gt; NEURAL_LINK_ESTABLISHED...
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

        <div className="w-full flex">
          {/* Colonne gauche - Informations */}
          <div className="w-1/2 bg-[#0c0c20] border-r border-[#2a2a50] flex flex-col justify-center p-12 relative z-10">
            <div className="max-w-lg">
              <h1
                className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase mb-4"
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                GAMING<span className="text-[#ff00d4]">_</span>ZONE
              </h1>
              <p className="text-[#8a8aff] text-lg font-mono mb-8">INTERFACE NEURAL DE CONNEXION</p>
              <p className="text-white font-mono text-sm mb-12 leading-relaxed">
                Connectez-vous à votre compte pour accéder à l'écosystème gaming le plus avancé. Gérez vos réservations,
                consultez vos statistiques et rejoignez la communauté.
              </p>

              <div className="space-y-6">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon
                  return (
                    <div key={index} className="flex items-start">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center mr-4 flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-white font-mono text-sm font-bold mb-1">{feature.title}</h3>
                        <p className="text-[#8a8aff] font-mono text-xs">{feature.description}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="mt-12 p-6 bg-[#080818] border border-[#2a2a50] rounded-xl">
                <h3 className="text-white font-mono text-sm font-bold mb-3">STATISTIQUES EN TEMPS RÉEL</h3>
                <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <div className="text-[#8a8aff]">UTILISATEURS ACTIFS</div>
                    <div className="text-[#00eeff] text-lg font-bold">2,847</div>
                  </div>
                  <div>
                    <div className="text-[#8a8aff]">SESSIONS EN COURS</div>
                    <div className="text-[#00ff7f] text-lg font-bold">156</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Colonne droite - Formulaire */}
          <div className="w-1/2 flex flex-col justify-center p-12 relative z-10">
            <div className="max-w-md mx-auto w-full">
              {/* Header formulaire */}
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white font-mono mb-4">
                  CONNEXION<span className="animate-pulse">_</span>SÉCURISÉE
                </h2>
                <p className="text-[#8a8aff] text-sm font-mono">Authentifiez-vous pour accéder à votre interface</p>
              </div>

              {/* Formulaire desktop */}
              <div className="bg-[#080818] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="username" className="block text-[#8a8aff] text-sm font-mono uppercase">
                      Nom d'utilisateur
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                        <User className="h-5 w-5 text-[#8a8aff]" />
                      </div>
                      <input
                        type="text"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full py-4 pl-12 pr-4 bg-[#0c0c20] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                        placeholder="Entrez votre nom d'utilisateur"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="password" className="block text-[#8a8aff] text-sm font-mono uppercase">
                      Mot de passe
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                        <Lock className="h-5 w-5 text-[#8a8aff]" />
                      </div>
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full py-4 pl-12 pr-12 bg-[#0c0c20] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                        placeholder="Entrez votre mot de passe"
                        required
                      />
                      <button
                        type="button"
                        className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#8a8aff] hover:text-[#00eeff] transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full py-4 rounded-xl font-mono uppercase tracking-wider text-white transition-all duration-300 ${
                      isLoading
                        ? "bg-gradient-to-r from-[#0055ff80] to-[#b700ff80]"
                        : "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105"
                    }`}
                  >
                    {isLoading ? (
                      <div className="flex items-center justify-center">
                        <svg
                          className="animate-spin h-6 w-6 text-white mr-3"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        AUTHENTIFICATION EN COURS...
                      </div>
                    ) : (
                      "SE CONNECTER"
                    )}
                  </button>
                </form>

                <div className="mt-8 text-center">
                  <Link
                    href="/forgot-password"
                    className="text-[#8a8aff] text-sm font-mono hover:text-[#00eeff] transition-colors"
                  >
                    Mot de passe oublié?
                  </Link>
                </div>
              </div>

              {/* Options supplémentaires */}
              <div className="mt-8 space-y-4">
                <div className="text-center">
                  <p className="text-[#8a8aff] text-sm font-mono">
                    Pas encore de compte?{" "}
                    <Link href="/signup" className="text-[#00eeff] hover:underline">
                      Créer un compte
                    </Link>
                  </p>
                </div>

                <div className="flex items-center justify-center space-x-4">
                  <div className="h-px bg-[#2a2a50] flex-1"></div>
                  <span className="text-[#8a8aff] text-xs font-mono">CONNEXION RAPIDE</span>
                  <div className="h-px bg-[#2a2a50] flex-1"></div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="py-3 px-4 bg-[#0c0c20] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors flex items-center justify-center">
                    <span className="text-[#8a8aff] font-mono text-sm">BIOMÉTRIE</span>
                  </button>
                  <button className="py-3 px-4 bg-[#0c0c20] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors flex items-center justify-center">
                    <span className="text-[#8a8aff] font-mono text-sm">QR CODE</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer desktop */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
            &gt; NEURAL_AUTHENTICATION_READY... &gt; SECURE_CONNECTION_ESTABLISHED... &gt; GAMING_INTERFACE_STANDBY...
            &gt; WELCOME_TO_THE_MATRIX...
          </div>
        </div>
      </div>
    </div>
  )
}
