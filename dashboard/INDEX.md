# 📚 Index Complet - Dashboard Ansible

## 📁 Structure des fichiers du dashboard

```
dashboard/
│
├── 📄 app.py                         ← Serveur Flask principal
│                                      - API REST endpoints
│                                      - Exécution des playbooks
│                                      - Gestion des résultats
│
├── 📄 start_dashboard.sh             ← Script de lancement
│                                      - Vérification des prérequis
│                                      - Création venv
│                                      - Installation des dépendances
│                                      - Lancement du serveur
│
├── 📄 requirements.txt               ← Dépendances Python
│                                      - Flask 2.3.3
│                                      - Werkzeug
│                                      - Et autres...
│
├── 📄 Dockerfile                     ← Image Docker
│                                      - Python 3.11
│                                      - Ansible
│                                      - Healthcheck
│
├── 📄 docker-compose.yml             ← Orchestration Docker
│                                      - Configuration des volumes
│                                      - Networking
│                                      - Restart policy
│
├── 📄 .gitignore                     ← Fichiers à ignorer
│                                      - __pycache__
│                                      - Logs
│                                      - .env
│
├── 📄 .env.example                   ← Configuration d'exemple
│                                      - Variables d'environnement
│                                      - Exemple de parametrage
│
├── 📚 README.md                      ← Documentation complète
│                                      - Installation
│                                      - Utilisation
│                                      - API REST
│                                      - Dépannage
│
├── 🚀 QUICKSTART.md                  ← Démarrage rapide
│                                      - 3 étapes simples
│                                      - Troubleshooting rapide
│                                      - Points clés
│
├── 🔗 INTEGRATION.md                 ← Intégration avec le projet
│                                      - Architecture
│                                      - Workflows
│                                      - Configuration
│                                      - Cas d'usage
│
├── 📖 INDEX.md                       ← Vous êtes ici!
│                                      - Arborescence complète
│                                      - Descriptions
│                                      - Navigation
│
├── templates/
│   └── 📄 index.html                 ← Page HTML principale
│                                      - Structure responsive
│                                      - 5 onglets (Playbooks, Inventaire, Logs, À Propos)
│                                      - Intégration JS
│
├── static/
│   ├── css/
│   │   └── 📄 style.css              ← Styles CSS
│   │                                  - Variables CSS
│   │                                  - Responsive design
│   │                                  - Animations
│   │                                  - Dark mode compatible
│   │
│   └── js/
│       └── 📄 script.js              ← Logique JavaScript
│                                      - Fetch API
│                                      - Gestion des onglets
│                                      - Exécution des playbooks
│                                      - Historique
│
└── 📄 INTEGRATION.md                 ← Ce fichier

```

## 📋 Table de Navigation

### Démarrage Rapide
- **[QUICKSTART.md](QUICKSTART.md)** - Les 3 étapes pour commencer

### Documentation Détaillée
- **[README.md](README.md)** - Guide complet et référence API

### Intégration avec le Projet
- **[INTEGRATION.md](INTEGRATION.md)** - Comment s'intègre le dashboard

### Configuration
- **[.env.example](.env.example)** - Variables de configuration

## 🎯 Cas d'Usage par Fichier

### Pour les Développeurs

1. **Modifier l'API** → Éditez `app.py`
2. **Changer les styles** → Modifiez `static/css/style.css`
3. **Ajouter des fonctionnalités JS** → Éditez `static/js/script.js`
4. **Éditer l'interface** → Modifiez `templates/index.html`
5. **Déployer avec Docker** → Utilisez `Dockerfile` et `docker-compose.yml`

### Pour les Administrateurs

1. **Démarrer le dashboard** → Exécutez `start_dashboard.sh`
2. **Ajouter des playbooks** → Modifiez `app.py` (section ANSIBLE_PLAYBOOKS)
3. **Configurer les variables** → Éditez `.env` (copiez de `.env.example`)
4. **Consulter les logs** → Ouvrez le dashboard web → Onglet "Logs"
5. **Déployer en production** → Consultez `INTEGRATION.md`

### Pour les Utilisateurs Finaux

1. **Lancer le dashboard** → `./start_dashboard.sh`
2. **Accéder** → http://localhost:5000
3. **Exécuter les playbooks** → Interface web simple et intuitive
4. **Vérifier les résultats** → Logs détaillés disponibles
5. **Consulter l'inventaire** → Visualiser tous les routeurs

## 🌳 Hiérarchie des Responsabilités

```
USER INTERFACE (index.html + style.css + script.js)
         ↓
    JAVASCRIPT (script.js)
         ↓
    API REST (app.py endpoints)
         ↓
    BACKEND (app.py)
         ↓
    ANSIBLE (exécution des playbooks)
         ↓
    INFRASTRUCTURE (routeurs FRR, OSPF)
```

## 📊 Fonctionnalités par Module

### Frontend (HTML/CSS/JS)

| Fonctionnalité | Fichier | Détail |
|---|---|---|
| Structure HTML | templates/index.html | 5 onglets + header + footer |
| Styles visuels | static/css/style.css | Design responsive + thème |
| Interactions | static/js/script.js | Fetch API + DOM manipulation |
| Navigation | Tous | Navigation entre onglets |

### Backend (Flask)

| Endpoint | Méthode | Fonction |
|---|---|---|
| `/` | GET | Affiche la page HTML |
| `/api/playbooks` | GET | Liste des playbooks |
| `/api/execute/<id>` | POST | Exécute un playbook |
| `/api/status/<id>` | GET | Statut d'un playbook |
| `/api/inventory` | GET | Inventaire des routeurs |
| `/api/logs/<id>` | GET | Logs d'exécution |
| `/api/stats` | GET | Statistiques |
| `/health` | GET | Vérification d'état |

### Infrastructure (Ansible)

| Playbook | Icon | Intégration |
|---|---|---|
| deploy_masse.yml | 🚀 | Démarrage FRR |
| configure_network.yml | 🌐 | Configuration réseau |
| configure_ospf.yml | 🔄 | OSPF routing |
| verifier_ospf.yml | ✅ | Vérification |
| test_connexion.yml | 🔗 | Test SSH |

## 🔄 Flux de Données

```
1. USER interacts with Frontend
   └─→ Clique sur "Exécuter"

2. JavaScript sends Request
   └─→ fetch('/api/execute/deploy')

3. Flask receives Request
   └─→ app.py handles /api/execute/<id>

4. Flask runs Playbook
   └─→ subprocess.run(ansible-playbook...)

5. Ansible connects to Infrastructure
   └─→ SSH to routeurs FRR

6. Results returned
   └─→ stdout, stderr, return_code

7. Flask sends Response
   └─→ JSON with results

8. JavaScript receives Response
   └─→ Affiche résultats

9. User sees Results
   └─→ Dashboard mise à jour
```

## 🚀 Points d'Entrée

### Lancer le Dashboard
```bash
./start_dashboard.sh
```

### Accéder au Dashboard
```
http://localhost:5000
```

### Développement
```bash
cd dashboard
source ../venv/bin/activate
FLASK_DEBUG=1 python3 app.py
```

### Production (Docker)
```bash
docker-compose up -d
```

## 📦 Dépendances

### Système
- Python 3.7+
- Ansible
- SSH (pour connexion aux routeurs)

### Python
```
Flask==2.3.3
Werkzeug==2.3.7
Jinja2==3.1.2
click==8.1.7
itsdangerous==2.1.2
MarkupSafe==2.1.3
```

### Docker
- Python 3.11 slim
- Ansible

## 🎓 Apprentissage par Fichier

### Débutant
1. Lire `QUICKSTART.md`
2. Exécuter `./start_dashboard.sh`
3. Explorer l'interface web
4. Consulter `README.md` - section Utilisation

### Intermédiaire
1. Consulter `INTEGRATION.md`
2. Comprendre le flux de `app.py`
3. Explorer `templates/index.html`
4. Étudier `static/js/script.js`

### Avancé
1. Modifier `app.py` pour ajouter des endpoints
2. Personnaliser `static/css/style.css`
3. Implémenter des features dans `static/js/script.js`
4. Déployer avec Docker via `docker-compose.yml`

## ✅ Checklist d'Installation

- [ ] Python 3.7+ installé
- [ ] Ansible installé
- [ ] Accès SSH aux routeurs configuré
- [ ] `./start_dashboard.sh` exécutable
- [ ] Port 5000 disponible
- [ ] Navigateur moderne (Chrome, Firefox, Safari, Edge)

## 📞 Support Rapide

| Problème | Solution | Fichier |
|---|---|---|
| Port utilisé | Voir Dépannage | README.md |
| Ansible absent | pip install ansible | QUICKSTART.md |
| Playbook ne s'exécute pas | Vérifier chemins | app.py |
| Interface ne charge pas | Vérifier Flask | start_dashboard.sh |
| Erreur SSH | Configurer clé | ansible.cfg |

## 🎯 Objectifs du Dashboard

✅ Fournir une interface graphique pour Ansible  
✅ Exécuter les playbooks facilement  
✅ Visualiser les résultats en temps réel  
✅ Consulter l'inventaire  
✅ Accéder à l'historique  
✅ Monitoring de l'infrastructure  
✅ API REST pour intégrations  
✅ Responsive et accessible  

---

**Dernière mise à jour** : 2024
**Version Dashboard** : 1.0
**Status** : ✅ Production Ready
