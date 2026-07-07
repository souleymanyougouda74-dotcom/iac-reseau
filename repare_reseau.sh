#!/bin/bash
echo "=================================================="
echo "   REPARATION INTELLIGENTE DU RESEAU GNS3         "
echo "=================================================="

# 1. On force l'allumage initial du pont
sudo ip link set virbr0 up

# 2. Nettoyage et fixation de l'IP de management
sudo ip addr flush dev virbr0
sudo ip addr add 192.168.123.1/24 dev virbr0

# 3. Boucle dynamique pour allumer et lier CHAQUE interface GNS3
echo "[*] Détection et activation des câbles GNS3..."
for interface in $(ip -br link | grep gns3-tap | awk '{print $1}'); do
    echo "    -> Activation et liaison de : $interface"
    sudo ip link set dev $interface up
    sudo ip link set dev $interface master virbr0
done

# 4. On réveille le pont une dernière fois
sudo ip link set virbr0 up

echo "=================================================="
echo " Statut final du pont réseau :"
ip a show virbr0 | grep -E "inet |state"
echo "=================================================="
