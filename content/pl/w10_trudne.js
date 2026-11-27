// Trudniejsze zadania (poziom 3 – Mistrz) dopisane na końcu lekcji działów 1 i 3–9.
// MORE() dopisuje na końcu lekcji, więc ID wcześniejszych zadań (i postęp uczniów) się nie zmieniają.

Object.assign(DICT, { Moje: 'Mine', Wszystkie: 'All', Klik: 'Click', SumaCyfr: 'DigitSum', Odwroc: 'Reverse', Dziel: 'DivMod', log: 'log', Energia: 'Energy', Start: 'Start', Fizz: 'Fizz', Buzz: 'Buzz' });
PH([['// uzupełnij', '// complete it'], ['"zwierzę"', '"an animal"'], ['dane.csv', 'data.csv']]);

/* ===== Dział 1: Start ===== */
MORE('hello', [
  WO(3, ['Przycisk <code>przycisk</code> (napis „Kliknij mnie”) kliknięto <b>dwa razy</b>. Co pokaże <code>wynik</code> (na starcie: „Kapi”)?', 'The <code>button</code> (caption "Click me") was clicked <b>twice</b>. What does <code>result</code> show (at start: "Kapi")?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    Button b = (Button)sender;
    wynik.Text = b.Content + "|" + wynik.Text;
    b.Content = "Kapi";
}`), ['Kapi|Kliknij mnie|Kapi', 'Kliknij mnie|Kapi', 'Kapi|Kapi', 'Kapi|Kliknij mnie'], ['sender to kliknięty przycisk. 1. klik: "Kliknij mnie|Kapi", napis przycisku zmienia się na "Kapi". 2. klik dokleja "Kapi|" z przodu.', 'sender is the clicked button. Click 1: "Click me|Kapi", the button caption becomes "Kapi". Click 2 adds "Kapi|" in front.'], { xaml: XBTN, act: "ui.click('przycisk'); ui.click('przycisk')" }),
  WE(3, ['W XAML przycisk ma <code>Click="Przycisk_Click"</code>, a kod okna wygląda tak. Jaki błąd zgłosi Visual Studio?', 'In XAML the button has <code>Click="Button_Click"</code>, and the window code looks like this. Which error will Visual Studio report?'], MW(''), ['CS1061', 'CS0103', 'CS0161', 'CS1002'], ['XAML odwołuje się do metody, której nie ma w klasie MainWindow (CS1061). Dwuklik na przycisku w projektancie utworzyłby ją automatycznie.', 'XAML refers to a method that MainWindow does not have (CS1061). Double-clicking the button in the designer would create it automatically.'], { xaml: XBTN }),
  Q(3, ['W którym folderze projektu Visual Studio zapisuje gotowy plik <code>KapiPasta.exe</code> po kompilacji w trybie Debug?', 'In which project folder does Visual Studio put the finished <code>KapiPasta.exe</code> after a Debug build?'], ['bin\\Debug\\net8.0-windows', 'obj', 'Properties', '.vs'], ['bin\\Debug\\… to wynik kompilacji (exe, dll). obj to pliki pośrednie, .vs – ustawienia IDE.', 'bin\\Debug\\… holds the build output (exe, dll). obj has intermediate files, .vs – IDE settings.']),
]);
MORE('struktura', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = "A" /* + "B" */ + "C"; // + "D"`), ['AC', 'ABCD', 'A', 'ACD'], ['/* … */ wycina środek linii, // – wszystko do końca linii. Zostaje "A" + "C".', '/* … */ cuts out the middle of the line, // – everything to the end. "A" + "C" remains.']),
  WE(3, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`wynik.Text = "Kapi;`), ['CS1010', 'CS1002', 'CS1513', 'CS0103'], ['Napis nie ma zamykającego cudzysłowu – „Newline in constant” (CS1010). Średnik trafił do środka napisu.', 'The string has no closing quote – "Newline in constant" (CS1010). The semicolon ended up inside the string.']),
  Q(3, ['Która nazwa zmiennej jest <b>poprawna</b> w C#?', 'Which variable name is <b>valid</b> in C#?'], [['@class', '@class'], ['class', 'class'], ['licznik-2', 'counter-2'], ['2licznik', '2counter']], ['Znak @ pozwala użyć słowa kluczowego jako nazwy (@class). Minus i cyfra na początku są niedozwolone.', 'The @ sign lets you use a keyword as a name (@class). A minus sign or a leading digit is not allowed.']),
]);

/* ===== Dział 3: Dane ===== */
MORE('zmienne', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int x = int.MaxValue;
x++;
wynik.Text = x.ToString();`), ['-2147483648', '2147483648', 'OverflowException', '0'], ['Domyślnie C# nie sprawdza przepełnienia (unchecked): po największym int „przekręca się” na najmniejszy. W bloku checked { } byłby OverflowException.', 'By default C# does not check overflow (unchecked): after the largest int it wraps to the smallest. Inside checked { } it would throw OverflowException.']),
]);
MORE('konwersje', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int a = Convert.ToInt32(2.5);
int b = Convert.ToInt32(3.5);
int c = (int)2.9;
double d = Math.Round(2.5);
wynik.Text = $"{a} {b} {c} {d}";`), ['2 4 2 2', '3 4 2 3', '3 4 3 3', '2 4 3 2'], ['Convert i Math.Round zaokrąglają „do parzystej” (2.5 → 2, 3.5 → 4), a rzutowanie (int) obcina (2.9 → 2).', 'Convert and Math.Round round "to even" (2.5 → 2, 3.5 → 4), while the (int) cast cuts off (2.9 → 2).']),
]);
MORE('operatory', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = (5 / 2 * 2.0) + " " + (5 / 2.0 * 2) + " " + (1 + 2 + "3" + 4 + 5);`), ['4 5 3345', '5 5 3345', '4 5 12345', '4 5 339'], ['5 / 2 = 2 (int), potem · 2.0 = 4. 5 / 2.0 = 2.5 · 2 = 5. Działania od lewej: 1 + 2 = 3, potem doklejanie tekstu "3", "4", "5".', '5 / 2 = 2 (int), then · 2.0 = 4. 5 / 2.0 = 2.5 · 2 = 5. Left to right: 1 + 2 = 3, then text "3", "4", "5" is appended.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int a = 0;
bool b = a != 0 && 10 / a > 1;
bool c = a == 0 || 10 / a > 1;
wynik.Text = b + " " + c;`), ['False True', 'DivideByZeroException', 'True True', 'False False'], ['&& i || liczą „na skróty”: gdy wynik jest znany po lewej stronie, prawa (z dzieleniem przez 0) w ogóle się nie wykonuje.', '&& and || short-circuit: when the left side decides the result, the right side (with the division by 0) never runs.']),
]);

/* ===== Dział 4: Sterowanie ===== */
MORE('warunki', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = null;
wynik.Text = (s ?? "brak") + " " + (s?.Length ?? -1);`), ['brak -1', 'null 0', 'NullReferenceException', 'brak 0'], ['?? podstawia wartość, gdy po lewej jest null. s?.Length daje null (zamiast wyjątku), więc ?? podstawia -1.', '?? supplies a value when the left side is null. s?.Length gives null (instead of an exception), so ?? supplies -1.']),
  WO(3, ['Co pokaże <code>wynik</code>? Uwaga na wcięcia!', 'What does <code>result</code> show? Mind the indentation!'], MW(c`int x = 5;
string s = "?";
if (x > 3)
    if (x > 10)
        s = "A";
else
    s = "B";
wynik.Text = s;`), ['B', '?', 'A', 'AB'], ['else zawsze należy do NAJBLIŻSZEGO if (x > 10), choć wcięcie sugeruje coś innego. x > 3 i nie x > 10 → "B". Klamry { } rozwiązują problem.', 'else always belongs to the NEAREST if (x > 10), even though the indentation suggests otherwise. x > 3 and not x > 10 → "B". Braces { } fix it.']),
  WB(3, MW(c`int p = 95;
string ocena = "niezdany";
if (p >= 30) ocena = "zdany";
else if (p >= 90) ocena = "celujący";
wynik.Text = ocena;`), 'else if (p >= 90)', 'if (p >= 90) ocena = "celujący";', ['95 spełnia już pierwszy warunek (>= 30), więc else if nigdy nie sprawdza >= 90. Warunki trzeba ułożyć od najwyższego progu albo zrobić z drugiego osobny if.', '95 already meets the first condition (>= 30), so the else if never checks >= 90. Order the conditions from the highest threshold or make the second one a separate if.'], { noerr: true, expect: 'celujący', q: ['Dla 95 punktów okno powinno pokazać <code>celujący</code>. Kliknij linię z błędem.', 'For 95 points the window should show <code>excellent</code>. Click the line with the bug.'] }),
]);
MORE('wybor', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
foreach (int x in new[] { 12, 15, 4 })
{
    switch (x)
    {
        case > 10 when x % 2 == 0: s += "A"; break;
        case > 10: s += "B"; break;
        default: s += "C"; break;
    }
}
wynik.Text = s;`), ['ABC', 'AAC', 'BBC', 'ACC'], ['Wzorce relacyjne (> 10) z warunkiem when: 12 → A (parzysta), 15 → B, 4 → default C.', 'Relational patterns (> 10) with a when guard: 12 → A (even), 15 → B, 4 → default C.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string k = "KAPI";
wynik.Text = k switch
{
    "kapi" => "1",
    "Kapi" => "2",
    _ => "3"
};`), ['3', '1', '2', '12'], ['Porównywanie napisów rozróżnia wielkość liter – "KAPI" nie pasuje ani do "kapi", ani do "Kapi". Pomógłby k.ToLower().', 'String comparison is case-sensitive – "KAPI" matches neither "kapi" nor "Kapi". k.ToLower() would help.']),
]);
MORE('petle', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int ile = 0;
for (int i = 0; i < 4; i++)
    for (int j = i; j < 4; j++)
        ile++;
wynik.Text = ile.ToString();`), ['10', '16', '6', '4'], ['Pętla wewnętrzna zaczyna od i: 4 + 3 + 2 + 1 = 10 obrotów.', 'The inner loop starts at i: 4 + 3 + 2 + 1 = 10 iterations.']),
  WB(3, MW(c`int suma = 0;
for (int i = 1; i < 10; i++)
    suma += i;
wynik.Text = suma.ToString();`), 'for (int i = 1; i < 10; i++)', 'for (int i = 1; i <= 10; i++)', ['Warunek i < 10 kończy pętlę przed dziesiątką – błąd „o jeden” (off-by-one). Suma 1..10 to 55.', 'The condition i < 10 stops before ten – an off-by-one error. The sum 1..10 is 55.'], { noerr: true, expect: '55', q: ['Okno ma pokazać sumę liczb od 1 do 10, czyli <code>55</code>. Kliknij linię z błędem.', 'The window should show the sum of the numbers 1 to 10, i.e. <code>55</code>. Click the line with the bug.'] }),
  WK(3, ['FizzBuzz w oknie: po kliknięciu <code>przycisk</code> wyczyść <code>lista</code> i dodaj pozycje dla liczb od 1 do n (n z <code>pole</code>): podzielne przez 15 → <code>FizzBuzz</code>, przez 3 → <code>Fizz</code>, przez 5 → <code>Buzz</code>, pozostałe – sama liczba. W <code>wynik</code> pokaż, ile razy pojawiło się <code>Fizz</code> (samo, bez FizzBuzz).', 'FizzBuzz in a window: after clicking <code>button</code> clear <code>list</code> and add items for the numbers 1 to n (n from <code>box</code>): divisible by 15 → <code>FizzBuzz</code>, by 3 → <code>Fizz</code>, by 5 → <code>Buzz</code>, others – the number itself. Show in <code>result</code> how many times <code>Fizz</code> (alone, not FizzBuzz) appeared.'],
    [XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
    [XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int n = int.Parse(pole.Text), fizz = 0;
    lista.Items.Clear();
    for (int i = 1; i <= n; i++)
    {
        if (i % 15 == 0) lista.Items.Add("FizzBuzz");
        else if (i % 3 == 0) { lista.Items.Add("Fizz"); fizz++; }
        else if (i % 5 == 0) lista.Items.Add("Buzz");
        else lista.Items.Add(i);
    }
    wynik.Text = fizz.ToString();
}`)],
    "const fb = n => { const r = []; for (let i = 1; i <= n; i++) r.push(i % 15 === 0 ? 'FizzBuzz' : i % 3 === 0 ? 'Fizz' : i % 5 === 0 ? 'Buzz' : String(i)); return r; }; const T = n => { ui.type('pole', String(n)); ui.click('przycisk'); const it = ui.el('lista').items.map(x => app.it.str(x)); const exp = fb(n); if (it.join(',') !== exp.join(',')) throw new Error('«Dla n =|For n =» ' + n + ' «lista powinna być|the list should be» ' + exp.join(', ') + ' «a jest|but is» ' + it.join(', ')); const f = exp.filter(x => x === 'Fizz').length; if (ui.text('wynik') !== String(f)) throw new Error('«wynik powinien pokazać|result should show» ' + f); }; try { T(15); T(5); T(1); T(30); } catch (e) { return e.message; } return '';",
    ['Najpierw sprawdź podzielność przez 15, potem przez 3 i 5 (kolejność ma znaczenie!). Licznik Fizz zwiększaj tylko w gałęzi Fizz.', 'Check divisibility by 15 first, then by 3 and 5 (the order matters!). Increase the Fizz counter only in the Fizz branch.']),
]);

/* ===== Dział 5: Metody ===== */
MORE('metody1', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Suma() + "|" + Suma(1, 2, 3);`, c`int Suma(params int[] t)
{
    int s = 0;
    foreach (int x in t) s += x;
    return s;
}`), ['0|6', '|6', '6|6', 'CS7036|6'], ['params pozwala podać dowolną liczbę argumentów – także zero (wtedy t jest pustą tablicą).', 'params accepts any number of arguments – zero too (then t is an empty array).']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int q = Dziel(17, 5, out int r);
wynik.Text = q + " " + r;`, c`int Dziel(int a, int b, out int reszta)
{
    reszta = a % b;
    return a / b;
}`), ['3 2', '2 3', '3.4 2', '3 0'], ['Metoda zwraca iloraz (return), a resztę oddaje przez parametr out – tak działa też int.TryParse.', 'The method returns the quotient (return) and hands back the remainder through the out parameter – int.TryParse works the same way.']),
]);
MORE('przeciazanie', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Opis('A');`, c`string Opis(int x) => "int";
string Opis(double x) => "double";
string Opis(string x) => "string";`), ['int', 'string', 'double', 'CS0121'], ['char nie zamienia się na string, ale niejawnie zamienia się na int i double. Kompilator wybiera „najbliższą” konwersję – int.', 'A char does not convert to string, but converts implicitly to int and double. The compiler picks the "closest" conversion – int.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = F(1) + F(1, 2);`, c`string F(int x) => "A";
string F(int x, int y = 0) => "B";`), ['AB', 'BB', 'AA', 'CS0121'], ['Przy F(1) pasują obie wersje, ale C# woli tę, która nie wymaga parametru domyślnego. F(1, 2) pasuje tylko do drugiej.', 'For F(1) both versions fit, but C# prefers the one that needs no default parameter. F(1, 2) fits only the second one.']),
]);
MORE('rekurencja', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Odwroc("Kapi");`, c`string Odwroc(string s)
{
    if (s.Length <= 1) return s;
    return Odwroc(s.Substring(1)) + s[0];
}`), ['ipaK', 'Kapi', 'iapK', 'K'], ['Każde wywołanie odkłada pierwszą literę na koniec wyniku odwróconej reszty: Odwroc("api") + "K" = "ipa" + "K".', 'Each call puts the first letter after the reversed rest: Reverse("api") + "K" = "ipa" + "K".']),
  WK(3, ['Napisz <b>rekurencyjną</b> metodę <code>int SumaCyfr(int n)</code> (dla n ≥ 0), np. SumaCyfr(1234) = 10. Wskazówka: ostatnia cyfra to <code>n % 10</code>, reszta liczby to <code>n / 10</code>. Po kliknięciu <code>przycisk</code> pokaż w <code>wynik</code> sumę cyfr liczby z <code>pole</code>.', 'Write a <b>recursive</b> method <code>int DigitSum(int n)</code> (for n ≥ 0), e.g. DigitSum(1234) = 10. Hint: the last digit is <code>n % 10</code>, the rest of the number is <code>n / 10</code>. After clicking <code>button</code> show the digit sum of the number from <code>box</code> in <code>result</code>.'],
    [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
    [XIO, CSF('', c`int SumaCyfr(int n)
{
    if (n < 10) return n;
    return n % 10 + SumaCyfr(n / 10);
}

private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    wynik.Text = SumaCyfr(int.Parse(pole.Text)).ToString();
}`)],
    "const src = app.files['MainWindow.xaml.cs']; const m = /int\\s+SumaCyfr\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)\\n\\s{0,8}\\}/.exec(src); if (!m) return '«Brakuje metody int SumaCyfr(int n)|The method int DigitSum(int n) is missing»'; if (!/SumaCyfr\\s*\\(/.test(m[1])) return '«SumaCyfr ma wywoływać samą siebie|DigitSum must call itself»'; if (/\\b(for|while|foreach)\\b/.test(m[1])) return '«Bez pętli – użyj rekurencji|No loops – use recursion»'; const T = (v, o) => { ui.type('pole', v); ui.click('przycisk'); if (ui.text('wynik') !== o) throw new Error('«Dla|For» ' + v + ' «oczekiwano|expected» ' + o + ', «jest|got» ' + ui.text('wynik')); }; try { T('1234', '10'); T('0', '0'); T('7', '7'); T('99999', '45'); T('1000', '1'); } catch (e) { return e.message; } return '';",
    ['<code>if (n &lt; 10) return n; return n % 10 + SumaCyfr(n / 10);</code>', '<code>if (n &lt; 10) return n; return n % 10 + DigitSum(n / 10);</code>']),
]);

/* ===== Dział 6: Klasy ===== */
MORE('klasy1', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var a = new Kapibara();
var b = new Kapibara();
wynik.Text = (a == b) + " " + a.Equals(b) + " " + (a.Wiek == b.Wiek);`, '', KAPI_CLS), ['False False True', 'True True True', 'False True True', 'True False True'], ['Dla klas == i Equals porównują domyślnie ADRESY, a to dwa różne obiekty. Ich pola (Wiek = 0) są równe.', 'For classes == and Equals compare ADDRESSES by default, and these are two different objects. Their fields (Age = 0) are equal.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara { Imie = "Kapi" };
var stado = new List<Kapibara> { k, k };
stado[0].Imie = "Bob";
wynik.Text = stado[1].Imie + " " + stado.Count;`, '', KAPI_CLS), ['Bob 2', 'Kapi 2', 'Bob 1', 'Kapi 1'], ['Lista przechowuje dwa razy ten sam adres – obie pozycje to jeden obiekt.', 'The list holds the same address twice – both items are one object.']),
]);
MORE('konstruktory', [
  WO(3, ['W jakiej kolejności wykonają się inicjator pola (P), konstruktor bazowy (Z) i konstruktor pochodny (K)?', 'In what order do the field initialiser (P), the base constructor (Z) and the derived constructor (K) run?'], MW(c`var k = new Kapibara();
wynik.Text = Kapibara.Log;`, '', c`class Zwierze
{
    public Zwierze() { Kapibara.Log += "Z"; }
}

class Kapibara : Zwierze
{
    public static string Log = "";
    int wiek = Start();
    static int Start() { Log += "P"; return 1; }
    public Kapibara() { Log += "K"; }
}`), ['PZK', 'ZPK', 'ZKP', 'KZP'], ['W C# najpierw działają inicjatory pól klasy pochodnej, potem konstruktor bazowy, a na końcu ciało konstruktora pochodnego.', 'In C# the derived class field initialisers run first, then the base constructor, and finally the body of the derived constructor.']),
]);
MORE('hermetyzacja', [
  WE(3, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`wynik.Text = Kapibara.Ile.ToString();`, '', c`class Kapibara
{
    public int Wiek;
    public static int Ile => Wiek;
}`), ['CS0120', 'CS0122', 'CS0103', 'CS0200'], ['Statyczna właściwość należy do klasy, a Wiek – do konkretnego obiektu. Bez obiektu nie ma czego odczytać (CS0120).', 'A static property belongs to the class, while Age belongs to a specific object. Without an object there is nothing to read (CS0120).']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var a = new Licznik();
var b = new Licznik();
a.Klik(); a.Klik(); b.Klik();
wynik.Text = a.Moje + " " + b.Moje + " " + Licznik.Wszystkie;`, '', c`class Licznik
{
    public static int Wszystkie;
    public int Moje;
    public void Klik() { Moje++; Wszystkie++; }
}`), ['2 1 3', '3 3 3', '2 1 2', '1 1 3'], ['Moje ma każdy obiekt osobno, Wszystkie jest jedno dla klasy (static) i liczy kliknięcia obu obiektów.', 'Each object has its own Mine, while All is one for the class (static) and counts the clicks of both objects.']),
  WK(3, ['Klasa <code>Kapibara</code> ma właściwość <code>int Energia</code>, która zawsze mieści się w zakresie 0–100: setter <b>przycina</b> wartości (150 → 100, −5 → 0). Uzupełnij właściwość (z prywatnym polem). Po kliknięciu <code>przycisk</code> ustaw energię na liczbę z <code>pole</code> i pokaż ją w <code>wynik</code>.', 'The class <code>Capybara</code> has a property <code>int Energy</code> that always stays within 0–100: the setter <b>clamps</b> values (150 → 100, −5 → 0). Complete the property (with a private field). After clicking <code>button</code> set the energy to the number from <code>box</code> and show it in <code>result</code>.'],
    [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    k.Energia = int.Parse(pole.Text);
    wynik.Text = k.Energia.ToString();
}`, c`class Kapibara
{
    public int Energia { get; set; }   // uzupełnij
}`, c`Kapibara k = new Kapibara();`)],
    [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    k.Energia = int.Parse(pole.Text);
    wynik.Text = k.Energia.ToString();
}`, c`class Kapibara
{
    private int energia;
    public int Energia
    {
        get { return energia; }
        set
        {
            if (value < 0) energia = 0;
            else if (value > 100) energia = 100;
            else energia = value;
        }
    }
}`, c`Kapibara k = new Kapibara();`)],
    "const T = (v, o) => { ui.type('pole', v); ui.click('przycisk'); if (ui.text('wynik') !== o) throw new Error('«Dla|For» ' + v + ' «oczekiwano|expected» ' + o + ', «jest|got» ' + ui.text('wynik')); }; try { T('50', '50'); T('150', '100'); T('-5', '0'); T('100', '100'); T('0', '0'); } catch (e) { return e.message; } return '';",
    ['Pole <code>private int energia;</code>, a w <code>set</code>: <code>if (value &lt; 0) energia = 0; else if (value &gt; 100) energia = 100; else energia = value;</code> (albo <code>Math.Clamp(value, 0, 100)</code>).', 'A field <code>private int energy;</code>, and in <code>set</code>: <code>if (value &lt; 0) energy = 0; else if (value &gt; 100) energy = 100; else energy = value;</code> (or <code>Math.Clamp(value, 0, 100)</code>).'], { en: { q: 'The class <code>Capybara</code> has a property <code>int Energy</code> that always stays within 0–100: the setter <b>clamps</b> values (150 → 100, −5 → 0). Complete the property (with a private field). After clicking <code>button</code> set the energy to the number from <code>box</code> and show it in <code>result</code>.' } }),
]);

/* ===== Dział 7: Dziedziczenie i polimorfizm ===== */
MORE('dziedzicz', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Zwierze z = new Kapibara();
wynik.Text = z.Przedstaw();`, '', c`class Zwierze
{
    public string Przedstaw() => "Jestem " + Nazwa();
    protected virtual string Nazwa() => "zwierzę";
}

class Kapibara : Zwierze
{
    protected override string Nazwa() => "kapibara";
}`), [['Jestem kapibara', 'I am capybara'], ['Jestem zwierzę', 'I am an animal'], ['Jestem ', 'I am '], ['CS0122', 'CS0122']], ['Przedstaw jest w klasie bazowej, ale wywołuje wirtualną metodę Nazwa – uruchamia się wersja z rzeczywistej klasy obiektu (tzw. metoda szablonowa).', 'Introduce lives in the base class, but it calls the virtual Kind – the version from the actual object class runs (the template method pattern).']),
  WE(3, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`Zwierze z = new Pies();
Kapibara k = z as Kapibara;
wynik.Text = k.Imie;`, '', c`class Zwierze { public string Imie; }
class Pies : Zwierze { }
class Kapibara : Zwierze { }`), ['NullReferenceException', 'InvalidCastException', 'CS0029', 'CS0266'], ['as nie rzuca wyjątku – gdy rzutowanie się nie uda, zwraca null. Wyjątek pojawia się dopiero przy k.Imie.', 'as does not throw – when the cast fails it returns null. The exception appears only at k.Name.']),
]);
MORE('polimorfizm', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Kapibara k = new Kapibara();
Zwierze z = k;
wynik.Text = z.A() + k.A() + z.B() + k.B();`, '', c`class Zwierze
{
    public virtual string A() => "1";
    public string B() => "2";
}

class Kapibara : Zwierze
{
    public override string A() => "3";
    public new string B() => "4";
}`), ['3324', '3344', '1324', '3322'], ['override działa przez każdą zmienną (A → 3 i 3). new tylko ukrywa: przez zmienną typu Zwierze widać B bazowe (2), przez Kapibara – nowe (4).', 'override works through any variable (A → 3 and 3). new only hides: through an Animal variable you see the base B (2), through Capybara – the new one (4).']),
]);
MORE('interfejsy', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`object o = new Kaczka();
string s = "";
if (o is IPlywa p) s += p.Plyn();
if (o is IBiega b) s += b.Biegnij();
wynik.Text = s;`, '', c`interface IPlywa { string Plyn(); }
interface IBiega { string Biegnij(); }

class Kaczka : IPlywa, IBiega
{
    public string Plyn() => "P";
    public string Biegnij() => "B";
}`), ['PB', 'P', 'B', 'CS0266'], ['Wzorzec „is typ zmienna” sprawdza typ i od razu rzutuje. Kaczka implementuje oba interfejsy.', 'The "is Type variable" pattern checks the type and casts in one go. Duck implements both interfaces.']),
  WE(3, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var p = new IPlywa();`, '', c`interface IPlywa { string Plyn(); }`), ['CS0144', 'CS0535', 'CS0534', 'CS7036'], ['Interfejs to tylko umowa – nie można utworzyć jego obiektu (CS0144). Tworzymy obiekt klasy, która go implementuje.', 'An interface is only a contract – you cannot create its object (CS0144). Create an object of a class that implements it.']),
]);
MORE('abstrakcja', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Figura f = new Kwadrat(3);
wynik.Text = f.Opis();`, '', c`abstract class Figura
{
    public abstract double Pole();
    public string Opis() => $"P = {Pole()}";
}

class Kwadrat : Figura
{
    double a;
    public Kwadrat(double a) { this.a = a; }
    public override double Pole() => a * a;
}`), ['P = 9', 'P = 6', 'P = 0', 'CS0144'], ['Zwykła metoda klasy abstrakcyjnej może wywołać metodę abstrakcyjną – zadziała wersja z Kwadrat (3 · 3).', 'A normal method of an abstract class can call an abstract method – the Square version runs (3 · 3).']),
]);

/* ===== Dział 8: Typy i kolekcje ===== */
MORE('enumstr', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = ((Kolor)5).ToString() + (Kolor)1;`, '', c`enum Kolor { Czerwony, Zielony }`), ['5Zielony', 'CzerwonyZielony', 'InvalidCastException', 'Zielony5'], ['Rzutowanie liczby na enum się udaje nawet bez takiej wartości – ToString() pokazuje wtedy liczbę 5. Sprawdza to Enum.IsDefined.', 'Casting a number to an enum works even without such a value – ToString() then shows the number 5. Enum.IsDefined checks it.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string t = "a,b,,c";
wynik.Text = t.Split(',').Length + " " + string.Join("-", t.Split(',', StringSplitOptions.RemoveEmptyEntries));`), ['4 a-b-c', '3 a-b-c', '4 a-b--c', '3 a-b--c'], ['Między dwoma przecinkami jest pusty napis – Split daje 4 elementy. RemoveEmptyEntries go usuwa.', 'There is an empty string between the two commas – Split gives 4 elements. RemoveEmptyEntries removes it.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "kapi";
s.ToUpper();
s.Replace("k", "K");
wynik.Text = s;`), ['kapi', 'KAPI', 'Kapi', 'KApi'], ['String jest niezmienny: ToUpper i Replace zwracają NOWY napis, który tu przepada. Trzeba przypisać: s = s.ToUpper();', 'A string is immutable: ToUpper and Replace return a NEW string, which is lost here. Assign it: s = s.ToUpper();']),
]);
MORE('struktury', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Punkt p = new Punkt { X = 1 };
Przesun(ref p);
Przesun(p);
wynik.Text = p.X.ToString();`, c`void Przesun(ref Punkt q) { q.X += 10; }
void Przesun(Punkt q) { q.X += 100; }`, c`struct Punkt { public int X; }`), ['11', '111', '1', '101'], ['Wersja z ref zmienia oryginał (+10), a wersja bez ref dostaje kopię (+100 przepada).', 'The ref version changes the original (+10), the version without ref gets a copy (+100 is lost).']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var t = new Punkt[2];
t[0].X = 5;
var c = t[0];
c.X = 9;
wynik.Text = t[0].X + " " + t[1].X;`, '', c`struct Punkt { public int X; }`), ['5 0', '9 0', '5 5', '0 0'], ['Element tablicy struktur można zmienić wprost (t[0].X = 5). c to kopia, więc c.X = 9 nie zmienia tablicy. Nowe struktury mają pola zerowe.', 'An element of a struct array can be changed directly (t[0].X = 5). c is a copy, so c.X = 9 does not change the array. New structs have zeroed fields.']),
]);
MORE('kolekcje', [
  WE(3, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`var lista = new List<int> { 1, 2, 3 };
foreach (int x in lista)
    if (x == 2) lista.Remove(x);
wynik.Text = lista.Count.ToString();`), ['InvalidOperationException', 'ArgumentOutOfRangeException', 'CS0029', 'IndexOutOfRangeException'], ['Nie wolno zmieniać kolekcji w trakcie foreach. Usuwaj w pętli for od końca albo lista.RemoveAll(x => x == 2).', 'You must not change a collection during foreach. Remove in a for loop from the end or use list.RemoveAll(x => x == 2).']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var l = new List<int> { 5, 3, 8, 1, 9, 2 };
var top = l.OrderByDescending(x => x).Take(3).ToList();
wynik.Text = string.Join(",", top) + " " + l.Count(x => x > 4);`), ['9,8,5 3', '9,8,5 2', '5,3,8 3', '1,2,3 3'], ['OrderByDescending sortuje malejąco, Take(3) bierze trzy pierwsze. Count z warunkiem liczy 5, 8 i 9.', 'OrderByDescending sorts in descending order, Take(3) takes the first three. Count with a condition counts 5, 8 and 9.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var q = new Queue<int>();
var s = new Stack<int>();
for (int i = 1; i <= 3; i++) { q.Enqueue(i); s.Push(i); }
wynik.Text = $"{q.Dequeue()}{s.Pop()}{q.Peek()}{s.Peek()}";`), ['1322', '3122', '1323', '1222'], ['Kolejka oddaje od najstarszego (1, potem podgląd 2), stos od najnowszego (3, potem podgląd 2). Peek nie usuwa elementu.', 'The queue gives the oldest first (1, then peeks 2), the stack the newest (3, then peeks 2). Peek does not remove the element.']),
]);

/* ===== Dział 9: Pliki i wyjątki ===== */
MORE('pliki', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`File.WriteAllLines("a.txt", new[] { "1", "2" });
File.AppendAllText("a.txt", "3");
File.AppendAllText("a.txt", "4");
var linie = File.ReadAllLines("a.txt");
wynik.Text = linie.Length + " " + linie[linie.Length - 1];`), ['3 34', '4 4', '3 4', '2 2'], ['WriteAllLines kończy każdą linię znakiem nowej linii. AppendAllText dopisuje bez nowej linii, więc "3" i "4" lądują w jednej, trzeciej linii.', 'WriteAllLines ends every line with a newline. AppendAllText appends without a newline, so "3" and "4" land in one, third line.']),
  WB(3, MW(c`for (int i = 1; i <= 3; i++)
    File.WriteAllText("log.txt", i + "\n");
wynik.Text = File.ReadAllLines("log.txt").Length.ToString();`), 'File.WriteAllText("log.txt"', 'File.AppendAllText("log.txt", i + "\\n");', ['WriteAllText za każdym razem nadpisuje plik, więc zostaje tylko ostatnia linia. Do dopisywania służy AppendAllText.', 'WriteAllText overwrites the file each time, so only the last line remains. AppendAllText is for appending.'], { noerr: true, expect: '3', q: ['Plik <code>log.txt</code> powinien mieć 3 linie, a okno pokazuje inną liczbę. Kliknij linię z błędem.', 'The file <code>log.txt</code> should have 3 lines, but the window shows another number. Click the line with the bug.'] }),
  WK(3, ['Plik CSV: przycisk <code>przycisk</code> zapisuje tekst z <code>pole</code> do pliku <code>dane.csv</code>. Przycisk <code>przycisk2</code> czyta ten plik linia po linii (format <code>imię;punkty</code>) i pokazuje w <code>wynik</code> sumę punktów. Linie bez średnika albo z punktami, które nie są liczbą, <b>pomiń</b> (bez wyjątku). Gdy pliku nie ma, pokaż <code>Brak pliku</code>.', 'A CSV file: the <code>button</code> saves the text from <code>box</code> to the file <code>data.csv</code>. The <code>button2</code> reads that file line by line (format <code>name;points</code>) and shows the sum of points in <code>result</code>. <b>Skip</b> lines without a semicolon or with points that are not a number (no exception). When there is no file, show <code>No file</code>.'],
    [XNOTE, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    File.WriteAllText("dane.csv", pole.Text);
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`).replace('using System;', 'using System;\nusing System.IO;')],
    [XNOTE, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    File.WriteAllText("dane.csv", pole.Text);
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    if (!File.Exists("dane.csv")) { wynik.Text = "Brak pliku"; return; }
    int suma = 0;
    foreach (string linia in File.ReadAllLines("dane.csv"))
    {
        string[] p = linia.Split(';');
        if (p.Length == 2 && int.TryParse(p[1], out int pkt))
            suma += pkt;
    }
    wynik.Text = suma.ToString();
}`).replace('using System;', 'using System;\nusing System.IO;')],
    "ui.click('przycisk2'); if (ui.text('wynik') !== 'Brak pliku') return '«Bez pliku pokaż: Brak pliku|Without the file show: No file»'; const T = (txt, o) => { ui.type('pole', txt); ui.click('przycisk'); ui.click('przycisk2'); if (app.error) throw new Error('«Aplikacja zamknęła się z wyjątkiem|The app closed with an exception»'); if (ui.text('wynik') !== o) throw new Error('«Dla pliku|For the file» \"' + txt.split('\\n').join(' ⏎ ') + '\" «oczekiwano|expected» ' + o + ', «jest|got» ' + ui.text('wynik')); }; try { T('Kapi;3\\nBob;5', '8'); T('Kapi;3\\nzle\\nOla;x\\nBob;10', '13'); T('', '0'); } catch (e) { return e.message; } return '';",
    ['<code>foreach (string linia in File.ReadAllLines(…)) { var p = linia.Split(\';\'); if (p.Length == 2 &amp;&amp; int.TryParse(p[1], out int pkt)) suma += pkt; }</code>', '<code>foreach (string line in File.ReadAllLines(…)) { var p = line.Split(\';\'); if (p.Length == 2 &amp;&amp; int.TryParse(p[1], out int pts)) sum += pts; }</code>']),
]);
MORE('trycatch', [
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = F();`, c`string F()
{
    try
    {
        return "T";
    }
    finally
    {
        wynik.Text = "X";
    }
}`), ['T', 'X', 'TX', 'XT'], ['finally wykonuje się przed wyjściem z metody (wynik na chwilę = "X"), ale zwracane jest "T" i to ono trafia do wynik.Text.', 'finally runs before the method exits (result briefly = "X"), but "T" is returned and that is what goes into result.Text.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
try
{
    try { throw new FormatException("a"); }
    catch (FormatException) { s += "1"; throw; }
    finally { s += "2"; }
}
catch (Exception e)
{
    s += "3" + e.GetType().Name;
}
wynik.Text = s;`), ['123FormatException', '12', '13Exception', '1FormatException'], ['Samo throw; rzuca dalej TEN SAM wyjątek. Najpierw wewnętrzne finally (2), potem zewnętrzny catch (3 + nazwa typu).', 'A bare throw; rethrows THE SAME exception. First the inner finally (2), then the outer catch (3 + the type name).']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
try
{
    throw new Exception("x");
}
catch (Exception e) when (e.Message == "y")
{
    s = "Y";
}
catch (Exception)
{
    s = "Z";
}
wynik.Text = s;`), ['Z', 'Y', 'YZ', 'Exception'], ['Filtr when sprawdza warunek – komunikat to "x", więc pierwszy catch jest pomijany i łapie drugi.', 'The when filter checks a condition – the message is "x", so the first catch is skipped and the second one catches it.']),
  WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`try
{
    A();
}
catch (BladKapi e)
{
    log += "C:" + e.Message;
}
wynik.Text = log;`, c`void A()
{
    try { B(); }
    finally { log += "F"; }
}

void B()
{
    throw new BladKapi("x");
}`, c`class BladKapi : Exception
{
    public BladKapi(string m) : base(m) { }
}`, c`string log = "";`), ['FC:x', 'C:xF', 'C:x', 'F'], ['Wyjątek z B wędruje w górę stosu wywołań: po drodze wykonuje się finally w A (F), a łapie go catch w konstruktorze (C:x).', 'The exception from B travels up the call stack: on the way the finally in A runs (F), and the catch in the constructor handles it (C:x).']),
  Q(3, ['Kiedy lepiej użyć <code>int.TryParse</code> niż <code>try { int.Parse(…) } catch</code>?', 'When is <code>int.TryParse</code> better than <code>try { int.Parse(…) } catch</code>?'], [['Gdy zły format danych od użytkownika jest normalną, spodziewaną sytuacją', 'When a bad format of user data is a normal, expected situation'], ['Nigdy – wyjątki są zawsze lepsze', 'Never – exceptions are always better'], ['Tylko dla liczb ujemnych', 'Only for negative numbers'], ['Gdy chcemy, żeby aplikacja się zamknęła', 'When we want the app to close']], ['Wyjątki są na sytuacje wyjątkowe i są kosztowne. Literówka w polu tekstowym to codzienność – TryParse obsłuży ją prostym if.', 'Exceptions are for exceptional situations and they are costly. A typo in a text box is everyday life – TryParse handles it with a simple if.']),
]);
