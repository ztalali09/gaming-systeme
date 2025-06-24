"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, Mail, Shield, Check, AlertCircle, RefreshCw } from "lucide-react"
import Link from "next/link"

export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1) // 1: email, 2: code, 3: new password, 4: success
  const [formData, setFormData] = useState({
    email: "",
    code: "",
    newPassword: "",
    confirmPassword: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.email) {
      setErrors({ email: "Email requis" })
      return
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setErrors({ email: "Format d'email invalide" })
      return
    }

    setErrors({})
    setIsLoading(true)

    // Simulation d'envoi d'email
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setStep(2)
    } catch (error) {
      setErrors({ email: "Erreur lors de l'envoi" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.code || formData.code.length !== 6) {
      setErrors({ code: "Code à 6 chiffres requis" })
      return
    }

    setErrors({})
    setIsLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setStep(3)
    } catch (error) {
      setErrors({ code: "Code invalide" })
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!formData.newPassword || formData.newPassword.length < 6) {
      newErrors.newPassword = "6 caractères minimum"
    }

    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas"
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)
    // Simulation de changement de mot de passe
    setTimeout(() => {
      setIsLoading(false)
      setStep(4)
    }, 2000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  const resendCode = async () => {
    setIsLoading(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      console.log("Code renvoyé")
    } finally {
      setIsLoading(false)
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
            RÉCUPÉRATION<span className="animate-pulse">_</span>
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Indicateur d'étape mobile */}
        <div className="px-4 py-2 z-10">
          <div className="flex items-center justify-center space-x-2">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-3 h-3 rounded-full ${
                    step >= stepNumber ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                  } transition-colors duration-300`}
                ></div>
                {stepNumber < 4 && <div className="w-6 h-px bg-[#2a2a50] mx-1"></div>}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs font-mono mt-2 px-2">
            <span className={step >= 1 ? "text-[#00eeff]" : "text-[#8a8aff]"}>EMAIL</span>
            <span className={step >= 2 ? "text-[#00eeff]" : "text-[#8a8aff]"}>CODE</span>
            <span className={step >= 3 ? "text-[#00eeff]" : "text-[#8a8aff]"}>MOT DE PASSE</span>
            <span className={step >= 4 ? "text-[#00eeff]" : "text-[#8a8aff]"}>TERMINÉ</span>
          </div>
        </div>

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-4 z-10">
          <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

            {step === 1 && (
              <div>
                <div className="text-center mb-6">
                  <Mail className="w-12 h-12 text-[#00eeff] mx-auto mb-3" />
                  <h3 className="text-[#00eeff] font-mono text-lg uppercase">ADRESSE EMAIL</h3>
                  <p className="text-[#8a8aff] font-mono text-xs mt-2">
                    Entrez votre email pour recevoir un code de récupération
                  </p>
                </div>

                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full py-3 px-4 bg-[#080818] border ${
                        errors.email ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="votre.email@example.com"
                    />
                    {errors.email && (
                      <p className="text-[#ff3860] text-xs font-mono mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.email}
                      </p>
                    )}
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
                        <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                        ENVOI...
                      </div>
                    ) : (
                      "ENVOYER LE CODE"
                    )}
                  </button>
                </form>
              </div>
            )}

            {step === 2 && (
              <div>
                <div className="text-center mb-6">
                  <Shield className="w-12 h-12 text-[#00eeff] mx-auto mb-3" />
                  <h3 className="text-[#00eeff] font-mono text-lg uppercase">CODE DE VÉRIFICATION</h3>
                  <p className="text-[#8a8aff] font-mono text-xs mt-2">
                    Entrez le code à 6 chiffres envoyé à {formData.email}
                  </p>
                </div>

                <form onSubmit={handleCodeSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      name="code"
                      value={formData.code}
                      onChange={handleChange}
                      maxLength={6}
                      className={`w-full py-3 px-4 bg-[#080818] border ${
                        errors.code ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm text-center tracking-widest focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="123456"
                    />
                    {errors.code && (
                      <p className="text-[#ff3860] text-xs font-mono mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.code}
                      </p>
                    )}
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
                        <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                        VÉRIFICATION...
                      </div>
                    ) : (
                      "VÉRIFIER LE CODE"
                    )}
                  </button>

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={resendCode}
                      className="text-[#8a8aff] text-xs font-mono hover:text-[#00eeff] transition-colors"
                    >
                      Renvoyer le code
                    </button>
                  </div>
                </form>
              </div>
            )}

            {step === 3 && (
              <div>
                <div className="text-center mb-6">
                  <Shield className="w-12 h-12 text-[#00eeff] mx-auto mb-3" />
                  <h3 className="text-[#00eeff] font-mono text-lg uppercase">NOUVEAU MOT DE PASSE</h3>
                  <p className="text-[#8a8aff] font-mono text-xs mt-2">Choisissez un nouveau mot de passe sécurisé</p>
                </div>

                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                  <div>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleChange}
                      className={`w-full py-3 px-4 bg-[#080818] border ${
                        errors.newPassword ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="Nouveau mot de passe"
                    />
                    {errors.newPassword && (
                      <p className="text-[#ff3860] text-xs font-mono mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.newPassword}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`w-full py-3 px-4 bg-[#080818] border ${
                        errors.confirmPassword ? "border-[#ff3860]" : "border-[#2a2a50]"
                      } rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors`}
                      placeholder="Confirmer le mot de passe"
                    />
                    {errors.confirmPassword && (
                      <p className="text-[#ff3860] text-xs font-mono mt-1 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.confirmPassword}
                      </p>
                    )}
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
                        <RefreshCw className="animate-spin h-4 w-4 mr-2" />
                        MISE À JOUR...
                      </div>
                    ) : (
                      "CHANGER LE MOT DE PASSE"
                    )}
                  </button>
                </form>
              </div>
            )}

            {step === 4 && (
              <div className="text-center">
                <Check className="w-16 h-16 text-[#00ff7f] mx-auto mb-4" />
                <h3 className="text-[#00ff7f] font-mono text-lg uppercase mb-2">SUCCÈS</h3>
                <p className="text-[#8a8aff] font-mono text-xs mb-6">Votre mot de passe a été mis à jour avec succès</p>
                <Link href="/login">
                  <button className="w-full py-3 rounded-md font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300">
                    SE CONNECTER
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; PASSWORD_RECOVERY_ACTIVE... &gt; SECURITY_PROTOCOLS_ENGAGED... &gt; NEURAL_VERIFICATION...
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
                <Link href="/login" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors mr-6">
                  <ArrowLeft className="h-6 w-6" />
                </Link>
                <div>
                  <h1
                    className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    GAMING<span className="text-[#ff00d4]">_</span>ZONE
                  </h1>
                  <p className="text-[#8a8aff] text-sm font-mono">RÉCUPÉRATION DE MOT DE PASSE</p>
                </div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="max-w-md w-full">
              {/* Indicateur d'étape desktop */}
              <div className="mb-8">
                <div className="flex items-center justify-center space-x-4">
                  {[1, 2, 3, 4].map((stepNumber) => (
                    <div key={stepNumber} className="flex items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm ${
                          step >= stepNumber ? "bg-[#00eeff] text-black" : "bg-[#2a2a50] text-[#8a8aff]"
                        } transition-colors duration-300`}
                      >
                        {stepNumber}
                      </div>
                      {stepNumber < 4 && <div className="w-12 h-px bg-[#2a2a50] mx-2"></div>}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between text-sm font-mono mt-4 px-4">
                  <span className={step >= 1 ? "text-[#00eeff]" : "text-[#8a8aff]"}>EMAIL</span>
                  <span className={step >= 2 ? "text-[#00eeff]" : "text-[#8a8aff]"}>VÉRIFICATION</span>
                  <span className={step >= 3 ? "text-[#00eeff]" : "text-[#8a8aff]"}>NOUVEAU MDP</span>
                  <span className={step >= 4 ? "text-[#00eeff]" : "text-[#8a8aff]"}>TERMINÉ</span>
                </div>
              </div>

              {/* Formulaire principal */}
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                {step === 1 && (
                  <div>
                    <div className="text-center mb-8">
                      <Mail className="w-16 h-16 text-[#00eeff] mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-[#00eeff] font-mono uppercase mb-2">
                        RÉCUPÉRATION<span className="animate-pulse">_</span>COMPTE
                      </h3>
                      <p className="text-[#8a8aff] font-mono">
                        Entrez votre adresse email pour recevoir un code de récupération
                      </p>
                    </div>

                    <form onSubmit={handleEmailSubmit} className="space-y-6">
                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Adresse Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className={`w-full py-3 px-4 bg-[#080818] border ${
                            errors.email ? "border-[#ff3860]" : "border-[#2a2a50]"
                          } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                          placeholder="votre.email@example.com"
                        />
                        {errors.email && (
                          <p className="text-[#ff3860] text-sm font-mono mt-2 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.email}
                          </p>
                        )}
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
                            <RefreshCw className="animate-spin h-5 w-5 mr-2" />
                            ENVOI EN COURS...
                          </div>
                        ) : (
                          "ENVOYER LE CODE DE RÉCUPÉRATION"
                        )}
                      </button>
                    </form>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <div className="text-center mb-8">
                      <Shield className="w-16 h-16 text-[#00eeff] mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-[#00eeff] font-mono uppercase mb-2">
                        VÉRIFICATION<span className="animate-pulse">_</span>SÉCURISÉE
                      </h3>
                      <p className="text-[#8a8aff] font-mono">Entrez le code à 6 chiffres envoyé à</p>
                      <p className="text-white font-mono font-bold">{formData.email}</p>
                    </div>

                    <form onSubmit={handleCodeSubmit} className="space-y-6">
                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">
                          Code de Vérification
                        </label>
                        <input
                          type="text"
                          name="code"
                          value={formData.code}
                          onChange={handleChange}
                          maxLength={6}
                          className={`w-full py-3 px-4 bg-[#080818] border ${
                            errors.code ? "border-[#ff3860]" : "border-[#2a2a50]"
                          } rounded-lg text-white font-mono text-center text-2xl tracking-widest focus:outline-none focus:border-[#00eeff] transition-colors`}
                          placeholder="123456"
                        />
                        {errors.code && (
                          <p className="text-[#ff3860] text-sm font-mono mt-2 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.code}
                          </p>
                        )}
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
                            <RefreshCw className="animate-spin h-5 w-5 mr-2" />
                            VÉRIFICATION...
                          </div>
                        ) : (
                          "VÉRIFIER LE CODE"
                        )}
                      </button>

                      <div className="text-center">
                        <button
                          type="button"
                          onClick={resendCode}
                          disabled={isLoading}
                          className="text-[#8a8aff] font-mono hover:text-[#00eeff] transition-colors disabled:opacity-50"
                        >
                          Vous n'avez pas reçu le code ? Renvoyer
                        </button>
                      </div>
                    </form>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <div className="text-center mb-8">
                      <Shield className="w-16 h-16 text-[#00eeff] mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-[#00eeff] font-mono uppercase mb-2">
                        NOUVEAU<span className="animate-pulse">_</span>MOT DE PASSE
                      </h3>
                      <p className="text-[#8a8aff] font-mono">
                        Choisissez un nouveau mot de passe sécurisé pour votre compte
                      </p>
                    </div>

                    <form onSubmit={handlePasswordSubmit} className="space-y-6">
                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">
                          Nouveau Mot de Passe
                        </label>
                        <input
                          type="password"
                          name="newPassword"
                          value={formData.newPassword}
                          onChange={handleChange}
                          className={`w-full py-3 px-4 bg-[#080818] border ${
                            errors.newPassword ? "border-[#ff3860]" : "border-[#2a2a50]"
                          } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                          placeholder="Minimum 6 caractères"
                        />
                        {errors.newPassword && (
                          <p className="text-[#ff3860] text-sm font-mono mt-2 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.newPassword}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">
                          Confirmer le Mot de Passe
                        </label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          className={`w-full py-3 px-4 bg-[#080818] border ${
                            errors.confirmPassword ? "border-[#ff3860]" : "border-[#2a2a50]"
                          } rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors`}
                          placeholder="Répétez le mot de passe"
                        />
                        {errors.confirmPassword && (
                          <p className="text-[#ff3860] text-sm font-mono mt-2 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {errors.confirmPassword}
                          </p>
                        )}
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
                            <RefreshCw className="animate-spin h-5 w-5 mr-2" />
                            MISE À JOUR...
                          </div>
                        ) : (
                          "METTRE À JOUR LE MOT DE PASSE"
                        )}
                      </button>
                    </form>
                  </div>
                )}

                {step === 4 && (
                  <div className="text-center">
                    <Check className="w-20 h-20 text-[#00ff7f] mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-[#00ff7f] font-mono uppercase mb-4">
                      RÉCUPÉRATION<span className="animate-pulse">_</span>RÉUSSIE
                    </h3>
                    <p className="text-[#8a8aff] font-mono mb-8">
                      Votre mot de passe a été mis à jour avec succès. Vous pouvez maintenant vous connecter avec votre
                      nouveau mot de passe.
                    </p>
                    <Link href="/login">
                      <button className="w-full py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105 transition-all duration-300">
                        RETOUR À LA CONNEXION
                      </button>
                    </Link>
                  </div>
                )}
              </div>

              {/* Lien de retour */}
              <div className="text-center mt-6">
                <Link href="/login" className="text-[#8a8aff] font-mono text-sm hover:text-[#00eeff] transition-colors">
                  Retour à la connexion
                </Link>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; PASSWORD_RECOVERY_PROTOCOL_ACTIVE... &gt; SECURITY_VERIFICATION_ENGAGED... &gt;
              NEURAL_AUTHENTICATION_SECURED... &gt; ACCOUNT_RECOVERY_IN_PROGRESS...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
