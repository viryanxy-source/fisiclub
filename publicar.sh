#!/usr/bin/env bash
# =============================================================================
# FISICLUB — script de publicação
# -----------------------------------------------------------------------------
# Envia o site para o GitHub e ativa o GitHub Pages em um comando.
#
# Uso:
#   export GITHUB_TOKEN=github_pat_xxxx
#   ./publicar.sh
#
# O token precisa ter, no repositório viryanxy-source/fisiclub:
#   - Contents: write      (enviar os commits)
#   - Pages: write        (ativar o GitHub Pages)
#
# Atenção: em tokens fine-grained, "Pages" é uma permissão separada de
# "Administration". Sem ela a API responde 403 mesmo com Administration:write.
#
# Para criar o token:
#   GitHub → Settings → Developer settings → Personal access tokens
#   → Fine-grained tokens → Generate new token
# =============================================================================

set -euo pipefail

REPO="viryanxy-source/fisiclub"
API="https://api.github.com/repos/${REPO}"

if [[ -z "${GITHUB_TOKEN:-}" ]]; then
  echo "ERRO: defina GITHUB_TOKEN antes de rodar." >&2
  echo "  export GITHUB_TOKEN=github_pat_xxxx" >&2
  exit 1
fi

AUTH=(-H "Authorization: Bearer ${GITHUB_TOKEN}" -H "Accept: application/vnd.github+json")

echo "==> Enviando commits para ${REPO}..."
git push "https://x-access-token:${GITHUB_TOKEN}@github.com/${REPO}.git" main
echo "    OK"

echo "==> Ativando o GitHub Pages (main / root)..."
RESP=$(curl -s -X POST "${AUTH[@]}" "${API}/pages" \
  -d '{"source":{"branch":"main","path":"/"},"build_type":"legacy"}')

if echo "${RESP}" | grep -q '"url"'; then
  URL=$(echo "${RESP}" | python3 -c "import sys,json;print(json.load(sys.stdin)['url'])")
  echo "    OK -> ${URL}"
  echo
  echo "Site no ar em: ${URL}"
else
  echo "    Falhou:"
  echo "${RESP}" | python3 -c "import sys,json;d=json.load(sys.stdin);print('   ',d.get('status'),'-',d.get('message'))" || echo "${RESP}"
  echo
  echo "Se a mensagem for 'Resource not accessible by personal access token',"
  echo "falta a permissão 'Pages: write' no token. Alternativa sem token:"
  echo "  Settings -> Pages -> Source: Deploy from a branch -> main / (root) -> Save"
fi
