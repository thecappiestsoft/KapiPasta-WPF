// ===== KapiPasta - WPF: dwujęzyczne pomocniki treści (PL + EN w jednym pliku) =====
// Każdy rozdział i lekcję piszemy raz: teksty jako pary [pl, en], a kod C#/XAML tłumaczy na EN słownik DICT
// (identyfikatory i słowa w napisach). tools/build.js uruchamia OBIE wersje, więc błąd w słowniku od razu wychodzi.
// Wszystkie przykłady i zadania to aplikacje okienkowe WPF (XAML + code-behind) – bez aplikacji konsolowych.

const DICT = {
  wynik: 'result', Wynik: 'Result', wynik2: 'result2', pole: 'box', pole2: 'box2', poleA: 'boxA', poleB: 'boxB', przycisk: 'button', Przycisk: 'Button', przycisk2: 'button2',
  lista: 'list', Lista: 'List', napis: 'label', napis2: 'label2', suwak: 'slider', zgoda: 'agree', licznik: 'counter', Licznik: 'Counter', ile: 'count', liczba: 'number', Liczba: 'Number',
  liczby: 'numbers', suma: 'sum', Suma: 'Sum', srednia: 'average', Srednia: 'Average', iloczyn: 'product', roznica: 'diff', reszta: 'rest', tekst: 'text', imie: 'name', Imie: 'Name', wiek: 'age', Wiek: 'Age',
  waga: 'weight', Waga: 'Weight', cena: 'price', Cena: 'Price', ilosc: 'qty', Ilosc: 'Qty', wiersz: 'row', kolumna: 'col', dzielnik: 'divisor', punkty: 'points', Punkty: 'Points', ocena: 'grade', Ocena: 'Grade', poziom: 'level', Poziom: 'Level',
  wybor: 'choice', Wybor: 'Choice', Ile: 'Count', Kopia: 'Copy', inna: 'other', kapibara: 'capybara', Kapibara: 'Capybara', kapibary: 'capybaras', Kapibary: 'Capybaras', stado: 'herd', Stado: 'Herd', zwierze: 'animal', Zwierze: 'Animal', Zwierzeta: 'Animals', zwierzeta: 'animals',
  pies: 'dog', Pies: 'Dog', kot: 'cat', Kot: 'Cat', ryba: 'fish', Ryba: 'Fish', ptak: 'bird', Ptak: 'Bird',
  Glos: 'Sound', glos: 'sound', Jedz: 'Eat', Plyn: 'Swim', Plywaj: 'Swim', Opis: 'Describe', opis: 'desc', Przedstaw: 'Introduce', Dodaj: 'Add', dodaj: 'add', Odejmij: 'Subtract', Pomnoz: 'Multiply', Podziel: 'Divide',
  Policz: 'Count', Oblicz: 'Compute', Kwadrat: 'Square', Szescian: 'Cube', Silnia: 'Factorial', Potega: 'Power', Max3: 'Max3', Wieksza: 'Bigger', Pole: 'Area', Obwod: 'Perimeter', Powitanie: 'Greeting', Powitaj: 'Greet',
  Pokaz: 'Show', pokaz: 'show', Wyczysc: 'Clear', Zapisz: 'Save', Wczytaj: 'Load', Zwieksz: 'Increase', Zmniejsz: 'Decrease', Ustaw: 'Set', Sprawdz: 'Check', Wyslij: 'Send', Zamow: 'Order', Losuj: 'Roll',
  konto: 'account', Konto: 'Account', saldo: 'balance', Saldo: 'Balance', Wplac: 'Deposit', Wyplac: 'Withdraw', kwota: 'amount', stan: 'state', Stan: 'State',
  ksztalt: 'shape', Ksztalt: 'Shape', Kolo: 'Circle', kolo: 'circle', Prostokat: 'Rect', Trojkat: 'Triangle', bok: 'side', Bok: 'Side', promien: 'radius', Promien: 'Radius',
  szerokosc: 'width', wysokosc: 'height', kolor: 'color', Kolor: 'Colour', rozmiar: 'size', Rozmiar: 'Size',
  danie: 'dish', Danie: 'Dish', dania: 'dishes', menu1: 'menu1', zamowienie: 'order', Zamowienie: 'Order', koszyk: 'basket', Koszyk: 'Basket', owoce: 'fruits', owoc: 'fruit',
  pomarancze: 'oranges', jablka: 'apples', mandarynki: 'tangerines',
  dzien: 'day', Dzien: 'Day', dni: 'days', pora: 'time', Pora: 'TimeOfDay', Rano: 'Morning', Poludnie: 'Noon', Wieczor: 'Evening', Noc: 'Night',
  Poniedzialek: 'Monday', Wtorek: 'Tuesday', Sroda: 'Wednesday', Czwartek: 'Thursday', Piatek: 'Friday', Sobota: 'Saturday', Niedziela: 'Sunday',
  Kierunek: 'Direction', kierunek: 'direction', Gora: 'Up', Dol: 'Down', Lewo: 'Left', Prawo: 'Right', Nastroj: 'Mood', nastroj: 'mood', Wesoly: 'Happy', Smutny: 'Sad', Spiacy: 'Sleepy', Glodny: 'Hungry',
  Punkt: 'Pos', punkt: 'point', Ruch: 'Move', Przesun: 'Move', p1: 'p1', p2: 'p2',
  plik: 'file', Plik: 'File2', sciezka: 'path', linie: 'lines', linia: 'line', notatka: 'note', notatki: 'notes', dziennik: 'log',
  blad: 'error', Blad: 'Error', bledy: 'errors', komunikat: 'message', Komunikat: 'Message', wyjatek: 'exception',
  zadanie: 'task', zadania: 'tasks', uczen: 'student', Uczen: 'Student', uczniowie: 'students', klasa: 'grade', oceny: 'grades', Oceny: 'Grades',
  haslo: 'password', login: 'login', kod: 'code', znak: 'ch', znaki: 'chars', slowo: 'word', slowa: 'words', zdanie: 'sentence', litery: 'letters', samogloski: 'vowels', odwrocony: 'reversed',
  i2: 'i2', tabela: 'table', tablica: 'array', tab: 'arr', mapa: 'map', kolejka: 'queue', stos: 'stack', slownik: 'dict', zbior: 'set',
  temp: 'temp', temperatura: 'temperature', Temperatura: 'Temperature', stopnie: 'degrees', predkosc: 'speed', Predkosc: 'Speed', czas: 'elapsed', dystans: 'distance',
  Bohater: 'Hero', bohater: 'hero', Pirat: 'Pirate', pirat: 'pirate', Kucharz: 'Cook', kucharz: 'cook', Statek: 'Ship', statek: 'ship', skarb: 'treasure', Skarb: 'Treasure', zloto: 'gold', Zloto: 'Gold',
  moc: 'power', Moc: 'Power2', energia: 'energy', Energia: 'Energy', zycie: 'life', Zycie: 'Life', sila: 'strength', Sila: 'Strength',
  rzut: 'roll', kostka: 'die', los: 'rnd', gracz: 'player', Gracz: 'Player', wrog: 'enemy', runda: 'round',
  ok1: 'ok1', tak: 'yes', nie: 'no', Tak: 'Yes', Nie: 'No', start: 'start', koniec: 'end', krok: 'step', parzyste: 'even', nieparzyste: 'odd', parzysta: 'even', nieparzysta: 'odd',
  Ahoj: 'Ahoy', Witaj: 'Hello', witaj: 'hello', Czesc: 'Hi', Hej: 'Hey', Brawo: 'Bravo', Smacznego: 'Enjoy', Dobranoc: 'Goodnight', Pa: 'Bye',
  lat: 'yrs', kg: 'kg', zl: 'PLN', szt: 'pcs', razem: 'total', Razem: 'Total', duzo: 'many', malo: 'few', srednio: 'medium', zimno: 'cold', cieplo: 'warm', goraco: 'hot',
  dorosly: 'adult', dziecko: 'child', mala: 'small', duza: 'large', Mala: 'Small', Duza: 'Large', zdany: 'passed', niezdany: 'failed',
  pływa: 'swims', plywa: 'swims', je: 'eats', spi: 'sleeps', biega: 'runs', szczeka: 'barks', miauczy: 'meows', kwik: 'squeak', hau: 'woof', miau: 'meow', plum: 'splash',
  dodano: 'added', usunieto: 'removed', brak: 'none', pusto: 'empty', gotowe: 'done', zapisano: 'saved', wczytano: 'loaded',
};
// frazy (komentarze i zdania w kodzie) – zamieniane przed słowami
const PHRASES = [
  ['Głodny?', 'Hungry?'], ['// rzutowanie: dzielenie z ułamkiem', '// cast: division with a fraction'],
  ['Witaj, świecie!', 'Hello, world!'], ['Moja pierwsza aplikacja WPF', 'My first WPF app'],
  ['// Twój kod', '// Your code'], ['// tu wpisz kod', '// write your code here'], ['// uzupełnij', '// fill in'], ['// konstruktor', '// constructor'], ['// pola', '// fields'], ['// właściwości', '// properties'],
  ['// metody', '// methods'], ['// obsługa zdarzenia', '// event handler'], ['// wywołanie', '// call'], ['// kopia', '// a copy'], ['// klasa bazowa', '// base class'], ['// klasa pochodna', '// derived class'],
  ['Kliknij mnie', 'Click me'], ['Policz!', 'Count!'], ['Oblicz', 'Compute'], ['Zapisz', 'Save'], ['Wczytaj', 'Load'], ['Losuj', 'Roll'], ['Dodaj', 'Add'], ['Wyczyść', 'Clear'], ['Sprawdź', 'Check'],
  ['Zamów', 'Order'], ['Wyślij', 'Send'], ['Ułóż', 'Sort'], ['Następny', 'Next'], ['Poprzedni', 'Previous'], ['Start', 'Start'],
  ['Nie liczba!', 'Not a number!'], ['Podaj liczbę', 'Enter a number'], ['Złe dane', 'Bad data'], ['Brak pliku', 'No file'], ['Za mało', 'Too few'],
  ['Kapi pływa', 'Kapi swims'], ['Kapi je', 'Kapi eats'], ['Kapi śpi', 'Kapi sleeps'], ['Kapi gotuje', 'Kapi cooks'], ['Kapi', 'Kapi'],
  ['Wpisz imię', 'Enter a name'], ['Imię:', 'Name:'], ['Wiek:', 'Age:'], ['Cena:', 'Price:'], ['Suma:', 'Sum:'], ['Wynik:', 'Result:'], ['Ilość:', 'Qty:'], ['Saldo:', 'Balance:'], ['Punkty:', 'Points:'],
  ['Pierwsze okno', 'First window'], ['Okno Kapi', "Kapi's window"], ['Kalkulator Kapi', "Kapi's calculator"], ['Kuchnia Kapi', "Kapi's kitchen"],
];
const _hop = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
let _phs = null;
// dopisz frazy (zdania w napisach i komentarzach kodu) dla wersji EN: PH([['pl', 'en'], …])
function PH(list) { PHRASES.push(...list); _phs = null; }
const _w1 = w => (_hop(DICT, w) ? DICT[w] : w);
function TRC(s) {
  if (typeof s !== 'string') return s;
  if (!_phs) _phs = PHRASES.slice().sort((x, y) => y[0].length - x[0].length);
  for (const [a, b] of _phs) s = s.split(a).join(b);
  return s.replace(/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż_][A-Za-z0-9ĄĆĘŁŃÓŚŹŻąćęłńóśźż_]*/g, w => (_hop(DICT, w) ? DICT[w] : w.includes('_') ? w.split('_').map(_w1).join('_') : w));
}
const TRF = f => { if (!f) return f; const o = {}; for (const k in f) o[k] = TRC(f[k]); return o; };
const bi = v => (Array.isArray(v) ? v : [v, v]);
// kod: tekst (EN tłumaczy słownik) albo para [pl, en] napisana ręcznie
const cp = v => (Array.isArray(v) ? v : [v, TRC(v)]);
const deepTRC = v => (typeof v === 'string' ? TRC(v) : Array.isArray(v) ? v.map(deepTRC) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepTRC(x)])) : v);
// «pl|en» w skryptach ui → dwie wersje
const PE = s => [s.replace(/«([^|»]*)\|([^»]*)»/g, '$1'), s.replace(/«([^|»]*)\|([^»]*)»/g, '$2')];

/* ===== okna i kod ===== */
// pełne okno XAML
const WIN = (body, title = 'Kapi', h = 240, w = 380) => `<Window x:Class="KapiPasta.MainWindow"
        ${XH}
        Title="${title}" Height="${h}" Width="${w}">
${body}
</Window>`;
// standardowe okno do zadań z C#: jeden TextBlock „wynik”
const XOUT = WIN(`    <StackPanel Margin="12">
        <TextBlock x:Name="wynik" FontSize="20"/>
    </StackPanel>`);
// okno z polem, przyciskiem i wynikiem
const XIO = WIN(`    <StackPanel Margin="12">
        <TextBox x:Name="pole"/>
        <Button x:Name="przycisk" Content="Oblicz" Click="Przycisk_Click" Margin="0,6"/>
        <TextBlock x:Name="wynik" FontSize="20"/>
    </StackPanel>`);
const ind = (s, n) => s.split('\n').map(l => (l.trim() ? ' '.repeat(n) + l : l)).join('\n');
// kod okna (code-behind) w wersji „do czytania”: bez using i namespace – symulator tego nie wymaga, a kod jest krótszy
// body → konstruktor po InitializeComponent(); members → inne metody i pola klasy MainWindow; extra → inne klasy pod spodem
const MW = (body, m = '', x = '', f = '') => {
  let s = 'public partial class MainWindow : Window\n{\n';
  if (f) s += ind(f, 4) + '\n\n';
  s += `    public MainWindow()\n    {\n        InitializeComponent();\n${body ? ind(body, 8) + '\n' : ''}    }\n`;
  if (m) s += '\n' + ind(m, 4) + '\n';
  s += '}';
  if (x) s += '\n\n' + x;
  return s;
};
// pełny plik MainWindow.xaml.cs do zadań z pisaniem kodu
const CSF = (body, m = '', x = '', f = '') => `using System;
using System.Collections.Generic;
using System.Windows;
using System.Windows.Controls;

namespace KapiPasta
{
${ind(MW(body, m, x, f), 4)}
}`;

/* ===== rozdziały i lekcje ===== */
function CHB(o) {
  // nazwy i ikony w klimatach ustawia z_order.js (THEME_NAMES); tu tylko nazwa neutralna
  const nm = { neutral: o.name.neutral }, nmEn = { neutral: o.name.neutral };
  const pl = { id: o.id, icon: o.icon, name: nm, topic: bi(o.topic)[0], outcomes: bi(o.outcomes)[0], per: o.per || 'auto', lessons: [] };
  TR.ch[o.id] = { name: nmEn, topic: bi(o.topic)[1], outcomes: bi(o.outcomes)[1] };
  for (const L of o.lessons) {
    const lp = { id: L.id, title: bi(L.title)[0], theory: bi(L.theory)[0], ex: [], tasks: [] };
    const le = { title: bi(L.title)[1], theory: bi(L.theory)[1], ex: [], tasks: [] };
    if (L.more) { lp.more = bi(L.more)[0]; le.more = bi(L.more)[1]; }
    for (const e of L.ex) { lp.ex.push(e[0]); le.ex.push(e[1]); }
    for (const t of L.tasks) { lp.tasks.push(t[0]); le.tasks.push(t[1]); }
    pl.lessons.push(lp); TR.les[L.id] = le;
  }
  CH.push(pl);
}
// przykład: okno (xaml, cs) + scena z kapibarą; o.act – skrypt ui uruchamiany przed odczytem wyniku (dla sceny), o.el – element z wynikiem
function EX(xaml, cs, scene, o = {}) {
  const [cap, capEn] = bi(scene.cap || '');
  const sc = Object.assign({}, scene, { cap }); const scEn = Object.assign(deepTRC(Object.assign({}, scene, { cap: '' })), { cap: capEn });
  if (o.sceneEn) Object.assign(scEn, o.sceneEn);
  const pl = { wpf: { 'MainWindow.xaml': cp(xaml)[0], 'MainWindow.xaml.cs': cp(cs)[0] }, scene: sc };
  const en = { wpf: { 'MainWindow.xaml': cp(xaml)[1], 'MainWindow.xaml.cs': cp(cs)[1] }, scene: scEn };
  if (o.act) { pl.act = o.act; en.act = TRC(o.act); } if (o.el) { pl.el = o.el; en.el = TRC(o.el); } if (o.lvl) pl.lvl = o.lvl;
  return [pl, en];
}
const opt2 = opts => { const pl = [], en = []; for (const x of opts) { if (Array.isArray(x)) { pl.push(x[0]); en.push(x[1]); } else { pl.push(x); en.push(TRC(x)); } } return [pl, en]; };
const lineOf = (code, l) => (typeof l === 'number' ? l : code.split('\n').findIndex(x => x.includes(l)));
const common = (pl, en, o) => { for (const k of ['act', 'el', 'expect']) if (o[k] !== undefined) { pl[k] = o[k]; en[k] = TRC(o[k]); } if (o.answers) pl.answers = o.answers; if (o.pl) Object.assign(pl, o.pl); if (o.en) Object.assign(en, o.en); return [pl, en]; };

/* ===== zadania (każda funkcja zwraca parę [pl, en]) ===== */
// quiz ogólny – PIERWSZA opcja jest poprawna (aplikacja i tak miesza kolejność)
function Q(l, q, opts, why, o = {}) {
  const [op, oe] = opt2(opts.map(x => (Array.isArray(x) ? x : [x, o.trOpts ? TRC(x) : x])));
  const pl = { t: 'quiz', l, q: bi(q)[0], opts: op, a: 0, why: bi(why)[0] }, en = { q: bi(q)[1], opts: oe, why: bi(why)[1] };
  if (o.code) { [pl.code, en.code] = cp(o.code); pl.lang = o.lang || 'wcs'; } if (o.xaml) { [pl.xaml, en.xaml] = cp(o.xaml); }
  return common(pl, en, o);
}
// „Co pokaże okno?” – kod jest uruchamiany przez build, wynik = tekst elementu wynik (po skrypcie act)
function WO(l, q, code, opts, why, o = {}) {
  const xaml = o.xaml || XOUT; const [op, oe] = opt2(opts);
  const pl = { t: 'quiz', l, wout: true, lang: 'wcs', q: bi(q)[0], code: cp(code)[0], xaml: cp(xaml)[0], opts: op, a: 0, why: bi(why)[0] };
  const en = { q: bi(q)[1], code: cp(code)[1], xaml: cp(xaml)[1], opts: oe, why: bi(why)[1] };
  return common(pl, en, o);
}
// quiz o kod błędu (CS0029, FormatException…) – kod uruchamiany przez build
function WE(l, q, code, opts, why, o = {}) {
  const xaml = o.xaml || XOUT;
  const pl = { t: 'quiz', l, err: true, lang: 'wcs', q: bi(q)[0], code: cp(code)[0], xaml: cp(xaml)[0], opts, a: 0, why: bi(why)[0] };
  const en = { q: bi(q)[1], code: cp(code)[1], xaml: cp(xaml)[1], why: bi(why)[1] };
  return common(pl, en, o);
}
// luki w code-behind (___), ans: [[warianty luki 1], …]; o.expect – co ma pokazać wynik; o.ui – dodatkowe sprawdzenie
function WF(l, q, code, ans, why, o = {}) {
  const xaml = o.xaml || XOUT;
  const pl = { t: 'fill', l, lang: 'wcs', q: bi(q)[0], code: cp(code)[0], xaml: cp(xaml)[0], ans, why: bi(why)[0] };
  const en = { q: bi(q)[1], code: cp(code)[1], xaml: cp(xaml)[1], ans: o.ansEn || ans.map(v => v.map(TRC)), why: bi(why)[1] };
  if (o.ui) { const [u1, u2] = PE(o.ui); pl.ui = u1; en.ui = TRC(u2); }
  return common(pl, en, o);
}
// luki w XAML
function XF(l, q, code, ans, why, o = {}) {
  const pl = { t: 'fill', l, lang: 'xaml', q: bi(q)[0], code: cp(code)[0], ans, why: bi(why)[0] };
  const en = { q: bi(q)[1], code: cp(code)[1], ans: o.ansEn || ans.map(v => v.map(TRC)), why: bi(why)[1] };
  if (o.cs) { pl.cs = o.cs; en.cs = TRC(o.cs); }
  return common(pl, en, o);
}
const BUGQ = {
  compile: ['Kompilator C# zgłasza błąd. Kliknij linię, którą trzeba poprawić.', 'The C# compiler reports an error. Click the line that needs fixing.'],
  runtime: ['Okno się uruchamia, ale program zatrzymuje się z wyjątkiem. Kliknij linię z przyczyną.', 'The window starts, but the program stops with an exception. Click the line that causes it.'],
  xaml: ['Projektant XAML zgłasza błąd. Kliknij linię z błędem.', 'The XAML designer reports an error. Click the line with the bug.'],
};
// znajdź błąd w code-behind; line – numer (od 0) albo fragment tekstu linii; o.noerr – błąd logiczny (wtedy q mówi, co powinno być)
function WB(l, codeP, line, fix, why, o = {}) {
  const xaml = o.xaml || XOUT; const [code, codeEn] = cp(codeP); const ln = lineOf(code, line);
  const q = o.q || (o.noerr ? null : o.runtime ? BUGQ.runtime : BUGQ.compile);
  const pl = { t: 'bug', l, lang: 'wcs', q: bi(q)[0], code, xaml: cp(xaml)[0], line: ln, fix, why: bi(why)[0] };
  const en = { q: bi(q)[1], code: codeEn, xaml: cp(xaml)[1], fix: TRC(o.fixEn || fix), why: bi(why)[1] };
  if (o.noerr) pl.noerr = true; if (o.cause) pl.cause = true; if (o.fixcheck === false) pl.fixcheck = false;
  return common(pl, en, o);
}
// znajdź błąd w XAML
function XB(l, codeP, line, fix, why, o = {}) {
  const [code, codeEn] = cp(codeP); const ln = lineOf(code, line);
  const pl = { t: 'bug', l, lang: 'xaml', q: bi(o.q || BUGQ.xaml)[0], code, line: ln, fix, why: bi(why)[0] };
  const en = { q: bi(o.q || BUGQ.xaml)[1], code: codeEn, fix: TRC(o.fixEn || fix), why: bi(why)[1] };
  if (o.cause) pl.cause = true; if (o.fixcheck === false) pl.fixcheck = false; if (o.cs) { pl.cs = o.cs; en.cs = TRC(o.cs); }
  return common(pl, en, o);
}
// WK – napisz kod: start i sol = [xaml, cs] (pełne pliki); ui – skrypt sprawdzający z «pl|en»
function WK(l, q, start, sol, ui, hint, o = {}) {
  const [u1, u2] = PE(ui); const F = (f, k) => ({ 'MainWindow.xaml': cp(f[0])[k], 'MainWindow.xaml.cs': cp(f[1])[k] });
  const pl = { t: 'code', l, wpf: true, q: bi(q)[0], start: F(start, 0), sol: F(sol, 0), ui: u1, hint: bi(hint)[0] };
  const en = { q: bi(q)[1], start: F(start, 1), sol: F(sol, 1), ui: TRC(u2), hint: bi(hint)[1] };
  if (o.answers) pl.answers = o.answers; if (o.pl) Object.assign(pl, o.pl); if (o.en) Object.assign(en, o.en);
  return [pl, en];
}

// MORE('idLekcji', [zadania]) – dopisuje zadania NA KOŃCU istniejącej lekcji (PL + EN). Nie zmienia ID wcześniejszych zadań.
function MORE(id, tasks) {
  const L = CH.flatMap(c => c.lessons).find(l => l.id === id); if (!L) throw new Error('MORE(): unknown lesson ' + id);
  for (const [p, e] of tasks) { L.tasks.push(p); TR.les[id].tasks.push(e); }
}
