"use client"

import type React from "react"

import { useState } from "react"
import {
  ArrowLeft,
  MessageCircle,
  Phone,
  Mail,
  Clock,
  Send,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Zap,
  Shield,
  Users,
} from "lucide-react"
import Link from "next/link"

export default function SupportPage() {
  const [activeTab, setActiveTab] = useState("faq")
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [contactForm, setContactForm] = useState({
    subject: "",
    category: "technical",
    message: "",
    priority: "normal",
  })

  const faqCategories = [
    {
      id: "general",
      name: "GÉNÉRAL",
      questions: [
        {
          id: 1,
          question: "Comment créer un compte Gaming Zone?",
          answer:
            "Pour créer un compte, cliquez sur 'S'inscrire' en haut de la page. Remplissez le formulaire avec vos informations personnelles et votre gamertag. Vous recevrez un email de confirmation pour activer votre compte.",
        },
        {
          id: 2,
          question: "Quels sont les horaires d'ouverture?",
          answer:
            "Gaming Zone est ouvert 7j/7 : Lundi-Jeudi 10h-23h, Vendredi-Samedi 10h-02h, Dimanche 12h-22h. Les réservations en ligne sont disponibles 24h/24.",
        },
        {
          id: 3,
          question: "Où êtes-vous situés?",
          answer:
            "Notre centre gaming principal est situé au 42 Rue du Gaming, 75001 Paris. Nous avons également des centres à Lyon, Marseille et Toulouse. Consultez notre page 'Centres' pour plus d'informations.",
        },
      ],
    },
    {
      id: "reservations",
      name: "RÉSERVATIONS",
      questions: [
        {
          id: 4,
          question: "Comment réserver une session de jeu?",
          answer:
            "Connectez-vous à votre compte, sélectionnez l'équipement souhaité (PS5, Xbox, PC Gaming), choisissez votre créneau horaire et votre poste. Confirmez votre réservation et effectuez le paiement.",
        },
        {
          id: 5,
          question: "Puis-je annuler ma réservation?",
          answer:
            "Oui, vous pouvez annuler gratuitement jusqu'à 2 heures avant le début de votre session. L'annulation se fait depuis votre espace 'Mes Réservations'. Un remboursement automatique sera effectué.",
        },
        {
          id: 6,
          question: "Comment prolonger ma session?",
          answer:
            "Vous pouvez prolonger votre session directement depuis votre poste ou via l'application mobile, sous réserve de disponibilité. Le paiement se fait automatiquement via votre méthode de paiement enregistrée.",
        },
      ],
    },
    {
      id: "technical",
      name: "TECHNIQUE",
      questions: [
        {
          id: 7,
          question: "Quels jeux sont disponibles?",
          answer:
            "Nous proposons une bibliothèque de plus de 500 jeux sur toutes les plateformes : dernières exclusivités PS5/Xbox, catalogue Steam complet, jeux VR, et titres rétro. La liste est mise à jour chaque semaine.",
        },
        {
          id: 8,
          question: "Puis-je utiliser mon propre compte de jeu?",
          answer:
            "Absolument ! Vous pouvez vous connecter à vos comptes Steam, PlayStation, Xbox Live, Epic Games, etc. Vos sauvegardes et progressions sont préservées.",
        },
        {
          id: 9,
          question: "Que faire en cas de problème technique?",
          answer:
            "Contactez immédiatement notre support technique sur place ou via le bouton d'assistance sur votre poste. Notre équipe intervient en moins de 2 minutes pour résoudre tout problème.",
        },
      ],
    },
    {
      id: "billing",
      name: "FACTURATION",
      questions: [
        {
          id: 10,
          question: "Quels moyens de paiement acceptez-vous?",
          answer:
            "Nous acceptons toutes les cartes bancaires (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, et notre système de portefeuille Gaming Zone pour des paiements rapides.",
        },
        {
          id: 11,
          question: "Comment fonctionne le portefeuille Gaming Zone?",
          answer:
            "Le portefeuille vous permet de prépayer vos sessions. Rechargez votre solde via votre espace compte, bénéficiez de bonus de recharge et payez instantanément vos réservations.",
        },
        {
          id: 12,
          question: "Y a-t-il des tarifs préférentiels?",
          answer:
            "Oui ! Nous proposons des tarifs dégressifs pour les sessions longues, des forfaits mensuels, et des réductions étudiants. L'abonnement Premium offre 10% de réduction sur toutes les sessions.",
        },
      ],
    },
  ]

  const allFaqs = faqCategories.flatMap((category) =>
    category.questions.map((q) => ({ ...q, category: category.name })),
  )

  const filteredFaqs = allFaqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const contactMethods = [
    {
      icon: MessageCircle,
      title: "CHAT EN DIRECT",
      description: "Réponse immédiate 24h/24",
      action: "Démarrer le chat",
      color: "from-[#00eeff] to-[#0099cc]",
      available: true,
    },
    {
      icon: Phone,
      title: "SUPPORT TÉLÉPHONIQUE",
      description: "+33 1 23 45 67 89",
      action: "Appeler maintenant",
      color: "from-[#00ff7f] to-[#00cc66]",
      available: true,
    },
    {
      icon: Mail,
      title: "EMAIL SUPPORT",
      description: "support@gaming-zone.fr",
      action: "Envoyer un email",
      color: "from-[#b700ff] to-[#9900cc]",
      available: true,
    },
  ]

  const handleContactMethod = (method: string) => {
    switch (method) {
      case "chat":
        console.log("Ouverture du chat en direct...")
        // Logique pour ouvrir le chat
        break
      case "phone":
        window.open("tel:+33123456789")
        break
      case "email":
        window.open("mailto:support@gaming-zone.fr")
        break
    }
  }

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation des champs
    if (!contactForm.subject || !contactForm.message) {
      console.log("Sujet et message sont requis")
      return
    }

    console.log("Formulaire de contact soumis:", contactForm)

    // Simulation d'envoi
    setTimeout(() => {
      alert("Votre message a été envoyé avec succès !")
      setContactForm({
        subject: "",
        category: "technical",
        message: "",
        priority: "normal",
      })
    }, 1000)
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
            SUPPORT<span className="animate-pulse">_</span>CLIENT
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Onglets mobile */}
        <div className="px-4 py-2 z-10">
          <div className="flex bg-[#0c0c20] border border-[#2a2a50] rounded-md p-1">
            {[
              { id: "faq", label: "FAQ" },
              { id: "contact", label: "CONTACT" },
            ].map((tab) => (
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

        {/* Contenu mobile */}
        <div className="flex-1 px-4 py-2 z-10 overflow-y-auto">
          {activeTab === "faq" && (
            <div className="space-y-4">
              {/* Recherche */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8a8aff]" />
                <input
                  type="text"
                  placeholder="Rechercher dans la FAQ..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#0c0c20] border border-[#2a2a50] rounded-md text-white font-mono text-sm focus:outline-none focus:border-[#00eeff] transition-colors"
                />
              </div>

              {/* Questions FAQ */}
              <div className="space-y-3">
                {filteredFaqs.map((faq) => (
                  <div
                    key={faq.id}
                    className="bg-[#0c0c20] border border-[#2a2a50] rounded-md relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                    <button
                      onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                      className="w-full p-3 text-left flex items-center justify-between"
                    >
                      <div className="flex-1">
                        <div className="text-white font-mono text-sm">{faq.question}</div>
                        <div className="text-[#8a8aff] font-mono text-xs mt-1">{faq.category}</div>
                      </div>
                      {expandedFaq === faq.id ? (
                        <ChevronUp className="h-4 w-4 text-[#8a8aff]" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-[#8a8aff]" />
                      )}
                    </button>

                    {expandedFaq === faq.id && (
                      <div className="px-3 pb-3 border-t border-[#2a2a50]">
                        <p className="text-[#8a8aff] font-mono text-xs pt-3 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="space-y-4">
              {/* Méthodes de contact */}
              <div className="space-y-3">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon
                  return (
                    <div
                      key={index}
                      className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <div className="flex items-center">
                        <div
                          className={`w-12 h-12 rounded-md bg-gradient-to-br ${method.color} flex items-center justify-center`}
                        >
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <div className="ml-3 flex-1">
                          <h3 className="text-white font-mono text-sm font-bold">{method.title}</h3>
                          <p className="text-[#8a8aff] font-mono text-xs">{method.description}</p>
                        </div>
                        <button
                          onClick={() => handleContactMethod("chat")}
                          className="px-3 py-1 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-sm text-white font-mono text-xs hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300"
                        >
                          {method.action}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Formulaire de contact */}
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                <h3 className="text-[#00eeff] font-mono text-sm uppercase mb-3">FORMULAIRE DE CONTACT</h3>

                <form onSubmit={handleSubmitContact} className="space-y-3">
                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">SUJET</label>
                    <input
                      type="text"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                      placeholder="Décrivez votre problème..."
                    />
                  </div>

                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">CATÉGORIE</label>
                    <select
                      value={contactForm.category}
                      onChange={(e) => setContactForm({ ...contactForm, category: e.target.value })}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff]"
                    >
                      <option value="technical">Problème technique</option>
                      <option value="billing">Facturation</option>
                      <option value="reservation">Réservation</option>
                      <option value="general">Question générale</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[#8a8aff] text-xs font-mono mb-1">MESSAGE</label>
                    <textarea
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={4}
                      className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-xs focus:outline-none focus:border-[#00eeff] resize-none"
                      placeholder="Décrivez votre demande en détail..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded text-white font-mono text-xs hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center"
                  >
                    <Send className="w-3 h-3 mr-2" />
                    ENVOYER
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; SUPPORT_SYSTEM_ACTIVE... &gt; NEURAL_ASSISTANCE_READY... &gt; HELP_PROTOCOLS_LOADED...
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
                  <p className="text-[#8a8aff] text-sm font-mono">CENTRE D'ASSISTANCE</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">SUPPORT</div>
                  <div className="text-lg font-mono text-[#00ff7f] flex items-center">
                    <div className="w-2 h-2 bg-[#00ff7f] rounded-full mr-2 animate-pulse"></div>
                    EN LIGNE 24/7
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* Hero section */}
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white font-mono mb-4">
                  CENTRE<span className="animate-pulse">_</span>D'ASSISTANCE
                </h2>
                <p className="text-[#8a8aff] font-mono text-lg">
                  Notre équipe d'experts est là pour vous aider 24h/24, 7j/7
                </p>
              </div>

              {/* Méthodes de contact rapide */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon
                  return (
                    <div
                      key={index}
                      className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden hover:border-[#00eeff] transition-all duration-300 cursor-pointer group"
                    >
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <div className="text-center">
                        <div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                        >
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white font-mono mb-2">{method.title}</h3>
                        <p className="text-[#8a8aff] font-mono text-sm mb-4">{method.description}</p>
                        <button className="px-6 py-3 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-lg text-white font-mono text-sm hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center">
                          {method.action}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Onglets desktop */}
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-2 mb-8">
                <div className="flex space-x-2">
                  {[
                    { id: "faq", label: "FOIRE AUX QUESTIONS", icon: HelpCircle },
                    { id: "contact", label: "FORMULAIRE DE CONTACT", icon: MessageCircle },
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
              {activeTab === "faq" && (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                  {/* Colonne gauche - Recherche et catégories */}
                  <div className="xl:col-span-1 space-y-6">
                    {/* Recherche */}
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-4 uppercase">
                        RECHERCHE<span className="animate-pulse">_</span>
                      </h3>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[#8a8aff]" />
                        <input
                          type="text"
                          placeholder="Rechercher dans la FAQ..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Statistiques d'aide */}
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-4 uppercase">
                        STATISTIQUES<span className="animate-pulse">_</span>
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center">
                          <Zap className="w-5 h-5 text-[#00eeff] mr-3" />
                          <div>
                            <div className="text-white font-mono text-sm">Temps de réponse moyen</div>
                            <div className="text-[#00eeff] font-mono text-lg font-bold">Moins de 2 minutes</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Shield className="w-5 h-5 text-[#00ff7f] mr-3" />
                          <div>
                            <div className="text-white font-mono text-sm">Taux de résolution</div>
                            <div className="text-[#00ff7f] font-mono text-lg font-bold">98.5%</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Users className="w-5 h-5 text-[#b700ff] mr-3" />
                          <div>
                            <div className="text-white font-mono text-sm">Satisfaction client</div>
                            <div className="text-[#b700ff] font-mono text-lg font-bold">4.9/5</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Colonne droite - Questions FAQ */}
                  <div className="xl:col-span-2">
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                        QUESTIONS<span className="animate-pulse">_</span>FRÉQUENTES
                      </h3>

                      <div className="space-y-4">
                        {filteredFaqs.map((faq) => (
                          <div
                            key={faq.id}
                            className="bg-[#080818] border border-[#2a2a50] rounded-lg overflow-hidden hover:border-[#00eeff] transition-colors"
                          >
                            <button
                              onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                              className="w-full p-4 text-left flex items-center justify-between"
                            >
                              <div className="flex-1">
                                <div className="text-white font-mono text-sm font-bold">{faq.question}</div>
                                <div className="text-[#8a8aff] font-mono text-xs mt-1">{faq.category}</div>
                              </div>
                              {expandedFaq === faq.id ? (
                                <ChevronUp className="h-5 w-5 text-[#8a8aff]" />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-[#8a8aff]" />
                              )}
                            </button>

                            {expandedFaq === faq.id && (
                              <div className="px-4 pb-4 border-t border-[#2a2a50]">
                                <p className="text-[#8a8aff] font-mono text-sm pt-4 leading-relaxed">{faq.answer}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {filteredFaqs.length === 0 && (
                        <div className="text-center py-12">
                          <HelpCircle className="w-16 h-16 text-[#8a8aff] mx-auto mb-4" />
                          <div className="text-[#8a8aff] font-mono text-lg mb-2">AUCUN RÉSULTAT TROUVÉ</div>
                          <p className="text-[#8a8aff] font-mono text-sm">
                            Essayez avec d'autres mots-clés ou contactez notre support
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "contact" && (
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {/* Formulaire de contact */}
                  <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                    <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                      FORMULAIRE<span className="animate-pulse">_</span>DE CONTACT
                    </h3>

                    <form onSubmit={handleSubmitContact} className="space-y-6">
                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Sujet</label>
                        <input
                          type="text"
                          value={contactForm.subject}
                          onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                          className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                          placeholder="Décrivez votre problème en quelques mots..."
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Catégorie</label>
                          <select
                            value={contactForm.category}
                            onChange={(e) => setContactForm({ ...contactForm, category: e.target.value })}
                            className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                          >
                            <option value="technical">Problème technique</option>
                            <option value="billing">Facturation</option>
                            <option value="reservation">Réservation</option>
                            <option value="general">Question générale</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Priorité</label>
                          <select
                            value={contactForm.priority}
                            onChange={(e) => setContactForm({ ...contactForm, priority: e.target.value })}
                            className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                          >
                            <option value="low">Faible</option>
                            <option value="normal">Normale</option>
                            <option value="high">Élevée</option>
                            <option value="urgent">Urgente</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[#8a8aff] text-sm font-mono mb-2 uppercase">Message</label>
                        <textarea
                          value={contactForm.message}
                          onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                          rows={6}
                          className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors resize-none"
                          placeholder="Décrivez votre demande en détail. Plus vous fournirez d'informations, plus nous pourrons vous aider efficacement..."
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-xl text-white font-mono hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300 flex items-center justify-center"
                      >
                        <Send className="w-5 h-5 mr-2" />
                        ENVOYER LE MESSAGE
                      </button>
                    </form>
                  </div>

                  {/* Informations de contact */}
                  <div className="space-y-6">
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-4 uppercase">
                        HORAIRES<span className="animate-pulse">_</span>SUPPORT
                      </h3>
                      <div className="space-y-3 text-sm font-mono">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-[#00eeff] mr-3" />
                          <div>
                            <div className="text-white">Chat en direct: 24h/24, 7j/7</div>
                            <div className="text-[#8a8aff]">Réponse immédiate</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 text-[#00ff7f] mr-3" />
                          <div>
                            <div className="text-white">Téléphone: 9h-21h, 7j/7</div>
                            <div className="text-[#8a8aff]">+33 1 23 45 67 89</div>
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 text-[#b700ff] mr-3" />
                          <div>
                            <div className="text-white">Email: 24h/24</div>
                            <div className="text-[#8a8aff]">Réponse sous 2h</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-4 uppercase">
                        CONSEILS<span className="animate-pulse">_</span>RAPIDES
                      </h3>
                      <div className="space-y-3 text-sm font-mono">
                        <div className="flex items-start">
                          <div className="w-2 h-2 bg-[#00eeff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <div>
                            <div className="text-white">Problème de connexion?</div>
                            <div className="text-[#8a8aff]">Vérifiez votre connexion internet et rechargez la page</div>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <div className="w-2 h-2 bg-[#00ff7f] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <div>
                            <div className="text-white">Réservation impossible?</div>
                            <div className="text-[#8a8aff]">Vérifiez la disponibilité et votre méthode de paiement</div>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <div className="w-2 h-2 bg-[#b700ff] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <div>
                            <div className="text-white">Problème de facturation?</div>
                            <div className="text-[#8a8aff]">Consultez votre espace compte ou contactez-nous</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; SUPPORT_SYSTEM_ONLINE... &gt; NEURAL_ASSISTANCE_READY... &gt; HELP_PROTOCOLS_ACTIVE... &gt;
              CUSTOMER_SATISFACTION_PRIORITY...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
