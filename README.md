# Portfolio Norberta Filipczaka

## Uruchomienie

1. Otwórz ten folder w VS Code.
2. Otwórz `index.html` przez Live Server.
3. Nie kopiuj zawartości do starego folderu podczas pierwszego testu. Zachowaj starą wersję jako kopię.

Nie potrzeba npm, frameworka ani kompilacji. Strona jest statyczna i przygotowana do hostingu typu GitHub Pages.

## Gdzie wprowadzać zmiany?

| Plik | Przeznaczenie |
|---|---|
| `assets/css/theme.css` | Wspólny motyw Midnight Gold, główne kolory, gradient, wygląd kart. |
| `assets/css/style.css` | Bazowy styl, strona główna, nawigacja, stopka i responsywność. |
| `assets/css/project.css` | Układ podstron 3D oraz wspólne elementy podstron gier. |
| `assets/css/game.css` | Elementy charakterystyczne dla gier. |
| `assets/css/reveal.css` i `assets/js/reveal.js` | Wspólne animacje podczas przewijania. |
| `assets/js/shared.js` | Wspólna stopka oraz warianty nawigacji (główna i podstrony). |
| `data/projects.js` | Wszystkie modele, w tym polska i angielska nazwa, opis, media. |
| `data/games.js` | Wszystkie gry i ich dane. |
| `data/translations.js` | Tłumaczenia wspólne i strony głównej. |
| `data/project-translations.js`, `data/game-translations.js` | Tłumaczenia etykiet wspólnych szablonów. |
| `project.html` | Jeden szablon wszystkich projektów 3D. |
| `game.html` | Jeden szablon wszystkich gier. |
| `assets/js/catalog.js` | Tworzenie kart i wypełnianie szablonów danymi. |

## Jak dodać model 3D?

1. Umieść swoje rendery w `assets/images/projects/nazwa-projektu/`.
2. W `data/projects.js` dodaj nowy wpis wewnątrz obiektu `projects`. Zachowaj przecinek pomiędzy wpisami. Przykład roboczy:

```js
"vintage-radio": {
    "name": { "en": "Vintage Radio", "pl": "Radio retro" },
    "card": { "en": "Game Prop", "pl": "Rekwizyt do gry" },
    "description": { "en": "Your description", "pl": "Twój opis" },
    "category": "props",
    "categoryKey": "projectGameProp",
    "cover": "assets/images/projects/vintage-radio/cover.webp",
    "software": "Blender, Substance Painter",
    "triangles": "",
    "textureResolution": "",
    "video": "",
    "model": "",
    "demoMedia": false,
    "renders": [],
    "breakdown": {},
    "ready": false
}
```

3. Uzupełnij rzeczywiste wartości i ścieżki, ustaw `ready` na `true`, kiedy projekt ma być prezentowany w pełnym układzie. Dostępne kategorie filtrowania: `props`, `environments`, `vehicles`, `animations`. W `breakdown` opcjonalne pola: `wireframe`, `clay`, `uv`, `textures`. Puste listy renderów i brak modelu lub filmu ukrywają odpowiednie sekcje.
4. Zapisz plik. Kafelek i podstrona (`project.html?id=vintage-radio`) tworzą się automatycznie. Nie kopiuj już pliku HTML.

## Jak dodać grę?

Skopiuj wpis z `data/games.js` w obrębie tego samego obiektu, zmień identyfikator oraz dane. Własne opisy mogą mieć postać `{ "en": "...", "pl": "..." }`. `contributions` to lista elementów wkładu, np. `{ "icon": "box", "key": "gameModeling" }` lub `{ "icon": "box", "name": { "en": "3D Modeling", "pl": "Modelowanie 3D" } }`. `screenshots` zawiera ścieżki do zrzutów, `trailer` ścieżkę do filmu, `download` adres pobrania. Po uzupełnieniu ustaw `ready: true`. Podstrona powstaje pod adresem `game.html?id=identyfikator`.

## Przed publikacją

- Uzupełnij własne rendery, okładki, zdjęcie profilowe, film w tle i CV w języku angielskim.
- W projekcie telefonu film `hero.mp4` i astronauta są materiałami testowymi, oznaczonymi w interfejsie. Wymień je na własne i dopiero wtedy ustaw `demoMedia: false`.
- Uzupełnij prawdziwy e-mail i linki do profili; sprawdź, czy CV można bezpiecznie udostępnić publicznie.
- Uzupełnij SEO i Open Graph po ustaleniu publicznego adresu. Szablony dynamiczne wymagają JS, więc indywidualne podglądy linków projektów nie będą automatycznie miały odrębnych metadanych Open Graph.
- Stare adresy w katalogach `projects/` i `games/` pozostają jako przekierowania. Nie są już osobnymi szablonami.
- Zewnętrzne biblioteki Lucide i model-viewer pozostają w użyciu, więc sprawdź ikony i obrót modelu przy połączeniu z internetem.
