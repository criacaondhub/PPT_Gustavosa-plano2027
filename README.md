# Plano 2027: O caminho da prosperidade médica

Apresentação do **Dr. Gustavo Sá** no Plano 2027, em 5 de dezembro de 2026. São 45 slides, com o mesmo design system da apresentação de referência do Plano 2027 (ver `design-system.md`).

Stack: Vite, React, TypeScript, Tailwind CSS v4 e Framer Motion.

## Rodar

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # gera dist/
npm run preview   # serve dist/ em http://localhost:4173
```

## Apresentar

| Tecla | Ação |
|---|---|
| → ↓ PageDown Espaço Enter | Avança (revela o próximo clique ou vai para o próximo slide) |
| ← ↑ PageUp Backspace | Volta |
| Home / End | Primeiro / último slide |
| F | Tela cheia |
| N | Notas do apresentador |

Funciona com passador de slides, que envia PageUp e PageDown. Clicar nos 75% da direita da tela avança, e clicar nos 25% da esquerda volta.

- **URL com número:** `#12` abre direto no slide 12. A URL acompanha o slide atual.
- **`?reveal`:** mostra todos os cliques de uma vez, útil para revisar ou imprimir.

## Editar conteúdo

Todo o texto fica em `src/config/content.ts`:
- `**negrito**`
- `==destaque azul==`
- `\n` para quebra de linha

As notas do apresentador ficam em `NOTES`, no mesmo arquivo.

A ordem dos slides e o número de cliques de cada um ficam em `src/slides.ts`.

## Publicar

Endereço: **https://dr.gustavosa.com.br/PPT_Gustavo-plano2027/**

Usa a mesma estrutura da proposta do Self-Med Club (dr.gustavosa.com.br/selfmedclub/proposta): Docker Swarm, Traefik e a rede `GustavoSaNet`. O Traefik encaminha só essa pasta, então a página principal do domínio e a proposta continuam no ar.

| Arquivo | Função |
|---|---|
| `Dockerfile` | Faz o build com Node 22 e serve o `dist/` com nginx em `/PPT_Gustavo-plano2027/` |
| `nginx.conf` | Põe a barra no fim do endereço, cuida do cache e redireciona `/` para a apresentação |
| `docker-compose.yml` | Stack do Portainer/Swarm: o Traefik encaminha só essa subpasta, e o resto do domínio continua no site principal |
| `build.sh` | Deploy na VPS: `git pull`, build da imagem, `stack deploy` e recriação do serviço |

**Primeiro deploy**, na VPS:

```bash
git clone https://github.com/criacaondhub/PPT_Gustavosa-plano2027.git
cd PPT_Gustavosa-plano2027
bash build.sh
```

**Atualizar** depois de um push: entrar na pasta e rodar `bash build.sh` de novo.

O endereço sem a barra final (`/PPT_Gustavo-plano2027`) é redirecionado para a versão com barra, e o `#n` do slide é mantido. O caminho diferencia maiúsculas: `/ppt_gustavo-plano2027` (tudo minúsculo) cai no site principal.

No Docker, a imagem, a stack e o serviço se chamam `ppt-gustavo-plano2027`, porque esses nomes só aceitam minúsculas.

Para mudar a pasta ou o domínio, troque `PPT_Gustavo-plano2027` e `dr.gustavosa.com.br` em `Dockerfile`, `nginx.conf`, `docker-compose.yml`, `build.sh`, `index.html` (`canonical`, `og:url`, `og:image`), `public/robots.txt`, `public/sitemap.xml` e `public/llms.txt`.

Pendências:

- [ ] Copiar as regras de `public/robots.txt` para o `robots.txt` da raiz de dr.gustavosa.com.br, porque os buscadores só leem o da raiz
