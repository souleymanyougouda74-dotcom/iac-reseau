# Configuration automatisée d'équipements réseaux basée sur le modèle Infrastructure as Code (IaC)

Ce projet est une maquette de Projet de Fin d'Études (PFE). Il permet d'automatiser le déploiement, la configuration IP et l'activation du routage dynamique OSPF sur des routeurs FRRouting (FRR) simulés dans GNS3 en utilisant Ansible.

## Structure du projet
- `hosts_lab.yaml` : Inventaire des routeurs actifs du Lab.
- `hosts.yaml` : Inventaire extensible à 50 routeurs.
- `deploy_masse.yml` : Initialisation et démarrage des services réseaux.
- `configure_network.yml` : Configuration des adresses IP sur les interfaces de production.
- `configure_ospf.yml` : Déploiement du routage dynamique OSPF (Area 0).
- `deployer.sh` : Script d'automatisation maître.
