# Portfólio · Cauã Mendes

Meu portfólio pessoal: projetos, experiência, cursos e certificados.

🔗 **https://cauamendesdev07.github.io/portfolio**

Feito com [Astro](https://astro.build) e publicado no GitHub Pages via GitHub Actions.

## Rodando localmente

Requer Node.js 22.23.4 ou superior.

```bash
npm install
npm run dev       # servidor local em http://localhost:4321/portfolio
npm run build     # gera o site estático em dist/
npm run preview   # serve a pasta dist/ para conferir o build
```

## Estrutura

```
.github/workflows/   deploy automático no Pages
public/              arquivos servidos como estão (favicon, CV, certificados)
src/
  layouts/           layout base das páginas
  pages/             cada arquivo vira uma rota
  styles/            CSS global e paleta de cores
  utils/             funções auxiliares
```

## Roadmap

| Versão | Fase | Status |
|---|---|---|
| v0.1 | Fundação: setup, layout base, deploy | 🔄 |
| v0.2 | Essencial: Hero, Sobre, Stack, Contato | 📌 |
| v0.3 | Projetos | 📌 |
| v0.4 | Trajetória: Experiência e Formação | 📌 |
| v0.5 | Cursos com status | 📌 |
| v0.6 | Certificados | 📌 |
| v0.7 | Polimento: responsivo, acessibilidade, SEO | 📌 |
| v1.0 | Lançamento | 📌 |

## Convenções

- `main` sempre reflete o que está no ar; mudanças entram por Pull Request.
- Branches: `feat/...`, `fix/...`, `docs/...`, `style/...`, `chore/...`.
- Commits seguem [Conventional Commits](https://www.conventionalcommits.org/pt-br/).
- Cada fase fecha com uma tag (`v0.1.0`, `v0.2.0`, ...) e entrada no [CHANGELOG](CHANGELOG.md).
