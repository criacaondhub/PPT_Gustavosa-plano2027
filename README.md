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

`vite.config.ts` usa `base: './'`, então o `dist/` funciona em qualquer subpasta do domínio, por exemplo `novadimensaohub.com.br/proposta-gustavo-plano2027/`.

Pendências antes do deploy:

- [ ] Trocar `og:image` no `index.html` pela URL absoluta final, para a prévia no WhatsApp e no LinkedIn
- [ ] Adicionar `og:url` e `canonical` com o endereço final
- [ ] Foto do Alisson (slide 34): salvar em `public/assets/` e preencher `photo` em `OUVIMOS` (`content.ts`)
