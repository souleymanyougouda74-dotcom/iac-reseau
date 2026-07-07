# 🚀 Démarrage Rapide - Dashboard Ansible

## En 3 étapes 🎯

### 1️⃣ Lancer le Dashboard

```bash
cd /home/souleymanou-yougouda/iac-reseau/dashboard
./start_dashboard.sh
```

### 2️⃣ Ouvrir dans le navigateur

```
http://localhost:5000
```

### 3️⃣ Exécuter vos premiers playbooks

- Cliquez sur un playbook (ex: DEPLOY, NETWORK, OSPF)
- Cliquez sur **▶ Exécuter**
- Consultez les résultats !

---

## Avec Docker (Optionnel) 🐳

Si vous avez Docker installé :

```bash
cd /home/souleymanou-yougouda/iac-reseau/dashboard

# Construire l'image
docker build -t ansible-dashboard .

# Ou avec docker-compose
docker-compose up -d

# Accéder au dashboard
# http://localhost:5000
```

---

## Arrêter le Dashboard ⛔

```bash
# Ctrl+C dans le terminal
# OU
kill $(lsof -t -i :5000)
```

---

## Fichiers Clés 📁

| Fichier | Usage |
|---------|-------|
| `app.py` | Serveur Flask |
| `templates/index.html` | Interface web |
| `static/css/style.css` | Styles |
| `static/js/script.js` | Logique JavaScript |
| `start_dashboard.sh` | Script de lancement |
| `requirements.txt` | Dépendances Python |
| `Dockerfile` | Conteneur Docker |
| `docker-compose.yml` | Orchestration Docker |

---

## Troubleshooting Rapide 🔧

**Port 5000 utilisé ?**
```bash
lsof -i :5000
kill -9 <PID>
```

**Ansible manquant ?**
```bash
pip install ansible
```

**Permissions du script ?**
```bash
chmod +x start_dashboard.sh
```

---

## Documentation Complète 📖

Consultez `README.md` dans ce dossier pour une documentation complète.

---

**Besoin d'aide ?** Consultez la section "Dépannage" du README.md
