#!/bin/bash

###################################################################
#  Script de Démarrage du Dashboard Ansible
#  Lance le serveur Flask avec le dashboard web
###################################################################

set -e

# Couleurs pour l'output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Chemins
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
PROJECT_ROOT="$(dirname "$SCRIPT_DIR")"
DASHBOARD_DIR="$SCRIPT_DIR"
VENV_DIR="$PROJECT_ROOT/venv"

# ===== Affichage =====
echo -e "${BLUE}"
echo "╔═══════════════════════════════════════════════════════════╗"
echo "║   Dashboard Ansible - Infrastructure as Code (IaC)        ║"
echo "╚═══════════════════════════════════════════════════════════╝"
echo -e "${NC}"

# ===== Vérification de Python =====
if ! command -v python3 &> /dev/null; then
    echo -e "${RED}❌ Python 3 n'est pas installé${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Python 3 trouvé${NC}"
PYTHON_VERSION=$(python3 --version)
echo "  Version: $PYTHON_VERSION"

# ===== Création de l'environnement virtuel =====
echo ""
echo -e "${YELLOW}📦 Gestion de l'environnement virtuel...${NC}"

if [ ! -d "$VENV_DIR" ]; then
    echo "  Création d'un nouvel environnement virtuel..."
    python3 -m venv "$VENV_DIR"
    echo -e "${GREEN}✓ Environnement virtuel créé${NC}"
else
    echo -e "${GREEN}✓ Environnement virtuel existant${NC}"
fi

# ===== Activation de l'environnement virtuel =====
source "$VENV_DIR/bin/activate"
echo -e "${GREEN}✓ Environnement virtuel activé${NC}"

# ===== Installation des dépendances =====
echo ""
echo -e "${YELLOW}📥 Installation des dépendances...${NC}"
pip install --quiet --upgrade pip setuptools wheel
pip install --quiet -r "$DASHBOARD_DIR/requirements.txt"
echo -e "${GREEN}✓ Dépendances installées${NC}"

# ===== Vérification d'Ansible =====
echo ""
echo -e "${YELLOW}🔍 Vérification d'Ansible...${NC}"

if ! command -v ansible-playbook &> /dev/null; then
    echo -e "${RED}❌ Ansible n'est pas installé${NC}"
    echo "  Installez Ansible avec: pip install ansible"
    exit 1
fi

echo -e "${GREEN}✓ Ansible trouvé${NC}"
ANSIBLE_VERSION=$(ansible-playbook --version | head -n 1)
echo "  $ANSIBLE_VERSION"

# ===== Démarrage du dashboard =====
echo ""
echo -e "${BLUE}╔═══════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║              Démarrage du Dashboard...                   ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "${GREEN}🚀 Le dashboard est maintenant accessible:${NC}"
echo ""
echo -e "   ${YELLOW}http://localhost:5000${NC}"
echo ""
echo -e "${YELLOW}Touches utiles:${NC}"
echo "   • Ctrl+C pour arrêter le serveur"
echo "   • Ouvrez http://localhost:5000 dans votre navigateur"
echo ""
echo -e "${YELLOW}Pour développement (avec auto-reload):${NC}"
echo "   • FLASK_DEBUG=1 python3 $DASHBOARD_DIR/app.py"
echo ""

# ===== Lancement du serveur Flask =====
cd "$DASHBOARD_DIR"
python3 app.py
