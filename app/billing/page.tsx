"use client"

import { useState } from "react"
import { ArrowLeft, CreditCard, Plus, Trash2, Download, Receipt, Shield, Calendar, Check, Edit3 } from "lucide-react"
import Link from "next/link"

export default function BillingPage() {
  const [activeTab, setActiveTab] = useState("payment-methods")
  const [showAddCard, setShowAddCard] = useState(false)
  const [newCard, setNewCard] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })

  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: 1,
      type: "visa",
      last4: "4242",
      expiry: "12/26",
      isDefault: true,
      name: "Visa •••• 4242",
    },
    {
      id: 2,
      type: "mastercard",
      last4: "8888",
      expiry: "08/25",
      isDefault: false,
      name: "Mastercard •••• 8888",
    },
  ])

  const transactions = [
    {
      id: "TXN-2024-001",
      date: "2024-05-17",
      description: "Session PS5 - 2 heures",
      amount: 18.0,
      status: "completed",
      method: "Visa •••• 4242",
    },
    {
      id: "TXN-2024-002",
      date: "2024-05-15",
      description: "Session PC Gaming - 3 heures",
      amount: 24.0,
      status: "completed",
      method: "Visa •••• 4242",
    },
    {
      id: "TXN-2024-003",
      date: "2024-05-10",
      description: "Session Xbox Series X - 2 heures",
      amount: 18.0,
      status: "completed",
      method: "Mastercard •••• 8888",
    },
    {
      id: "TXN-2024-004",
      date: "2024-05-08",
      description: "Recharge portefeuille",
      amount: 50.0,
      status: "completed",
      method: "Visa •••• 4242",
    },
    {
      id: "TXN-2024-005",
      date: "2024-05-05",
      description: "Session PS5 - 1 heure",
      amount: 9.0,
      status: "refunded",
      method: "Visa •••• 4242",
    },
  ]

  const subscriptions = [
    {
      id: 1,
      name: "Gaming Zone Premium",
      description: "Accès prioritaire et réductions",
      price: 19.99,
      period: "mois",
      status: "active",
      nextBilling: "2024-06-17",
      features: ["Réservations prioritaires", "10% de réduction", "Support premium"],
    },
  ]

  const walletBalance = 25.5

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-[#00ff7f]"
      case "pending":
        return "text-[#ffb347]"
      case "refunded":
        return "text-[#8a8aff]"
      case "failed":
        return "text-[#ff3860]"
      default:
        return "text-white"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "completed":
        return "TERMINÉ"
      case "pending":
        return "EN ATTENTE"
      case "refunded":
        return "REMBOURSÉ"
      case "failed":
        return "ÉCHOUÉ"
      default:
        return status.toUpperCase()
    }
  }

  const handleAddCard = () => {
    // Validation des champs
    if (!newCard.number || !newCard.expiry || !newCard.cvv || !newCard.name) {
      console.log("Tous les champs sont requis")
      return
    }

    // Ajouter la nouvelle carte à la liste
    const newCardData = {
      id: paymentMethods.length + 1,
      type: "visa", // Déterminer le type basé sur le numéro
      last4: newCard.number.slice(-4),
      expiry: newCard.expiry,
      isDefault: paymentMethods.length === 0, // Première carte = défaut
      name: `Visa •••• ${newCard.number.slice(-4)}`,
    }

    // Mettre à jour la liste (dans un vrai app, ce serait un appel API)
    setPaymentMethods([...paymentMethods, newCardData])
    console.log("Nouvelle carte ajoutée:", newCardData)

    // Réinitialiser le formulaire et fermer le modal
    setShowAddCard(false)
    setNewCard({ number: "", expiry: "", cvv: "", name: "" })
  }

  const handleDeleteCard = (cardId: number) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cette carte ?")) {
      console.log(`Carte ${cardId} supprimée`)
      setPaymentMethods(paymentMethods.filter((card) => card.id !== cardId))
      // Logique de suppression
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
        </header>

        {/* Titre */}
        <div className="px-4 pt-1 pb-2 z-10">
          <h2 className="text-[#00eeff] font-mono text-lg uppercase tracking-widest text-center">
            FACTURATION<span className="animate-pulse">_</span>
          </h2>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-[#00eeff] to-transparent"></div>
        </div>

        {/* Portefeuille mobile */}
        <div className="px-4 py-2 z-10">
          <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#b700ff]"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#00eeff]"></div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[#8a8aff] font-mono text-xs uppercase">PORTEFEUILLE</h3>
                <div className="text-2xl font-bold text-[#00eeff] font-mono">{walletBalance.toFixed(2)}€</div>
              </div>
              <button className="px-3 py-2 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-md text-white font-mono text-xs hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300">
                RECHARGER
              </button>
            </div>
          </div>
        </div>

        {/* Onglets mobile */}
        <div className="px-4 py-2 z-10">
          <div className="flex bg-[#0c0c20] border border-[#2a2a50] rounded-md p-1">
            {[
              { id: "payment-methods", label: "CARTES" },
              { id: "transactions", label: "HISTORIQUE" },
              { id: "subscriptions", label: "ABONNEMENTS" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 px-2 rounded-sm text-xs font-mono transition-colors ${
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
          {activeTab === "payment-methods" && (
            <div className="space-y-4">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="w-10 h-6 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded flex items-center justify-center mr-3">
                        <CreditCard className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-mono text-sm">{method.name}</div>
                        <div className="text-[#8a8aff] font-mono text-xs">Expire {method.expiry}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {method.isDefault && (
                        <span className="text-xs text-[#00ff7f] font-mono border border-[#00ff7f] px-2 py-0.5 rounded-sm">
                          DÉFAUT
                        </span>
                      )}
                      <button
                        onClick={() => handleDeleteCard(method.id)}
                        className="text-[#ff3860] hover:text-[#ff6b8a] transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={() => setShowAddCard(true)}
                className="w-full py-4 border-2 border-dashed border-[#2a2a50] rounded-md text-[#8a8aff] hover:border-[#00eeff] hover:text-[#00eeff] transition-colors flex items-center justify-center font-mono text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                AJOUTER UNE CARTE
              </button>
            </div>
          )}

          {activeTab === "transactions" && (
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-3 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-white font-mono text-sm">{transaction.description}</div>
                      <div className="text-[#8a8aff] font-mono text-xs">
                        {new Date(transaction.date).toLocaleDateString("fr-FR")} • {transaction.method}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-mono text-sm font-bold">
                        {transaction.status === "refunded" ? "-" : ""}
                        {transaction.amount.toFixed(2)}€
                      </div>
                      <div className={`text-xs font-mono ${getStatusColor(transaction.status)}`}>
                        {getStatusText(transaction.status)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "subscriptions" && (
            <div className="space-y-4">
              {subscriptions.map((subscription) => (
                <div
                  key={subscription.id}
                  className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-4 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="text-[#00eeff] font-mono text-sm font-bold">{subscription.name}</h4>
                      <p className="text-[#8a8aff] font-mono text-xs">{subscription.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-mono text-sm font-bold">
                        {subscription.price}€/{subscription.period}
                      </div>
                      <div className="text-[#00ff7f] font-mono text-xs">ACTIF</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {subscription.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-3 h-3 text-[#00ff7f] mr-2" />
                        <span className="text-[#8a8aff] font-mono text-xs">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 pt-3 border-t border-[#2a2a50]">
                    <div className="text-[#8a8aff] font-mono text-xs">
                      Prochaine facturation: {new Date(subscription.nextBilling).toLocaleDateString("fr-FR")}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal ajout carte mobile */}
        {showAddCard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-md p-6 w-full max-w-sm relative">
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#00eeff]"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#b700ff]"></div>

              <h3 className="text-[#00eeff] font-mono text-lg uppercase mb-4">AJOUTER UNE CARTE</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Numéro de carte"
                  value={newCard.number}
                  onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
                  className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-sm focus:outline-none focus:border-[#00eeff]"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="MM/AA"
                    value={newCard.expiry}
                    onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                    className="py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-sm focus:outline-none focus:border-[#00eeff]"
                  />
                  <input
                    type="text"
                    placeholder="CVV"
                    value={newCard.cvv}
                    onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                    className="py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-sm focus:outline-none focus:border-[#00eeff]"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Nom sur la carte"
                  value={newCard.name}
                  onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                  className="w-full py-2 px-3 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-sm focus:outline-none focus:border-[#00eeff]"
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowAddCard(false)}
                  className="flex-1 py-2 px-4 bg-[#080818] border border-[#2a2a50] rounded text-white font-mono text-sm hover:border-[#ff3860] transition-colors"
                >
                  ANNULER
                </button>
                <button
                  onClick={handleAddCard}
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded text-white font-mono text-sm hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300"
                >
                  AJOUTER
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Ligne de code décorative mobile */}
        <div className="w-full py-1 bg-[#080818] border-t border-[#2a2a50] z-10">
          <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee px-4">
            &gt; BILLING_SYSTEM_ACTIVE... &gt; PAYMENT_METHODS_SECURED... &gt; TRANSACTIONS_ENCRYPTED...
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
                  <p className="text-[#8a8aff] text-sm font-mono">GESTION DE LA FACTURATION</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm font-mono text-[#8a8aff]">PORTEFEUILLE</div>
                  <div className="text-lg font-mono text-[#00eeff] font-bold">{walletBalance.toFixed(2)}€</div>
                </div>
                <button className="px-4 py-2 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-lg text-white font-mono text-sm hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300">
                  RECHARGER
                </button>
              </div>
            </div>
          </header>

          {/* Contenu principal desktop */}
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-7xl mx-auto">
              {/* Onglets desktop */}
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-2 mb-8">
                <div className="flex space-x-2">
                  {[
                    { id: "payment-methods", label: "MÉTHODES DE PAIEMENT", icon: CreditCard },
                    { id: "transactions", label: "HISTORIQUE DES TRANSACTIONS", icon: Receipt },
                    { id: "subscriptions", label: "ABONNEMENTS", icon: Calendar },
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
              {activeTab === "payment-methods" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                        CARTES<span className="animate-pulse">_</span>ENREGISTRÉES
                      </h3>

                      <div className="space-y-4">
                        {paymentMethods.map((method) => (
                          <div
                            key={method.id}
                            className="p-4 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center">
                                <div className="w-12 h-8 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded flex items-center justify-center mr-4">
                                  <CreditCard className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                  <div className="text-white font-mono text-sm font-bold">{method.name}</div>
                                  <div className="text-[#8a8aff] font-mono text-xs">Expire {method.expiry}</div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-3">
                                {method.isDefault && (
                                  <span className="text-xs text-[#00ff7f] font-mono border border-[#00ff7f] px-3 py-1 rounded-full">
                                    DÉFAUT
                                  </span>
                                )}
                                <button className="p-2 text-[#8a8aff] hover:text-[#00eeff] transition-colors">
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteCard(method.id)}
                                  className="p-2 text-[#ff3860] hover:text-[#ff6b8a] transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}

                        <button
                          onClick={() => setShowAddCard(true)}
                          className="w-full py-6 border-2 border-dashed border-[#2a2a50] rounded-lg text-[#8a8aff] hover:border-[#00eeff] hover:text-[#00eeff] transition-colors flex items-center justify-center font-mono text-sm"
                        >
                          <Plus className="w-5 h-5 mr-2" />
                          AJOUTER UNE NOUVELLE CARTE
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                        SÉCURITÉ<span className="animate-pulse">_</span>& PROTECTION
                      </h3>

                      <div className="space-y-4">
                        <div className="flex items-start">
                          <Shield className="w-6 h-6 text-[#00ff7f] mt-1 mr-3" />
                          <div>
                            <h4 className="text-white font-mono text-sm font-bold mb-1">CHIFFREMENT SSL</h4>
                            <p className="text-[#8a8aff] font-mono text-xs">
                              Toutes vos données de paiement sont chiffrées avec un protocole SSL 256-bit
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <Shield className="w-6 h-6 text-[#00ff7f] mt-1 mr-3" />
                          <div>
                            <h4 className="text-white font-mono text-sm font-bold mb-1">CONFORMITÉ PCI DSS</h4>
                            <p className="text-[#8a8aff] font-mono text-xs">
                              Nous respectons les standards de sécurité les plus élevés de l'industrie
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start">
                          <Shield className="w-6 h-6 text-[#00ff7f] mt-1 mr-3" />
                          <div>
                            <h4 className="text-white font-mono text-sm font-bold mb-1">DÉTECTION DE FRAUDE</h4>
                            <p className="text-[#8a8aff] font-mono text-xs">
                              Surveillance en temps réel pour détecter les activités suspectes
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-6 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                      <h3 className="text-xl font-bold text-white font-mono mb-6 uppercase">
                        PORTEFEUILLE<span className="animate-pulse">_</span>GAMING
                      </h3>

                      <div className="text-center p-6 bg-[#080818] rounded-lg">
                        <div className="text-4xl font-bold text-[#00eeff] font-mono mb-2">
                          {walletBalance.toFixed(2)}€
                        </div>
                        <div className="text-[#8a8aff] font-mono text-sm mb-4">SOLDE DISPONIBLE</div>
                        <button className="w-full py-3 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-lg text-white font-mono text-sm hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300">
                          RECHARGER LE PORTEFEUILLE
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "transactions" && (
                <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>

                  <div className="p-6 border-b border-[#2a2a50]">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white font-mono uppercase">
                        HISTORIQUE<span className="animate-pulse">_</span>TRANSACTIONS
                      </h3>
                      <button className="px-4 py-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors flex items-center">
                        <Download className="w-4 h-4 text-[#8a8aff] mr-2" />
                        <span className="text-white font-mono text-sm">EXPORTER</span>
                      </button>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-[#080818] border-b border-[#2a2a50]">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            ID TRANSACTION
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            DATE
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            DESCRIPTION
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            MÉTHODE
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            MONTANT
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            STATUT
                          </th>
                          <th className="px-6 py-4 text-left text-xs font-mono text-[#8a8aff] uppercase tracking-wider">
                            ACTIONS
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2a2a50]">
                        {transactions.map((transaction) => (
                          <tr key={transaction.id} className="hover:bg-[#080818] transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-mono text-[#00eeff]">{transaction.id}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-mono text-white">
                                {new Date(transaction.date).toLocaleDateString("fr-FR")}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm font-mono text-white">{transaction.description}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-mono text-[#8a8aff]">{transaction.method}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-mono text-white font-bold">
                                {transaction.status === "refunded" ? "-" : ""}
                                {transaction.amount.toFixed(2)}€
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-flex px-3 py-1 text-xs font-mono rounded-full border ${
                                  transaction.status === "completed"
                                    ? "bg-[#00ff7f20] border-[#00ff7f] text-[#00ff7f]"
                                    : transaction.status === "refunded"
                                      ? "bg-[#8a8aff20] border-[#8a8aff] text-[#8a8aff]"
                                      : "bg-[#ff386020] border-[#ff3860] text-[#ff3860]"
                                }`}
                              >
                                {getStatusText(transaction.status)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <button className="p-2 bg-[#080818] border border-[#2a2a50] rounded-lg hover:border-[#00eeff] transition-colors">
                                <Download className="h-4 w-4 text-[#8a8aff]" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "subscriptions" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {subscriptions.map((subscription) => (
                    <div
                      key={subscription.id}
                      className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                      <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                      <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h4 className="text-xl font-bold text-[#00eeff] font-mono mb-2">{subscription.name}</h4>
                          <p className="text-[#8a8aff] font-mono text-sm">{subscription.description}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-white font-mono">{subscription.price}€</div>
                          <div className="text-[#8a8aff] font-mono text-sm">/{subscription.period}</div>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        {subscription.features.map((feature, index) => (
                          <div key={index} className="flex items-center">
                            <Check className="w-5 h-5 text-[#00ff7f] mr-3" />
                            <span className="text-white font-mono text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-[#080818] rounded-lg mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-[#8a8aff] font-mono text-sm">STATUT:</span>
                          <span className="text-[#00ff7f] font-mono text-sm font-bold">ACTIF</span>
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-[#8a8aff] font-mono text-sm">PROCHAINE FACTURATION:</span>
                          <span className="text-white font-mono text-sm">
                            {new Date(subscription.nextBilling).toLocaleDateString("fr-FR")}
                          </span>
                        </div>
                      </div>

                      <div className="flex space-x-3">
                        <button className="flex-1 py-3 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono text-sm hover:border-[#00eeff] transition-colors">
                          MODIFIER
                        </button>
                        <button className="flex-1 py-3 bg-[#080818] border border-[#ff3860] rounded-lg text-[#ff3860] font-mono text-sm hover:bg-[#ff386020] transition-colors">
                          ANNULER
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="bg-[#0c0c20] border-2 border-dashed border-[#2a2a50] rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-[#00eeff] transition-colors cursor-pointer">
                    <Plus className="w-12 h-12 text-[#8a8aff] mb-4" />
                    <h4 className="text-lg font-bold text-[#8a8aff] font-mono mb-2">DÉCOUVRIR NOS OFFRES</h4>
                    <p className="text-[#8a8aff] font-mono text-sm">
                      Explorez nos abonnements premium pour des avantages exclusifs
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Modal ajout carte desktop */}
          {showAddCard && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-[#0c0c20] border border-[#2a2a50] rounded-xl p-8 w-full max-w-md relative">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#00eeff]"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#b700ff]"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#00eeff]"></div>

                <h3 className="text-xl font-bold text-[#00eeff] font-mono mb-6 uppercase">
                  AJOUTER<span className="animate-pulse">_</span>UNE CARTE
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[#8a8aff] text-sm font-mono mb-2">NUMÉRO DE CARTE</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={newCard.number}
                      onChange={(e) => setNewCard({ ...newCard, number: e.target.value })}
                      className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[#8a8aff] text-sm font-mono mb-2">EXPIRATION</label>
                      <input
                        type="text"
                        placeholder="MM/AA"
                        value={newCard.expiry}
                        onChange={(e) => setNewCard({ ...newCard, expiry: e.target.value })}
                        className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[#8a8aff] text-sm font-mono mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={newCard.cvv}
                        onChange={(e) => setNewCard({ ...newCard, cvv: e.target.value })}
                        className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[#8a8aff] text-sm font-mono mb-2">NOM SUR LA CARTE</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      value={newCard.name}
                      onChange={(e) => setNewCard({ ...newCard, name: e.target.value })}
                      className="w-full py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono focus:outline-none focus:border-[#00eeff] transition-colors"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setShowAddCard(false)}
                    className="flex-1 py-3 px-4 bg-[#080818] border border-[#2a2a50] rounded-lg text-white font-mono hover:border-[#ff3860] transition-colors"
                  >
                    ANNULER
                  </button>
                  <button
                    onClick={handleAddCard}
                    className="flex-1 py-3 px-4 bg-gradient-to-r from-[#0055ff] to-[#b700ff] rounded-lg text-white font-mono hover:from-[#00eeff] hover:to-[#d24dff] transition-all duration-300"
                  >
                    AJOUTER LA CARTE
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Footer desktop */}
          <div className="bg-[#080818] border-t border-[#2a2a50] p-4 z-10">
            <div className="text-[#4a4a80] text-xs font-mono overflow-hidden whitespace-nowrap animate-marquee">
              &gt; BILLING_SYSTEM_SECURED... &gt; PAYMENT_ENCRYPTION_ACTIVE... &gt; TRANSACTION_MONITORING... &gt;
              FINANCIAL_DATA_PROTECTED...
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
