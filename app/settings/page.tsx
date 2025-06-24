"use client"

import { useState } from "react"
import { ArrowLeft, User, Bell, Shield, Palette, Volume2, Gamepad2, Save, Moon, Sun, Zap } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [showPassword, setShowPassword] = useState(false)
  const [settings, setSettings] = useState({
    // Profil
    username: "CYBER_GAMER_42",
    email: "cyber.gamer@example.com",
    gamertag: "xX_CyberNinja_Xx",
    bio: "Gamer passionné depuis 15 ans",

    // Notifications
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    reservationReminders: true,
    promotionalEmails: false,

    // Sécurité
    twoFactorAuth: false,
    loginAlerts: true,
    sessionTimeout: 30,

    // Apparence
    theme: "dark",
    language: "fr",
    fontSize: "medium",
    animations: true,

    // Gaming
    defaultPlatform: "ps5",
    autoExtendSessions: false,
    favoriteGenres: ["fps", "rpg", "racing"],

    // Audio
    masterVolume: 80,
    effectsVolume: 70,
    musicVolume: 60,
    voiceChatVolume: 90,
  })

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    console.log("Paramètres sauvegardés:", settings)

    // Simulation de sauvegarde
    setTimeout(() => {
      alert("Paramètres sauvegardés avec succès !")
    }, 500)

    // Dans une vraie app, on ferait un appel API ici
    // await saveUserSettings(settings)
  }

  const handleToggle = (key: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key as keyof typeof prev],
    }))
  }

  const platforms = [
    { id: "ps5", name: "PlayStation 5", icon: "🎮" },
    { id: "xbox", name: "Xbox Series X", icon: "🎮" },
    { id: "pc", name: "PC Gaming", icon: "💻" },
    { id: "switch", name: "Nintendo Switch", icon: "🎮" },
  ]

  const genres = [
    { id: "fps", name: "FPS" },
    { id: "rpg", name: "RPG" },
    { id: "racing", name: "Course" },
    { id: "sports", name: "Sport" },
    { id: "strategy", name: "Stratégie" },
    { id: "adventure", name: "Aventure" },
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
          <Link href="/account" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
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
          <button onClick={handleSave} className="text-[#8a8aff] hover:text-[#00eeff] transition-colors">
            <Save className="h-5 w-5" />
          </button>
        </header>

        {/* Titre */}
        <div className="px-4 pt-1 pb-2 z-10">
          <h2 className="text-[#00eeff] font-mono text-lg uppercase tracking-widest text-center">
            PARAMÈTRES<span className="animate-pulse">_</span>
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Onglets mobile */}
        <div className="px-4 py-2 z-10">
          <div className="flex bg-[#0c0c20] border border-[#2a2a50] rounded-md p-1 overflow-x-auto">
            {[
              { id: "profile", label: "PROFIL", icon: User },
              { id: "notifications", label: "NOTIFS", icon: Bell },
              { id: "security", label: "SÉCURITÉ", icon: Shield },
              { id: "appearance", label: "THÈME", icon: Palette },
              { id: "gaming", label: "GAMING", icon: Gamepad2 },
            ].map((tab) => {
              const IconComponent = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-shrink-0 py-2 px-3 rounded-sm text-xs font-mono transition-colors flex items-center ${
                    activeTab === tab.id
                      ? "bg-[#00eeff] text-black"
                      : "text-[#8a8aff] hover:text-white hover:bg-[#1a1a30]"
                  }`}
                >
                  <IconComponent className="w-3 h-3 mr-1" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          {activeTab === "profile" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">INFORMATIONS PERSONNELLES</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">NOM D'UTILISATEUR</label>
                    <input
                      type="text"
                      value={settings.username}
                      onChange={(e) => handleSettingChange("username", e.target.value)}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">EMAIL</label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) => handleSettingChange("email", e.target.value)}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">GAMERTAG</label>
                    <input
                      type="text"
                      value={settings.gamertag}
                      onChange={(e) => handleSettingChange("gamertag", e.target.value)}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">BIO</label>
                    <textarea
                      value={settings.bio}
                      onChange={(e) => handleSettingChange("bio", e.target.value)}
                      rows={3}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff] resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">NOTIFICATIONS</h3>
                <div className="space-y-3">
                  {[
                    { key: "emailNotifications", label: "Notifications par email", icon: "📧" },
                    { key: "pushNotifications", label: "Notifications push", icon: "📱" },
                    { key: "smsNotifications", label: "Notifications SMS", icon: "💬" },
                    { key: "reservationReminders", label: "Rappels de réservation", icon: "⏰" },
                    { key: "promotionalEmails", label: "Emails promotionnels", icon: "🎯" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-lg mr-2">{item.icon}</span>
                        <span className="text-white font-mono text-xs">{item.label}</span>
                      </div>
                      <button
                        onClick={() => handleToggle(item.key)}
                        className={`w-10 h-5 rounded-full transition-colors ${
                          settings[item.key as keyof typeof settings] ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 bg-white rounded-full transition-transform ${
                            settings[item.key as keyof typeof settings] ? "translate-x-5" : "translate-x-0.5"
                          }`}
                        ></div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">SÉCURITÉ</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Shield className="w-4 h-4 text-[#00eeff] mr-2" />
                      <span className="text-white font-mono text-xs">Authentification 2FA</span>
                    </div>
                    <button
                      onClick={() => handleToggle("twoFactorAuth")}
                      className={`w-10 h-5 rounded-full transition-colors ${
                        settings.twoFactorAuth ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 bg-white rounded-full transition-transform ${
                          settings.twoFactorAuth ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Bell className="w-4 h-4 text-[#00eeff] mr-2" />
                      <span className="text-white font-mono text-xs">Alertes de connexion</span>
                    </div>
                    <button
                      onClick={() => handleToggle("loginAlerts")}
                      className={`w-10 h-5 rounded-full transition-colors ${
                        settings.loginAlerts ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 bg-white rounded-full transition-transform ${
                          settings.loginAlerts ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">TIMEOUT SESSION (MIN)</label>
                    <select
                      value={settings.sessionTimeout}
                      onChange={(e) => handleSettingChange("sessionTimeout", Number.parseInt(e.target.value))}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                    >
                      <option value={15}>15 minutes</option>
                      <option value={30}>30 minutes</option>
                      <option value={60}>1 heure</option>
                      <option value={120}>2 heures</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">APPARENCE</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">THÈME</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { id: "dark", name: "Sombre", icon: Moon },
                        { id: "light", name: "Clair", icon: Sun },
                      ].map((theme) => {
                        const IconComponent = theme.icon
                        return (
                          <button
                            key={theme.id}
                            onClick={() => handleSettingChange("theme", theme.id)}
                            className={`p-2 rounded border transition-colors flex items-center justify-center ${
                              settings.theme === theme.id
                                ? "border-[#00eeff] bg-[#00eeff20]"
                                : "border-[#2a2a50] hover:border-[#8a8aff]"
                            }`}
                          >
                            <IconComponent className="w-4 h-4 text-white mr-1" />
                            <span className="text-white font-mono text-xs">{theme.name}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">LANGUE</label>
                    <select
                      value={settings.language}
                      onChange={(e) => handleSettingChange("language", e.target.value)}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                    >
                      <option value="fr">Français</option>
                      <option value="en">English</option>
                      <option value="es">Español</option>
                      <option value="de">Deutsch</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Zap className="w-4 h-4 text-[#00eeff] mr-2" />
                      <span className="text-white font-mono text-xs">Animations</span>
                    </div>
                    <button
                      onClick={() => handleToggle("animations")}
                      className={`w-10 h-5 rounded-full transition-colors ${
                        settings.animations ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 bg-white rounded-full transition-transform ${
                          settings.animations ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      ></div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "gaming" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">PRÉFÉRENCES GAMING</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">PLATEFORME PAR DÉFAUT</label>
                    <div className="grid grid-cols-2 gap-2">
                      {platforms.map((platform) => (
                        <button
                          key={platform.id}
                          onClick={() => handleSettingChange("defaultPlatform", platform.id)}
                          className={`p-2 rounded border transition-colors ${
                            settings.defaultPlatform === platform.id
                              ? "border-[#00eeff] bg-[#00eeff20]"
                              : "border-[#2a2a50] hover:border-[#8a8aff]"
                          }`}
                        >
                          <div className="text-lg mb-1">{platform.icon}</div>
                          <div className="text-white font-mono text-xs">{platform.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Gamepad2 className="w-4 h-4 text-[#00eeff] mr-2" />
                      <span className="text-white font-mono text-xs">Extension auto sessions</span>
                    </div>
                    <button
                      onClick={() => handleToggle("autoExtendSessions")}
                      className={`w-10 h-5 rounded-full transition-colors ${
                        settings.autoExtendSessions ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 bg-white rounded-full transition-transform ${
                          settings.autoExtendSessions ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      ></div>
                    </button>
                  </div>

                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-2">GENRES FAVORIS</label>
                    <div className="grid grid-cols-2 gap-2">
                      {genres.map((genre) => (
                        <button
                          key={genre.id}
                          onClick={() => {
                            const newFavorites = settings.favoriteGenres.includes(genre.id)
                              ? settings.favoriteGenres.filter((g) => g !== genre.id)
                              : [...settings.favoriteGenres, genre.id]
                            handleSettingChange("favoriteGenres", newFavorites)
                          }}
                          className={`p-2 rounded border transition-colors ${
                            settings.favoriteGenres.includes(genre.id)
                              ? "border-[#00eeff] bg-[#00eeff20]"
                              : "border-[#2a2a50] hover:border-[#8a8aff]"
                          }`}
                        >
                          <span className="text-white font-mono text-xs">{genre.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-[#8a8aff] text-xs font-mono uppercase">VOLUME AUDIO</h4>
                    {[
                      { key: "masterVolume", label: "Volume principal", icon: Volume2 },
                      { key: "effectsVolume", label: "Effets sonores", icon: Volume2 },
                      { key: "musicVolume", label: "Musique", icon: Volume2 },
                      { key: "voiceChatVolume", label: "Chat vocal", icon: Volume2 },
                    ].map((audio) => {
                      const IconComponent = audio.icon
                      return (
                        <div key={audio.key} className="space-y-1">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <IconComponent className="w-3 h-3 text-[#8a8aff] mr-2" />
                              <span className="text-white font-mono text-xs">{audio.label}</span>
                            </div>
                            <span className="text-[#00eeff] font-mono text-xs">
                              {settings[audio.key as keyof typeof settings]}%
                            </span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={settings[audio.key as keyof typeof settings] as number}
                            onChange={(e) => handleSettingChange(audio.key, Number.parseInt(e.target.value))}
                            className="w-full h-1 bg-[#2a2a50] rounded-lg appearance-none slider"
                          />
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bouton de sauvegarde mobile */}
        <div className="px-4 pb-6 z-10">
          <button
            onClick={handleSave}
            className="w-full py-3 rounded-md font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center text-sm"
          >
            <Save className="w-4 h-4 mr-2" />
            SAUVEGARDER
          </button>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; SETTINGS_INTERFACE_ACTIVE... &gt; USER_PREFERENCES_LOADED... &gt; CONFIGURATION_READY...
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
                <Link href="/account" className="text-[#8a8aff] hover:text-[#00eeff] transition-colors mr-6">
                  <ArrowLeft className="h-6 w-6" />
                </Link>
                <div>
                  <h1
                    className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00eeff] to-[#b700ff] tracking-wider uppercase"
                    style={{ fontFamily: "'Orbitron', sans-serif" }}
                  >
                    GAMING<span className="text-[#ff00d4]">_</span>ZONE
                  </h1>
                  <p className="text-[#8a8aff] text-sm font-mono">CONFIGURATION SYSTÈME</p>
                </div>
              </div>
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-lg text-white font-mono hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center"
              >
                <Save className="h-5 w-5 mr-2" />
                SAUVEGARDER TOUT
              </button>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                {/* Menu latéral */}
                <div className="xl:col-span-1">
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 sticky top-6">
                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      CONFIGURATION<span className="animate-pulse">_</span>
                    </h3>
                    <nav className="space-y-2">
                      {[
                        { id: "profile", label: "Profil Utilisateur", icon: User },
                        { id: "notifications", label: "Notifications", icon: Bell },
                        { id: "security", label: "Sécurité", icon: Shield },
                        { id: "appearance", label: "Apparence", icon: Palette },
                        { id: "gaming", label: "Gaming", icon: Gamepad2 },
                      ].map((tab) => {
                        const IconComponent = tab.icon
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full p-3 rounded-lg font-mono text-sm transition-colors flex items-center ${
                              activeTab === tab.id
                                ? "bg-[#00eeff] text-black"
                                : "text-[#8a8aff] hover:text-white hover:bg-[#080818]"
                            }`}
                          >
                            <IconComponent className="w-5 h-5 mr-3" />
                            {tab.label}
                          </button>
                        )
                      })}
                    </nav>
                  </div>
                </div>

                {/* Contenu principal */}
                <div className="xl:col-span-3">
                  {activeTab === "profile" && (
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-2xl font-bold text-white font-mono mb-8 uppercase">
                        PROFIL<span className="animate-pulse">_</span>UTILISATEUR
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          <div>
                            <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">
                              Nom d'utilisateur
                            </label>
                            <input
                              type="text"
                              value={settings.username}
                              onChange={(e) => handleSettingChange("username", e.target.value)}
                              className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">
                              Adresse Email
                            </label>
                            <input
                              type="email"
                              value={settings.email}
                              onChange={(e) => handleSettingChange("email", e.target.value)}
                              className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                            />
                          </div>

                          <div>
                            <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Gamertag</label>
                            <input
                              type="text"
                              value={settings.gamertag}
                              onChange={(e) => handleSettingChange("gamertag", e.target.value)}
                              className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Biographie</label>
                          <textarea
                            value={settings.bio}
                            onChange={(e) => handleSettingChange("bio", e.target.value)}
                            rows={8}
                            className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors resize-none"
                            placeholder="Parlez-nous de votre passion pour le gaming..."
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "notifications" && (
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-2xl font-bold text-white font-mono mb-8 uppercase">
                        NOTIFICATIONS<span className="animate-pulse">_</span>
                      </h3>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="space-y-6">
                          {[
                            {
                              key: "emailNotifications",
                              label: "Notifications par email",
                              desc: "Recevez des notifications par email",
                              icon: "📧",
                            },
                            {
                              key: "pushNotifications",
                              label: "Notifications push",
                              desc: "Notifications sur votre appareil",
                              icon: "📱",
                            },
                            {
                              key: "smsNotifications",
                              label: "Notifications SMS",
                              desc: "Alertes par message texte",
                              icon: "💬",
                            },
                          ].map((item) => (
                            <div key={item.key} className="p-4 bg-[#080818] rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center">
                                  <span className="text-2xl mr-3">{item.icon}</span>
                                  <div>
                                    <h4 className="text-white font-mono text-sm font-bold">{item.label}</h4>
                                    <p className="text-[#8a8aff] font-mono text-xs">{item.desc}</p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleToggle(item.key)}
                                  className={`w-12 h-6 rounded-full transition-colors ${
                                    settings[item.key as keyof typeof settings] ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                                  }`}
                                >
                                  <div
                                    className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                      settings[item.key as keyof typeof settings] ? "translate-x-6" : "translate-x-0.5"
                                    }`}
                                  ></div>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-6">
                          {[
                            {
                              key: "reservationReminders",
                              label: "Rappels de réservation",
                              desc: "Rappels avant vos sessions",
                              icon: "⏰",
                            },
                            {
                              key: "promotionalEmails",
                              label: "Emails promotionnels",
                              desc: "Offres spéciales et nouveautés",
                              icon: "🎯",
                            },
                          ].map((item) => (
                            <div key={item.key} className="p-4 bg-[#080818] rounded-lg">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center">
                                  <span className="text-2xl mr-3">{item.icon}</span>
                                  <div>
                                    <h4 className="text-white font-mono text-sm font-bold">{item.label}</h4>
                                    <p className="text-[#8a8aff] font-mono text-xs">{item.desc}</p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => handleToggle(item.key)}
                                  className={`w-12 h-6 rounded-full transition-colors ${
                                    settings[item.key as keyof typeof settings] ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                                  }`}
                                >
                                  <div
                                    className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                      settings[item.key as keyof typeof settings] ? "translate-x-6" : "translate-x-0.5"
                                    }`}
                                  ></div>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "security" && (
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-2xl font-bold text-white font-mono mb-8 uppercase">
                        SÉCURITÉ<span className="animate-pulse">_</span>& CONFIDENTIALITÉ
                      </h3>

                      <div className="space-y-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          <div className="p-6 bg-[#080818] rounded-lg">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center">
                                <Shield className="w-6 h-6 text-[#00eeff] mr-3" />
                                <div>
                                  <h4 className="text-white font-mono font-bold">Authentification à deux facteurs</h4>
                                  <p className="text-[#8a8aff] font-mono text-sm">
                                    Sécurité renforcée pour votre compte
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleToggle("twoFactorAuth")}
                                className={`w-12 h-6 rounded-full transition-colors ${
                                  settings.twoFactorAuth ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                                }`}
                              >
                                <div
                                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                    settings.twoFactorAuth ? "translate-x-6" : "translate-x-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                          </div>

                          <div className="p-6 bg-[#080818] rounded-lg">
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex items-center">
                                <Bell className="w-6 h-6 text-[#00eeff] mr-3" />
                                <div>
                                  <h4 className="text-white font-mono font-bold">Alertes de connexion</h4>
                                  <p className="text-[#8a8aff] font-mono text-sm">
                                    Notifications des nouvelles connexions
                                  </p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleToggle("loginAlerts")}
                                className={`w-12 h-6 rounded-full transition-colors ${
                                  settings.loginAlerts ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                                }`}
                              >
                                <div
                                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                    settings.loginAlerts ? "translate-x-6" : "translate-x-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="p-6 bg-[#080818] rounded-lg">
                          <h4 className="text-white font-mono font-bold mb-4">Timeout de session</h4>
                          <p className="text-[#8a8aff] font-mono text-sm mb-4">
                            Durée d'inactivité avant déconnexion automatique
                          </p>
                          <select
                            value={settings.sessionTimeout}
                            onChange={(e) => handleSettingChange("sessionTimeout", Number.parseInt(e.target.value))}
                            className="w-full py-3 px-4 bg-[#0c0c20] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                          >
                            <option value={15}>15 minutes</option>
                            <option value={30}>30 minutes</option>
                            <option value={60}>1 heure</option>
                            <option value={120}>2 heures</option>
                            <option value={240}>4 heures</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "appearance" && (
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-2xl font-bold text-white font-mono mb-8 uppercase">
                        APPARENCE<span className="animate-pulse">_</span>& INTERFACE
                      </h3>

                      <div className="space-y-8">
                        <div>
                          <h4 className="text-white font-mono font-bold mb-4">Thème de l'interface</h4>
                          <div className="grid grid-cols-2 gap-4">
                            {[
                              {
                                id: "dark",
                                name: "Mode Sombre",
                                icon: Moon,
                                desc: "Interface sombre pour les sessions nocturnes",
                              },
                              {
                                id: "light",
                                name: "Mode Clair",
                                icon: Sun,
                                desc: "Interface claire pour un usage diurne",
                              },
                            ].map((theme) => {
                              const IconComponent = theme.icon
                              return (
                                <button
                                  key={theme.id}
                                  onClick={() => handleSettingChange("theme", theme.id)}
                                  className={`p-6 rounded-lg border transition-colors text-left ${
                                    settings.theme === theme.id
                                      ? "border-[#00eeff] bg-[#00eeff20]"
                                      : "border-[#2a2a50] hover:border-[#8a8aff] bg-[#080818]"
                                  }`}
                                >
                                  <IconComponent className="w-8 h-8 text-white mb-3" />
                                  <h5 className="text-white font-mono font-bold mb-1">{theme.name}</h5>
                                  <p className="text-[#8a8aff] font-mono text-sm">{theme.desc}</p>
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                          <div>
                            <label className="block text-[#8a8aff] text-sm font-mono mb-4 uppercase">
                              Langue de l'interface
                            </label>
                            <select
                              value={settings.language}
                              onChange={(e) => handleSettingChange("language", e.target.value)}
                              className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                            >
                              <option value="fr">🇫🇷 Français</option>
                              <option value="en">🇺🇸 English</option>
                              <option value="es">🇪🇸 Español</option>
                              <option value="de">🇩🇪 Deutsch</option>
                              <option value="it">🇮🇹 Italiano</option>
                              <option value="ja">🇯🇵 日本語</option>
                            </select>
                          </div>

                          <div className="p-6 bg-[#080818] rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <Zap className="w-6 h-6 text-[#00eeff] mr-3" />
                                <div>
                                  <h4 className="text-white font-mono font-bold">Animations</h4>
                                  <p className="text-[#8a8aff] font-mono text-sm">Effets visuels et transitions</p>
                                </div>
                              </div>
                              <button
                                onClick={() => handleToggle("animations")}
                                className={`w-12 h-6 rounded-full transition-colors ${
                                  settings.animations ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                                }`}
                              >
                                <div
                                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                    settings.animations ? "translate-x-6" : "translate-x-0.5"
                                  }`}
                                ></div>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "gaming" && (
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-2xl font-bold text-white font-mono mb-8 uppercase">
                        PRÉFÉRENCES<span className="animate-pulse">_</span>GAMING
                      </h3>

                      <div className="space-y-8">
                        <div>
                          <h4 className="text-white font-mono font-bold mb-4">Plateforme par défaut</h4>
                          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {platforms.map((platform) => (
                              <button
                                key={platform.id}
                                onClick={() => handleSettingChange("defaultPlatform", platform.id)}
                                className={`p-4 rounded-lg border transition-colors ${
                                  settings.defaultPlatform === platform.id
                                    ? "border-[#00eeff] bg-[#00eeff20]"
                                    : "border-[#2a2a50] hover:border-[#8a8aff] bg-[#080818]"
                                }`}
                              >
                                <div className="text-3xl mb-2">{platform.icon}</div>
                                <div className="text-white font-mono text-sm">{platform.name}</div>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="p-6 bg-[#080818] rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <Gamepad2 className="w-6 h-6 text-[#00eeff] mr-3" />
                              <div>
                                <h4 className="text-white font-mono font-bold">Extension automatique des sessions</h4>
                                <p className="text-[#8a8aff] font-mono text-sm">
                                  Prolonge automatiquement vos sessions si disponible
                                </p>
                              </div>
                            </div>
                            <button
                              onClick={() => handleToggle("autoExtendSessions")}
                              className={`w-12 h-6 rounded-full transition-colors ${
                                settings.autoExtendSessions ? "bg-[#00eeff]" : "bg-[#2a2a50]"
                              }`}
                            >
                              <div
                                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                                  settings.autoExtendSessions ? "translate-x-6" : "translate-x-0.5"
                                }`}
                              ></div>
                            </button>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-white font-mono font-bold mb-4">Genres favoris</h4>
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                            {genres.map((genre) => (
                              <button
                                key={genre.id}
                                onClick={() => {
                                  const newFavorites = settings.favoriteGenres.includes(genre.id)
                                    ? settings.favoriteGenres.filter((g) => g !== genre.id)
                                    : [...settings.favoriteGenres, genre.id]
                                  handleSettingChange("favoriteGenres", newFavorites)
                                }}
                                className={`p-3 rounded-lg border transition-colors ${
                                  settings.favoriteGenres.includes(genre.id)
                                    ? "border-[#00eeff] bg-[#00eeff20]"
                                    : "border-[#2a2a50] hover:border-[#8a8aff] bg-[#080818]"
                                }`}
                              >
                                <span className="text-white font-mono text-sm">{genre.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-white font-mono font-bold mb-6">Configuration audio</h4>
                          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {[
                              { key: "masterVolume", label: "Volume principal", icon: Volume2 },
                              { key: "effectsVolume", label: "Effets sonores", icon: Volume2 },
                              { key: "musicVolume", label: "Musique", icon: Volume2 },
                              { key: "voiceChatVolume", label: "Chat vocal", icon: Volume2 },
                            ].map((audio) => {
                              const IconComponent = audio.icon
                              return (
                                <div key={audio.key} className="p-4 bg-[#080818] rounded-lg">
                                  <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center">
                                      <IconComponent className="w-5 h-5 text-[#8a8aff] mr-3" />
                                      <span className="text-white font-mono text-sm">{audio.label}</span>
                                    </div>
                                    <span className="text-[#00eeff] font-mono text-sm font-bold">
                                      {settings[audio.key as keyof typeof settings]}%
                                    </span>
                                  </div>
                                  <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={settings[audio.key as keyof typeof settings] as number}
                                    onChange={(e) => handleSettingChange(audio.key, Number.parseInt(e.target.value))}
                                    className="w-full h-2 bg-[#2a2a50] rounded-lg appearance-none slider"
                                  />
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; SETTINGS_CONFIGURATION_ACTIVE... &gt; USER_PREFERENCES_SYNCHRONIZED... &gt;
              SYSTEM_PARAMETERS_OPTIMIZED... &gt; GAMING_PROFILE_UPDATED...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
