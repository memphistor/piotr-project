# Kawalerski Ostrego

Strona z planem kawalerskiego dla uczestników — harmonogram, logistyka i szczegóły misji (8–10 maja 2026, Camp Formoza).

**Produkcja:** [https://kawalerski-ostrego.pl](https://kawalerski-ostrego.pl)

Hosting: GitHub Pages (workflow `deploy-pages.yml`). Kod źródłowy jest w tym repozytorium; strona nie korzysta z zewnętrznych backendów przy działaniu.

## Uruchomienie lokalne

Wymagane: Node.js 20+ i npm.

```sh
git clone https://github.com/memphistor/piotr-project.git
cd piotr-project
npm ci
npm run dev
```

Aplikacja domyślnie: `http://localhost:8080`

## Build

```sh
npm run build
npm run preview
```

Artefakt do wdrożenia znajduje się w katalogu `dist/`.

## Deploy

Push na gałąź `main` uruchamia GitHub Actions i publikuje `dist/` na Pages. Domena własna jest ustawiana plikiem `public/CNAME`.