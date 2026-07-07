# 🖼️ Guide Visuel - Dashboard Ansible

## Vue d'ensemble de l'interface

### Écran Principal (Desktop)

```
╔═════════════════════════════════════════════════════════════════════╗
║ 🌐 Dashboard Ansible IaC - Exécutions: 5 | Succès: 4 | Erreurs: 1 ║
╠═════════════════════════════════════════════════════════════════════╣
║ [🎯 Playbooks] [📋 Inventaire] [📝 Logs] [ℹ️ À Propos]           ║
╠═════════════════════════════════════════════════════════════════════╣
║                                                                     ║
║  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐ ║
║  │ 🚀 DEPLOY        │  │ 🌐 NETWORK       │  │ 🔄 OSPF          │ ║
║  │                  │  │                  │  │                  │ ║
║  │ Démarrage FRR    │  │ Config IP        │  │ Routage OSPF     │ ║
║  │ Service startup  │  │ Interfaces eth1  │  │ Dynamic routing  │ ║
║  │                  │  │                  │  │                  │ ║
║  │ ▶ EXÉCUTER       │  │ ▶ EXÉCUTER       │  │ ▶ EXÉCUTER       │ ║
║  │ 📖 Détails       │  │ 📖 Détails       │  │ 📖 Détails       │ ║
║  └──────────────────┘  └──────────────────┘  └──────────────────┘ ║
║                                                                     ║
║  ┌──────────────────┐  ┌──────────────────┐                       ║
║  │ ✅ VERIFY        │  │ 🔗 TEST          │                       ║
║  │                  │  │                  │                       ║
║  │ Vérif OSPF       │  │ Test SSH         │                       ║
║  │ OSPF neighbors   │  │ Connectivity     │                       ║
║  │                  │  │                  │                       ║
║  │ ▶ EXÉCUTER       │  │ ▶ EXÉCUTER       │                       ║
║  │ 📖 Détails       │  │ 📖 Détails       │                       ║
║  └──────────────────┘  └──────────────────┘                       ║
║                                                                     ║
║ ┌───────────────────────────────────────────────────────────────┐ ║
║ │ 📊 Résultats d'Exécution                                      │ ║
║ ├───────────────────────────────────────────────────────────────┤ ║
║ │ ✅ Succès - Configuration des adresses IP (Interfaces eth1)  │ ║
║ │ ▶ Afficher les détails                                       │ ║
║ │ ────────────────────────────────────────────────────────────── │ ║
║ │ PLAY [Configure Network] ****************************         │ ║
║ │ TASK [Set IP addresses] **                                   │ ║
║ │   FRR1: ok=1 changed=1 unreachable=0 failed=0               │ ║
║ │   FRR2: ok=1 changed=1 unreachable=0 failed=0               │ ║
║ │   FRR3: ok=1 changed=1 unreachable=0 failed=0               │ ║
║ │ PLAY RECAP ****                                              │ ║
║ │ FRR1: ok=1 changed=1 unreachable=0 failed=0                │ ║
║ │ FRR2: ok=1 changed=1 unreachable=0 failed=0                │ ║
║ │ FRR3: ok=1 changed=1 unreachable=0 failed=0                │ ║
║ └───────────────────────────────────────────────────────────────┘ ║
║                                                                     ║
╠═════════════════════════════════════════════════════════════════════╣
║ © Dashboard Ansible v1.0 | Infrastructure as Code Project          ║
╚═════════════════════════════════════════════════════════════════════╝
```

---

## Onglet 1: 🎯 Playbooks (Par Défaut)

### Affichage Principal
```
┌─────────────────────────────────────────────────────────────────────┐
│ 📚 Playbooks Disponibles                                            │
│ Sélectionnez et exécutez les playbooks Ansible                     │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│    🚀 DEPLOY    │  │   🌐 NETWORK    │  │    🔄 OSPF      │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ Démarrer FRR    │  │ Configuration   │  │ Configuration   │
│ et activation   │  │ des interfaces  │  │ du routage OSPF │
│ des services    │  │ eth1 avec les   │  │ (Area 0)        │
│                 │  │ adresses IP     │  │                 │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ ▶ Exécuter      │  │ ▶ Exécuter      │  │ ▶ Exécuter      │
│ 📖 Détails      │  │ 📖 Détails      │  │ 📖 Détails      │
└─────────────────┘  └─────────────────┘  └─────────────────┘

┌─────────────────┐  ┌─────────────────┐
│    ✅ VERIFY    │  │    🔗 TEST      │
├─────────────────┤  ├─────────────────┤
│ Vérification    │  │ Test de         │
│ de l'état OSPF  │  │ connectivité    │
│ et des          │  │ SSH avec les    │
│ voisinages      │  │ routeurs        │
├─────────────────┤  ├─────────────────┤
│ ▶ Exécuter      │  │ ▶ Exécuter      │
│ 📖 Détails      │  │ 📖 Détails      │
└─────────────────┘  └─────────────────┘
```

### Après Exécution
```
┌──────────────────────────────────────────────────────────────┐
│ 📊 Résultats d'Exécution                                    │
├──────────────────────────────────────────────────────────────┤
│ ✅ Succès - Démarrage et activation des services FRR       │
│ ▶ Afficher les détails                                      │
│                                                              │
│ [Logs détaillés visibles si dépliés...]                    │
│                                                              │
│ PLAY [Deploiement et Configuration de Masse] **** 50.123s  │
│ TASK [1. Verification de la connectivite SSH] *** 2.456s   │
│   FRR1: ok - Connexion OK                                  │
│   FRR2: ok - Connexion OK                                  │
│   FRR3: ok - Connexion OK                                  │
│ TASK [2. Verification du statut initial de FRR] *** 3.2s   │
│ ...                                                         │
│ PLAY RECAP ****                                            │
│ FRR1: ok=3 changed=2 unreachable=0 failed=0               │
│ FRR2: ok=3 changed=2 unreachable=0 failed=0               │
│ FRR3: ok=3 changed=2 unreachable=0 failed=0               │
│                                                              │
│ Execution time: 2024-01-15 14:30:45                        │
└──────────────────────────────────────────────────────────────┘
```

---

## Onglet 2: 📋 Inventaire

```
┌─────────────────────────────────────────────────────────────────────┐
│ 📋 Inventaire des Routeurs                     [🔄 Actualiser]     │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐
│ 🖥️ FRR1          │  │ 🖥️ FRR2          │  │ 🖥️ FRR3          │
├──────────────────┤  ├──────────────────┤  ├──────────────────┤
│ 🟢 Actif         │  │ 🟢 Actif         │  │ 🟢 Actif         │
├──────────────────┤  ├──────────────────┤  ├──────────────────┤
│ Groupe:          │  │ Groupe:          │  │ Groupe:          │
│ routeurs         │  │ routeurs         │  │ routeurs         │
│                  │  │                  │  │                  │
│ Type:            │  │ Type:            │  │ Type:            │
│ FRR Router       │  │ FRR Router       │  │ FRR Router       │
│                  │  │                  │  │                  │
│ État:            │  │ État:            │  │ État:            │
│ En ligne         │  │ En ligne         │  │ En ligne         │
└──────────────────┘  └──────────────────┘  └──────────────────┘

┌──────────────────┐  ┌──────────────────┐
│ 🖥️ FRR4          │  │ 🖥️ FRR5          │
├──────────────────┤  ├──────────────────┤
│ 🟢 Actif         │  │ 🟢 Actif         │
├──────────────────┤  ├──────────────────┤
│ Groupe:          │  │ Groupe:          │
│ routeurs         │  │ routeurs         │
│                  │  │                  │
│ Type:            │  │ Type:            │
│ FRR Router       │  │ FRR Router       │
│                  │  │                  │
│ État:            │  │ État:            │
│ En ligne         │  │ En ligne         │
└──────────────────┘  └──────────────────┘
```

---

## Onglet 3: 📝 Logs

```
┌─────────────────────────────────────────────────────────────────────┐
│ 📝 Historique des Exécutions                                        │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🎯 OSPF                  ✅ Succès                                  │
│ 2024-01-15 14:35:12      Configuration du routage dynamique OSPF  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🎯 NETWORK               ✅ Succès                                  │
│ 2024-01-15 14:32:45      Configuration des adresses IP             │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🎯 DEPLOY                ✅ Succès                                  │
│ 2024-01-15 14:30:12      Démarrage et activation des services FRR  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🎯 TEST                  ❌ Erreur                                  │
│ 2024-01-15 14:25:30      Test de connectivité SSH                  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ 🎯 VERIFY                ✅ Succès                                  │
│ 2024-01-15 14:22:15      Vérification de l'état OSPF               │
└─────────────────────────────────────────────────────────────────────┘
```

### Cliquer pour voir les détails
```
╔════════════════════════════════════════════════════════════╗
║ Logs: NETWORK                                              ║
╠════════════════════════════════════════════════════════════╣
║ PLAY [Configure Network] ****                              ║
║ TASK [Configure IP addresses] **                           ║
║   FRR1: ok=1 changed=1 unreachable=0 failed=0             ║
║   FRR2: ok=1 changed=1 unreachable=0 failed=0             ║
║   FRR3: ok=1 changed=1 unreachable=0 failed=0             ║
║ PLAY RECAP ****                                            ║
║ FRR1: ok=1 changed=1 unreachable=0 failed=0              ║
║ FRR2: ok=1 changed=1 unreachable=0 failed=0              ║
║ FRR3: ok=1 changed=1 unreachable=0 failed=0              ║
║                                                            ║
║ Timestamp: 2024-01-15T14:32:45.123456                    ║
║                                                            ║
║ [FERMER]                                                  ║
╚════════════════════════════════════════════════════════════╝
```

---

## Onglet 4: ℹ️ À Propos

```
┌─────────────────────────────────────────────────────────────────────┐
│ ℹ️ À Propos                                                         │
└─────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│ 🎯 Objectif du Projet                                           │
│                                                                  │
│ Ce dashboard facilite l'automatisation du déploiement et de la  │
│ configuration d'une infrastructure réseau basée sur FRRouting   │
│ (FRR) avec le protocole OSPF.                                   │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│ 🔧 Technologies Utilisées                                        │
│                                                                  │
│ ✓ Ansible - Orchestration d'infrastructure                     │
│ ✓ FRR - Suite de protocoles de routage                         │
│ ✓ OSPF - Protocole de routage dynamique                        │
│ ✓ Flask - Backend web Python                                   │
│ ✓ HTML/CSS/JavaScript - Frontend interactif                    │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│ 📚 Playbooks Disponibles                                         │
│                                                                  │
│ ✓ Deploy - Démarrage des services FRR                          │
│ ✓ Network - Configuration des interfaces réseau                │
│ ✓ OSPF - Configuration du routage dynamique                    │
│ ✓ Verify - Vérification de l'état OSPF                         │
│ ✓ Test - Test de connectivité SSH                              │
└──────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│ 📖 Documentation                                                 │
│                                                                  │
│ Consultez le fichier README.md à la racine du projet pour      │
│ plus de détails sur l'utilisation et la configuration.         │
└──────────────────────────────────────────────────────────────────┘
```

---

## Interactions Principales

### 1. Exécuter un Playbook
```
USER CLICK        JAVASCRIPT     FLASK API        ANSIBLE
    │                │               │               │
    ├─ Click ────→ script.js          │               │
    │                │                │               │
    │                ├─ fetch() ───→ app.py           │
    │                │                │               │
    │                │                ├─ subprocess ─→ ansible
    │                │                │               │
    │                │                │         [EN COURS]
    │                │                │               │
    │                │                │         [RÉSULTATS]
    │                │      JSON Response ←────────┤
    │                │ ←─────────────────           │
    │   Display ←─ Update DOM                       │
```

### 2. Consulter les Logs
```
USER CLICK         JAVASCRIPT     FLASK API        DB/FILE
    │                │               │               │
    ├─ Click ────→ script.js          │               │
    │                │                │               │
    │                ├─ fetch() ───→ app.py           │
    │                │                │               │
    │                │                ├─ read() ────→ File
    │                │                │               │
    │                │      JSON Response ←─────────┤
    │                │ ←─────────────────           │
    │   Show Modal ← Update DOM                      │
```

---

## États et Couleurs

### Indicateurs Visuels

| État | Couleur | Icon | Signification |
|------|---------|------|---|
| Succès | 🟢 Vert | ✅ | Playbook exécuté sans erreur |
| Erreur | 🔴 Rouge | ❌ | Erreur lors de l'exécution |
| En cours | 🟡 Orange | ⏳ | Playbook en exécution |
| Inactif | ⚪ Gris | 🔗 | Routeur non activé |
| Actif | 🟢 Vert | ✅ | Routeur en ligne |

---

## Expérience Mobile

### Écran Réduit (Tablet)
```
┌─────────────────────┐
│ 🌐 Dashboard        │
│ Exec:5 OK:4 Err:1  │
├─────────────────────┤
│ [🎯][📋][📝][ℹ️]   │
├─────────────────────┤
│                     │
│ ┌──────────────┐   │
│ │  🚀 DEPLOY   │   │
│ │              │   │
│ │ Démarrer FRR │   │
│ │              │   │
│ │ ▶ Exécuter   │   │
│ │ 📖 Détails   │   │
│ └──────────────┘   │
│                     │
│ ┌──────────────┐   │
│ │ 🌐 NETWORK   │   │
│ │              │   │
│ │ Config IP    │   │
│ │              │   │
│ │ ▶ Exécuter   │   │
│ │ 📖 Détails   │   │
│ └──────────────┘   │
│                     │
│ ┌──────────────┐   │
│ │  🔄 OSPF     │   │
│ │              │   │
│ │ Routage      │   │
│ │              │   │
│ │ ▶ Exécuter   │   │
│ │ 📖 Détails   │   │
│ └──────────────┘   │
│                     │
└─────────────────────┘
```

---

## Workflow Complet: De zéro à héros

### Scénario: Déployer toute l'infrastructure

```
JOUR 1 - MATIN
├─ 08:00 - Ouvrir le dashboard
│         http://localhost:5000
│
├─ 08:05 - Cliquer sur "DEPLOY"
│         ▶ Exécuter
│         (50 routeurs configurés)
│
├─ 08:10 - Voir le status VERT ✅
│         Tous les services FRR démarrés
│
├─ 08:15 - Cliquer sur "NETWORK"
│         ▶ Exécuter
│         (Interfaces configurées)
│
├─ 08:20 - Status VERT ✅
│         Adresses IP attribuées
│
└─ 08:25 - Aller prendre un café ☕

JOUR 1 - MIDI
├─ 13:00 - Cliquer sur "OSPF"
│         ▶ Exécuter
│         (OSPF Area 0 configurée)
│
├─ 13:05 - Status VERT ✅
│         Routage dynamique activé
│
├─ 13:10 - Cliquer sur "VERIFY"
│         ▶ Exécuter
│         (Vérification des voisins)
│
├─ 13:15 - Status VERT ✅
│         Tous les voisins OSPF découverts
│
└─ 13:20 - Consulter Inventaire
          Tous les 50 routeurs visibles
          État: EN LIGNE

RÉSULTAT FINAL
├─ Infrastructure déployée: ✅ 100%
├─ Tous les routeurs en ligne: ✅ 50/50
├─ OSPF opérationnel: ✅ 
├─ Temps total: ~5 heures
└─ Stress: ↓↓↓ (grâce au dashboard!)
```

---

## Navigation Raccourcies

### Clavier Friendly
```
Tab  → Naviguer entre les onglets
Enter → Exécuter le playbook
Ctrl+L → Ouvrir les logs
```

### Souris
```
Clic droit → Copier les logs
Double-clic → Afficher/Masquer les détails
Scroll → Naviguer dans les résultats
```

---

## Dépannage Visuel

### Erreur: "Port 5000 already in use"
```
❌ Le port 5000 est utilisé par un autre processus
✅ Solution: Chercher et tuer le processus
   lsof -i :5000
   kill -9 <PID>
```

### Erreur: "Cannot connect to Ansible"
```
❌ Ansible n'est pas installé ou accessível
✅ Solution: Installer Ansible
   pip install ansible
```

### Erreur: "Empty Inventory"
```
❌ L'inventaire est vide ou le chemin est incorrect
✅ Solution: Vérifier le chemin dans app.py
   ANSIBLE_PLAYBOOKS → inventory
```

---

**Cette guide visuel vous aide à comprendre l'interface du dashboard en images ASCII.**

Pour plus d'information, consultez la documentation complète.
