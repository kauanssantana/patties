# AGENTS.md — Diretrizes Permanentes do Projeto Patties

Este arquivo define as regras obrigatórias para todas as sessões de desenvolvimento neste repositório.

## 1. Identidade Visual e Editorial

- **Layout Editorial Limpo:** Predominância absoluta de **Branco Puro (`#FFFFFF`)** como fundo principal e **Azul Patties (`#0047AB`)** para títulos, linhas finas divisórias, ícones e elementos de marca. Texto secundário e corpo corrido em cinza-chumbo/azul escuro (`#1E293B`).
- **Proibições Visuais:** Não utilizar cards pesados com fundos amarelo/vermelho, badges chamativos ou sombras sólidas deslocadas (ex.: `4px 4px 0px`). Priorizar bastante respiro visual, hierarquia tipográfica clara e linhas sutis.
- **Tipografia:** Títulos principais em fonte serifada clássica e marcante (`Fraunces` em negrito/bold) combinada com fonte sans-serif limpa e leve (`Plus Jakarta Sans`) para textos corridos, navegação e metadados.
- **Logo Oficial:** Utilizar exclusivamente `@public/logo.png` (via `next/image` ou `<img>` com proporção preservada) no Header (lado esquerdo), como selo na seção de história/manifesto e na coluna esquerda do Footer — nunca substituir por logos provisórios em texto.
- **Tom de Voz:** Humano, próximo e em primeira pessoa (**"CPF, não CNPJ"**), como uma conversa direta com um amigo — sem jargões corporativos engessados.

## 2. Padrão Obrigatório de Git Commit

Todo commit realizado neste repositório deve seguir **Conventional Commits** (`feat:`, `fix:`, `refactor:`, `style:`, `docs:`) utilizando **dois argumentos `-m`**:

1. **Primeiro `-m`:** Um título claro resumindo a entrega (ex.: `feat: redesign editorial limpo azul e branco da landing page Patties`).
2. **Segundo `-m`:** Uma lista em tópicos (`- `) detalhando cada mudança visual/funcional e os arquivos modificados.

Exemplo:

```bash
git commit -m "feat: exemplo de titulo claro" -m "- Detalhe da mudanca visual ou funcional (src/components/Exemplo.tsx)
- Segundo item detalhando outro arquivo alterado (src/app/globals.css)"
```
