"use client"

import { useState } from "react"
import { ArrowLeft, User, Mail, Phone, Calendar, Trophy, Settings, Camera, Edit3, Save, X } from "lucide-react"
import Link from "next/link"

export default function AccountPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState("profile")
  const [userProfile, setUserProfile] = useState({
    username: "CYBER_GAMER_42",
    email: "cyber.gamer@example.com",
    phone: "+33 1 23 45 67 89",
    gamertag: "xX_CyberNinja_Xx",
    joinDate: "2024-01-15",
    level: 23,
    totalPoints: 4750,
    totalSessions: 47,
    totalHours: 156,
    favoriteGame: "Cyberpunk 2077",
    favoriteConsole: "PS5",
  })

  const [editForm, setEditForm] = useState(userProfile)

  const handleEdit = () => {
    setIsEditing(true)
    setEditForm(userProfile)
  }

  const handleSave = () => {
    setUserProfile(editForm)
    setIsEditing(false)
    // Ajouter une notification de succès
    console.log("Profil sauvegardé avec succès")
  }

  const handleCancel = () => {
    setEditForm(userProfile)
    setIsEditing(false)
  }

  const achievements = [
    { id: 1, name: "FIRST BLOOD", description: "Première session terminée", icon: "🎯", unlocked: true },
    { id: 2, name: "MARATHON GAMER", description: "10 heures de jeu consécutives", icon: "⏰", unlocked: true },
    { id: 3, name: "SOCIAL PLAYER", description: "5 sessions en équipe", icon: "👥", unlocked: false },
    { id: 4, name: "NIGHT WARRIOR", description: "Session après minuit", icon: "🌙", unlocked: true },
    { id: 5, name: "PERFECTIONIST", description: "100% dans un jeu", icon: "💎", unlocked: false },
    { id: 6, name: "SPEED RUNNER", description: "Record de vitesse", icon: "⚡", unlocked: false },
  ]

  const recentActivity = [
    { id: 1, action: "Session PS5 terminée", game: "Spider-Man 2", time: "Il y a 2h", points: "+150 PTS" },
    { id: 2, action: "Niveau 23 atteint", game: "", time: "Il y a 1 jour", points: "+500 PTS" },
    { id: 3, action: "Achievement débloqué", game: "Cyberpunk 2077", time: "Il y a 3 jours", points: "+100 PTS" },
    { id: 4, action: "Session PC Gaming", game: "Valorant", time: "Il y a 5 jours", points: "+200 PTS" },
  ]

  const tabs = [
    { id: "profile", label: "PROFIL" },
    { id: "stats", label: "STATS" },
    { id: "achievements", label: "SUCCÈS" },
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
          <button
            onClick={isEditing ? handleSave : handleEdit}
            className="text-[#8a8aff] hover:text-[#00eeff] transition-colors"
          >
            {isEditing ? <Save className="h-5 w-5" /> : <Edit3 className="h-5 w-5" />}
          </button>
        </header>

        {/* Titre */}
        <div className="px-4 pt-1 pb-2 z-10">
          <h2 className="text-[#00eeff] font-mono text-lg uppercase tracking-widest text-center">
            MON<span className="animate-pulse">_</span>COMPTE
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          {/* Profil principal */}
          <div className="mb-4">
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

              <div className="flex items-center mb-4">
                <div className="relative">
                  <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#00eeff] rounded-full flex items-center justify-center">
                    <Camera className="w-3 h-3 text-black" />
                  </button>
                </div>
                <div className="ml-4 flex-1">
                  {isEditing ? (
                    <input
                      type="text"
                      value={editForm.username}
                      onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                      className="w-full bg-[#080818] border border-[#2a2a50] rounded px-2 py-1 text-white font-mono text-sm"
                    />
                  ) : (
                    <h2 className="text-[#00eeff] font-mono text-lg font-bold">{userProfile.username}</h2>
                  )}
                  <div className="flex items-center mt-1">
                    <span className="text-xs text-[#8a8aff] font-mono border border-[#2a2a50] px-2 py-0.5 rounded-sm">
                      LVL {userProfile.level}
                    </span>
                    <span className="ml-2 text-xs text-[#00ff7f] font-mono">ONLINE</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-[#8a8aff]">EXPÉRIENCE:</span>
                  <span className="text-white">{userProfile.totalPoints} PTS</span>
                </div>
                <div className="w-full h-2 bg-[#080818] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#00eeff] to-[#b700ff]" style={{ width: "65%" }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Onglets */}
          <div className="mb-4">
            <div className="flex bg-[#0c0c20] border border-[#2a2a50] rounded-md p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 py-2 px-3 rounded-sm text-xs font-mono transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#00eeff] text-black"
                      : "text-[#8a8aff] hover:text-white hover:bg-[#1a1a30]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Contenu des onglets */}
          {activeTab === "profile" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">INFORMATIONS PERSONNELLES</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Mail className="h-4 w-4 text-[#8a8aff] mr-2" />
                    {isEditing ? (
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                        className="flex-1 bg-[#080818] border border-[#2a2a50] rounded px-2 py-1 text-white font-mono text-xs"
                      />
                    ) : (
                      <span className="text-white font-mono text-xs">{userProfile.email}</span>
                    )}
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-4 w-4 text-[#8a8aff] mr-2" />
                    {isEditing ? (
                      <input
                        type="tel"
                        value={editForm.phone}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                        className="flex-1 bg-[#080818] border border-[#2a2a50] rounded px-2 py-1 text-white font-mono text-xs"
                      />
                    ) : (
                      <span className="text-white font-mono text-xs">{userProfile.phone}</span>
                    )}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 text-[#8a8aff] mr-2" />
                    <span className="text-white font-mono text-xs">
                      Membre depuis {new Date(userProfile.joinDate).toLocaleDateString("fr-FR")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">PRÉFÉRENCES GAMING</h3>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-[#8a8aff]">GAMERTAG:</span>
                    {isEditing ? (
                      <input
                        type="text"
                        value={editForm.gamertag}
                        onChange={(e) => setEditForm({ ...editForm, gamertag: e.target.value })}
                        className="bg-[#080818] border border-[#2a2a50] rounded px-2 py-1 text-white font-mono text-xs w-32"
                      />
                    ) : (
                      <span className="text-white">{userProfile.gamertag}</span>
                    )}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8a8aff]">JEU FAVORI:</span>
                    <span className="text-white">{userProfile.favoriteGame}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8a8aff]">CONSOLE:</span>
                    <span className="text-white">{userProfile.favoriteConsole}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "stats" && (
            <div className="space-y-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">STATISTIQUES</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00eeff] font-mono">{userProfile.totalSessions}</div>
                    <div className="text-xs text-[#8a8aff] font-mono">SESSIONS</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00eeff] font-mono">{userProfile.totalHours}h</div>
                    <div className="text-xs text-[#8a8aff] font-mono">TEMPS TOTAL</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00eeff] font-mono">{userProfile.level}</div>
                    <div className="text-xs text-[#8a8aff] font-mono">NIVEAU</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#00eeff] font-mono">{userProfile.totalPoints}</div>
                    <div className="text-xs text-[#8a8aff] font-mono">POINTS</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">ACTIVITÉ RÉCENTE</h3>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-[#00eeff] rounded-full mr-2"></div>
                        <div>
                          <div className="text-white font-mono text-xs">{activity.action}</div>
                          {activity.game && <div className="text-[#8a8aff] font-mono text-xs">{activity.game}</div>}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-[#00ff7f] font-mono text-xs font-bold">{activity.points}</div>
                        <div className="text-[#8a8aff] font-mono text-xs">{activity.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "achievements" && (
            <div className="space-y-3">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className={`bg-[#0c0c20] border rounded-md p-3 relative overflow-hidden ${
                    achievement.unlocked ? "border-[#00eeff]" : "border-[#2a2a50] opacity-60"
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl ${
                        achievement.unlocked
                          ? "bg-gradient-to-br from-[#0055ff] to-[#b700ff]"
                          : "bg-[#2a2a50] grayscale"
                      }`}
                    >
                      {achievement.icon}
                    </div>
                    <div className="ml-3 flex-1">
                      <h4
                        className={`font-mono text-sm font-bold ${
                          achievement.unlocked ? "text-[#00eeff]" : "text-[#8a8aff]"
                        }`}
                      >
                        {achievement.name}
                      </h4>
                      <p className="text-[#8a8aff] font-mono text-xs">{achievement.description}</p>
                    </div>
                    {achievement.unlocked && (
                      <div className="w-6 h-6 bg-[#00ff7f] rounded-full flex items-center justify-center">
                        <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {isEditing && (
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleCancel}
                className="flex-1 py-3 rounded-md font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#ff3860] transition-all duration-300 flex items-center justify-center text-sm"
              >
                <X className="w-4 h-4 mr-2" />
                ANNULER
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-3 rounded-md font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center text-sm"
              >
                <Save className="w-4 h-4 mr-2" />
                SAUVEGARDER
              </button>
            </div>
          )}
        </div>

        {/* Boutons d'action mobile */}
        <div className="px-4 pb-6 z-10">
          <Link href="/settings">
            <button className="w-full py-3 rounded-md font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] transition-all duration-300 flex items-center justify-center text-sm">
              <Settings className="w-4 h-4 mr-2" />
              PARAMÈTRES
            </button>
          </Link>
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; USER_PROFILE_LOADED... &gt; NEURAL_INTERFACE_ACTIVE... &gt; ACCOUNT_SYNCHRONIZED...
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
                  <p className="text-[#8a8aff] text-sm font-mono">GESTION DU COMPTE</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={isEditing ? handleSave : handleEdit}
                  className="px-4 py-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors flex items-center"
                >
                  {isEditing ? (
                    <>
                      <Save className="h-5 w-5 text-[#00eeff] mr-2" />
                      <span className="text-white font-mono text-sm">SAUVEGARDER</span>
                    </>
                  ) : (
                    <>
                      <Edit3 className="h-5 w-5 text-[#8a8aff] mr-2" />
                      <span className="text-white font-mono text-sm">MODIFIER</span>
                    </>
                  )}
                </button>
                {isEditing && (
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#ff3860] transition-colors flex items-center"
                  >
                    <X className="h-5 w-5 text-[#ff3860] mr-2" />
                    <span className="text-white font-mono text-sm">ANNULER</span>
                  </button>
                )}
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Colonne gauche - Profil principal */}
                <div className="xl:col-span-1 space-y-6">
                  {/* Carte profil */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                    <div className="text-center">
                      <div className="relative inline-block mb-6">
                        <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-[#0055ff] to-[#b700ff] flex items-center justify-center">
                          <User className="w-16 h-16 text-white" />
                        </div>
                        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#00eeff] rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                          <Camera className="w-5 h-5 text-black" />
                        </button>
                      </div>

                      {isEditing ? (
                        <input
                          type="text"
                          value={editForm.username}
                          onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                          className="w-full bg-[#080818] border border-[#2a2a50] rounded-lg px-4 py-2 text-white font-mono text-xl text-center mb-2"
                        />
                      ) : (
                        <h2 className="text-2xl font-bold text-[#00eeff] font-mono mb-2">{userProfile.username}</h2>
                      )}

                      <div className="flex items-center justify-center space-x-4 mb-6">
                        <span className="text-sm text-[#8a8aff] font-mono border border-[#2a2a50] px-3 py-1 rounded-full">
                          LVL {userProfile.level}
                        </span>
                        <span className="text-sm text-[#00ff7f] font-mono">● ONLINE</span>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between text-sm font-mono">
                          <span className="text-[#8a8aff]">EXPÉRIENCE</span>
                          <span className="text-white">{userProfile.totalPoints} / 7500 PTS</span>
                        </div>
                        <div className="w-full h-3 bg-[#080818] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#00eeff] to-[#b700ff]"
                            style={{ width: "63%" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Statistiques rapides */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      STATISTIQUES<span className="animate-pulse">_</span>RAPIDES
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-[#080818] rounded-lg">
                        <div className="text-2xl font-bold text-[#00eeff] font-mono">{userProfile.totalSessions}</div>
                        <div className="text-xs text-[#8a8aff] font-mono">SESSIONS</div>
                      </div>
                      <div className="text-center p-4 bg-[#080818] rounded-lg">
                        <div className="text-2xl font-bold text-[#00eeff] font-mono">{userProfile.totalHours}h</div>
                        <div className="text-xs text-[#8a8aff] font-mono">TEMPS TOTAL</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colonne droite - Détails et onglets */}
                <div className="xl:col-span-2 space-y-6">
                  {/* Onglets */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-2">
                    <div className="flex space-x-2">
                      {[
                        { id: "profile", label: "INFORMATIONS PERSONNELLES", icon: User },
                        { id: "stats", label: "STATISTIQUES DÉTAILLÉES", icon: Trophy },
                        { id: "achievements", label: "SUCCÈS & ACHIEVEMENTS", icon: Trophy },
                      ].map((tab) => {
                        const IconComponent = tab.icon
                        return (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 py-3 px-4 rounded-lg font-mono text-sm transition-colors flex items-center justify-center ${
                              activeTab === tab.id
                                ? "bg-[#00eeff] text-black"
                                : "text-[#8a8aff] hover:text-white hover:bg-[#080818]"
                            }`}
                          >
                            <IconComponent className="w-4 h-4 mr-2" />
                            {tab.label}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Contenu des onglets desktop */}
                  {activeTab === "profile" && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                        <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                          INFORMATIONS<span className="animate-pulse">_</span>PERSONNELLES
                        </h3>
                        <div className="space-y-4">
                          <div className="flex items-center">
                            <Mail className="h-5 w-5 text-[#8a8aff] mr-3" />
                            <div className="flex-1">
                              <div className="text-xs text-[#8a8aff] font-mono mb-1">EMAIL</div>
                              {isEditing ? (
                                <input
                                  type="email"
                                  value={editForm.email}
                                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                  className="w-full bg-[#080818] border border-[#2a2a50] rounded px-3 py-2 text-white font-mono text-sm"
                                />
                              ) : (
                                <div className="text-white font-mono text-sm">{userProfile.email}</div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Phone className="h-5 w-5 text-[#8a8aff] mr-3" />
                            <div className="flex-1">
                              <div className="text-xs text-[#8a8aff] font-mono mb-1">TÉLÉPHONE</div>
                              {isEditing ? (
                                <input
                                  type="tel"
                                  value={editForm.phone}
                                  onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                  className="w-full bg-[#080818] border border-[#2a2a50] rounded px-3 py-2 text-white font-mono text-sm"
                                />
                              ) : (
                                <div className="text-white font-mono text-sm">{userProfile.phone}</div>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center">
                            <Calendar className="h-5 w-5 text-[#8a8aff] mr-3" />
                            <div className="flex-1">
                              <div className="text-xs text-[#8a8aff] font-mono mb-1">MEMBRE DEPUIS</div>
                              <div className="text-white font-mono text-sm">
                                {new Date(userProfile.joinDate).toLocaleDateString("fr-FR")}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                        <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                          PRÉFÉRENCES<span className="animate-pulse">_</span>GAMING
                        </h3>
                        <div className="space-y-4">
                          <div>
                            <div className="text-xs text-[#8a8aff] font-mono mb-2">GAMERTAG</div>
                            {isEditing ? (
                              <input
                                type="text"
                                value={editForm.gamertag}
                                onChange={(e) => setEditForm({ ...editForm, gamertag: e.target.value })}
                                className="w-full bg-[#080818] border border-[#2a2a50] rounded px-3 py-2 text-white font-mono text-sm"
                              />
                            ) : (
                              <div className="text-white font-mono text-sm">{userProfile.gamertag}</div>
                            )}
                          </div>
                          <div>
                            <div className="text-xs text-[#8a8aff] font-mono mb-2">JEU FAVORI</div>
                            <div className="text-white font-mono text-sm">{userProfile.favoriteGame}</div>
                          </div>
                          <div>
                            <div className="text-xs text-[#8a8aff] font-mono mb-2">CONSOLE PRÉFÉRÉE</div>
                            <div className="text-white font-mono text-sm">{userProfile.favoriteConsole}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "stats" && (
                    <div className="space-y-6">
                      <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                        <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                          STATISTIQUES<span className="animate-pulse">_</span>DÉTAILLÉES
                        </h3>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                          <div className="text-center p-6 bg-[#080818] rounded-lg">
                            <div className="text-3xl font-bold text-[#00eeff] font-mono mb-2">
                              {userProfile.totalSessions}
                            </div>
                            <div className="text-sm text-[#8a8aff] font-mono">SESSIONS TOTALES</div>
                          </div>
                          <div className="text-center p-6 bg-[#080818] rounded-lg">
                            <div className="text-3xl font-bold text-[#00eeff] font-mono mb-2">
                              {userProfile.totalHours}h
                            </div>
                            <div className="text-sm text-[#8a8aff] font-mono">TEMPS DE JEU</div>
                          </div>
                          <div className="text-center p-6 bg-[#080818] rounded-lg">
                            <div className="text-3xl font-bold text-[#00eeff] font-mono mb-2">{userProfile.level}</div>
                            <div className="text-sm text-[#8a8aff] font-mono">NIVEAU ACTUEL</div>
                          </div>
                          <div className="text-center p-6 bg-[#080818] rounded-lg">
                            <div className="text-3xl font-bold text-[#00eeff] font-mono mb-2">
                              {userProfile.totalPoints}
                            </div>
                            <div className="text-sm text-[#8a8aff] font-mono">POINTS TOTAUX</div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                        <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                          ACTIVITÉ<span className="animate-pulse">_</span>RÉCENTE
                        </h3>
                        <div className="space-y-4">
                          {recentActivity.map((activity) => (
                            <div
                              key={activity.id}
                              className="flex items-center justify-between p-4 bg-[#080818] rounded-lg"
                            >
                              <div className="flex items-center">
                                <div className="w-3 h-3 bg-[#00eeff] rounded-full mr-4"></div>
                                <div>
                                  <div className="text-white font-mono text-sm">{activity.action}</div>
                                  {activity.game && (
                                    <div className="text-[#8a8aff] font-mono text-xs">{activity.game}</div>
                                  )}
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-[#00ff7f] font-mono text-sm font-bold">{activity.points}</div>
                                <div className="text-[#8a8aff] font-mono text-xs">{activity.time}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "achievements" && (
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                        SUCCÈS<span className="animate-pulse">_</span>& ACHIEVEMENTS
                      </h3>
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {achievements.map((achievement) => (
                          <div
                            key={achievement.id}
                            className={`p-4 rounded-lg border transition-all duration-300 ${
                              achievement.unlocked
                                ? "bg-[#080818] border-[#00eeff] hover:border-[#00ff7f]"
                                : "bg-[#080818] border-[#2a2a50] opacity-60"
                            }`}
                          >
                            <div className="flex items-center">
                              <div
                                className={`w-16 h-16 rounded-lg flex items-center justify-center text-2xl mr-4 ${
                                  achievement.unlocked
                                    ? "bg-gradient-to-br from-[#0055ff] to-[#b700ff]"
                                    : "bg-[#2a2a50] grayscale"
                                }`}
                              >
                                {achievement.icon}
                              </div>
                              <div className="flex-1">
                                <h4
                                  className={`font-mono text-sm font-bold mb-1 ${
                                    achievement.unlocked ? "text-[#00eeff]" : "text-[#8a8aff]"
                                  }`}
                                >
                                  {achievement.name}
                                </h4>
                                <p className="text-[#8a8aff] font-mono text-xs">{achievement.description}</p>
                              </div>
                              {achievement.unlocked && (
                                <div className="w-8 h-8 bg-[#00ff7f] rounded-full flex items-center justify-center">
                                  <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                                    <path
                                      fillRule="evenodd"
                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                      clipRule="evenodd"
                                    />
                                  </svg>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Actions rapides */}
              <div className="flex justify-center mt-8 space-x-6">
                <Link href="/settings">
                  <button className="px-8 py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-[#0c0c20] border border-[#2a2a50] hover:border-[#00eeff] hover:bg-[#0055ff10] transition-all duration-300 flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    PARAMÈTRES AVANCÉS
                  </button>
                </Link>
                <Link href="/billing">
                  <button className="px-8 py-4 rounded-xl font-mono uppercase tracking-wider text-white bg-gradient-to-r from-[#0055ff] to-[#b700ff] hover:from-[#00eeff] hover:to-[#d24dff] hover:scale-105 transition-all duration-300 flex items-center">
                    <Trophy className="h-5 w-5 mr-2" />
                    GESTION FACTURATION
                  </button>
                </Link>
              </div>
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; USER_PROFILE_SYNCHRONIZED... &gt; NEURAL_INTERFACE_ACTIVE... &gt; ACCOUNT_DATA_SECURED... &gt;
              GAMING_STATS_UPDATED...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
