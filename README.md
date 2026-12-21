<h1 align="center">rian.dev · portfólio de desenvolvedor</h1>

<p align="center">
  <a href="https://rianalvesti.github.io"><img src="https://img.shields.io/badge/ABRIR_O_PORTF%C3%93LIO-c8ff5a?style=for-the-badge&logoColor=0b0d14&labelColor=0b0d14" alt="Abrir o portfólio" height="42"></a>
</p>

<p align="center"><b>👉 <a href="https://rianalvesti.github.io">rianalvesti.github.io</a></b> · abre em qualquer navegador, no celular ou no PC, sem instalar nada.</p>

![Prévia do Extreme MX, um dos projetos do portfólio](img/extreme-capa.webp)

## O que tem no site

Cinco programas meus, cada um com uma demonstração que dá para mexer na própria página:

| Projeto | O que é | Na página você pode |
|---|---|---|
| **Nova** | Assistente por voz com IA local para Windows | Escolher uma fala e ver a Nova executar |
| **Minhas Planilhas** | App de finanças (PWA) que está no ar | Navegar pelas telas e abrir o app |
| **Extreme MX** | Jogo de motocross 3D em Godot | Apertar J, K, L, U e fazer manobras |
| **Aurora** | Personalizador do Windows 11 | Trocar o estilo do Alt+Tab e baixar o app |
| **Resenha** | App de call com transmissão em alta qualidade | Comparar os modos de transmissão |

Também tem um **terminal de verdade** no topo (digite `ajuda`) e um atalho **Ctrl+K** para pular para qualquer projeto.

## Como é feito

- HTML, CSS e JavaScript puro, sem framework e sem etapa de build.
- Hospedado de graça no **GitHub Pages**: cada `git push` na branch `main` atualiza o site.
- Imagens em WebP, funciona bem no celular e respeita quem prefere menos animação.

```
index.html   a página inteira
styles.css   o visual
script.js    terminal, demonstrações e atalho Ctrl+K
img/         prints dos projetos
```

## Rodar no seu PC

```powershell
git clone https://github.com/RianAlvesTi/rianalvesti.github.io.git
cd rianalvesti.github.io
py -m http.server 8000
```

Depois abra <http://localhost:8000>.

---

<p align="center">Feito por <a href="https://github.com/RianAlvesTi">Rian Alves</a></p>
