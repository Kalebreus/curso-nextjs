# Next.js na prática

Curso em português com seis aulas, exercícios com respostas e um gerenciador de tarefas interativo. Progresso, favoritos, avaliações e tarefas ficam no armazenamento do navegador.

## Executar localmente

Use Node.js 24 e npm.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para conferir a exportação, execute `npm run build` e sirva `out/` com um servidor HTTP, como `python3 -m http.server 3000 --directory out`.

## Publicar no GitHub Pages

1. Envie este projeto para a branch `main` do repositório.
2. Em **Settings → Pages → Build and deployment → Source**, selecione **GitHub Actions**.
3. Abra **Actions → Publicar no GitHub Pages** e execute **Run workflow** caso o envio inicial tenha ocorrido antes de configurar o Pages.
4. Abra a URL que aparece no resultado do job. Os próximos envios para `main` disparam a publicação automaticamente.

O workflow usa o prefixo informado pelo GitHub Pages, inclusive para sites servidos em um subdiretório.

## Código do laboratório

O componente [app/laboratory.jsx](app/laboratory.jsx) implementa o formulário, os filtros e a lista. O hook em [app/storage.js](app/storage.js) integra o estado React ao armazenamento do navegador. Para praticar, implemente o desafio no fim do laboratório e execute o site localmente para testar.
