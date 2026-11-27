// Dział 3: Dane w oknie – zmienne, stałe, literały, typy, rzutowanie i konwersja, operatory

const XCALC = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="poleA" Text="7"/>
        <TextBox x:Name="poleB" Text="2" Margin="0,4"/>
        <Button x:Name="przycisk" Content="Oblicz" Click="Przycisk_Click"/>
        <TextBlock x:Name="wynik" FontSize="20" Margin="0,8,0,0"/>
    </StackPanel>`, 'Kalkulator Kapi', 260, 340);

CHB({
  id: 'dane', icon: {},
  name: { neutral: 'DaneIOperatory' },
  topic: ['zmienne, stałe, literały, typy danych, rzutowanie i konwersja (TextBox → liczba), operatory', 'variables, constants, literals, data types, casting and conversion (TextBox → number), operators'],
  outcomes: ['Stosuje proste typy danych; deklaruje zmienne różnych typów; wykonuje operacje wejścia i wyjścia (TextBox, TextBlock), arytmetyczne i logiczne; stosuje operatory arytmetyczne, przypisania, porównania, logiczne, łańcuchowe i bitowe; wykorzystuje priorytety operatorów.',
    'Uses simple data types; declares variables of different types; performs input/output (TextBox, TextBlock), arithmetic and logical operations; uses arithmetic, assignment, comparison, logical, string and bitwise operators; uses operator precedence.'],
  lessons: [
    {
      id: 'zmienne', title: ['Zmienne, stałe i literały. Typy danych', 'Variables, constants and literals. Data types'],
      theory: [`<p><b>Zmienna</b> to nazwane pudełko w pamięci. Ma <b>typ</b> (co może przechowywać) i <b>nazwę</b>: <code>int wiek = 3;</code>. Zmienną deklarujemy raz, a potem możemy zmieniać jej wartość: <code>wiek = 4;</code>.</p>
<table class="tbl"><tr><th>typ</th><th>co przechowuje</th><th>literał</th></tr>
<tr><td><code>int</code></td><td>liczby całkowite (±2 mld)</td><td><code>42</code>, <code>-7</code>, <code>1_000</code>, <code>0xFF</code></td></tr>
<tr><td><code>long</code></td><td>większe liczby całkowite</td><td><code>5000000000L</code></td></tr>
<tr><td><code>double</code></td><td>liczby z przecinkiem</td><td><code>3.14</code></td></tr>
<tr><td><code>float</code> / <code>decimal</code></td><td>mniej dokładne / pieniądze</td><td><code>2.5f</code> / <code>9.99m</code></td></tr>
<tr><td><code>bool</code></td><td>prawda / fałsz</td><td><code>true</code>, <code>false</code></td></tr>
<tr><td><code>char</code></td><td>jeden znak</td><td><code>'K'</code></td></tr>
<tr><td><code>string</code></td><td>tekst</td><td><code>"Kapi"</code></td></tr></table>
<p><b>Literał</b> to wartość wpisana wprost w kodzie. W kodzie C# część dziesiętną zawsze oddzielamy <b>kropką</b>: <code>3.14</code>.</p>
<p><b>Stała</b> (<code>const</code>) dostaje wartość raz i nie można jej zmienić: <code>const double VAT = 0.23;</code>. Słowo <code>var</code> pozwala kompilatorowi samemu odgadnąć typ: <code>var imie = "Kapi";</code> (to nadal <code>string</code>!).</p>
<p>W WPF wynik pokazujemy w kontrolce – np. w <code>TextBlock</code>. Jej właściwość <code>Text</code> jest typu <code>string</code>, więc liczbę zamieniamy na tekst: <code>wynik.Text = wiek.ToString();</code> albo wygodniej – <b>interpolacją</b>: <code>wynik.Text = $"Kapi ma {wiek} lata";</code>.</p>`,
      `<p>A <b>variable</b> is a named box in memory. It has a <b>type</b> (what it can store) and a <b>name</b>: <code>int age = 3;</code>. We declare a variable once and can change its value later: <code>age = 4;</code>.</p>
<table class="tbl"><tr><th>type</th><th>stores</th><th>literal</th></tr>
<tr><td><code>int</code></td><td>whole numbers (±2 billion)</td><td><code>42</code>, <code>-7</code>, <code>1_000</code>, <code>0xFF</code></td></tr>
<tr><td><code>long</code></td><td>bigger whole numbers</td><td><code>5000000000L</code></td></tr>
<tr><td><code>double</code></td><td>numbers with a fraction</td><td><code>3.14</code></td></tr>
<tr><td><code>float</code> / <code>decimal</code></td><td>less precise / money</td><td><code>2.5f</code> / <code>9.99m</code></td></tr>
<tr><td><code>bool</code></td><td>true / false</td><td><code>true</code>, <code>false</code></td></tr>
<tr><td><code>char</code></td><td>one character</td><td><code>'K'</code></td></tr>
<tr><td><code>string</code></td><td>text</td><td><code>"Kapi"</code></td></tr></table>
<p>A <b>literal</b> is a value written directly in the code. In C# code the decimal part is always separated with a <b>dot</b>: <code>3.14</code>.</p>
<p>A <b>constant</b> (<code>const</code>) gets its value once and cannot change: <code>const double VAT = 0.23;</code>. The word <code>var</code> lets the compiler guess the type: <code>var name = "Kapi";</code> (it is still a <code>string</code>!).</p>
<p>In WPF we show results in a control – e.g. a <code>TextBlock</code>. Its <code>Text</code> property is a <code>string</code>, so we turn a number into text: <code>result.Text = age.ToString();</code> or, more conveniently, with <b>interpolation</b>: <code>result.Text = $"Kapi is {age} years old";</code>.</p>`],
      more: [`<p>Każdy typ ma zakres: <code>int.MinValue</code> … <code>int.MaxValue</code> (−2 147 483 648 … 2 147 483 647). Typy liczbowe to <b>typy wartościowe</b> – przypisanie kopiuje wartość. <code>string</code> jest typem referencyjnym, ale zachowuje się jak wartość (jest niezmienny). Zmienna lokalna musi dostać wartość przed odczytem – inaczej błąd <code>CS0165</code>.</p>`,
      `<p>Each type has a range: <code>int.MinValue</code> … <code>int.MaxValue</code> (−2,147,483,648 … 2,147,483,647). Numeric types are <b>value types</b> – assignment copies the value. <code>string</code> is a reference type, but behaves like a value (it is immutable). A local variable must get a value before it is read – otherwise error <code>CS0165</code>.</p>`],
      ex: [
        EX(WIN(c`    <StackPanel Margin="12">
        <TextBlock x:Name="napis" FontSize="18"/>
        <TextBlock x:Name="wynik" FontSize="18" Foreground="DarkGreen"/>
    </StackPanel>`, 'Okno Kapi'), CSF(c`string imie = "Kapi";
int wiek = 3;
double waga = 45.5;
bool glodny = true;
const string ZNAK = "🦫";
napis.Text = $"{ZNAK} {imie} • {wiek} • {waga} kg";
wynik.Text = "Głodny? " + glodny;`), { s: 'boxes', vars: [['imie', '"Kapi"', 'string'], ['wiek', '3', 'int'], ['waga', '45.5', 'double'], ['glodny', 'true', 'bool']], cap: ['Każda zmienna to pudełko z etykietą typu. Kapi wkłada do nich swoje dane, a TextBlocki pokazują je w oknie.', 'Every variable is a box with a type label. Kapi puts his data into them and the TextBlocks show it in the window.'] }),
        EX(XOUT, CSF(c`int min = int.MinValue;
int max = int.MaxValue;
long duzo = 5_000_000_000L;
wynik.Text = $"int: {min} … {max}\nlong: {duzo}";`), { s: 'bits', rows: [['byte', '11111111', '255'], ['sbyte', '01111111', '127'], ['int', '0111…1111', '2147483647']], cap: ['Kapi sprawdza, ile mieści się w każdym typie. int ma 32 bity, long – 64.', 'Kapi checks how much fits in each type. int has 32 bits, long – 64.'] }, { lvl: 2 }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int wiek = 3;
wiek = wiek + 2;
wynik.Text = wiek.ToString();`), ['5', '3', '32', 'wiek + 2'], ['Najpierw wiek = 3, potem do wieku dodajemy 2 i zapisujemy z powrotem: 5.', 'First age = 3, then we add 2 and store it back: 5.']),
        Q(1, ['Jakiego typu użyjesz do zapisania wagi kapibary <code>45.5</code> kg?', 'Which type do you use to store a capybara weight of <code>45.5</code> kg?'], ['double', 'int', 'bool', 'char'], ['Liczby z częścią ułamkową zapisujemy w double (albo float/decimal).', 'Numbers with a fraction go into double (or float/decimal).']),
        WE(1, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`int liczba = "5";
wynik.Text = liczba.ToString();`), ['CS0029', 'CS1002', 'CS0103', 'FormatException'], ['Tekstu "5" nie da się niejawnie zamienić na int (CS0029). Do zamiany służy int.Parse("5").', 'The text "5" cannot be implicitly converted to int (CS0029). Use int.Parse("5") for that.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string a = "4";
int b = 4;
wynik.Text = a + b;`), ['44', '8', 'a + b', '4 4'], ['Gdy jeden argument + jest tekstem, drugi też zamienia się na tekst i napisy są sklejane: "4" + "4" = "44".', 'When one operand of + is text, the other becomes text too and the strings are joined: "4" + "4" = "44".']),
        WF(2, ['Uzupełnij lukę: <code>PI</code> ma być <b>stałą</b>, której nie da się zmienić.', 'Fill in the gap: <code>PI</code> must be a <b>constant</b> that cannot be changed.'], MW(c`___ double PI = 3.14;
wynik.Text = $"π ≈ {PI}";`), [['const']], ['Słowo const tworzy stałą – próba przypisania PI = 3; to błąd CS0131.', 'The word const creates a constant – trying PI = 3; is error CS0131.'], { expect: 'π ≈ 3.14' }),
        WB(2, MW(c`const int MAX = 5;
MAX = 6;
wynik.Text = MAX.ToString();`), 'MAX = 6', 'int max = 6;', ['Stałej (const) nie można zmienić (CS0131). Jeśli wartość ma się zmieniać, użyj zwykłej zmiennej.', 'A constant (const) cannot be changed (CS0131). If the value must change, use a normal variable.'], { fixcheck: false }),
        WE(3, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`decimal cena = 9.99;
wynik.Text = cena.ToString();`), ['CS0664', 'CS0029', 'CS0266', 'CS1002'], ['Literał 9.99 jest typu double. Dla decimal trzeba dopisać m: 9.99m (CS0664).', 'The literal 9.99 is a double. For decimal add m: 9.99m (CS0664).']),
        WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`char z = 'A';
int k = z + 2;
wynik.Text = k + " " + (char)k;`), ['67 C', '67 A', 'C 67', 'A2 C'], ['char to liczba (kod znaku): \'A\' = 65, więc k = 67, a (char)67 to \'C\'.', 'A char is a number (the character code): \'A\' = 65, so k = 67 and (char)67 is \'C\'.']),
      ],
    },
    {
      id: 'konwersje', title: ['Rzutowanie i konwersja typów', 'Casting and type conversion'],
      theory: [`<p>Wszystko, co użytkownik wpisze w <code>TextBox</code>, jest typu <b><code>string</code></b>. Żeby liczyć, musimy tekst zamienić na liczbę – to <b>konwersja</b>:</p>
<ul><li><code>int.Parse(pole.Text)</code>, <code>double.Parse(…)</code> – zamienia tekst na liczbę; gdy tekst nie jest liczbą, rzuca wyjątek <code>FormatException</code>,</li>
<li><code>int.TryParse(pole.Text, out int n)</code> – bezpieczna wersja: zwraca <code>true</code>/<code>false</code>, a liczbę zapisuje w <code>n</code>,</li>
<li><code>Convert.ToInt32(x)</code>, <code>Convert.ToDouble(x)</code> – konwersje między różnymi typami,</li>
<li><code>x.ToString()</code> – w drugą stronę: liczba → tekst (np. do <code>wynik.Text</code>), z formatem: <code>x.ToString("F2")</code> = 2 miejsca po przecinku.</li></ul>
<p><b>Konwersja niejawna</b> dzieje się sama, gdy nic nie tracimy: <code>int</code> → <code>long</code> → <code>double</code>. Gdy możemy coś stracić (np. <code>double</code> → <code>int</code>), trzeba <b>rzutować jawnie</b>: <code>int i = (int)7.9;</code> – część ułamkowa jest <b>obcinana</b> (wynik 7). Bez rzutowania kompilator zgłosi <code>CS0266</code>.</p>`,
      `<p>Everything the user types into a <code>TextBox</code> is a <b><code>string</code></b>. To calculate, we must turn the text into a number – that is <b>conversion</b>:</p>
<ul><li><code>int.Parse(box.Text)</code>, <code>double.Parse(…)</code> – turns text into a number; when the text is not a number it throws <code>FormatException</code>,</li>
<li><code>int.TryParse(box.Text, out int n)</code> – the safe version: returns <code>true</code>/<code>false</code> and stores the number in <code>n</code>,</li>
<li><code>Convert.ToInt32(x)</code>, <code>Convert.ToDouble(x)</code> – conversions between various types,</li>
<li><code>x.ToString()</code> – the other way: number → text (e.g. for <code>result.Text</code>), with a format: <code>x.ToString("F2")</code> = 2 decimal places.</li></ul>
<p><b>Implicit conversion</b> happens by itself when nothing is lost: <code>int</code> → <code>long</code> → <code>double</code>. When we might lose something (e.g. <code>double</code> → <code>int</code>) we need an <b>explicit cast</b>: <code>int i = (int)7.9;</code> – the fraction is <b>cut off</b> (result 7). Without the cast the compiler reports <code>CS0266</code>.</p>`],
      more: [`<p><code>Convert.ToInt32(2.5)</code> i <code>Math.Round(2.5)</code> zaokrąglają „do parzystej” (tzw. zaokrąglanie bankierskie): wynik 2, a <code>(int)2.5</code> obcina do 2. <code>Convert.ToInt32(3.5)</code> daje 4. W polskich ustawieniach Windows <code>double.Parse("2,5")</code> oczekuje przecinka – w tej aplikacji (jak w kodzie C#) używamy kropki.</p>`,
      `<p><code>Convert.ToInt32(2.5)</code> and <code>Math.Round(2.5)</code> round "to even" (banker's rounding): the result is 2, while <code>(int)2.5</code> cuts it to 2. <code>Convert.ToInt32(3.5)</code> gives 4. With some Windows regional settings <code>double.Parse</code> expects a comma – in this app (as in C# code) we use a dot.</p>`],
      ex: [
        EX(XCALC, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(poleA.Text);       // string → int
    int b = int.Parse(poleB.Text);
    double iloraz = (double)a / b;       // rzutowanie: dzielenie z ułamkiem
    wynik.Text = $"{a} / {b} = {iloraz:F2}";
}`), { s: 'cast', ft: 'string', fv: '"7"', tt: 'int', tv: '7', cap: ['Kapi przelewa tekst z TextBoxa do pudełka int. Potem rzutuje na double, żeby dzielenie nie obcięło ułamka.', 'Kapi pours the text from the TextBox into an int box. Then he casts to double so the division keeps the fraction.'] }, { act: "ui.click('przycisk')" }),
        EX(XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    if (int.TryParse(pole.Text, out int liczba))
        wynik.Text = $"{liczba} × 2 = {liczba * 2}";
    else
        wynik.Text = "Nie liczba!";
}`), { s: 'cast', ft: 'string', fv: '"abc"', tt: 'int', tv: '?', lost: 'TryParse → false', cap: ['TryParse nie wywraca programu, gdy w polu są litery – po prostu zwraca false. Wpisz coś w pole i kliknij „Oblicz”.', 'TryParse does not crash the program when the box contains letters – it simply returns false. Type something and click "Compute".'] }, { act: "ui.type('pole', 'abc'); ui.click('przycisk')", lvl: 2 }),
      ],
      tasks: [
        Q(1, ['Jakiego typu jest właściwość <code>Text</code> kontrolki <code>TextBox</code>?', 'What type is the <code>Text</code> property of a <code>TextBox</code>?'], ['string', 'int', 'double', 'object'], ['Wszystko, co wpisze użytkownik, to tekst. Liczbę trzeba z niego dopiero zrobić.', 'Everything the user types is text. We must make a number from it ourselves.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`double d = 7.9;
int i = (int)d;
wynik.Text = i.ToString();`), ['7', '8', '7.9', '7.0'], ['Rzutowanie (int) obcina część ułamkową – nie zaokrągla.', 'The (int) cast cuts off the fraction – it does not round.']),
        WF(1, ['Uzupełnij: zamień tekst z pola na liczbę całkowitą.', 'Fill in: turn the text from the box into an integer.'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int liczba = int.___(pole.Text);
    wynik.Text = (liczba + 1).ToString();
}`), [['Parse']], ['int.Parse zamienia string na int.', 'int.Parse turns a string into an int.'], { xaml: XIO, act: "ui.type('pole', '41'); ui.click('przycisk')", expect: '42' }),
        WO(2, ['Użytkownik wpisał w pola <code>7</code> i <code>2</code> i kliknął przycisk. Co pokaże <code>wynik</code>?', 'The user typed <code>7</code> and <code>2</code> and clicked the button. What does <code>result</code> show?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(poleA.Text);
    int b = int.Parse(poleB.Text);
    wynik.Text = (a / b).ToString();
}`), ['3', '3.5', '72', '4'], ['Dzielenie dwóch int daje int – część ułamkowa przepada. Żeby dostać 3.5, rzutuj: (double)a / b.', 'Dividing two ints gives an int – the fraction is lost. To get 3.5 cast: (double)a / b.'], { xaml: XCALC, act: "ui.click('przycisk')" }),
        WE(2, ['Użytkownik wpisał <code>12a</code> i kliknął przycisk. Co się stanie?', 'The user typed <code>12a</code> and clicked the button. What happens?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int liczba = int.Parse(pole.Text);
    wynik.Text = liczba.ToString();
}`), ['FormatException', 'OverflowException', 'CS0029', 'NullReferenceException'], ['int.Parse rzuca FormatException, gdy tekst nie jest liczbą. Bezpieczniej użyć int.TryParse.', 'int.Parse throws FormatException when the text is not a number. int.TryParse is safer.'], { xaml: XIO, act: "ui.type('pole', '12a'); ui.click('przycisk')" }),
        WB(2, MW(c`double cena = 19.99;
int zl = cena;
wynik.Text = zl.ToString();`), 'int zl', 'int zl = (int)cena;', ['double → int może stracić dane, więc trzeba rzutować jawnie (CS0266).', 'double → int may lose data, so an explicit cast is needed (CS0266).']),
        WO(3, ['Użytkownik wpisał <code>abc</code> i kliknął przycisk. Co pokaże <code>wynik</code>?', 'The user typed <code>abc</code> and clicked the button. What does <code>result</code> show?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    bool ok = int.TryParse(pole.Text, out int n);
    wynik.Text = ok + " " + n;
}`), ['False 0', 'True 0', 'False abc', 'FormatException'], ['TryParse nie rzuca wyjątku: zwraca false, a n dostaje wartość domyślną 0.', 'TryParse does not throw: it returns false and n gets the default value 0.'], { xaml: XIO, act: "ui.type('pole', 'abc'); ui.click('przycisk')" }),
        WK(3, ['Zbuduj przelicznik: po kliknięciu <code>przycisk</code> zamień liczbę stopni Celsjusza z <code>pole</code> na Fahrenheity (<code>F = C * 1.8 + 32</code>) i pokaż w <code>wynik</code> z jednym miejscem po przecinku, np. <code>77.0</code>. Gdy w polu nie ma liczby, pokaż <code>Złe dane</code>.', 'Build a converter: after clicking <code>button</code> convert the Celsius degrees from <code>box</code> to Fahrenheit (<code>F = C * 1.8 + 32</code>) and show them in <code>result</code> with one decimal place, e.g. <code>77.0</code>. If the box does not contain a number, show <code>Bad data</code>.'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    if (double.TryParse(pole.Text, out double c))
        wynik.Text = (c * 1.8 + 32).ToString("F1");
    else
        wynik.Text = "Złe dane";
}`)],
          "const T = (v, o) => { ui.type('pole', v); ui.click('przycisk'); const r = ui.text('wynik'); if (r !== o) throw new Error('«Dla|For» ' + v + ' «oczekiwano|expected» ' + o + ', «jest|got» ' + r); }; try { T('25', '77.0'); T('-40', '-40.0'); T('36.6', '97.9'); T('kapi', 'Złe dane'); } catch (e) { return e.message; } return '';",
          ['<code>double.TryParse(pole.Text, out double c)</code>, potem <code>(c * 1.8 + 32).ToString("F1")</code>.', '<code>double.TryParse(box.Text, out double c)</code>, then <code>(c * 1.8 + 32).ToString("F1")</code>.']),
      ],
    },
    {
      id: 'operatory', title: ['Operatory matematyczne, logiczne i ich priorytety', 'Math and logical operators and their precedence'],
      theory: [`<p><b>Operatory arytmetyczne:</b> <code>+ - * /</code> i <code>%</code> (reszta z dzielenia). Dla liczb całkowitych <code>/</code> obcina wynik: <code>7 / 2 = 3</code>, <code>7 % 2 = 1</code>. Dla <code>double</code>: <code>7.0 / 2 = 3.5</code>.</p>
<p><b>Przypisania:</b> <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>; <b>inkrementacja</b> <code>x++</code> / <code>++x</code> i dekrementacja <code>x--</code>. <code>x++</code> zwraca starą wartość, <code>++x</code> – nową.</p>
<p><b>Porównania</b> dają <code>bool</code>: <code>== != &lt; &gt; &lt;= &gt;=</code>. <b>Logiczne:</b> <code>&amp;&amp;</code> (i), <code>||</code> (lub), <code>!</code> (nie). <b>Łańcuchy:</b> <code>+</code> skleja tekst, <code>==</code> porównuje treść napisów.</p>
<p><b>Bitowe</b> (na bitach liczb całkowitych): <code>&amp;</code> (AND), <code>|</code> (OR), <code>^</code> (XOR), <code>~</code> (NOT), <code>&lt;&lt;</code> i <code>&gt;&gt;</code> (przesunięcia). <code>1 &lt;&lt; 3 = 8</code>.</p>
<p><b>Priorytety</b> (od najwyższego): <code>()</code> → <code>++ -- !</code> → <code>* / %</code> → <code>+ -</code> → <code>&lt;&lt; &gt;&gt;</code> → <code>&lt; &gt; &lt;= &gt;=</code> → <code>== !=</code> → <code>&amp;</code> → <code>^</code> → <code>|</code> → <code>&amp;&amp;</code> → <code>||</code> → <code>= += …</code>. W razie wątpliwości – dodaj nawiasy!</p>`,
      `<p><b>Arithmetic operators:</b> <code>+ - * /</code> and <code>%</code> (remainder). For integers <code>/</code> cuts the result: <code>7 / 2 = 3</code>, <code>7 % 2 = 1</code>. For <code>double</code>: <code>7.0 / 2 = 3.5</code>.</p>
<p><b>Assignments:</b> <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>; <b>increment</b> <code>x++</code> / <code>++x</code> and decrement <code>x--</code>. <code>x++</code> returns the old value, <code>++x</code> – the new one.</p>
<p><b>Comparisons</b> give a <code>bool</code>: <code>== != &lt; &gt; &lt;= &gt;=</code>. <b>Logical:</b> <code>&amp;&amp;</code> (and), <code>||</code> (or), <code>!</code> (not). <b>Strings:</b> <code>+</code> joins text, <code>==</code> compares the contents.</p>
<p><b>Bitwise</b> (on the bits of integers): <code>&amp;</code> (AND), <code>|</code> (OR), <code>^</code> (XOR), <code>~</code> (NOT), <code>&lt;&lt;</code> and <code>&gt;&gt;</code> (shifts). <code>1 &lt;&lt; 3 = 8</code>.</p>
<p><b>Precedence</b> (highest first): <code>()</code> → <code>++ -- !</code> → <code>* / %</code> → <code>+ -</code> → <code>&lt;&lt; &gt;&gt;</code> → <code>&lt; &gt; &lt;= &gt;=</code> → <code>== !=</code> → <code>&amp;</code> → <code>^</code> → <code>|</code> → <code>&amp;&amp;</code> → <code>||</code> → <code>= += …</code>. When in doubt – add parentheses!</p>`],
      ex: [
        EX(XCALC, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(poleA.Text), b = int.Parse(poleB.Text);
    wynik.Text = $"{a} + {b} = {a + b}\n{a} - {b} = {a - b}\n{a} * {b} = {a * b}\n" +
                 $"{a} / {b} = {a / b}\n{a} % {b} = {a % b}";
}`), { s: 'share', n: 7, k: 2, cap: ['Kapi dzieli 7 pomarańczy na 2 koszyki: po 3 w każdym (7 / 2) i 1 zostaje (7 % 2).', 'Kapi shares 7 oranges between 2 baskets: 3 in each (7 / 2) and 1 left over (7 % 2).'] }, { act: "ui.click('przycisk')" }),
        EX(XOUT, CSF(c`int x = 2 + 3 * 4;
bool b = x > 10 && x % 2 == 0;
int bity = 6 & 3;
wynik.Text = $"{x} {b} {bity} {1 << 3}";`), { s: 'cards', items: [['2 + 3 * 4', '14', '* przed +'], ['x > 10 && x % 2 == 0', 'True', '&& na końcu'], ['6 & 3', '2', '110 & 011 = 010'], ['1 << 3', '8', '0001 → 1000']], cap: ['Kapi liczy wyrażenia w kolejności priorytetów.', 'Kapi evaluates expressions in order of precedence.'] },
          { lvl: 2, sceneEn: { items: [['2 + 3 * 4', '14', '* before +'], ['x > 10 && x % 2 == 0', 'True', '&& last'], ['6 & 3', '2', '110 & 011 = 010'], ['1 << 3', '8', '0001 → 1000']] } }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int x = 2 + 3 * 4;
wynik.Text = x.ToString();`), ['14', '20', '24', '9'], ['Mnożenie ma wyższy priorytet niż dodawanie: 2 + 12 = 14.', 'Multiplication has higher precedence than addition: 2 + 12 = 14.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int pomarancze = 17;
wynik.Text = (pomarancze % 5).ToString();`), ['2', '3', '3.4', '5'], ['17 = 3·5 + 2, więc reszta z dzielenia przez 5 to 2.', '17 = 3·5 + 2, so the remainder of dividing by 5 is 2.']),
        Q(1, ['Który operator oznacza „<b>i</b>” (oba warunki prawdziwe)?', 'Which operator means "<b>and</b>" (both conditions true)?'], ['&&', '||', '!', '=='], ['&& to koniunkcja – prawda tylko, gdy oba warunki są prawdziwe.', '&& is conjunction – true only when both conditions are true.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int a = 5;
a += 3;
a *= 2;
a--;
wynik.Text = a.ToString();`), ['15', '16', '17', '10'], ['5 → 8 → 16 → 15.', '5 → 8 → 16 → 15.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int a = 4;
int b = a++;
int c = ++a;
wynik.Text = $"{a} {b} {c}";`), ['6 4 6', '6 5 6', '5 4 5', '6 4 5'], ['a++ zwraca starą wartość (b = 4), potem a = 5; ++a najpierw zwiększa (a = 6), potem zwraca 6.', 'a++ returns the old value (b = 4), then a = 5; ++a increments first (a = 6) and returns 6.']),
        WF(2, ['Uzupełnij operator tak, aby <code>wynik</code> pokazał <code>True</code> tylko wtedy, gdy liczba jest <b>parzysta</b>.', 'Fill in the operator so that <code>result</code> shows <code>True</code> only when the number is <b>even</b>.'], MW(c`int liczba = 10;
bool parzysta = liczba ___ 2 == 0;
wynik.Text = parzysta.ToString();`), [['%']], ['Liczba jest parzysta, gdy reszta z dzielenia przez 2 wynosi 0.', 'A number is even when the remainder of dividing by 2 is 0.'], { expect: 'True' }),
        WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int x = 6;
wynik.Text = $"{x & 3} {x | 3} {x ^ 3} {x << 1}";`), ['2 7 5 12', '2 7 5 3', '9 9 18 12', '3 6 0 12'], ['6 = 110, 3 = 011: AND = 010 (2), OR = 111 (7), XOR = 101 (5), 110 << 1 = 1100 (12).', '6 = 110, 3 = 011: AND = 010 (2), OR = 111 (7), XOR = 101 (5), 110 << 1 = 1100 (12).']),
        WB(3, MW(c`int a = 4;
int b = 5;
double srednia = a + b / 2.0;
wynik.Text = srednia.ToString();`), 'double srednia', 'double srednia = (a + b) / 2.0;', ['Dzielenie ma wyższy priorytet niż dodawanie: a + b / 2.0 = 4 + 2.5 = 6.5. Trzeba nawiasów: (a + b) / 2.0.', 'Division has higher precedence than addition: a + b / 2.0 = 4 + 2.5 = 6.5. Parentheses are needed: (a + b) / 2.0.'], { noerr: true, expect: '4.5', q: ['Okno ma pokazać <b>średnią</b> ocen 4 i 5, czyli <code>4.5</code>, a pokazuje coś innego. Kliknij linię z błędem.', 'The window should show the <b>average</b> of the grades 4 and 5, i.e. <code>4.5</code>, but it shows something else. Click the line with the bug.'] }),
      ],
    },
  ],
});
