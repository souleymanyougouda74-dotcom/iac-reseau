/**
 * Dashboard Ansible - Script Principal
 * Gère l'interaction avec l'API Flask et l'interface utilisateur
 */

// ===== Configuration =====
const API_BASE_URL = '/api';
let executionHistory = [];

// ===== Initialisation =====
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadPlaybooks();
    loadStats();
    setInterval(loadStats, 5000); // Mise à jour des stats toutes les 5s
});

// ===== Event Listeners =====
function initializeEventListeners() {
    // Navigation tabs
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            switchTab(this.dataset.tab);
        });
    });
}

function switchTab(tabName) {
    // Masquer tous les tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Afficher le tab sélectionné
    document.getElementById(tabName + '-tab').classList.add('active');

    // Mettre à jour les boutons nav
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        }
    });

    // Charger les données spécifiques au tab
    if (tabName === 'inventory') {
        loadInventory();
    } else if (tabName === 'logs') {
        loadLogs();
    } else if (tabName === 'deployment-map') {
        loadDeploymentMap();
    } else if (tabName === 'scripts') {
        loadScripts();
    }
}

// ===== Playbooks =====
async function loadPlaybooks() {
    try {
        const response = await fetch(`${API_BASE_URL}/playbooks`);
        const playbooks = await response.json();

        const container = document.getElementById('playbooks-container');
        container.innerHTML = '';

        playbooks.forEach(playbook => {
            const card = createPlaybookCard(playbook);
            container.appendChild(card);
        });
    } catch (error) {
        console.error('Erreur lors du chargement des playbooks:', error);
        document.getElementById('playbooks-container').innerHTML = 
            '<div class="error">❌ Erreur lors du chargement des playbooks</div>';
    }
}

function createPlaybookCard(playbook) {
    const card = document.createElement('div');
    card.className = 'playbook-card';
    card.innerHTML = `
        <div class="playbook-icon">${playbook.icon}</div>
        <div class="playbook-name">${playbook.name}</div>
        <div class="playbook-desc">${playbook.description}</div>
        <div class="playbook-actions">
            <button class="playbook-btn" onclick="executePlaybook('${playbook.id}', this)">
                ▶ Exécuter
            </button>
            <button class="playbook-btn" onclick="viewPlaybookDetails('${playbook.id}')">
                📖 Détails
            </button>
        </div>
    `;
    return card;
}

// ===== Scripts =====
async function loadScripts() {
    try {
        const response = await fetch(`${API_BASE_URL}/scripts`);
        const scripts = await response.json();

        const container = document.getElementById('scripts-container');
        container.innerHTML = '';

        scripts.forEach(script => {
            const card = createScriptCard(script);
            container.appendChild(card);
        });

        if (scripts.length === 0) {
            container.innerHTML = '<div class="empty-state">Aucun script disponible</div>';
        }
    } catch (error) {
        console.error('Erreur lors du chargement des scripts:', error);
        document.getElementById('scripts-container').innerHTML = 
            '<div class="error">❌ Erreur lors du chargement des scripts</div>';
    }
}

function createScriptCard(script) {
    const card = document.createElement('div');
    card.className = 'script-card';
    card.innerHTML = `
        <div class="script-icon">${script.icon}</div>
        <div class="script-info">
            <div class="script-name">${script.name}</div>
            <div class="script-desc">${script.description}</div>
            <div class="script-path">${script.path}</div>
        </div>
        <div class="script-actions">
            <button class="script-btn" onclick="executeScript('${script.id}', this)">▶ Lancer</button>
        </div>
    `;
    return card;
}

async function executeScript(scriptId, btn) {
    if (!btn) btn = event?.target || document.activeElement;
    btn.disabled = true;
    btn.classList.add('loading');
    btn.textContent = '⏳ Exécution...';

    try {
        const response = await fetch(`${API_BASE_URL}/scripts/execute/${scriptId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const result = await response.json();
        displayScriptResults(result);
    } catch (error) {
        console.error('Erreur lors de l\'exécution du script:', error);
        alert('❌ Erreur lors de l\'exécution du script');
    } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
        btn.textContent = '▶ Lancer';
    }
}

function displayScriptResults(result) {
    const resultsDiv = document.getElementById('script-results');
    const statusText = result.status === 'success' ? 'Succès' : result.status === 'timeout' ? 'Timeout' : 'Échec';
    const statusIcon = result.status === 'success' ? '✅' : result.status === 'timeout' ? '⏳' : '❌';

    resultsDiv.innerHTML = `
        <div class="section-header">
            <h3>📟 Résultat du script</h3>
        </div>
        <div class="script-result-card">
            <div class="script-result-header">
                <div><strong>${statusIcon} ${statusText}</strong> - ${result.script || ''}</div>
                <div>${result.description || ''}</div>
            </div>
            <pre class="script-output">${result.stdout || result.stderr || result.error || 'Aucune sortie'}</pre>
            <div class="script-result-meta">Timestamp: ${result.timestamp || ''}</div>
        </div>
    `;
}

async function executePlaybook(playbookId, btn = null) {
    if (!btn) btn = event?.target || document.activeElement;
    btn.disabled = true;
    btn.classList.add('loading');
    btn.textContent = '⏳ Exécution...';

    try {
        console.log(`Exécution du playbook: ${playbookId}`);
        
        const response = await fetch(`${API_BASE_URL}/execute/${playbookId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        const result = await response.json();
        console.log('Résultat:', result);

        // Afficher les résultats
        displayExecutionResults(result);

        // Ajouter à l'historique
        executionHistory.unshift({
            playbook: playbookId,
            status: result.status,
            timestamp: result.timestamp,
            description: result.description
        });

        // Recharger les stats
        loadStats();

    } catch (error) {
        console.error('Erreur lors de l\'exécution:', error);
        alert('❌ Erreur lors de l\'exécution du playbook');
    } finally {
        btn.disabled = false;
        btn.classList.remove('loading');
        btn.textContent = '▶ Exécuter';
    }
}

function displayExecutionResults(result) {
    const resultsDiv = document.getElementById('execution-results');
    const statusDiv = document.getElementById('result-status');
    const outputDiv = document.getElementById('result-output');

    // Déterminer le statut
    const isSuccess = result.status === 'success';
    const statusClass = isSuccess ? 'success' : 'failed';
    const statusIcon = isSuccess ? '✅' : '❌';
    const statusText = isSuccess ? 'Succès' : 'Échec';

    // Afficher le statut
    statusDiv.className = `result-status ${statusClass}`;
    statusDiv.innerHTML = `${statusIcon} ${statusText} - ${result.description || result.playbook}`;

    // Afficher la sortie
    const output = result.stdout || result.stderr || result.error || 'Aucune sortie';
    outputDiv.textContent = output;
    outputDiv.classList.add('output-hidden');

    resultsDiv.style.display = 'block';

    // Scroll vers les résultats
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

function toggleOutput() {
    const output = document.getElementById('result-output');
    output.classList.toggle('output-hidden');
    output.classList.toggle('output-visible');

    const btn = event.target;
    btn.textContent = output.classList.contains('output-visible') 
        ? '▼ Masquer les détails' 
        : '▶ Afficher les détails';
}

function viewPlaybookDetails(playbookId) {
    alert(`📋 Détails du playbook: ${playbookId}\n\nVoir le fichier dans le projet pour plus d'informations.`);
}

// ===== Inventory =====
async function loadInventory() {
    try {
        const response = await fetch(`${API_BASE_URL}/inventory`);
        const inventory = await response.json();

        const container = document.getElementById('inventory-container');
        container.innerHTML = '';

        if (inventory.error) {
            container.innerHTML = `<div class="error">❌ ${inventory.error}</div>`;
            return;
        }

        // Parcourir les groupes d'hôtes
        for (const [group, hostData] of Object.entries(inventory)) {
            if (group === '_meta' || group === 'all') continue;

            const hosts = hostData.hosts || [];
            hosts.forEach(hostname => {
                const card = createRouterCard(hostname, hostData);
                container.appendChild(card);
            });
        }

        if (container.children.length === 0) {
            container.innerHTML = '<div class="empty-state">Aucun routeur trouvé dans l\'inventaire</div>';
        }

    } catch (error) {
        console.error('Erreur lors du chargement de l\'inventaire:', error);
        document.getElementById('inventory-container').innerHTML = 
            '<div class="error">❌ Erreur lors du chargement de l\'inventaire</div>';
    }
}

function createRouterCard(hostname, data) {
    const card = document.createElement('div');
    card.className = 'router-card';

    const isActive = true; // Ici, on pourrait vérifier l'état réel du routeur

    card.innerHTML = `
        <div class="router-header">
            <span class="router-name">🖥️ ${hostname}</span>
            <span class="router-status ${isActive ? 'active' : 'inactive'}">
                ${isActive ? 'Actif' : 'Inactif'}
            </span>
        </div>
        <div class="router-info">
            <div class="router-info-item">
                <span class="router-label">Groupe:</span>
                <span class="router-value">${data.group_names?.[0] || 'Inconnu'}</span>
            </div>
            <div class="router-info-item">
                <span class="router-label">Type:</span>
                <span class="router-value">FRR Router</span>
            </div>
            <div class="router-info-item">
                <span class="router-label">État:</span>
                <span class="router-value">${isActive ? 'En ligne' : 'Hors ligne'}</span>
            </div>
        </div>
    `;

    return card;
}

// ===== Logs =====
async function loadLogs() {
    const logsList = document.getElementById('logs-list');

    if (executionHistory.length === 0) {
        logsList.innerHTML = '<div class="empty-state">Aucune exécution pour le moment</div>';
        return;
    }

    logsList.innerHTML = '';

    executionHistory.forEach((entry, index) => {
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';

        const statusClass = entry.status === 'success' ? 'success' : 'failed';
        const statusIcon = entry.status === 'success' ? '✅' : '❌';

        logEntry.innerHTML = `
            <div class="log-info">
                <div class="log-playbook">🎯 ${entry.playbook.toUpperCase()}</div>
                <div class="log-time">${formatTime(entry.timestamp)}</div>
            </div>
            <span class="log-status ${statusClass}">${statusIcon} ${entry.status}</span>
        `;

        logEntry.addEventListener('click', () => {
            loadPlaybookLogs(entry.playbook);
        });

        logsList.appendChild(logEntry);
    });
}

async function loadPlaybookLogs(playbookId) {
    try {
        const response = await fetch(`${API_BASE_URL}/logs/${playbookId}`);
        const data = await response.json();

        if (data.error) {
            alert(`❌ ${data.error}`);
            return;
        }

        // Créer une modale avec les logs détaillés
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
        `;

        const content = document.createElement('div');
        content.style.cssText = `
            background: white;
            border-radius: 8px;
            width: 100%;
            max-width: 800px;
            max-height: 600px;
            overflow: auto;
            padding: 20px;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
        `;

        content.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2>Logs: ${playbookId.toUpperCase()}</h2>
                <button onclick="this.closest('div').parentElement.parentElement.remove()" 
                        style="background: none; border: none; font-size: 20px; cursor: pointer;">×</button>
            </div>
            <pre style="background: #f1f5f9; padding: 15px; border-radius: 4px; overflow-x: auto; font-size: 12px;">${
                data.stdout || data.stderr || 'Aucun log disponible'
            }</pre>
            <div style="margin-top: 10px; font-size: 12px; color: #666;">
                Timestamp: ${data.timestamp}
            </div>
        `;

        modal.appendChild(content);
        document.body.appendChild(modal);

        // Fermer en cliquant en dehors
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

    } catch (error) {
        console.error('Erreur lors du chargement des logs:', error);
        alert('❌ Erreur lors du chargement des logs');
    }
}

// ===== Stats =====
async function loadStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`);
        const stats = await response.json();

        document.getElementById('total-exec').textContent = stats.total_executions;
        document.getElementById('success-count').textContent = stats.successful;
        document.getElementById('error-count').textContent = stats.failed;

    } catch (error) {
        console.error('Erreur lors du chargement des stats:', error);
    }
}

// ===== Deployment Map =====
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
        document.getElementById('timeline-items').innerHTML = 
            '<div class="empty-state">❌ Erreur lors du chargement de la carte</div>';
    }
}

function updateDeploymentKPIs(kpis) {
    // Mise à jour de la progression
    const progression = kpis.progression || 0;
    document.getElementById('progression-value').textContent = progression + '%';
    document.getElementById('progression-bar').style.width = progression + '%';
    
    // Mise à jour des routeurs OK
    document.getElementById('routers-ok').textContent = 
        kpis.routeurs_ok + '/' + kpis.routeurs_total;
    
    // Mise à jour des erreurs
    document.getElementById('error-count-map').textContent = kpis.erreurs;
    
    // Mise à jour des alertes
    document.getElementById('alerts-count').textContent = kpis.alertes;
}

function updateDeploymentTimeline(timeline) {
    const timelineContainer = document.getElementById('timeline-items');
    
    if (!timeline || timeline.length === 0) {
        timelineContainer.innerHTML = '<div class="empty-state">Aucune exécution pour le moment</div>';
        return;
    }
    
    timelineContainer.innerHTML = '';
    
    timeline.forEach(item => {
        const statusClass = item.status === 'success' ? '' : 'error';
        const statusIcon = item.status === 'success' ? '✅' : item.status === 'pending' ? '⏳' : '❌';
        const timeStr = new Date(item.timestamp).toLocaleTimeString('fr-FR');
        
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-dot ${statusClass}">${statusIcon}</div>
            <div class="timeline-title">${item.name}</div>
            <div class="timeline-time">${timeStr}</div>
            <div class="timeline-status">${item.duration ? item.duration + 's' : ''}</div>
        `;
        
        timelineContainer.appendChild(timelineItem);
    });
}

function updateNetworkGraph(network) {
    const svg = document.getElementById('network-graph');
    svg.innerHTML = ''; // Effacer le contenu précédent
    
    if (!network || !network.nodes || network.nodes.length === 0) {
        svg.innerHTML = '<text x="50%" y="50%" text-anchor="middle" dy=".3em">Aucune donnée réseau</text>';
        return;
    }
    
    const width = svg.clientWidth || 800;
    const height = 400;
    
    svg.setAttribute('width', width);
    svg.setAttribute('height', height);
    
    // Créer les liens
    if (network.links && network.links.length > 0) {
        const linksGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        
        network.links.forEach(link => {
            const sourceNode = network.nodes.find(n => n.id === link.source);
            const targetNode = network.nodes.find(n => n.id === link.target);
            
            if (sourceNode && targetNode) {
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', sourceNode.x || 0);
                line.setAttribute('y1', sourceNode.y || 0);
                line.setAttribute('x2', targetNode.x || 0);
                line.setAttribute('y2', targetNode.y || 0);
                line.setAttribute('class', 'network-link ' + (link.status === 'active' ? 'active' : ''));
                linksGroup.appendChild(line);
            }
        });
        
        svg.appendChild(linksGroup);
    }
    
    // Créer les nœuds
    network.nodes.forEach((node, index) => {
        const x = node.x || (width / (network.nodes.length + 1) * (index + 1));
        const y = node.y || (height / 2);
        
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'network-node');
        
        // Cercle du nœud
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', x);
        circle.setAttribute('cy', y);
        circle.setAttribute('r', 20);
        circle.setAttribute('fill', node.status === 'ok' ? '#10b981' : node.status === 'error' ? '#ef4444' : '#f59e0b');
        circle.setAttribute('opacity', '0.8');
        
        // Texte du nœud
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('dy', '.3em');
        text.textContent = node.id;
        
        g.appendChild(circle);
        g.appendChild(text);
        svg.appendChild(g);
    });
}

// Auto-refresh de la carte de déploiement
setInterval(() => {
    const mapTab = document.getElementById('deployment-map-tab');
    if (mapTab && mapTab.classList.contains('active')) {
        loadDeploymentMap();
    }
}, 10000); // Refresh toutes les 10 secondes

// ===== Utilitaires =====
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleString('fr-FR', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

// ===== Export =====
window.executePlaybook = executePlaybook;
window.viewPlaybookDetails = viewPlaybookDetails;
window.toggleOutput = toggleOutput;
window.loadInventory = loadInventory;
window.loadLogs = loadLogs;
window.loadDeploymentMap = loadDeploymentMap;
window.loadScripts = loadScripts;
window.executeScript = executeScript;
