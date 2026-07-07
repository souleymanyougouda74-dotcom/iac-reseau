#!/bin/bash
echo "========================================================"
echo "  Lancement du Déploiement de l'Infrastructure Réseau  "
echo "========================================================"

echo -e "\n[Étape 1] Vérification et démarrage des services FRR..."
ansible-playbook -i hosts_lab.yaml deploy_masse.yml

echo -e "\n[Étape 2] Configuration des adresses IP (Interfaces eth1)..."
ansible-playbook -i hosts_lab.yaml configure_network.yml

echo -e "\n[Étape 3] Activation du routage dynamique OSPF..."
ansible-playbook -i hosts_lab.yaml configure_ospf.yml

echo "========================================================"
echo "       Déploiement terminé avec succès !               "
echo "========================================================"
