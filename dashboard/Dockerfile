FROM python:3.11-slim

# Variables d'environnement
ENV FLASK_APP=app.py \
    PYTHONUNBUFFERED=1 \
    APP_HOME=/app

# Installation des dépendances système
RUN apt-get update && apt-get install -y \
    ansible \
    openssh-client \
    && rm -rf /var/lib/apt/lists/*

# Création du répertoire de travail
WORKDIR $APP_HOME

# Copie des fichiers
COPY requirements.txt .
COPY app.py .
COPY templates/ templates/
COPY static/ static/

# Installation des dépendances Python
RUN pip install --no-cache-dir -r requirements.txt

# Exposition du port
EXPOSE 5000

# Vérification de santé
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://localhost:5000/health').read()"

# Lancement du serveur
CMD ["python3", "app.py"]
