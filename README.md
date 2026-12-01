# KapiPasta - WPF 🦫🪟

Aplikacja do nauki **aplikacji okienkowych WPF i C#** z grywalizacją i kapibarą Kapi. Bliźniacza część serii po **KapiPasta - C#** – ta sama kapibara, system XP, odznak, etapów nauki i panelu nauczyciela, ale **wszystkie przykłady i zadania to okna WPF (XAML + code-behind)**, bez aplikacji konsolowych.

Wygląda jak IDE – do wyboru **Visual Studio** albo **Visual Studio Code** (jasny/ciemny motyw przełączany samymi ikonami) – i ma 11 działów, 35 lekcji i 448 zadań (w każdym dziale ok. 15 zadań dla Odkrywcy, 15 dla Praktyka i 10+ dla Mistrza) (PL + EN, przełącznik PL | EN). Okna uruchamiają się naprawdę, w przeglądarce, w symulatorze **KapiWPF**, a projektant okien **CappyCoder WPF** (CappyCoder WPF) pozwala przeciągać kontrolki z przybornika.

To statyczna strona: bez serwera, bez bazy i bez kroku budowania w przeglądarce. Wystarczy GitHub Pages.

© 2026 CappySoft.pl

---

## Co jest w środku

- **Program (INF.04.4 + INF.04.5):** Start (Visual Studio, Hello World, struktura i składnia) · GUI, XAML, kontrolki, pozycjonowanie, zdarzenia · zmienne, typy, rzutowanie, operatory · if/switch/pętle · metody, przeciążanie, rekurencja · klasy, konstruktory (kopiujący), destruktor, hermetyzacja, właściwości, static · dziedziczenie, polimorfizm, interfejsy, klasy abstrakcyjne · enum, string, struct, kolekcje · pliki i wyjątki · Binding, konwersja danych, style, menu i dialogi · kształty, pędzle, animacje, 3D, strony.
- **Etapy nauki:** 🌱 Odkrywca, 🚀 Praktyk, 🏆 Mistrz – uczeń widzi zadania do wybranego poziomu.
- **Klimaty grywalizacji:** 📐 Architekt, 🏁 Rajdowcy, 🧵 Krawiec (nazwy działów, lekcji i poziomów, strój Kapi, tła edytora, konfetti).
- **Typy zadań:** „Co pokaże okno?” (opcje sprawdzone przez uruchomienie okna), uzupełnianie luk (C# i XAML), znajdowanie błędu (kompilacja, wyjątek, błąd logiczny, XAML), pisanie kodu okna (sprawdzane automatycznie klikaniem, wpisywaniem, wyborem itd.).
- **Przykłady:** każdy z animowaną sceną z Kapi, przyciskiem ▶ Uruchom (działające okno), ✏️ (do placu zabaw) i 🎨 (do projektanta).
- **Plac zabaw + CappyCoder WPF:** własne okna XAML + C#; projektant (`studio/index.html`, CappyCoder WPF) z przybornikiem (kontrolki przeciągasz i przesuwasz myszką jak w Visual Studio), oknem Właściwości, IntelliSense, listą błędów i debugerem. „Zabierz kod do placu zabaw” przenosi projekt z powrotem, a otwarty z zadania – „Wstaw do zadania” wkleja okno prosto do zadania z pisaniem kodu.
- **Czas w aplikacji i wyjścia z okna (cała aplikacja):** na pasku stanu, na stronie startowej i w profilu są liczniki 🕒 czasu aktywnej nauki (liczy się, gdy aplikacja jest na ekranie i aktywna; po 5 min bez myszy i klawiatury staje) oraz 🚪 wyjść z aplikacji. Oba trafiają do pliku postępu (pole `appt`) i do panelu nauczyciela (kolumny 🕒 i 🚪, szczegóły ucznia, CSV: `app_min`, `left_app_total`, `left_app_total_min`).
- **Reset postępu:** przycisk 🗑️ „Wyzeruj postęp” jest w oknie „Mój postęp”, w profilu i w Ustawieniach → Mój postęp.
- **Czas i wyjścia w trakcie zadań:** przy każdym zadaniu tyka licznik ⏱ (liczy się, gdy zadanie jest na ekranie, a aplikacja aktywna; szarzeje, gdy nie liczy) i licznik 👀 wyjść z aplikacji (przełączenie karty, inne okno, zminimalizowanie). Po powrocie uczeń dostaje komunikat. Oba pomiary trafiają do pliku postępu i panelu nauczyciela (kolumny ⏱ i 👀, szczegóły ucznia, CSV).
- **Postęp i nauczyciel:** zakodowany plik postępu (`WPFKAPI1…`), panel nauczyciela z PIN-em, tabelą klasy, ocenami 1–6, efektami kształcenia i eksportem CSV.

## Struktura projektu

```
index.html                  ← strona startowa (GitHub Pages)
css/styles.css              ← wygląd IDE (.ide-vs/.ide-vscode × .light/.dark), klimaty, sceny, okna WPF
js/cs/*.js                  ← KapiSharp: interpreter C# (lekser, parser, runtime, biblioteka, analiza)
js/wpf.js, js/wpf-render.js ← KapiWPF: XAML, kontrolki, binding, style, zdarzenia, animacje, 3D, strony
js/data/course.js           ← WYGENEROWANE przez tools/build.js – nie edytuj ręcznie
js/i18n.js                  ← teksty PL/EN, klimaty (WORDS), odznaki
js/scenes.js                ← kapibara w strojach klimatów + animowane sceny
js/app.js                   ← stan, XP, widoki IDE, zadania, plac zabaw, CappyCoder WPF, plik postępu
js/teacher.js               ← panel nauczyciela
studio/index.html           ← CappyCoder WPF (projektant okien) (gotowy plik z repozytorium CappyCoder-WPF)
content/pl/w00_helpers.js   ← pomocniki dwujęzycznej treści (CHB, EX, WO, WE, WF, XF, WB, XB, WK, Q, słownik DICT/PH)
content/pl/w01…w09_*.js     ← działy napisane od razu po polsku i angielsku
content/pl/w10_trudne.js    ← dodatkowe zadania na poziomie Mistrz (dopisywane funkcją MORE)
content/pl/w11_wiecej.js    ← dodatkowe zadania na poziomach Odkrywca i Praktyk (MORE)
content/pl/part4_wpf.js, part5_13…15 ← działy WPF wspólne z KapiPasta - C# (EN w content/en/part4*.js)
content/pl/z_order.js       ← kolejność działów i ich nazwy/ikony w trzech klimatach
content/en/zz_themes.js     ← angielskie nazwy działów w klimatach
tools/build.js              ← sprawdza CAŁĄ treść (uruchamia każde okno i rozwiązanie) i generuje course.js
```

## Uruchomienie lokalne

```bash
python3 -m http.server 8000      # albo: npx serve
# otwórz http://localhost:8000
```

## Edycja treści

```bash
node tools/build.js           # sprawdza + generuje js/data/course.js
node tools/build.js --check   # tylko sprawdza (CI)
```

Nowe działy piszemy funkcją `CHB({...})` z `w00_helpers.js`. Teksty to pary `['po polsku', 'in English']`. Kod C#/XAML piszemy po polsku – wersję angielską tworzy słownik `DICT` (identyfikatory) i `PH([...])` (zdania w napisach i komentarzach); można też podać parę `[kodPL, kodEN]`. Build uruchamia **obie** wersje i ostrzega, gdy w angielskim kodzie zostały polskie litery.

| funkcja | zadanie |
|---|---|
| `EX(xaml, cs, scena, { act, el, lvl })` | przykład: okno + scena Kapi; `act` – skrypt ui przed odczytem wyniku |
| `WO(l, q, kod, opcje, why, { xaml, act, el })` | „Co pokaże okno?” – build uruchamia okno i porównuje tekst elementu `wynik` z 1. opcją |
| `WE(l, q, kod, ['CS0029', …], why)` | quiz o kod błędu / typ wyjątku (sprawdzany uruchomieniem) |
| `WF(l, q, kod z ___, [[warianty]], why, { expect, ui })` | luki w code-behind |
| `XF(…)`, `XB(…)` | luki i błędy w XAML |
| `WB(l, kod, linia lub fragment, poprawka, why, { noerr, runtime, cause, expect, q })` | znajdź błąd w code-behind |
| `WK(l, q, [xaml, cs], [xaml, cs], ui, hint)` | napisz kod okna; `ui` z `«pl|en»` |
| `Q(l, q, opcje, why)` | zwykły quiz (pierwsza opcja poprawna, kolejność losowana) |
| `MORE('idLekcji', [zadania])` | dopisuje zadania na końcu istniejącej lekcji (np. `w10_trudne.js`) – ID wcześniejszych zadań się nie zmieniają |

Kod w quizach/lukach/błędach pokazujemy jako klasę `MainWindow` bez `using` i `namespace` (helper `MW(ciało, metody, klasy, pola)`); w zadaniach z pisaniem kodu – pełny plik (`CSF`).

### Sceny z kapibarą (`scene: { s: … }`)

`say` · `boxes` (zmienne) · `bits` (typy i zakresy) · `cast` (konwersje) · `cards` (wyrażenie → wynik) · `share` (dzielenie / i %) · `fork` (if/else) · `ladder` (else if, switch) · `loop` (pętla, opcjonalnie `acc`) · `grid` (pętle zagnieżdżone) · `row` (tablice, stringi) · `machine` (metoda) · `scope` (zasięg, ref) · `stack` (rekurencja) · `class` (klasa i obiekty) · `inherit` (dziedziczenie, interfejsy) · `struct` (wartość vs referencja) · `dict` · `queue` · `venn` · `dice` · `file` · `err` (wyjątki) · `search` · `sort` · `compile` (kompilacja) · `wpf` (okno).

Każda scena przyjmuje `cap` (podpis). Pozostałe pola zależą od typu – najlepiej skopiować istniejący przykład. Nowy typ sceny dodajesz jako kolejny `case` w `renderScene()` w `js/scenes.js`.

### Tłumaczenie (EN)

`content/en/*.js` wypełnia `TR.ch[idRozdziału]` i `TR.les[idLekcji]`. Wpisujesz tylko pola, które się zmieniają (`title`, `theory`, `q`, `why`, `code`, `opts`, `start`, `sol`, `tests`, `ui`…). Reszta (`a`, `line`, `l`, `t`…) jest brana z wersji polskiej. Tablice `ex` i `tasks` muszą mieć tę samą długość co w PL (puste `{}` = bez zmian), inaczej `build.js` zgłosi błąd. Wersja angielska jest weryfikowana tak samo jak polska.

## Interpreter KapiSharp – zakres

Obsługuje podzbiór C# 12 potrzebny w kursie: top-level statements i klasyczny `Main`, typy proste (w tym `long`, `decimal`, `char`, `byte`, nullable), `var`, interpolację z formatami (`F2`, `N2`, `X2`, wyrównanie), wszystkie operatory, `if/switch` (także wyrażenia `switch` i wzorce), pętle, tablice (1D, 2D, poszarpane), metody (przeciążanie, `ref/out/params`, parametry domyślne, funkcje lokalne, lambdy), klasy, konstruktory, właściwości, `static`, dziedziczenie, `virtual/override/new`, `abstract`, interfejsy, `enum`, `struct`, wyjątki (własne też), `List/Dictionary/Queue/Stack/HashSet`, LINQ, `StringBuilder`, `File`, `StreamReader/Writer` (pliki wirtualne), `Random`, `DateTime`.

Błędy wyglądają jak w Visual Studio (`CS0103`, `CS0029`, `CS0266`, `CS1002`, `CS0161`…), a wyjątki mają komunikaty .NET. Pętle nieskończone przerywa limit kroków, zbyt głęboka rekurencja kończy się `StackOverflowException`.

To **nie** jest pełny kompilator .NET – programy spoza zakresu kursu mogą zgłosić „nieobsługiwaną konstrukcję”.

## Symulator KapiWPF – zakres

XAML: `Window`, `Page`, `Frame`, panele (`Grid`, `StackPanel`, `WrapPanel`, `DockPanel`, `Canvas`, `Border`, `ScrollViewer`), kontrolki (`Button`, `TextBlock`, `Label`, `TextBox`, `PasswordBox`, `CheckBox`, `RadioButton`, `Slider`, `ProgressBar`, `ComboBox`, `ListBox`, `TabControl`, `Image`, `Menu`, `Expander`…), kształty i pędzle (gradienty), `Binding` (`ElementName`, `DataContext`, `StringFormat`, `Mode`, konwertery `IValueConverter`), style z wyzwalaczami, zasoby, `Storyboard` / `DoubleAnimation` / `ColorAnimation`, transformacje, `Viewport3D` (kamera, światła, siatki, obrót), `DispatcherTimer`, `MessageBox`, `ShowDialog()` / `Show()`, nawigacja stron.

Ograniczenie: gdy w metodzie pojawi się `MessageBox` z Tak/Nie albo `ShowDialog()`, symulator po odpowiedzi wykonuje metodę obsługi ponownie z zapamiętanym wynikiem – dlatego przed takim wywołaniem nie należy zmieniać stanu programu (lekcja to wyjaśnia).

## Interfejs, klimaty, grywalizacja

- **Teksty UI** → `js/i18n.js` (`UI.pl`, `UI.en`). W kodzie używaj `tr('klucz')`.
- **Wygląd IDE** → `css/styles.css`: klasy `.ide-vs/.ide-vscode` × `.light/.dark` definiują zmienne CSS (kolory IDE i kolorowania składni).
- **Klimaty** (`architect`, `rally`, `tailor`) → nazwy poziomów i słowa w `WORDS` (`js/i18n.js`), stroje Kapi w `HATS`/`capy()` (`js/scenes.js`), tła w `css/styles.css`, nazwy działów w `content/pl/z_order.js`.
- **Odznaki** → `BADGES` w `js/i18n.js` (warunek `f` dostaje statystyki ucznia).
- **XP** → `BASE` i `award()` w `js/app.js`. Cel dnia (50 XP) → `addXP()`.

## Postęp ucznia i panel nauczyciela

- Postęp zapisuje się w `localStorage` przeglądarki (klucz `wpfkapi-v1`, panel nauczyciela `wpfkapi-teacher-v1`).
- **Mój postęp** eksportuje zakodowany plik `.txt` (format `WPFKAPI1.<z|p>.<suma>.<dane>`): JSON → deflate → XOR → base64url + suma kontrolna FNV. Plik zawiera też **kod rozwiązań** zadań programistycznych (pole `proof`).
- **Czas i wyjścia z aplikacji:** dla każdego zadania zapisuje się czas rozwiązywania (liczony, gdy zadanie jest na ekranie, a karta widoczna; jeden ciągły odcinek liczy się maks. 10 min) oraz liczba wyjść z aplikacji w trakcie zadania (przełączenie karty, inne okno, zminimalizowanie) i czas poza nią. Uczeń widzi to w profilu i dostaje komunikat po powrocie; nauczyciel widzi kolumny ⏱ i 👀 w tabeli klasy, w szczegółach ucznia (per lekcja) i w CSV. W pliku postępu: `done[id] = [ok, za_1_razem, próby, sekundy, wyjścia, sekundy_poza]`. Uwaga: w opublikowanej stronie Claude kliknięcie poza ramką strony też liczy się jako wyjście.
- **Gwiazdki lekcji i ocena działu** (półgwiazdki = oceny 1–6) liczone z odsetka zrobionych zadań: ½★ = 1 (poniżej 30%), ★ = 2 (od 30%), ★½ = 3 (od 50%), ★★ = 4 (od 75%), ★★½ = 5 (od 90%), ★★★ = 6 (100%). Domyślne progi są w `GRADE_MIN` w `js/app.js`. Ocena działu (z zadań dostępnych na wybranym etapie) jest w eksploratorze, na stronie startowej i w profilu. **Kapibara w birecie** 🎓 = wszystkie zadania za pierwszym razem.
- **Panel nauczyciela – oceny:** tabela klasy pokazuje ocenę każdego działu, szczegóły ucznia – oceny działów i lekcji, CSV – kolumny `chN_%` i `chN_grade`. W sekcji „Progi ocen” nauczyciel może zmienić progi (zapis lokalny; uczniowie widzą skalę domyślną).
- **Panel nauczyciela**: import wielu plików lub kodów, tabela klasy, mapa postępu w rozdziałach, efekty kształcenia, najtrudniejsze zadania, szczegóły ucznia, eksport CSV oraz kolumna 🛡️ **Wiarygodność postępu** (patrz niżej).
- PIN nauczyciela: min. 6 cyfr, zapisany jako PBKDF2-SHA256 (250 000 iteracji, losowa sól); po 5 błędnych próbach rośnie czas oczekiwania (30 s, 60 s, … do 1 h). Stare PIN-y (4 cyfry, stary skrót) działają i są przepisywane na nowy format przy pierwszym logowaniu.
- **Odblokowanie działów przez nauczyciela:** w panelu „🔓 Odblokuj działy” nauczyciel zaznacza działy i dostaje kod (np. `KAPI-28-0N`) oraz link (`…#unlock-kapi-28-0n`). Uczeń wpisuje kod w Ustawieniach (zakładka etapu nauki) albo otwiera link. Nowy kod zastępuje poprzedni, więc kod bez zaznaczonych działów cofa odblokowania. Kod zawiera sumę kontrolną, ale nie jest zabezpieczeniem – działa jak hasło do przekazania klasie.
- ⚠️ Nie zmieniaj `SALT` ani formatu `payload()` w `js/app.js`, bo stare pliki uczniów przestaną się wczytywać.

## Bezpieczeństwo – co chroni, a czego nie

Aplikacja to statyczna strona (GitHub Pages, bez serwera). Wszystko, co sprawdza odpowiedzi, działa na urządzeniu ucznia, więc **zdeterminowany uczeń zawsze może to obejść**. Zabezpieczenia podnoszą koszt oszukiwania i pozwalają nauczycielowi wyłapać fałszerstwa:

| zagrożenie | co jest zrobione | co zostaje |
|---|---|---|
| podgląd odpowiedzi w konsoli / kodzie strony | dane kursu nie są w `window`; pola `a`, `ans`, `line`, `sol`, `fix`, `why`, `expect` są usuwane przy budowaniu. Aplikacja sprawdza odpowiedź przez porównanie skrótu (`ah`, `ansh`, `lh`), a teksty pokazywane po odpowiedzi są zaplombowane (`x`, `js/seal.js`). Kolejność opcji quizu jest wymieszana | klucz do plomby jest w stronie – to zaciemnienie, nie szyfrowanie |
| sfałszowany plik postępu | panel liczy górną granicę XP z zaliczonych zadań, wykrywa nieznane zadania i brak rozwiązań, a „Sprawdź rozwiązania” uruchamia kod ucznia na testach (konsola i WPF) | quizy, luki i „znajdź błąd” nie mają dowodu – da się je oznaczyć jako zaliczone |
| odgadnięcie PIN-u | PBKDF2 + rosnące opóźnienie | PIN chroni tylko widok na tym komputerze; ktoś z dostępem do przeglądarki nauczyciela może odczytać dane |

Pełna ochrona wymaga serwera: odpowiedzi tylko na serwerze (sprawdzanie przez API), postęp zapisywany i podpisywany po stronie serwera (np. HMAC) oraz logowanie nauczyciela z limitem prób. To zmiana architektury (hosting, konta uczniów, RODO) – osobny etap.

## Jeden plik

```bash
node tools/build.js && node tools/bundle.js   # → dist/kapipasta-wpf.html
```

## Licencja

© 2026 CappySoft.pl – wszelkie prawa zastrzeżone (zmień według potrzeb).
