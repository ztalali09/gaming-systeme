"use client"

import type React from "react"
import { useState } from "react"
import { ArrowLeft, Eye, EyeOff, Check, AlertCircle, User, Mail, Lock, Gamepad, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    gamertag: "",
    favoriteConsole: "ps5",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [formStep, setFormStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.username.trim()) {
      newErrors.username = "Nom d'utilisateur requis"
    } else if (formData.username.length < 3) {
      newErrors.username = "3 caractères minimum"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email requis"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email invalide"
    }

    if (!formData.password) {
      newErrors.password = "Mot de passe requis"
    } else if (formData.password.length < 6) {
      newErrors.password = "6 caractères minimum"
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.gamertag.trim()) {
      newErrors.gamertag = "Gamertag requis"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const goToNextStep = () => {
    if (validateStep1()) {
      setFormStep(2)
    }
  }

  const goToPreviousStep = () => {
    setFormStep(1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (formStep === 1) {
      goToNextStep()
      return
    }

    if (validateStep2()) {
      setIsSubmitting(true)

      setTimeout(() => {
        setIsSubmitting(false)
        setSubmitSuccess(true)

        setTimeout(() => {
          window.location.href = "/"
        }, 2000)
      }, 1500)
    }
  }

  const features = [
    {
      icon: Shield,
      title: "SÉCURITÉ MAXIMALE",
      description: "Chiffrement neural de vos données",
    },
    {
      icon: Zap,
      title: "ACCÈS INSTANTANÉ",
      description: "Réservation en temps réel",
    },
    {
      icon: Gamepad,
      title: "ÉQUIPEMENTS PREMIUM",
      description: "Matériel gaming de pointe",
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
        <header className="pt-2 pb-1 px-4 z-10 flex items-center">
          <Link href="/login" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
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
            CRÉER<span className="animate-pulse">_</span>COMPTE
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Indicateur d'étape */}
        <div className="px-4 py-2 z-10">
          <div className="flex items-center justify-center">
            <div className={`w-3 h-3 rounded-full ${formStep === 1 ? "bg-[#00eeff]" : "bg-[#8a8aff]"}`}></div>
            <div className="w-8 h-px bg-[#2a2a50]"></div>
            <div className={`w-3 h-3 rounded-full ${formStep === 2 ? "bg-[#00eeff]" : "bg-[#8a8aff]"}`}></div>
          </div>
          <div className="flex justify-between text-xs font-mono mt-1">
            <span className={formStep === 1 ? "text-[#00eeff]" : "text-[#8a8aff]"}>IDENTITÉ</span>
            <span className={formStep === 2 ? "text-[#00eeff]" : "text-[#8a8aff]"}>PROFIL GAMING</span>
          </div>
        </div>

        {/* Formulaire mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            {formStep === 1 && (
              <>
                <div className="space-y-1">
                  <label htmlFor="username" className="block text-[#8a8aff] text-xs font-mono">
                    NOM D'UTILISATEUR
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <User className="h-4 w-4 text-[#8a8aff]" />
                    </div>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={formData.username}
                      onChange={handleChange}
                      className={`w-full py-2 pl-10 pr-3 bg-[#0c0c20] border ${
                        errors.username ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="CyberGamer42"
                    />
                  </div>
                  {errors.username && (
                    <p className="text-[#ff3860] text-xs font-mono flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.username}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="block text-[#8a8aff] text-xs font-mono">
                    EMAIL
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Mail className="h-4 w-4 text-[#8a8aff]" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full py-2 pl-10 pr-3 bg-[#0c0c20] border ${
                        errors.email ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="gamer@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[#ff3860] text-xs font-mono flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="password" className="block text-[#8a8aff] text-xs font-mono">
                    MOT DE PASSE
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Lock className="h-4 w-4 text-[#8a8aff]" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`w-full py-2 pl-10 pr-10 bg-[#0c0c20] border ${
                        errors.password ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#8a8aff] hover:text-[#00eeff]"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-[#ff3860] text-xs font-mono flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.password}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="confirmPassword" className="block text-[#8a8aff] text-xs font-mono">
                    CONFIRMER MOT DE PASSE
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Lock className="h-4 w-4 text-[#8a8aff]" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`w-full py-2 pl-10 pr-10 bg-[#0c0c20] border ${
                        errors.confirmPassword ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-[#8a8aff] hover:text-[#00eeff]"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-[#ff3860] text-xs font-mono flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </>
            )}

            {formStep === 2 && (
              <>
                <div className="space-y-1">
                  <label htmlFor="gamertag" className="block text-[#8a8aff] text-xs font-mono">
                    GAMERTAG
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Gamepad className="h-4 w-4 text-[#8a8aff]" />
                    </div>
                    <input
                      type="text"
                      id="gamertag"
                      name="gamertag"
                      value={formData.gamertag}
                      onChange={handleChange}
                      className={`w-full py-2 pl-10 pr-3 bg-[#0c0c20] border ${
                        errors.gamertag ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="xX_CyberNinja_Xx"
                    />
                  </div>
                  {errors.gamertag && (
                    <p className="text-[#ff3860] text-xs font-mono flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.gamertag}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label htmlFor="favoriteConsole" className="block text-[#8a8aff] text-xs font-mono">
                    CONSOLE PRÉFÉRÉE
                  </label>
                  <select
                    id="favoriteConsole"
                    name="favoriteConsole"
                    value={formData.favoriteConsole}
                    onChange={handleChange}
                    className="w-full py-2 px-3 bg-[#0c0c20] border border-[#2a2a50] rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors appearance-none"
                  >
                    <option value="ps5">PlayStation 5</option>
                    <option value="xbox">Xbox Series X</option>
                    <option value="pc">PC Gaming</option>
                    <option value="switch">Nintendo Switch</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[#8a8aff] text-xs font-mono">AVATAR</label>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 2, 3, 4].map((avatar) => (
                      <div
                        key={avatar}
                        className="w-full aspect-square bg-[#0c0c20] border border-[#2a2a50] rounded-md flex items-center justify-center cursor-pointer hover:border-[#00eeff] transition-colors"
                      >
                        <div className="w-12 h-12 rounded-md bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                          <User className="w-6 h-6 text-white" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <label className="flex items-start">
                    <input type="checkbox" className="sr-only" />
                    <div className="w-5 h-5 border border-[#2a2a50] rounded flex items-center justify-center mr-2 mt-0.5 bg-[#0c0c20]">
                      <Check className="w-3 h-3 text-[#00eeff]" />
                    </div>
                    <span className="text-[#8a8aff] text-xs font-mono">
                      J'accepte les <span className="text-[#00eeff] cursor-pointer">conditions d'utilisation</span> et
                      la <span className="text-[#00eeff] cursor-pointer">politique de confidentialité</span>
                    </span>
                  </label>
                </div>
              </>
            )}
          </form>
        </div>

        {/* Boutons mobile */}
        <div className="px-4 pb-6 z-10">
          {formStep === 1 ? (
            <button
              onClick={goToNextStep}
              className="w-full py-3 rounded-md font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center text-sm"
            >
              CONTINUER
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={goToPreviousStep}
                className="py-3 rounded-md font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] transition-all duration-300 flex items-center justify-center text-sm"
              >
                RETOUR
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || submitSuccess}
                className={`py-3 rounded-md font-mono uppercase tracking-wider text-white ${
                  isSubmitting || submitSuccess
                    ? "bg-gradient-to-r from-[#0055ff80] to-[#b700ff80]"
                    : "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff]"
                } transition-all duration-300 flex items-center justify-center text-sm`}
              >
                {isSubmitting ? (
                  <svg
                    className="animate-spin h-5 w-5 text-white"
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
                ) : submitSuccess ? (
                  <Check className="h-5 w-5" />
                ) : (
                  "S'INSCRIRE"
                )}
              </button>
            </div>
          )}

          <div className="mt-4 text-center">
            <p className="text-[#8a8aff] text-xs font-mono">
              Déjà un compte?{" "}
              <Link href="/login" className="text-[#00eeff] hover:underline">
                SE CONNECTER
              </Link>
            </p>
          </div>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; INITIALIZING_USER_REGISTRATION... &gt; SECURING_CONNECTION... &gt; PREPARING_NEURAL_INTERFACE...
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
              <p className="text-[#8a8aff] text-lg font-mono mb-8">REJOIGNEZ LA RÉVOLUTION DU GAMING</p>
              <p className="text-white font-mono text-sm mb-12 leading-relaxed">
                Créez votre compte et accédez à l'écosystème gaming le plus avancé. Réservez vos sessions, gérez vos
                statistiques et connectez-vous à la communauté.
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
            </div>
          </div>

          {/* Colonne droite - Formulaire */}
          <div className="w-1/2 flex flex-col justify-center p-12 relative z-10">
            <div className="max-w-md mx-auto w-full">
              {/* Header formulaire */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white font-mono mb-2">
                  CRÉER<span className="animate-pulse">_</span>COMPTE
                </h2>
                <p className="text-[#8a8aff] text-sm font-mono">Initialisez votre interface neural</p>
              </div>

              {/* Indicateur d'étape desktop */}
              <div className="mb-8">
                <div className="flex items-center justify-center mb-4">
                  <div
                    className={`w-4 h-4 rounded-full ${formStep === 1 ? "bg-[#00eeff]" : "bg-[#8a8aff]"} transition-colors`}
                  ></div>
                  <div className="w-16 h-px bg-[#2a2a50] mx-4"></div>
                  <div
                    className={`w-4 h-4 rounded-full ${formStep === 2 ? "bg-[#00eeff]" : "bg-[#8a8aff]"} transition-colors`}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className={formStep === 1 ? "text-[#00eeff]" : "text-[#8a8aff]"}>IDENTITÉ</span>
                  <span className={formStep === 2 ? "text-[#00eeff]" : "text-[#8a8aff]"}>PROFIL GAMING</span>
                </div>
              </div>

              {/* Formulaire desktop */}
              <div className="bg-[#080818] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00eeff]"></div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {formStep === 1 && (
                    <>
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
                            className={`w-full py-3 pl-12 pr-4 bg-[#0c0c20] border ${
                              errors.username ? "border-[#ff3860]" : "border-[#2a2a50]"
                            } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                            placeholder="CyberGamer42"
                          />
                        </div>
                        {errors.username && (
                          <p className="text-[#ff3860] text-sm font-mono flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.username}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-[#8a8aff] text-sm font-mono uppercase">
                          Email
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <Mail className="h-5 w-5 text-[#8a8aff]" />
                          </div>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full py-3 pl-12 pr-4 bg-[#0c0c20] border ${
                              errors.email ? "border-[#ff3860]" : "border-[#2a2a50]"
                            } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                            placeholder="gamer@example.com"
                          />
                        </div>
                        {errors.email && (
                          <p className="text-[#ff3860] text-sm font-mono flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.email}
                          </p>
                        )}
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
                            className={`w-full py-3 pl-12 pr-12 bg-[#0c0c20] border ${
                              errors.password ? "border-[#ff3860]" : "border-[#2a2a50]"
                            } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#8a8aff] hover:text-[#00eeff]"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                        {errors.password && (
                          <p className="text-[#ff3860] text-sm font-mono flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.password}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="confirmPassword" className="block text-[#8a8aff] text-sm font-mono uppercase">
                          Confirmer le mot de passe
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <Lock className="h-5 w-5 text-[#8a8aff]" />
                          </div>
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={`w-full py-3 pl-12 pr-12 bg-[#0c0c20] border ${
                              errors.confirmPassword ? "border-[#ff3860]" : "border-[#2a2a50]"
                            } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            className="absolute inset-y-0 right-0 flex items-center pr-4 text-[#8a8aff] hover:text-[#00eeff]"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                          </button>
                        </div>
                        {errors.confirmPassword && (
                          <p className="text-[#ff3860] text-sm font-mono flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.confirmPassword}
                          </p>
                        )}
                      </div>
                    </>
                  )}

                  {formStep === 2 && (
                    <>
                      <div className="space-y-2">
                        <label htmlFor="gamertag" className="block text-[#8a8aff] text-sm font-mono uppercase">
                          Gamertag
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <Gamepad className="h-5 w-5 text-[#8a8aff]" />
                          </div>
                          <input
                            type="text"
                            id="gamertag"
                            name="gamertag"
                            value={formData.gamertag}
                            onChange={handleChange}
                            className={`w-full py-3 pl-12 pr-4 bg-[#0c0c20] border ${
                              errors.gamertag ? "border-[#ff3860]" : "border-[#2a2a50]"
                            } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                            placeholder="xX_CyberNinja_Xx"
                          />
                        </div>
                        {errors.gamertag && (
                          <p className="text-[#ff3860] text-sm font-mono flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.gamertag}
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="favoriteConsole" className="block text-[#8a8aff] text-sm font-mono uppercase">
                          Console préférée
                        </label>
                        <select
                          id="favoriteConsole"
                          name="favoriteConsole"
                          value={formData.favoriteConsole}
                          onChange={handleChange}
                          className="w-full py-3 px-4 bg-[#0c0c20] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors appearance-none"
                        >
                          <option value="ps5">PlayStation 5</option>
                          <option value="xbox">Xbox Series X</option>
                          <option value="pc">PC Gaming</option>
                          <option value="switch">Nintendo Switch</option>
                          <option value="other">Autre</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-[#8a8aff] text-sm font-mono uppercase">Avatar</label>
                        <div className="grid grid-cols-4 gap-3">
                          {[1, 2, 3, 4].map((avatar) => (
                            <div
                              key={avatar}
                              className="aspect-square bg-[#0c0c20] border border-[#2a2a50] rounded-lg flex items-center justify-center cursor-pointer hover:border-[#00eeff] transition-colors"
                            >
                              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                                <User className="w-6 h-6 text-white" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6">
                        <label className="flex items-start">
                          <input type="checkbox" className="sr-only" />
                          <div className="w-6 h-6 border border-[#2a2a50] rounded flex items-center justify-center mr-3 mt-0.5 bg-[#0c0c20]">
                            <Check className="w-4 h-4 text-[#00eeff]" />
                          </div>
                          <span className="text-[#8a8aff] text-sm font-mono">
                            J'accepte les{" "}
                            <span className="text-[#00eeff] cursor-pointer hover:underline">
                              conditions d'utilisation
                            </span>{" "}
                            et la{" "}
                            <span className="text-[#00eeff] cursor-pointer hover:underline">
                              politique de confidentialité
                            </span>
                          </span>
                        </label>
                      </div>
                    </>
                  )}

                  {/* Boutons desktop */}
                  <div className="pt-6">
                    {formStep === 1 ? (
                      <button
                        type="button"
                        onClick={goToNextStep}
                        className="w-full py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300"
                      >
                        CONTINUER
                      </button>
                    ) : (
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          type="button"
                          onClick={goToPreviousStep}
                          className="py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] transition-all duration-300"
                        >
                          RETOUR
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting || submitSuccess}
                          className={`py-4 rounded-xl font-mono uppercase tracking-wider text-white ${
                            isSubmitting || submitSuccess
                              ? "bg-gradient-to-r from-[#0055ff80] to-[#b700ff80]"
                              : "bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff]"
                          } transition-all duration-300 flex items-center justify-center`}
                        >
                          {isSubmitting ? (
                            <svg
                              className="animate-spin h-6 w-6 text-white"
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
                          ) : submitSuccess ? (
                            <Check className="h-6 w-6" />
                          ) : (
                            "S'INSCRIRE"
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                </form>
              </div>

              {/* Lien connexion */}
              <div className="mt-8 text-center">
                <p className="text-[#8a8aff] text-sm font-mono">
                  Déjà un compte?{" "}
                  <Link href="/login" className="text-[#00eeff] hover:underline">
                    SE CONNECTER
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer desktop */}
        <div className="absolute bottom-0 left-0 right-0 bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
            &gt; NEURAL_REGISTRATION_ACTIVE... &gt; SECURING_CONNECTION... &gt; PREPARING_GAMING_INTERFACE... &gt;
            WELCOME_TO_THE_FUTURE...
          </div>
        </div>
      </div>
    </div>
  )
}
