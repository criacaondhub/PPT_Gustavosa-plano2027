#!/usr/bin/env bash
# Deploy da palestra Plano 2027 · Dr. Gustavo Sá na VPS (Swarm + Traefik, rede GustavoSaNet).
# Publicada em https://dr.gustavosa.com.br/PPT_Gustavo-plano2027/
# Uso, na pasta do projeto na VPS:  bash build.sh  (ou ./build.sh)
set -euo pipefail

# O Swarm nomeia o serviço como <STACK>_<SERVICE>; o serviço no docker-compose.yml
# tem o mesmo nome da stack, por isso o update no fim aponta para
# ppt-gustavo-plano2027_ppt-gustavo-plano2027.
# (Nome de imagem e de stack só aceita minúsculas; o endereço público mantém PPT_Gustavo.)
STACK=ppt-gustavo-plano2027
IMAGE=ppt-gustavo-plano2027:latest

git pull
docker build -t "$IMAGE" .
# --resolve-image never: a imagem só existe nesta máquina (não está num registry);
# sem isto o deploy tenta buscá-la no Docker Hub para resolver o digest.
docker stack deploy --resolve-image never -c docker-compose.yml "$STACK"
# A tag continua "latest", então o deploy sozinho não troca o container:
# o --force recria o serviço com a imagem que acabou de ser montada.
docker service update --force --image "$IMAGE" "${STACK}_${STACK}"
