# 📋 Plan d'Implémentation - Carte de Déploiement Interactive

## 🎯 Vue d'ensemble

Ajouter un **6ème onglet** au dashboard avec une **Timeline interactive + Graphe réseau** affichant:
- État du déploiement en temps réel
- Historique des playbooks exécutés
- Statut de chaque routeur (OK/Erreur/En attente)
- Connexions réseau entre routeurs
- Progression globale du déploiement
- Alertes et avertissements

---

## 📐 Architecture de la Carte de Déploiement

```
┌─────────────────────────────────────────────────────────────┐
│  🗺️ CARTE DE DÉPLOIEMENT                    [Actualiser]  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │ Progression  │  │ Routeurs     │  │ Alertes      │    │
│  │ 75% ████     │  │ OK: 38/50    │  │ ⚠️ 2 erreurs │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  TIMELINE DES DÉPLOIEMENTS                          │  │
│  ├─────────────────────────────────────────────────────┤  │
│  │                                                     │  │
│  │  [DEPLOY]      [NETWORK]     [OSPF]      [VERIFY]  │  │
│  │    ✅           ✅             ✅          ✅        │  │
│  │  14:30:12   14:32:45       14:35:12     14:37:30   │  │
│  │                                                     │  │
│  │  Status: OSPF Configuration complète                │  │
│  │                                                     │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐  │
│  │  TOPOLOGIE RÉSEAU                                   │  │
│  ├─────────────────────────────────────────────────────┤  │
│  │                                                     │  │
│  │         FRR1                                        │  │
│  │        🟢(✅)                                       │  │
│  │       ╱    ╲                                        │  │
│  │      ╱      ╲                                       │  │
│  │  FRR2        FRR3                                  │  │
│  │  🟢(✅)      🟢(✅)                                 │  │
│  │    ╲        ╱                                       │  │
│  │     ╲      ╱                                        │  │
│  │      FRR4                                           │  │
│  │     🟢(✅)                                          │  │
│  │                                                     │  │
│  │  Légende:                                           │  │
│  │  🟢 = Actif  🔴 = Erreur  🟡 = En attente         │  │
│  │                                                     │  │
│  └─────────────────────────────────────────────────────┘  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔧 Plan Technique Détaillé

### Phase 1️⃣: Modification Frontend (HTML/CSS/JS)

#### 1.1 - Ajouter l'onglet dans `templates/index.html`

**Nouveau bouton de navigation:**
```html
<!-- Ajouter à <nav class="navbar">  -->
<button class="nav-btn" data-tab="deployment-map">
    🗺️ Carte de Déploiement
</button>
```

**Nouveau contenu du tab:**
```html
<!-- Ajouter après le dernier tab -->
<div id="deployment-map-tab" class="tab-content">
    <!-- Section KPI -->
    <div class="deployment-kpis">
        <div class="kpi-card">
            <div class="kpi-title">Progression</div>
            <div class="kpi-value">75%</div>
            <div class="progress-bar"><div class="progress-fill"></div></div>
        </div>
        <div class="kpi-card">
            <div class="kpi-title">Routeurs OK</div>
            <div class="kpi-value">38/50</div>
        </div>
        <div class="kpi-card">
            <div class="kpi-title">Erreurs</div>
            <div class="kpi-value error">2</div>
        </div>
    </div>
    
    <!-- Section Timeline -->
    <div class="deployment-timeline" id="timeline-container">
        <!-- Généré dynamiquement par JavaScript -->
    </div>
    
    <!-- Section Graphe réseau -->
    <div class="deployment-graph" id="network-graph">
        <!-- Graphe SVG ou Canvas -->
    </div>
</div>
```

#### 1.2 - Ajouter les styles CSS dans `static/css/style.css`

```css
/* Onglet Carte de Déploiement */
.deployment-kpis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin-bottom: 2rem;
}

.kpi-card {
    background: white;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: var(--shadow);
    border-left: 4px solid var(--primary-color);
}

.kpi-title {
    font-size: 0.9rem;
    color: var(--text-secondary);
    margin-bottom: 0.5rem;
}

.kpi-value {
    font-size: 2rem;
    font-weight: 700;
    color: var(--success-color);
}

.kpi-value.error {
    color: var(--error-color);
}

.progress-bar {
    width: 100%;
    height: 8px;
    background: var(--border-color);
    border-radius: 4px;
    overflow: hidden;
    margin-top: 0.5rem;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--primary-color), var(--success-color));
    width: 75%;
    transition: width 0.3s ease;
}

/* Timeline */
.deployment-timeline {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: var(--shadow);
    margin-bottom: 2rem;
}

.timeline-item {
    display: flex;
    margin-bottom: 1.5rem;
    align-items: center;
}

.timeline-dot {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--success-color);
    margin-right: 1rem;
    flex-shrink: 0;
}

.timeline-dot.error {
    background: var(--error-color);
}

.timeline-content {
    flex: 1;
}

.timeline-title {
    font-weight: 600;
    margin-bottom: 0.3rem;
}

.timeline-time {
    font-size: 0.85rem;
    color: var(--text-secondary);
}

/* Graphe réseau */
.deployment-graph {
    background: white;
    padding: 2rem;
    border-radius: 8px;
    box-shadow: var(--shadow);
    min-height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.network-graph-svg {
    width: 100%;
    height: 100%;
}
```

#### 1.3 - Ajouter la logique JavaScript dans `static/js/script.js`

```javascript
// Récupérer les données de la carte
async function loadDeploymentMap() {
    try {
        const response = await fetch(`${API_BASE_URL}/deployment-map`);
        const data = await response.json();
        
        // Mettre à jour les KPIs
        updateDeploymentKPIs(data.kpis);
        
        // Mettre à jour la timeline
        updateDeploymentTimeline(data.timeline);
        
        // Mettre à jour le graphe réseau
        updateNetworkGraph(data.network);
        
    } catch (error) {
        console.error('Erreur lors du chargement de la carte:', error);
    }
}

function updateDeploymentKPIs(kpis) {
    // Mise à jour des indicateurs
}

function updateDeploymentTimeline(timeline) {
    // Génération du composant timeline
}

function updateNetworkGraph(network) {
    // Génération du graphe SVG
}
```

---

### Phase 2️⃣: Modification Backend (Flask API)

#### 2.1 - Ajouter endpoints API dans `app.py`

```python
@app.route('/api/deployment-map')
def api_deployment_map():
    """Récupère les données de la carte de déploiement"""
    # Calcul de la progression
    # Récupération des statuts
    # Génération de la topologie
    # Retour JSON
    pass

@app.route('/api/deployment-timeline')
def api_deployment_timeline():
    """Timeline des playbooks exécutés"""
    pass

@app.route('/api/network-topology')
def api_network_topology():
    """Topologie réseau avec statuts"""
    pass

@app.route('/api/deployment-stats')
def api_deployment_stats():
    """Statistiques globales du déploiement"""
    pass
```

#### 2.2 - Fonctions Helper pour les données

```python
def calculate_deployment_progress():
    """Calcule le % de progression"""
    # Compter les playbooks exécutés
    # Retourner le pourcentage
    pass

def get_router_statuses():
    """Récupère le statut de chaque routeur"""
    # Récupérer depuis l'inventaire
    # Croiser avec les résultats d'exécution
    # Retourner l'état
    pass

def generate_network_topology():
    """Génère la topologie réseau"""
    # À partir de l'inventaire
    # Avec connexions OSPF
    # Format JSON pour visualisation
    pass

def get_deployment_alerts():
    """Récupère les alertes et avertissements"""
    # Erreurs récentes
    # Routeurs hors ligne
    # Playbooks échoués
    pass
```

---

### Phase 3️⃣: Données & Modèles

#### 3.1 - Structure des données retournées

```json
{
  "kpis": {
    "progression": 75,
    "routeurs_ok": 38,
    "routeurs_total": 50,
    "erreurs": 2,
    "alertes": 2
  },
  "timeline": [
    {
      "id": "deploy",
      "name": "DEPLOY",
      "status": "success",
      "timestamp": "2024-01-15T14:30:12",
      "duration": 120
    },
    // ...
  ],
  "network": {
    "nodes": [
      {
        "id": "FRR1",
        "status": "ok",
        "ospf_status": "active",
        "group": "routeurs"
      },
      // ...
    ],
    "links": [
      {
        "source": "FRR1",
        "target": "FRR2",
        "status": "active"
      },
      // ...
    ]
  },
  "alerts": [
    {
      "severity": "error",
      "message": "FRR5 ne répond pas",
      "timestamp": "2024-01-15T14:35:00"
    }
  ]
}
```

---

### Phase 4️⃣: Visualisation

#### 4.1 - Timeline (Simple, pas de lib externe)

Créer visuellement avec HTML/CSS/JS pur (pas de dépendance supplémentaire).

#### 4.2 - Graphe Réseau (Option: Vis.js léger OU SVG pur)

**Option A:** SVG pur (recommandé - pas de dépendance)
```javascript
// Générer dynamiquement un SVG
function drawNetworkSVG(nodes, links) {
    // Créer SVG
    // Positionner les nœuds
    // Dessiner les liens
}
```

**Option B:** Vis.js (pour graphe interactif mais + lourd)
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/vis/4.21.0/vis.min.js"></script>
```

---

## 📝 Fichiers à Modifier

| Fichier | Modifications | Priorité |
|---------|------|----------|
| `templates/index.html` | Ajouter onglet, HTML structure | 🔴 Critique |
| `static/css/style.css` | Ajouter styles pour la carte | 🔴 Critique |
| `static/js/script.js` | Ajouter fonctions JS | 🔴 Critique |
| `app.py` | Ajouter 4 endpoints API | 🔴 Critique |
| `requirements.txt` | Possiblement ajouter lib (vis.js, etc) | 🟡 Optionnel |

---

## 🎯 Étapes d'Implémentation (Ordre)

### Étape 1: HTML Structure
- [ ] Ajouter onglet navigation
- [ ] Ajouter HTML du tab
- [ ] Ajouter placeholders pour KPI, Timeline, Graphe

### Étape 2: CSS Styles
- [ ] KPI cards
- [ ] Timeline container
- [ ] Graphe container
- [ ] Responsive design

### Étape 3: Backend API (Flask)
- [ ] `@app.route('/api/deployment-map')`
- [ ] Helper functions pour calculer les statuts
- [ ] Retourner JSON avec toutes les données

### Étape 4: JavaScript Frontend
- [ ] Charger les données via fetch
- [ ] Afficher les KPIs
- [ ] Générer la timeline
- [ ] Dessiner le graphe réseau (SVG pur)

### Étape 5: Interactions & Refresh
- [ ] Auto-refresh toutes les 5 secondes
- [ ] Gestion des clics sur les timeline items
- [ ] Hover sur les nœuds du graphe

### Étape 6: Documentation & Test
- [ ] Tester chaque fonction
- [ ] Documenter les API endpoints
- [ ] Mettre à jour README.md

---

## 💡 Considérations Techniques

### Dépendances
- **SVG pur** - Aucune dépendance externe (recommandé ✅)
- **Vis.js** - Si graphe interactif complexe nécessaire
- **D3.js** - Trop lourd, à éviter

### Performance
- Cache les données au client (localStorage)
- Refresh limité à 5 secondes (pas de surcharge)
- SVG léger vs Canvas vs DOM

### Responsive
- Grille flexible pour KPIs
- Timeline scroll horizontal sur mobile
- Graphe ajustable à la taille de l'écran

---

## 📊 Résultat Final

```
Avant:
├─ 🎯 Playbooks
├─ 📋 Inventaire
├─ 📝 Logs
└─ ℹ️  À Propos

Après:
├─ 🎯 Playbooks
├─ 📋 Inventaire
├─ 📝 Logs
├─ 🗺️  Carte de Déploiement  ← NOUVEAU
└─ ℹ️  À Propos
```

---

## ✅ Checklist Validation

- [ ] Plan approuvé par l'utilisateur
- [ ] Architecture HTML validée
- [ ] Endpoints API planifiés
- [ ] Format JSON défini
- [ ] Styles CSS définis
- [ ] Aucune dépendance externe lourde
- [ ] Responsive design planifié
- [ ] Performance optimisée

---

## 🚀 Prochaine Étape

**Attendez votre validation du plan** avant de passer à l'implémentation du code.

Approuvez-vous ce plan? Voulez-vous des modifications?
