# Demoblaze - Testy E2E w Cypress

## Opis projektu
Kompleksowe testy automatyczne dla sklepu internetowego [demoblaze.com](https://demoblaze.com).  
Projekt realizuje wymagania Laboratorium 3.

## Testowane funkcjonalności

| Obszar | Scenariusze |
|--------|-------------|
| **Autentykacja** | Logowanie (pozytywne/negatywne), Rejestracja (pozytywne/negatywne) |
| **Produkty** | Filtrowanie kategorii (Phones, Laptops, Monitors), Szczegóły produktu |
| **Koszyk** | Dodawanie produktu, Usuwanie produktu |
| **Checkout** | Składanie zamówienia (pozytywne/negatywne), Modal Place Order |
| **UI/Modale** | Contact, About Us (wideo), Karuzela, Nawigacja |

## Użyte pluginy

- **cypress-mochawesome-reporter** - generowanie raportów HTML z wykresami i screenshotami

## Struktura projektu

```
├── cypress/
│   ├── e2e/
│   │   └── demoblaze.cy.js      # Wszystkie testy
│   ├── fixtures/
│   │   └── testData.json        # Dane testowe
│   ├── support/
│   │   ├── commands.js          # Custom commands
│   │   └── e2e.js               # Konfiguracja support
│   └── reports/                 # Generowane raporty
├── cypress.config.js
├── package.json
└── README.md
```

## Instalacja

```bash
npm install
```

## Uruchomienie testów

### Tryb interaktywny (z GUI):
```bash
npm run cy:open
```

### Tryb headless (z raportem):
```bash
npm run cy:run
```
lub
```bash
npm test
```

## Raport

Po uruchomieniu `npm test` raport HTML zostanie wygenerowany w:

```
cypress/reports/index.html
```

Raport zawiera:
- ✅ Listę wszystkich testów
- ✅ Status każdego testu (passed/failed)
- ✅ Zrzuty ekranu
- ✅ Czas trwania testów
- ✅ Wykresy podsumowujące

## Autor
Kacper - Laboratorium 3