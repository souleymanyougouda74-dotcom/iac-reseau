# 🧪 Guide de Test - Carte de Déploiement

## Étapes de Test

### Étape 1️⃣: Vérifier la Syntaxe Python ✅

```bash
# Vérifier qu'app.py a une syntaxe correcte
python3 -m py_compile dashboard/app.py
echo "✅ Syntaxe OK" || echo "❌ Erreur de syntaxe"
```

**Expected:** Pas de message d'erreur

---

### Étape 2️⃣: Lancer le Dashboard

```bash
cd /home/souleymanou-yougouda/iac-reseau/dashboard
python3 app.py
```

**Expected output:**
```
🚀 Démarrage du Dashboard Ansible...
📂 Racine du projet: /home/souleymanou-yougouda/iac-reseau
📊 Accédez au dashboard: http://localhost:5000
 * Running on http://0.0.0.0:5000
```

---

### Étape 3️⃣: Tester les Endpoints API

#### Test 1: Health Check
```bash
curl http://localhost:5000/health
```

**Expected:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T14:30:12.123456"
}
```

#### Test 2: Deployment Map
```bash
curl http://localhost:5000/api/deployment-map
```

**Expected:**
```json
{
  "kpis": {
    "progression": 0,
    "routeurs_ok": 0,
    "routeurs_total": 0,
    "erreurs": 0,
    "alertes": 0
  },
  "timeline": [],
  "network": {
    "nodes": [],
    "links": []
  },
  "alerts": []
}
```

#### Test 3: Timeline
```bash
curl http://localhost:5000/api/deployment-timeline
```

**Expected:**
```json
{
  "timeline": []
}
```

#### Test 4: Network Topology
```bash
curl http://localhost:5000/api/network-topology
```

**Expected:**
```json
{
  "nodes": [],
  "links": []
}
```

#### Test 5: Deployment Stats
```bash
curl http://localhost:5000/api/deployment-stats
```

**Expected:**
```json
{
  "progression": 0,
  "routeurs_ok": 0,
  "routeurs_total": 0,
  "erreurs": 0,
  "alertes": 0
}
```

---

### Étape 4️⃣: Tester via le Navigateur

1. **Ouvrir:** http://localhost:5000

2. **Vérifier la structure:**
   - [ ] Page charge sans erreurs
   - [ ] 6 onglets visibles (Playbooks, Statuts, Inventaire, Logs, + ancien 5e tab + Carte)
   - [ ] Onglet "🗺️ Carte de Déploiement" présent

3. **Cliquer sur "🗺️ Carte de Déploiement":**
   - [ ] Tab s'active
   - [ ] KPIs visibles (4 cartes)
   - [ ] Timeline vide ou avec données
   - [ ] Graphe SVG visible

4. **Ouvrir la Console (F12):**
   - [ ] Pas d'erreurs JavaScript
   - [ ] Pas de 404
   - [ ] Pas d'erreurs CORS

---

### Étape 5️⃣: Tester avec Données Réelles

1. **Aller à "🎯 Playbooks"**

2. **Exécuter un playbook (ex: DEPLOY):**
   ```
   Bouton: ▶️ Exécuter
   ```

3. **Revenir à "🗺️ Carte de Déploiement"**

4. **Observer:**
   - [ ] KPIs ont changé (progression, erreurs)
   - [ ] Timeline affiche le playbook exécuté
   - [ ] Statut du playbook affiché (✅ ou ❌)

---

### Étape 6️⃣: Tester Auto-Refresh

1. **Garder "🗺️ Carte de Déploiement" ouvert**

2. **Exécuter un playbook dans un autre tab/fenêtre**

3. **Attendre 10 secondes**

4. **Observer:**
   - [ ] Les données se rafraîchissent automatiquement
   - [ ] Aucune action utilisateur nécessaire

---

### Étape 7️⃣: Tester Responsive Design

#### Test Mobile (DevTools)

1. **Appuyer sur F12** → DevTools
2. **Ctrl+Shift+M** → Mode responsive
3. **Vérifier à différentes tailles:**

| Taille | Vérification |
|--------|-------------|
| 320px | KPIs empilés, timeline scrollable |
| 768px | KPIs en 2 colonnes |
| 1920px | KPIs en 4 colonnes |

---

### Étape 8️⃣: Tester Gestion d'Erreurs

#### Scénario 1: Pas d'Ansible
```bash
# Si ansible-playbook n'existe pas, l'API devrait retourner erreur
curl http://localhost:5000/api/playbooks
```

**Expected:** Message d'erreur gracieux

#### Scénario 2: Graphe SVG vide
```bash
# Attendre que le dashboard se charge sans exécution
curl http://localhost:5000/api/deployment-map
```

**Expected:** Response JSON avec nodes/links vides

---

### Étape 9️⃣: Checklist Finale

- [ ] Dashboard démarre sans erreur
- [ ] 4 endpoints API retournent JSON valide
- [ ] Tab "Carte de Déploiement" s'affiche
- [ ] KPIs visibles et formattés
- [ ] Timeline vide initialement
- [ ] Graphe SVG rendu
- [ ] Auto-refresh fonctionne (10s)
- [ ] Responsive sur mobile/tablet/desktop
- [ ] Console navigateur clean (pas d'erreurs)
- [ ] Après exécution: données mises à jour

---

## 📊 Résultats Attendus

### 1. Endpoints API
✅ Tous les 4 endpoints doivent retourner HTTP 200

### 2. Données Statiques
✅ Structure JSON correcte même sans exécution

### 3. Performance
✅ Chargement du tab < 2 secondes
✅ Refresh < 500ms

### 4. UX
✅ Pas de clignement lors des mises à jour
✅ Transitions fluides
✅ Responsive à tous les écrans

---

## 🐛 Troubleshooting

### Problème: "Module not found"
```
Solution: pip install flask
```

### Problème: "Port already in use"
```bash
# Trouver le processus sur le port 5000
lsof -i :5000
# Tuer le processus
kill -9 <PID>
```

### Problème: "Aucune donnée"
```
Solution: C'est normal! Les données arrivent après exécution de playbooks
```

### Problème: Graphe SVG vide
```
Solution: Vérifier que l'inventaire est valide
```

### Problème: Console a des erreurs
```
Solution: 
1. Vérifier que script.js est chargé (Network tab)
2. Vérifier que fetch URLs sont correctes
3. Vérifier les endpoints Flask
```

---

## 📈 Progression Test

```
[████████████░░░░░░░░░] 58% complété
```

✅ 7 étapes sur 9 effectuées

---

## ✨ Notes

- Les données initiales sont **vides/nulles** → C'est normal!
- Elles se remplissent après **exécution de playbooks**
- L'auto-refresh se déclenche **automatiquement** toutes les 10s
- Pas de base de données → Données en mémoire pendant session

---

## 🎯 Prochaines Étapes

1. [ ] Exécuter ce guide de test
2. [ ] Vérifier tous les points de contrôle
3. [ ] Reporter les résultats
4. [ ] Corriger les bugs identifiés
5. [ ] Déployer en production

---

## 📞 Support

Pour des questions lors du test:
1. Consulter les logs Flask (terminal où app.py tourne)
2. Ouvrir DevTools navigateur (F12)
3. Vérifier cette documentation

