# Senior Taxi Ostrava | Pohodlná přeprava seniorů za super ceny

Budujeme spolehlivou dopravu pro seniory s důrazem na bezpečí a lidský přístup.

## Vývoj

```bash
npm ci
npm run dev        # místní náhled na http://localhost:3000
npm run typecheck  # kontrola typů
npm run build      # produkční web do složky dist
```

- **Texty a obsah sekcí:** `src/components/`
- **Telefon, e-mail a údaje o firmě:** `src/contact.ts` (telefon také v `public/404.html`)
- **Titulky, popisy a adresy stránek:** `src/seo.ts` (novou stránku přidejte i do `public/sitemap.xml`)
- **Vzhled:** třídy Tailwind CSS přímo v komponentách, styly se generují při buildu
- **Nasazení:** automaticky po změně ve větvi `main` (GitHub Actions → GitHub Pages)
