# Gaming Zone : interface de réservation

Interface web pour réserver un poste dans une salle de jeux vidéo : choix de la console ou du PC, du créneau, de la place, puis confirmation.

**Démo en ligne : https://gamingzone-ecru.vercel.app**
Les données sont fictives. N'importe quel identifiant et n'importe quel mot de passe permettent d'entrer.

![Choix de la date, du créneau et du poste](docs/creneau.png)

## Contexte

- **Objectif** : permettre à un joueur de réserver son poste en trois étapes, sur téléphone ou sur ordinateur.
- **Cadre** : projet réalisé seul, code publié en juin 2025.
- **Contenu du dépôt** : l'interface seulement. Le serveur (Python, Flask et MySQL) développé pour la suite du projet n'est pas ici.

## Ce que montre l'interface

| Écran | Adresse | Contenu |
| --- | --- | --- |
| Connexion | `/` et `/login` | Formulaire, affichage du mot de passe |
| Inscription | `/signup` | Deux étapes, avec contrôle des champs |
| Mot de passe oublié | `/forgot-password` | E-mail, code à 6 chiffres, nouveau mot de passe |
| Tableau de bord | `/home` | Niveau du joueur, statistiques, activité récente |
| Réservation, étape 1 | `/equipment` | PlayStation 5, PC Gamer ou Xbox Series X |
| Réservation, étape 2 | `/time-slot` | Date, durée, horaire et choix parmi 12 postes |
| Réservation, étape 3 | `/confirmation` | Récapitulatif de la réservation |
| Historique | `/history` | Recherche, filtre par statut, détail de chaque réservation |
| Compte | `/account` | Profil modifiable, statistiques, succès |
| Paramètres | `/settings` | Notifications, sécurité, apparence, préférences de jeu |
| Facturation | `/billing` | Cartes, transactions, abonnement |
| Aide | `/support` | Questions fréquentes avec recherche, formulaire de contact |

Chaque écran a une version mobile et une version ordinateur.

![Tableau de bord du joueur](docs/tableau-de-bord.png)

## D'où viennent les données

Aucune requête n'est envoyée à un serveur.

- Les équipements, les horaires, les postes occupés, l'historique et les transactions sont écrits dans le code de chaque page.
- L'équipement choisi et la réservation passent d'une étape à l'autre grâce au `localStorage` du navigateur.
- La connexion, l'inscription et l'envoi du formulaire d'aide sont simulés par un court délai.

## Technologies

- Next.js 15 (App Router) et React 19
- TypeScript
- Tailwind CSS
- Composants shadcn/ui, basés sur Radix UI
- Icônes Lucide
- Hébergement de la démo sur Vercel

La base de l'interface a été générée avec v0, l'outil de Vercel.

## Installation

Il faut Node.js 18.18 ou plus récent, et pnpm.

```bash
git clone https://github.com/ztalali09/gaming-systeme.git
cd gaming-systeme
pnpm install
pnpm dev
```

Le site s'ouvre sur http://localhost:3000.

Pour une version de production : `pnpm build`, puis `pnpm start`.

## Structure

```text
app/            une page par dossier (equipment, time-slot, confirmation...)
components/ui/  composants shadcn/ui
hooks/          détection du mobile et notifications
lib/            fonction utilitaire pour les classes CSS
public/         images
```

## Limites connues

- Rien n'est enregistré : une réservation confirmée n'apparaît pas dans l'historique.
- Le total de la confirmation est calculé à 9 € de l'heure pour tous les équipements. Il peut donc différer de celui de l'étape précédente (36 € au lieu de 32 € pour 4 heures).
- Le QR code est un dessin, il ne contient aucune information.
- Les boutons « Sauvegarder » et « Partager » de la confirmation ne sont pas encore reliés à une action.
- Il n'y a pas de tests automatisés.

La première version de cette interface se trouve dans [gamestore-system](https://github.com/ztalali09/gamestore-system).

## Auteur

Zakaria Talali, étudiant en BUT Informatique : [portfolio](https://zakaria-talali.vercel.app)
