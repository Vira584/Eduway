# Публікація EDUWAY на GitHub Pages через GitHub Actions

Створіть файл `.github/workflows/deploy.yml` з таким вмістом:

```yaml
name: Deploy EDUWAY to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm install
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

Після цього:
1. Переконайтеся, що package-lock.json створений командою `npm install` і доданий у репозиторій.
2. У GitHub відкрийте Settings → Pages.
3. У Build and deployment виберіть GitHub Actions.
4. Переконайтеся, що основна гілка називається `main`.
5. Дочекайтеся завершення workflow у вкладці Actions.
