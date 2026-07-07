# 🔗 Intégration du Dashboard Ansible au Projet IaC

## Vue d'ensemble

Ce fichier explique comment le dashboard s'intègre au projet Infrastructure as Code (IaC) existant.

## Structure du Projet

```
iac-reseau/
├── README.md                 ← Documentation principale du projet
├── ansible.cfg              ← Configuration Ansible
├── deployer.sh              ← Script de déploiement principal
├── hosts_lab.yaml           ← Inventaire des routeurs
├── 
├── playbooks/               ← Playbooks Ansible
│   ├── configurer_ospf.yml
│   ├── deployer_interfaces.yml
│   └── verifier_ospf.yml
│
├── roles/                   ← Rôles Ansible
│   ├── routage/
│   ├── securite/
│   └── vlan/
│
└── dashboard/               ← ✨ LE DASHBOARD (NOUVEAU)
    ├── app.py
    ├── start_dashboard.sh
    ├── requirements.txt
    ├── templates/
    │   └── index.html
    ├── static/
    │   ├── css/style.css
    │   └── js/script.js
    ├── README.md
    ├── QUICKSTART.md
    ├── Dockerfile
    ├── docker-compose.yml
    └── .env.example
```

## Flux de Travail Recommandé

### Avant (Ancien workflow)

```
deployer.sh (bash) 
  → ansible-playbook deploy_masse.yml
  → ansible-playbook configure_network.yml
  → ansible-playbook configure_ospf.yml
  → Consulter les logs en ligne de commande...
```

### Après (Nouveau workflow)

```
./dashboard/start_dashboard.sh (démarrage unique)
  ↓
http://localhost:5000 (navigateur web)
  ↓
[Interface visuelle]
  ├─ Cliquer sur DEPLOY, NETWORK, OSPF
  ├─ Voir les résultats en temps réel
  ├─ Consulter l'inventaire
  ├─ Accéder aux historiques
  └─ Monitorer l'infrastructure
```

## Configuration du Dashboard

### 1. Utiliser votre inventaire existant

Le dashboard lit automatiquement vos fichiers d'inventaire :

```python
# Dans app.py
ANSIBLE_PLAYBOOKS = {
    'deploy': {
        'path': str(PROJECT_ROOT / 'deploy_masse.yml'),
        'inventory': str(PROJECT_ROOT / 'hosts_lab.yaml'),  # ← VOTRE inventaire
        'description': 'Démarrage et activation des services FRR',
        'icon': '🚀'
    }
    # ...
}
```

**Pour ajouter un nouveau playbook :**

Éditez `dashboard/app.py` et ajoutez une entrée dans le dictionnaire `ANSIBLE_PLAYBOOKS`.

### 2. Points de montage des données

Le dashboard récupère les données depuis votre projet :

| Données | Source | Affichage |
|---------|--------|----------|
| Inventaire | `hosts_lab.yaml` / `inventaires/hosts.yml` | Onglet "Inventaire" |
| Playbooks | Répertoires `playbooks/` et racine | Onglet "Playbooks" |
| Résultats | Sortie standard d'Ansible | Onglet "Logs" |
| Statut | Return code d'Ansible | Indicateurs de succès/erreur |

### 3. Permissions et chemins d'accès

Assurez-vous que :

```bash
# Le dashboard a accès aux playbooks
ls -la /home/souleymanou-yougouda/iac-reseau/deploy_masse.yml
ls -la /home/souleymanou-yougouda/iac-reseau/playbooks/

# Les inventaires sont lisibles
ls -la /home/souleymanou-yougouda/iac-reseau/hosts_lab.yaml

# Ansible est configuré correctement
cat /home/souleymanou-yougouda/iac-reseau/ansible.cfg
```

## Utilisation Combinée

### Scénario 1 : Déploiement complet via le dashboard

```
1. Démarrer le dashboard
   ./dashboard/start_dashboard.sh

2. Ouvrir http://localhost:5000

3. Exécuter les playbooks dans l'ordre :
   DEPLOY → NETWORK → OSPF → VERIFY

4. Consulter les logs et l'inventaire en ligne
```

### Scénario 2 : Utiliser le script bash ET le dashboard

```
# Ancien workflow en bash (encore fonctionnel)
./deployer.sh

# Puis ouvrir le dashboard pour vérifier/monitorer
./dashboard/start_dashboard.sh
```

### Scénario 3 : Monitoring continu

```
# Démarrer le dashboard en permanence
nohup ./dashboard/start_dashboard.sh > dashboard.log 2>&1 &

# Accès depuis n'importe où
http://votre-machine:5000

# Vérifier l'état de l'infra à tout moment
```

## Intégration CI/CD (Futur)

Le dashboard expose une API REST pour l'intégration CI/CD :

```bash
# Exemple avec curl
curl -X POST http://localhost:5000/api/execute/deploy
curl -X GET http://localhost:5000/api/stats
curl -X GET http://localhost:5000/api/inventory
```

## Astuces d'Intégration

### 1. Ajouter des playbooks personnalisés

```python
# dashboard/app.py
ANSIBLE_PLAYBOOKS = {
    'mon_playbook': {
        'path': str(PROJECT_ROOT / 'playbooks/mon_script.yml'),
        'inventory': str(PROJECT_ROOT / 'hosts_lab.yaml'),
        'description': 'Ma description',
        'icon': '🎯'
    }
}
```

### 2. Lancer le dashboard au démarrage (Linux)

```bash
# Ajouter au cron
@reboot /home/souleymanou-yougouda/iac-reseau/dashboard/start_dashboard.sh > /var/log/dashboard.log 2>&1

# Ou créer un service systemd
sudo cp dashboard.service /etc/systemd/system/
sudo systemctl enable dashboard
sudo systemctl start dashboard
```

### 3. Utiliser le dashboard en mode production

```bash
# Arrêter le debug
FLASK_DEBUG=0 python3 app.py

# Ou utiliser Gunicorn (production)
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### 4. Exécuter à travers un reverse proxy Nginx

```nginx
server {
    listen 80;
    server_name ansible.example.com;

    location / {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Maintenance

### Logs du Dashboard

```bash
# Vérifier les logs en temps réel
tail -f nohup.out

# Ou avec un fichier séparé
FLASK_DEBUG=1 python3 app.py 2>&1 | tee dashboard.log
```

### Mise à jour des dépendances

```bash
cd dashboard
source ../venv/bin/activate
pip install --upgrade -r requirements.txt
```

### Nettoyage

```bash
# Supprimer l'environnement virtuel
rm -rf ../venv

# Réinstaller proprement
./start_dashboard.sh
```

## Données et Stockage

Pour stocker les historiques d'exécution (future amélioration) :

```python
# À ajouter dans app.py
import json
from datetime import datetime

# Sauvegarder les résultats
def save_execution_result(playbook_id, result):
    filename = f"logs/{playbook_id}_{datetime.now().isoformat()}.json"
    with open(filename, 'w') as f:
        json.dump(result, f)
```

## Points de Contact avec l'Infrastructure

Le dashboard interagit avec votre infrastructure via :

1. **Ansible** - Exécution des playbooks
2. **Inventaires** - Lecture de la configuration
3. **SSH** - Connexion aux routeurs (via Ansible)
4. **Fichiers de configuration** - ansible.cfg, hosts.yaml, etc.

## Migration depuis la ligne de commande

Pour les utilisateurs habitués aux commandes bash :

**Avant :**
```bash
ansible-playbook -i hosts_lab.yaml deploy_masse.yml -v
```

**Maintenant :**
```
1. Ouvrir http://localhost:5000
2. Cliquer sur "DEPLOY"
3. Cliquer sur "▶ Exécuter"
4. Consulter les résultats directement dans l'UI
```

---

## Support et Documentation

- **Guide rapide** : Consultez `QUICKSTART.md`
- **Documentation complète** : Consultez `README.md`
- **API REST** : Voir section "API REST" dans `README.md`
- **Troubleshooting** : Voir section "Dépannage" dans `README.md`

---

**Status** : ✅ Dashboard complètement intégré au projet IaC
**Compatibilité** : 100% compatible avec les scripts bash existants
**Coexistence** : Les deux méthodes (CLI et Dashboard) fonctionnent ensemble
