# 🌐 Dashboard Ansible - Documentation

## Vue d'ensemble

Ce dashboard web fournit une interface graphique intérative pour gérer votre infrastructure réseau automatisée avec Ansible. Il permet de :

- ✅ **Exécuter les playbooks** directement depuis le navigateur
- 📊 **Visualiser les résultats** en temps réel
- 📋 **Consulter l'inventaire** des routeurs
- 📝 **Accéder aux historiques** d'exécutions
- 🔄 **Monitorer l'état** de l'infrastructure

## Architecture

```
Dashboard Ansible
├── Backend (Flask)
│   ├── app.py              → Serveur Flask et API REST
│   ├── requirements.txt    → Dépendances Python
│   └── start_dashboard.sh  → Script de lancement
│
└── Frontend (Web)
    ├── templates/
    │   └── index.html      → Interface web principale
    └── static/
        ├── css/
        │   └── style.css   → Styles CSS
        └── js/
            └── script.js   → Logique JavaScript
```

## Installation et Démarrage

### Prérequis

- Python 3.7+
- Ansible
- pip (gestionnaire de paquets Python)

### Étape 1 : Démarrer le Dashboard

```bash
cd /home/souleymanou-yougouda/iac-reseau/dashboard
./start_dashboard.sh
```

Le script va :
1. Vérifier l'installation de Python 3
2. Créer un environnement virtuel Python
3. Installer les dépendances (Flask)
4. Vérifier la présence d'Ansible
5. Lancer le serveur Flask

### Étape 2 : Accéder au Dashboard

Ouvrez votre navigateur et allez à :
```
http://localhost:5000
```

## Utilisation

### 📚 Onglet Playbooks

Cet onglet affiche les 5 playbooks principaux :

| Playbook | Icon | Description |
|----------|------|-------------|
| **DEPLOY** | 🚀 | Démarrage et activation des services FRR |
| **NETWORK** | 🌐 | Configuration des adresses IP sur les interfaces |
| **OSPF** | 🔄 | Configuration du routage dynamique OSPF |
| **VERIFY** | ✅ | Vérification de l'état du protocole OSPF |
| **TEST** | 🔗 | Test de connectivité SSH avec les routeurs |

#### Pour exécuter un playbook :

1. Cliquez sur la carte du playbook
2. Cliquez sur le bouton **▶ Exécuter**
3. Attendez la fin de l'exécution
4. Consultez les résultats affichés

#### Résultats d'exécution :

- 🟢 **Succès** - Le playbook s'est exécuté sans erreur
- 🔴 **Échec** - Le playbook a rencontré une erreur
- ⏳ **En cours** - Le playbook est en train de s'exécuter

### 📋 Onglet Inventaire

Affiche la liste de tous les routeurs configurés :

- 🖥️ Nom du routeur
- 📊 Groupe d'appartenance
- 🔗 Type d'équipement
- 🟢 État de connexion

### 📝 Onglet Logs

Historique de toutes les exécutions :

- Affiche le dernier playbook exécuté en haut
- Cliquez sur une ligne pour voir les logs détaillés
- Consultez les timestamps et les statuts

### ℹ️ Onglet À Propos

Informations générale sur le projet :
- Objectif
- Technologies utilisées
- Liste des playbooks
- Lien vers la documentation

## API REST

Le dashboard expose une API REST pour une intégration avancée :

### Endpoints

#### 1. Récupérer la liste des playbooks
```http
GET /api/playbooks
```

**Réponse :**
```json
[
  {
    "id": "deploy",
    "name": "DEPLOY",
    "description": "Démarrage et activation des services FRR",
    "icon": "🚀",
    "status": "ready"
  }
]
```

#### 2. Exécuter un playbook
```http
POST /api/execute/<playbook_id>
```

**Réponse :**
```json
{
  "playbook": "deploy",
  "status": "success",
  "return_code": 0,
  "stdout": "...",
  "stderr": "",
  "timestamp": "2024-01-15T14:30:45.123456",
  "description": "Démarrage et activation des services FRR"
}
```

#### 3. Récupérer le statut d'un playbook
```http
GET /api/status/<playbook_id>
```

#### 4. Récupérer l'inventaire
```http
GET /api/inventory
```

#### 5. Récupérer les logs
```http
GET /api/logs/<playbook_id>
```

#### 6. Récupérer les statistiques
```http
GET /api/stats
```

**Réponse :**
```json
{
  "total_executions": 5,
  "successful": 4,
  "failed": 1,
  "playbooks_available": 5
}
```

#### 7. Health check
```http
GET /health
```

## Développement

### Mode Debug

Pour un développement avec auto-rechargement :

```bash
cd /home/souleymanou-yougouda/iac-reseau/dashboard
source ../venv/bin/activate
FLASK_DEBUG=1 python3 app.py
```

### Structure des fichiers

- **app.py** : Serveur Flask avec les endpoints API
- **index.html** : Template HTML principal
- **style.css** : Styles CSS (responsive design)
- **script.js** : Logique JavaScript (fetch API, DOM manipulation)

### Modifications personnalisées

#### Ajouter un nouveau playbook

Éditez `app.py` et ajoutez à la section `ANSIBLE_PLAYBOOKS` :

```python
ANSIBLE_PLAYBOOKS = {
    'mon_playbook': {
        'path': str(PROJECT_ROOT / 'path/to/playbook.yml'),
        'inventory': str(PROJECT_ROOT / 'inventaire.yaml'),
        'description': 'Description de mon playbook',
        'icon': '🎯'
    }
}
```

#### Changer le port

Éditez la dernière ligne de `app.py` :

```python
app.run(
    host='0.0.0.0',
    port=8080,  # Changez ici
    debug=False
)
```

#### Personnaliser les styles

Modifiez `static/css/style.css` :

```css
:root {
    --primary-color: #2563eb;  /* Changez la couleur primaire */
    /* ... */
}
```

## Dépannage

### ❌ "Port 5000 déjà utilisé"

```bash
# Trouvez le processus utilisant le port
lsof -i :5000

# Tuez le processus
kill -9 <PID>

# Ou utilisez un autre port
# Éditer app.py et changer le port
```

### ❌ "Ansible non trouvé"

```bash
# Installez Ansible
pip install ansible

# Ou avec apt (Debian/Ubuntu)
sudo apt-get install ansible
```

### ❌ "Erreur de permission sur le script"

```bash
chmod +x /home/souleymanou-yougouda/iac-reseau/dashboard/start_dashboard.sh
```

### ❌ "Les playbooks ne s'exécutent pas"

1. Vérifiez que les chemins dans `app.py` sont corrects
2. Vérifiez les permissions SSH vers les routeurs
3. Consultez les logs détaillés dans le dashboard

## Points forts du Dashboard

✅ **Interface moderne** - Design épuré et réactif  
✅ **API REST complète** - Intégration facile  
✅ **Historique d'exécutions** - Traçabilité  
✅ **Affichage des résultats** - Logs détaillés  
✅ **Responsive design** - Fonctionne sur mobile  
✅ **Sans authentification** - Déploiement rapide (ajouter l'auth si nécessaire)  

## Prochaines étapes (Améliorations possibles)

- [ ] Ajouter une authentification (login/password)
- [ ] Intégrer une base de données pour les historiques
- [ ] Ajouter des graphiques en temps réel
- [ ] Implémenter la pagination pour les logs
- [ ] Ajouter des notifications (email, Slack)
- [ ] Créer une API de webhook pour les automatisations
- [ ] Ajouter support de plusieurs environnements
- [ ] Intégrer un système d'alertes

## Support et Contribution

Pour les questions ou les problèmes :
1. Consultez la section Dépannage
2. Vérifiez les logs du serveur Flask
3. Ouvrez un ticket dans le repo du projet

---

**Dernière mise à jour** : 2024
**Version Dashboard** : 1.0
**Licence** : MIT (ou selon votre projet)
