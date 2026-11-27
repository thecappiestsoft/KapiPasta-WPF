// Dział 5: Metody – funkcje i metody, parametry, przeciążanie, rekurencja (w oknach WPF)

PH([['🍊 Daj pomarańczę', '🍊 Give an orange'], ['Kapi ma {licznik} 🍊', 'Kapi has {licznik} 🍊'], ['// pole klasy – pamięta wartość między kliknięciami', '// a class field – keeps its value between clicks'], ['Kalkulator pól', 'Area calculator'], ['Pole koła', 'Circle area'], ['Pole kwadratu', 'Square area'], ['Pole prostokąta', 'Rectangle area'], ['Kapi wita', 'Kapi greets'],
  ['Cześć', 'Hi'], ['Rekurencja Kapi', "Kapi's recursion"], ['Silnia', 'Factorial'], ['Odliczanie', 'Countdown'], ['Start!', 'Go!']]);

const XMET = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="pole" Text="4"/>
        <StackPanel Orientation="Horizontal" Margin="0,6">
            <Button x:Name="przycisk" Content="Kwadrat" Click="Przycisk_Click" Width="90"/>
            <Button x:Name="przycisk2" Content="Sześcian" Click="Przycisk2_Click" Width="90" Margin="6,0,0,0"/>
        </StackPanel>
        <TextBlock x:Name="wynik" FontSize="20"/>
    </StackPanel>`, 'Kalkulator Kapi', 240, 320);
PH([['Sześcian', 'Cube']]);

CHB({
  id: 'metody', icon: {},
  name: { neutral: 'Metody' },
  topic: ['metody i funkcje, parametry, return, metody obsługi zdarzeń, przeciążanie, rekurencja, ref/out/params', 'methods and functions, parameters, return, event handlers, overloading, recursion, ref/out/params'],
  outcomes: ['Dzieli program na funkcje (metody); stosuje rekurencję; implementuje algorytmy w programie; definiuje metody klasy (w tym metody obsługi zdarzeń okna).',
    'Splits a program into functions (methods); uses recursion; implements algorithms in a program; defines class methods (including window event handlers).'],
  lessons: [
    {
      id: 'metody1', title: ['Funkcje i metody', 'Functions and methods'],
      theory: [`<p><b>Metoda</b> to nazwany fragment kodu, który można wywołać wiele razy. Dzięki metodom dzielimy program na małe, czytelne części i nie powtarzamy kodu.</p>
<pre>int Kwadrat(int x)      // typ wyniku, nazwa, parametry
{
    return x * x;       // return zwraca wynik
}</pre>
<ul><li><b>typ wyniku</b> – <code>int</code>, <code>string</code>… albo <code>void</code>, gdy metoda nic nie zwraca,</li>
<li><b>parametry</b> – dane wejściowe (w nawiasie, każdy z typem); przy wywołaniu podajemy <b>argumenty</b>: <code>Kwadrat(4)</code>,</li>
<li><code>return</code> kończy metodę i oddaje wartość; metoda nie-<code>void</code> musi zwracać wartość w każdej ścieżce (inaczej <code>CS0161</code>).</li></ul>
<p>W WPF metody są wszędzie: <b>metody obsługi zdarzeń</b> (np. <code>Przycisk_Click(object sender, RoutedEventArgs e)</code>) też są metodami – wywołuje je okno, gdy coś się stanie. <code>sender</code> to kontrolka, która wywołała zdarzenie. Dobra praktyka: obliczenia w osobnych metodach, a metoda obsługi tylko je wywołuje i pokazuje wynik.</p>
<p>Zmienna zadeklarowana w metodzie jest <b>lokalna</b> – nie istnieje poza nią. Wartość, która ma przetrwać między kliknięciami, przechowujemy w <b>polu klasy</b> okna (zmienna zadeklarowana w klasie, poza metodami).</p>`,
      `<p>A <b>method</b> is a named piece of code you can call many times. Methods let us split a program into small, readable parts and avoid repeating code.</p>
<pre>int Square(int x)       // result type, name, parameters
{
    return x * x;       // return gives back the result
}</pre>
<ul><li><b>result type</b> – <code>int</code>, <code>string</code>… or <code>void</code> when the method returns nothing,</li>
<li><b>parameters</b> – the input data (in parentheses, each with a type); when calling we pass <b>arguments</b>: <code>Square(4)</code>,</li>
<li><code>return</code> ends the method and hands back a value; a non-<code>void</code> method must return a value on every path (otherwise <code>CS0161</code>).</li></ul>
<p>In WPF methods are everywhere: <b>event handlers</b> (e.g. <code>Button_Click(object sender, RoutedEventArgs e)</code>) are methods too – the window calls them when something happens. <code>sender</code> is the control that raised the event. Good practice: calculations in separate methods, and the handler only calls them and shows the result.</p>
<p>A variable declared in a method is <b>local</b> – it does not exist outside it. A value that must survive between clicks is kept in a <b>field</b> of the window class (a variable declared in the class, outside methods).</p>`],
      more: [`<p>Parametry <code>ref</code> i <code>out</code> pozwalają metodzie zmienić zmienną wywołującego (<code>int.TryParse(tekst, out int n)</code> to właśnie <code>out</code>). <code>params int[] liczby</code> przyjmuje dowolną liczbę argumentów, a parametr domyślny (<code>int ile = 1</code>) można pominąć przy wywołaniu. Krótkie metody zapiszesz strzałką: <code>int Kwadrat(int x) =&gt; x * x;</code>.</p>`,
      `<p><code>ref</code> and <code>out</code> parameters let a method change the caller's variable (<code>int.TryParse(text, out int n)</code> is exactly <code>out</code>). <code>params int[] numbers</code> accepts any number of arguments, and a default parameter (<code>int count = 1</code>) can be skipped when calling. Short methods can use an arrow: <code>int Square(int x) =&gt; x * x;</code>.</p>`],
      ex: [
        EX(XMET, CSF('', c`int Kwadrat(int x)
{
    return x * x;
}

int Szescian(int x) => x * Kwadrat(x);

private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(pole.Text);
    wynik.Text = $"{a}² = {Kwadrat(a)}";
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(pole.Text);
    wynik.Text = $"{a}³ = {Szescian(a)}";
}`), { s: 'machine', name: 'Kwadrat(int x)', inp: ['4'], out: '16', cap: ['Metoda to maszyna Kapi: wrzucasz argument 4, maszyna liczy x * x i oddaje (return) 16.', 'A method is Kapi\'s machine: you put in the argument 4, it computes x * x and gives back (return) 16.'] }, { act: "ui.click('przycisk')" }),
        EX(WIN(c`    <StackPanel Margin="12">
        <Button x:Name="przycisk" Content="🍊 Daj pomarańczę" Click="Przycisk_Click"/>
        <TextBlock x:Name="wynik" FontSize="20" Margin="0,8,0,0"/>
    </StackPanel>`, 'Kapi', 200, 320), CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    licznik++;                 // pole klasy – pamięta wartość między kliknięciami
    Pokaz();
}

void Pokaz()
{
    wynik.Text = $"Kapi ma {licznik} 🍊";
}`, '', c`int licznik = 0;`), { s: 'scope', glob: [['licznik', '3']], fn: 'Przycisk_Click', loc: [['sender', 'Button']], cap: ['Pole licznik żyje tak długo jak okno, więc pamięta kliknięcia. Zmienne lokalne metody znikają po jej zakończeniu.', 'The counter field lives as long as the window, so it remembers clicks. A method\'s local variables vanish when it ends.'] }, { act: "ui.click('przycisk'); ui.click('przycisk'); ui.click('przycisk')", lvl: 2 }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Kwadrat(3).ToString();`, c`int Kwadrat(int x)
{
    return x * x;
}`), ['9', '6', '3', 'x * x'], ['Kwadrat(3) zwraca 3 * 3 = 9.', 'Square(3) returns 3 * 3 = 9.']),
        Q(1, ['Jakiego typu wyniku użyjesz dla metody, która <b>nic nie zwraca</b>?', 'Which result type do you use for a method that <b>returns nothing</b>?'], ['void', 'null', 'int', 'empty'], ['void oznacza „brak wyniku” – w takiej metodzie return; jest opcjonalny.', 'void means "no result" – in such a method return; is optional.']),
        WF(1, ['Uzupełnij lukę, aby metoda oddała sumę.', 'Fill in the gap so the method gives back the sum.'], MW(c`wynik.Text = Dodaj(2, 5).ToString();`, c`int Dodaj(int a, int b)
{
    ___ a + b;
}`), [['return']], ['return zwraca wartość z metody.', 'return gives a value back from the method.'], { expect: '7' }),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`wynik.Text = Wieksza(3, 8).ToString();`, c`int Wieksza(int a, int b)
{
    if (a > b)
        return a;
}`), ['CS0161', 'CS1002', 'CS0029', 'CS0103'], ['Gdy a <= b, metoda dochodzi do końca bez return – „nie wszystkie ścieżki zwracają wartość” (CS0161).', 'When a <= b the method reaches its end without return – "not all code paths return a value" (CS0161).']),
        WO(2, ['Przycisk kliknięto <b>trzy razy</b>. Co pokaże <code>wynik</code>?', 'The button was clicked <b>three times</b>. What does <code>result</code> show?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int licznik = 0;
    licznik++;
    wynik.Text = licznik.ToString();
}`), ['1', '3', '0', '2'], ['licznik jest zmienną LOKALNĄ – przy każdym kliknięciu powstaje od nowa z wartością 0. Żeby liczyć kliknięcia, zrób z niego pole klasy.', 'counter is a LOCAL variable – it is created again with 0 on every click. To count clicks make it a class field.'], { xaml: XIO, act: "ui.click('przycisk'); ui.click('przycisk'); ui.click('przycisk')" }),
        WB(2, MW(c`wynik.Text = Powitanie();`, c`string Powitanie(string imie)
{
    return "Cześć, " + imie;
}`), 'Powitanie()', 'wynik.Text = Powitanie("Kapi");', ['Metoda Powitanie wymaga jednego argumentu (imienia), a wywołano ją bez argumentów (CS7036).', 'The method Greeting needs one argument (a name), but it was called with none (CS7036).']),
        WO(3, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int a = 5;
Zwieksz(a);
Zwieksz2(ref a);
wynik.Text = a.ToString();`, c`void Zwieksz(int x) { x += 10; }
void Zwieksz2(ref int x) { x += 1; }`), ['6', '16', '5', '15'], ['Zwykły parametr to kopia – Zwieksz nie zmienia a. ref przekazuje samą zmienną, więc Zwieksz2 zmienia a na 6.', 'A normal parameter is a copy – Increase does not change a. ref passes the variable itself, so Increase2 changes a to 6.']),
        WK(3, ['Napisz metodę <code>int Max3(int a, int b, int c)</code>, która zwraca największą z trzech liczb, i użyj jej: po kliknięciu <code>przycisk</code> odczytaj trzy liczby z <code>pole</code> (oddzielone spacjami, np. <code>4 9 2</code>) i pokaż w <code>wynik</code> największą.', 'Write a method <code>int Max3(int a, int b, int c)</code> that returns the biggest of three numbers and use it: after clicking <code>button</code> read three numbers from <code>box</code> (separated by spaces, e.g. <code>4 9 2</code>) and show the biggest in <code>result</code>.'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    string[] t = pole.Text.Split(' ');
    // Twój kod
}`)],
          [XIO, CSF('', c`int Max3(int a, int b, int c)
{
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}

private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    string[] t = pole.Text.Split(' ');
    wynik.Text = Max3(int.Parse(t[0]), int.Parse(t[1]), int.Parse(t[2])).ToString();
}`)],
          "const T = (v, o) => { ui.type('pole', v); ui.click('przycisk'); const r = ui.text('wynik'); if (r !== o) throw new Error('«Dla|For» ' + v + ' «oczekiwano|expected» ' + o + ', «jest|got» ' + r); }; if (!/\\bMax3\\s*\\(\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*,\\s*int\\s+\\w+\\s*\\)/.test(app.files['MainWindow.xaml.cs'])) return '«Brakuje metody int Max3(int a, int b, int c)|The method int Max3(int a, int b, int c) is missing»'; try { T('4 9 2', '9'); T('9 4 2', '9'); T('1 2 3', '3'); T('-5 -2 -9', '-2'); T('7 7 7', '7'); } catch (e) { return e.message; } return '';",
          ['Zacznij od m = a, potem porównaj z b i c. W metodzie obsługi: <code>Max3(int.Parse(t[0]), int.Parse(t[1]), int.Parse(t[2]))</code>.', 'Start with m = a, then compare with b and c. In the handler: <code>Max3(int.Parse(t[0]), int.Parse(t[1]), int.Parse(t[2]))</code>.']),
      ],
    },
    {
      id: 'przeciazanie', title: ['Przeciążanie metod', 'Method overloading'],
      theory: [`<p><b>Przeciążanie</b> (overloading) to kilka metod o <b>tej samej nazwie</b>, ale z różnymi <b>parametrami</b> (inna liczba lub inne typy). Kompilator sam wybiera wersję pasującą do argumentów:</p>
<pre>double Pole(double r) =&gt; Math.PI * r * r;          // koło
double Pole(double a, double b) =&gt; a * b;          // prostokąt
int Pole(int a) =&gt; a * a;                          // kwadrat (int)</pre>
<p><code>Pole(2.0)</code> wywoła wersję dla koła, <code>Pole(2, 3)</code> – dla prostokąta, a <code>Pole(4)</code> – wersję z <code>int</code>.</p>
<p>Metody <b>nie można</b> przeciążyć samym typem wyniku – dwie metody <code>int Licz(int x)</code> i <code>double Licz(int x)</code> to błąd <code>CS0111</code>. Przeciążeń używasz cały czas: <code>MessageBox.Show</code> ma kilkanaście wersji, a <code>Convert.ToInt32</code> przyjmuje string, double, bool…</p>`,
      `<p><b>Overloading</b> means several methods with <b>the same name</b> but different <b>parameters</b> (a different count or different types). The compiler picks the version that matches the arguments:</p>
<pre>double Area(double r) =&gt; Math.PI * r * r;          // circle
double Area(double a, double b) =&gt; a * b;          // rectangle
int Area(int a) =&gt; a * a;                          // square (int)</pre>
<p><code>Area(2.0)</code> calls the circle version, <code>Area(2, 3)</code> – the rectangle one, and <code>Area(4)</code> – the <code>int</code> version.</p>
<p>A method <b>cannot</b> be overloaded by the result type alone – two methods <code>int Count(int x)</code> and <code>double Count(int x)</code> are error <code>CS0111</code>. You use overloads all the time: <code>MessageBox.Show</code> has over a dozen versions, and <code>Convert.ToInt32</code> accepts a string, double, bool…</p>`],
      ex: [
        EX(WIN(c`    <StackPanel Margin="12">
        <TextBlock x:Name="wynik" FontSize="18"/>
    </StackPanel>`, 'Kalkulator pól', 200, 340), CSF(c`wynik.Text = $"Pole koła r=1: {Pole(1.0):F2}\n" +
             $"Pole prostokąta 2×3: {Pole(2.0, 3.0)}\n" +
             $"Pole kwadratu 4: {Pole(4)}";`, c`double Pole(double r) => Math.PI * r * r;
double Pole(double a, double b) => a * b;
int Pole(int a) => a * a;`), { s: 'machine', name: 'Pole(…)', inp: ['1.0', '2.0, 3.0', '4'], out: '3.14 | 6 | 16', cap: ['Jedna nazwa, trzy maszyny: kompilator patrzy na argumenty i wybiera właściwą wersję metody Pole.', 'One name, three machines: the compiler looks at the arguments and picks the right version of Area.'] }),
      ],
      tasks: [
        Q(1, ['Czym muszą się różnić przeciążone metody?', 'How must overloaded methods differ?'], [['Listą parametrów (liczbą lub typami)', 'Their parameter list (count or types)'], ['Tylko typem wyniku', 'Only the result type'], ['Nazwą', 'Their name'], ['Niczym – wystarczy dopisać overload', 'Nothing – just add overload']], ['Kompilator rozpoznaje przeciążenia po parametrach. Sam typ wyniku nie wystarczy (CS0111).', 'The compiler tells overloads apart by their parameters. The result type alone is not enough (CS0111).']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Opis(5) + " " + Opis("5");`, c`string Opis(int x) => "liczba";
string Opis(string x) => "tekst";`), [['liczba tekst', 'number text'], ['liczba liczba', 'number number'], ['tekst tekst', 'text text'], ['5 5', '5 5']], ['5 to int, "5" to string – każde wywołanie trafia do innej wersji.', '5 is an int, "5" is a string – each call goes to a different version.'], { en: { code: MW(c`result.Text = Describe(5) + " " + Describe("5");`, c`string Describe(int x) => "number";
string Describe(string x) => "text";`) } }),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Dodaj(1, 2) + "|" + Dodaj(1, 2, 3) + "|" + Dodaj(1.5, 2);`, c`int Dodaj(int a, int b) => a + b;
int Dodaj(int a, int b, int c) => a + b + c;
double Dodaj(double a, double b) => a + b + 100;`), ['3|6|103.5', '3|6|3.5', '3|3|103.5', '6|6|103.5'], ['1.5 to double, więc Dodaj(1.5, 2) wybiera wersję z double (int 2 zamienia się na double).', '1.5 is a double, so Add(1.5, 2) picks the double version (the int 2 becomes a double).']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`wynik.Text = Kwadrat(3).ToString();`, c`int Kwadrat(int x) => x * x;
double Kwadrat(int x) => x * x;`), ['CS0111', 'CS0161', 'CS0029', 'CS1501'], ['Dwie metody o tych samych parametrach to ta sama sygnatura – typ wyniku nie wystarcza (CS0111).', 'Two methods with the same parameters have the same signature – the result type is not enough (CS0111).']),
        WF(3, ['Uzupełnij typ parametru drugiego przeciążenia, tak aby <code>Powitaj("Kapi", 3)</code> zadziałało.', 'Fill in the type of the second overload\'s parameter so that <code>Greet("Kapi", 3)</code> works.'], MW(c`wynik.Text = Powitaj("Kapi") + " " + Powitaj("Kapi", 3);`, c`string Powitaj(string imie) => "Hej " + imie;
string Powitaj(string imie, ___ ile) => "Hej " + imie + new string('!', ile);`), [['int']], ['new string(\'!\', ile) potrzebuje liczby całkowitej.', 'new string(\'!\', count) needs an integer.'], { expect: 'Hej Kapi Hej Kapi!!!' }),
      ],
    },
    {
      id: 'rekurencja', title: ['Rekurencja', 'Recursion'],
      theory: [`<p><b>Rekurencja</b> to sytuacja, gdy metoda <b>wywołuje samą siebie</b> dla mniejszego problemu. Każda rekurencja potrzebuje:</p>
<ul><li><b>warunku stopu</b> (przypadku bazowego) – kiedy przestajemy się wywoływać,</li>
<li><b>kroku rekurencyjnego</b> – wywołania dla mniejszych danych, które zbliża nas do stopu.</li></ul>
<pre>long Silnia(int n)
{
    if (n &lt;= 1) return 1;          // stop
    return n * Silnia(n - 1);      // krok
}</pre>
<p><code>Silnia(4)</code> = 4 · <code>Silnia(3)</code> = 4 · 3 · <code>Silnia(2)</code> = … = 24. Każde wywołanie czeka na <b>stosie wywołań</b>, aż mniejsze się skończy. Bez warunku stopu stos się przepełni – <code>StackOverflowException</code>.</p>
<p>Rekurencyjnie łatwo zapisać m.in. silnię, potęgę, ciąg Fibonacciego, NWD (algorytm Euklidesa) czy przeszukiwanie drzewa elementów okna (każda kontrolka może mieć dzieci!).</p>`,
      `<p><b>Recursion</b> happens when a method <b>calls itself</b> for a smaller problem. Every recursion needs:</p>
<ul><li>a <b>stop condition</b> (base case) – when we stop calling ourselves,</li>
<li>a <b>recursive step</b> – a call for smaller data that gets us closer to the stop.</li></ul>
<pre>long Factorial(int n)
{
    if (n &lt;= 1) return 1;            // stop
    return n * Factorial(n - 1);     // step
}</pre>
<p><code>Factorial(4)</code> = 4 · <code>Factorial(3)</code> = 4 · 3 · <code>Factorial(2)</code> = … = 24. Each call waits on the <b>call stack</b> until the smaller one finishes. Without a stop condition the stack overflows – <code>StackOverflowException</code>.</p>
<p>Recursion makes it easy to write factorial, power, the Fibonacci sequence, GCD (Euclid's algorithm) or a search through a window's element tree (every control can have children!).</p>`],
      ex: [
        EX(XIO, CSF('', c`long Silnia(int n)
{
    if (n <= 1) return 1;          // warunek stopu
    return n * Silnia(n - 1);      // krok rekurencyjny
}

private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int n = int.Parse(pole.Text);
    wynik.Text = $"{n}! = {Silnia(n)}";
}`), { s: 'stack', frames: ['Silnia(4)', 'Silnia(3)', 'Silnia(2)', 'Silnia(1)'], rets: ['24', '6', '2', '1'], cap: ['Kapi schodzi po stosie wywołań aż do Silnia(1), a potem wraca, mnożąc wyniki: 1 → 2 → 6 → 24.', 'Kapi goes down the call stack to Factorial(1), then comes back multiplying the results: 1 → 2 → 6 → 24.'] }, { act: "ui.type('pole', '4'); ui.click('przycisk')", sceneEn: { frames: ['Factorial(4)', 'Factorial(3)', 'Factorial(2)', 'Factorial(1)'] } }),
      ],
      tasks: [
        Q(1, ['Co musi mieć każda metoda rekurencyjna, żeby się zakończyła?', 'What must every recursive method have so that it ends?'], [['Warunek stopu (przypadek bazowy)', 'A stop condition (base case)'], ['Pętlę for', 'A for loop'], ['Parametr typu string', 'A string parameter'], ['Słowo static', 'The word static']], ['Bez warunku stopu metoda wywołuje się bez końca, aż przepełni się stos.', 'Without a stop condition the method calls itself forever until the stack overflows.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Suma(4).ToString();`, c`int Suma(int n)
{
    if (n == 0) return 0;
    return n + Suma(n - 1);
}`), ['10', '4', '24', '0'], ['4 + 3 + 2 + 1 + 0 = 10.', '4 + 3 + 2 + 1 + 0 = 10.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Potega(2, 5).ToString();`, c`int Potega(int a, int n)
{
    if (n == 0) return 1;
    return a * Potega(a, n - 1);
}`), ['32', '10', '25', '64'], ['2⁵ = 2·2·2·2·2 = 32. Stop przy n == 0 (a⁰ = 1).', '2⁵ = 2·2·2·2·2 = 32. Stop at n == 0 (a⁰ = 1).']),
        WE(2, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`wynik.Text = Odliczanie(3);`, c`string Odliczanie(int n)
{
    return n + " " + Odliczanie(n - 1);
}`), ['StackOverflowException', 'CS0161', 'IndexOutOfRangeException', 'FormatException'], ['Brakuje warunku stopu – metoda wywołuje się w nieskończoność i przepełnia stos.', 'The stop condition is missing – the method calls itself forever and overflows the stack.']),
        WF(3, ['Uzupełnij algorytm Euklidesa (NWD) w wersji rekurencyjnej.', 'Fill in the recursive version of Euclid\'s algorithm (GCD).'], MW(c`wynik.Text = Nwd(48, 18).ToString();`, c`int Nwd(int a, int b)
{
    if (b == 0) return ___;
    return Nwd(b, a ___ b);
}`), [['a'], ['%']], ['NWD(a, b) = NWD(b, a % b), a gdy b = 0, wynikiem jest a. NWD(48, 18) = 6.', 'GCD(a, b) = GCD(b, a % b), and when b = 0 the result is a. GCD(48, 18) = 6.'], { expect: '6' }),
        WK(3, ['Napisz <b>rekurencyjną</b> metodę <code>int Fib(int n)</code> (Fib(0) = 0, Fib(1) = 1, Fib(n) = Fib(n−1) + Fib(n−2)). Po kliknięciu <code>przycisk</code> pokaż w <code>wynik</code> Fib(n) dla n z <code>pole</code>.', 'Write a <b>recursive</b> method <code>int Fib(int n)</code> (Fib(0) = 0, Fib(1) = 1, Fib(n) = Fib(n−1) + Fib(n−2)). After clicking <code>button</code> show Fib(n) in <code>result</code> for n from <code>box</code>.'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
          [XIO, CSF('', c`int Fib(int n)
{
    if (n < 2) return n;
    return Fib(n - 1) + Fib(n - 2);
}

private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    wynik.Text = Fib(int.Parse(pole.Text)).ToString();
}`)],
          "const src = app.files['MainWindow.xaml.cs']; const m = /int\\s+Fib\\s*\\([^)]*\\)\\s*\\{([\\s\\S]*?)\\n\\s{0,8}\\}/.exec(src); if (!m) return '«Brakuje metody int Fib(int n)|The method int Fib(int n) is missing»'; if (!/Fib\\s*\\(/.test(m[1])) return '«Fib ma wywoływać samą siebie (rekurencja)|Fib must call itself (recursion)»'; const T = (v, o) => { ui.type('pole', v); ui.click('przycisk'); const r = ui.text('wynik'); if (r !== o) throw new Error('Fib(' + v + ') «powinno dać|should give» ' + o + ', «jest|got» ' + r); }; try { T('0', '0'); T('1', '1'); T('2', '1'); T('7', '13'); T('10', '55'); } catch (e) { return e.message; } return '';",
          ['<code>if (n &lt; 2) return n; return Fib(n - 1) + Fib(n - 2);</code>', '<code>if (n &lt; 2) return n; return Fib(n - 1) + Fib(n - 2);</code>']),
      ],
    },
  ],
});
