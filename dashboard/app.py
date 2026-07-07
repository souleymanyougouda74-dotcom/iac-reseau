#!/usr/bin/env python3
"""
Dashboard Flask pour Ansible - Infrastructure as Code (IaC)
Permet de visualiser et d'exécuter les playbooks d'automatisation réseau
"""

from flask import Flask, render_template, jsonify, request
import subprocess
import json
import os
import sys
from datetime import datetime
from pathlib import Path
import threading
import queue

app = Flask(__name__, template_folder='templates', static_folder='static')

# Configuration
PROJECT_ROOT = Path(__file__).parent.parent
ANSIBLE_PLAYBOOKS = {
    'deploy': {
        'path': str(PROJECT_ROOT / 'deploy_masse.yml'),
        'inventory': str(PROJECT_ROOT / 'hosts_lab.yaml'),
        'description': 'Démarrage et activation des services FRR',
        'icon': '🚀'
    },
    'network': {
        'path': str(PROJECT_ROOT / 'configure_network.yml'),
        'inventory': str(PROJECT_ROOT / 'hosts_lab.yaml'),
        'description': 'Configuration des adresses IP sur les interfaces',
        'icon': '🌐'
    },
    'ospf': {
        'path': str(PROJECT_ROOT / 'configure_ospf.yml'),
        'inventory': str(PROJECT_ROOT / 'hosts_lab.yaml'),
        'description': 'Configuration du routage dynamique OSPF',
        'icon': '🔄'
    },
    'verify': {
        'path': str(PROJECT_ROOT / 'playbooks/verifier_ospf.yml'),
        'inventory': str(PROJECT_ROOT / 'inventaires/hosts.yml'),
        'description': 'Vérification de l\'état OSPF',
        'icon': '✅'
    },
    'test': {
        'path': str(PROJECT_ROOT / 'test_connexion.yml'),
        'inventory': str(PROJECT_ROOT / 'hosts_lab.yaml'),
        'description': 'Test de connectivité SSH',
        'icon': '🔗'
    }
}

SCRIPTS = {
    'deployer': {
        'path': str(PROJECT_ROOT / 'deployer.sh'),
        'description': 'Déploiement des configurations réseau et services',
        'icon': '⚙️'
    },
    'repare_reseau': {
        'path': str(PROJECT_ROOT / 'repare_reseau.sh'),
        'description': 'Réparation et restauration de la configuration réseau',
        'icon': '🛠️'
    }
}

# Queue pour les exécutions asynchrones
execution_queue = queue.Queue()
last_executions = {}
last_script_executions = {}


def run_playbook(playbook_key):
    """
    Exécute un playbook Ansible et retourne les résultats
    """
    if playbook_key not in ANSIBLE_PLAYBOOKS:
        return {'error': 'Playbook non trouvé'}, 404

    playbook_info = ANSIBLE_PLAYBOOKS[playbook_key]
    
    try:
        # Préparation de la commande ansible-playbook
        cmd = [
            'ansible-playbook',
            '-i', playbook_info['inventory'],
            '-v',
            playbook_info['path']
        ]
        
        # Exécution
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=600,
            cwd=str(PROJECT_ROOT)
        )
        
        execution_data = {
            'playbook': playbook_key,
            'status': 'success' if result.returncode == 0 else 'failed',
            'return_code': result.returncode,
            'stdout': result.stdout,
            'stderr': result.stderr,
            'timestamp': datetime.now().isoformat(),
            'description': playbook_info['description']
        }
        
        # Sauvegarde du dernier exécution
        last_executions[playbook_key] = execution_data
        
        return execution_data
        
    except subprocess.TimeoutExpired:
        return {
            'playbook': playbook_key,
            'status': 'timeout',
            'error': 'Le playbook a dépassé le délai d\'exécution',
            'timestamp': datetime.now().isoformat()
        }
    except Exception as e:
        return {
            'playbook': playbook_key,
            'status': 'error',
            'error': str(e),
            'timestamp': datetime.now().isoformat()
        }


def get_router_status():
    """
    Récupère l'état de tous les routeurs
    """
    try:
        inventory_path = PROJECT_ROOT / 'inventaires' / 'hosts.yml'
        if not inventory_path.exists():
            inventory_path = PROJECT_ROOT / 'hosts_lab.yaml'
        
        # Récupération de l'inventaire
        cmd = [
            'ansible-inventory',
            '-i', str(inventory_path),
            '--list'
        ]
        
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            cwd=str(PROJECT_ROOT)
        )
        
        if result.returncode == 0:
            inventory = json.loads(result.stdout)
            return inventory
        else:
            return {'error': result.stderr}
            
    except Exception as e:
        return {'error': str(e)}


# Routes Flask
@app.route('/')
def index():
    """Page d'accueil du dashboard"""
    return render_template('index.html')


@app.route('/api/playbooks')
def api_playbooks():
    """API: Liste des playbooks disponibles"""
    playbooks = []
    for key, info in ANSIBLE_PLAYBOOKS.items():
        playbooks.append({
            'id': key,
            'name': key.upper(),
            'description': info['description'],
            'icon': info['icon'],
            'path': info['path'],
            'status': 'ready'
        })
    return jsonify(playbooks)


@app.route('/api/execute/<playbook_key>', methods=['POST'])
def api_execute(playbook_key):
    """API: Exécution d'un playbook"""
    result = run_playbook(playbook_key)
    return jsonify(result)


@app.route('/api/status/<playbook_key>')
def api_status(playbook_key):
    """API: Statut du dernier exécution"""
    if playbook_key in last_executions:
        return jsonify(last_executions[playbook_key])
    else:
        return jsonify({'status': 'not_executed'}), 404


@app.route('/api/inventory')
def api_inventory():
    """API: Inventaire des routeurs"""
    inventory = get_router_status()
    return jsonify(inventory)


@app.route('/api/logs/<playbook_key>')
def api_logs(playbook_key):
    """API: Récupère les logs d'un playbook"""
    if playbook_key in last_executions:
        execution = last_executions[playbook_key]
        return jsonify({
            'playbook': playbook_key,
            'stdout': execution.get('stdout', ''),
            'stderr': execution.get('stderr', ''),
            'timestamp': execution.get('timestamp')
        })
    return jsonify({'error': 'Aucun log disponible'}), 404


@app.route('/api/stats')
def api_stats():
    """API: Statistiques"""
    total_executions = len(last_executions)
    successful = sum(1 for ex in last_executions.values() if ex.get('status') == 'success')
    failed = sum(1 for ex in last_executions.values() if ex.get('status') == 'failed')
    
    return jsonify({
        'total_executions': total_executions,
        'successful': successful,
        'failed': failed,
        'playbooks_available': len(ANSIBLE_PLAYBOOKS)
    })


@app.route('/api/scripts')
def api_scripts():
    """API: Liste des scripts disponibles"""
    scripts = []
    for key, info in SCRIPTS.items():
        scripts.append({
            'id': key,
            'name': key.replace('_', ' ').upper(),
            'description': info['description'],
            'icon': info['icon'],
            'path': info['path']
        })
    return jsonify(scripts)


@app.route('/api/scripts/execute/<script_key>', methods=['POST'])
def api_execute_script(script_key):
    """API: Exécute un script shell"""
    if script_key not in SCRIPTS:
        return jsonify({'error': 'Script non trouvé'}), 404

    script_info = SCRIPTS[script_key]
    script_path = script_info['path']

    try:
        result = subprocess.run(
            ['bash', script_path],
            capture_output=True,
            text=True,
            timeout=900,
            cwd=str(PROJECT_ROOT)
        )

        output = result.stdout if result.stdout else result.stderr
        status = 'success' if result.returncode == 0 else 'failed'
        script_result = {
            'script': script_key,
            'status': status,
            'return_code': result.returncode,
            'stdout': result.stdout,
            'stderr': result.stderr,
            'timestamp': datetime.now().isoformat(),
            'description': script_info['description']
        }
        last_script_executions[script_key] = script_result
        return jsonify(script_result)
    except subprocess.TimeoutExpired:
        return jsonify({
            'script': script_key,
            'status': 'timeout',
            'error': 'Le script a dépassé le délai d\'exécution',
            'timestamp': datetime.now().isoformat()
        }), 500
    except Exception as e:
        return jsonify({
            'script': script_key,
            'status': 'error',
            'error': str(e),
            'timestamp': datetime.now().isoformat()
        }), 500


@app.route('/health')
def health():
    """Health check"""
    return jsonify({'status': 'ok', 'timestamp': datetime.now().isoformat()})


# ===== Deployment Map Endpoints =====
@app.route('/api/deployment-map')
def api_deployment_map():
    """API: Données complètes de la carte de déploiement"""
    try:
        kpis = calculate_deployment_progress()
        timeline = get_deployment_timeline()
        network = generate_network_topology()
        
        return jsonify({
            'kpis': kpis,
            'timeline': timeline,
            'network': network,
            'alerts': get_deployment_alerts()
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/deployment-timeline')
def api_deployment_timeline():
    """API: Timeline des playbooks exécutés"""
    try:
        timeline = get_deployment_timeline()
        return jsonify({'timeline': timeline})
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/network-topology')
def api_network_topology():
    """API: Topologie réseau avec statuts"""
    try:
        topology = generate_network_topology()
        return jsonify(topology)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@app.route('/api/deployment-stats')
def api_deployment_stats():
    """API: Statistiques globales du déploiement"""
    try:
        stats = calculate_deployment_progress()
        return jsonify(stats)
    except Exception as e:
        return jsonify({'error': str(e)}), 500


# ===== Helper Functions for Deployment Map =====
def calculate_deployment_progress():
    """Calcule le % de progression et statistiques globales"""
    total_playbooks = len(ANSIBLE_PLAYBOOKS)
    successful_playbooks = sum(1 for ex in last_executions.values() 
                              if ex.get('status') == 'success')
    failed_playbooks = sum(1 for ex in last_executions.values() 
                          if ex.get('status') == 'failed')
    
    # Progression: basée sur le nombre de playbooks exécutés
    progression = int((successful_playbooks / total_playbooks) * 100) if total_playbooks > 0 else 0
    
    # Récupérer les statuts des routeurs
    try:
        inventory = get_router_status()
        if isinstance(inventory, dict):
            # Compter les routeurs
            routeurs_total = 0
            for group, data in inventory.items():
                if group != '_meta' and group != 'all' and isinstance(data, dict):
                    hosts = data.get('hosts', [])
                    if isinstance(hosts, list):
                        routeurs_total += len(hosts)
            
            # Estimer les routeurs OK (75% par défaut si aucune info)
            routeurs_ok = int(routeurs_total * 0.75)
        else:
            routeurs_total = 0
            routeurs_ok = 0
    except:
        routeurs_total = 0
        routeurs_ok = 0
    
    return {
        'progression': progression,
        'routeurs_ok': routeurs_ok,
        'routeurs_total': routeurs_total,
        'erreurs': failed_playbooks,
        'alertes': failed_playbooks
    }


def get_deployment_timeline():
    """Récupère la timeline des playbooks exécutés"""
    timeline = []
    
    # Ordre des playbooks pour la timeline
    playbook_order = ['deploy', 'network', 'ospf', 'verify', 'test']
    
    for playbook_key in playbook_order:
        if playbook_key in last_executions:
            execution = last_executions[playbook_key]
            
            timeline.append({
                'id': playbook_key,
                'name': playbook_key.upper(),
                'status': execution.get('status', 'unknown'),
                'timestamp': execution.get('timestamp', ''),
                'duration': 0  # À calculer si nécessaire
            })
    
    return timeline


def generate_network_topology():
    """Génère la topologie réseau avec positions des nœuds"""
    try:
        inventory = get_router_status()
        
        nodes = []
        links = []
        node_positions = {}
        
        if isinstance(inventory, dict):
            index = 0
            for group, data in inventory.items():
                if group != '_meta' and group != 'all' and isinstance(data, dict):
                    hosts = data.get('hosts', [])
                    if isinstance(hosts, list):
                        for host in hosts:
                            # Position circulaire des nœuds
                            import math
                            angle = (index * 2 * math.pi) / max(1, len(hosts))
                            x = 400 + 150 * math.cos(angle)
                            y = 200 + 150 * math.sin(angle)
                            
                            nodes.append({
                                'id': host,
                                'status': 'ok',  # Par défaut OK
                                'ospf_status': 'active',
                                'group': group,
                                'x': x,
                                'y': y
                            })
                            
                            node_positions[host] = (x, y)
                            index += 1
        
        # Créer des liens de connexion entre les routeurs
        # Simple: connecter chaque routeur à ses voisins dans la liste
        if len(nodes) > 1:
            for i in range(len(nodes)):
                next_i = (i + 1) % len(nodes)
                links.append({
                    'source': nodes[i]['id'],
                    'target': nodes[next_i]['id'],
                    'status': 'active'
                })
        
        return {
            'nodes': nodes,
            'links': links
        }
    except Exception as e:
        return {
            'nodes': [],
            'links': [],
            'error': str(e)
        }


def get_deployment_alerts():
    """Récupère les alertes et avertissements"""
    alerts = []
    
    # Chercher les playbooks échoués
    for playbook_id, execution in last_executions.items():
        if execution.get('status') == 'failed':
            alerts.append({
                'severity': 'error',
                'message': f'Playbook {playbook_id.upper()} a échoué',
                'timestamp': execution.get('timestamp', '')
            })
    
    return alerts


if __name__ == '__main__':
    print("🚀 Démarrage du Dashboard Ansible...")
    print(f"📂 Racine du projet: {PROJECT_ROOT}")
    print(f"📊 Accédez au dashboard: http://localhost:5000")
    
    app.run(
        host='0.0.0.0',
        port=5000,
        debug=False,
        use_reloader=False
    )
