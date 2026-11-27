// Więcej zadań na poziomach Odkrywca (1) i Praktyk (2) w działach 1 i 3–9 – tak, aby każdy dział miał ok. 15 + 15 zadań
// (jak działy WPF i KapiPasta - C#). Dopisywane funkcją MORE() na końcu lekcji – ID wcześniejszych zadań się nie zmieniają.

Object.assign(DICT, { parasol: 'umbrella', okulary: 'sunglasses', parasolokulary: 'umbrellasunglasses', Podwoj: 'Twice', Plus1: 'Plus1', Zmien: 'Change', Rok: 'Year', Przelicznik: 'Converter', NaKg: 'ToKg', Parzysta: 'IsEven', Odliczaj: 'CountDown', deszcz: 'rain', bilet: 'ticket', Jedz: 'Eat', Plyn: 'Swim' });
PH([['"wchodzi"', '"enters"'], ['"praca"', '"work"'], ['"ups"', '"oops"'], ['"So"', '"Sa"'], ['"Pn"', '"Mo"'], ['"Nd"', '"Su"']]);

/* ===== Dział 1: Start ===== */
MORE('hello', [
  Q(1, ['Czym jest <b>IDE</b>?', 'What is an <b>IDE</b>?'], [['Programem, który łączy edytor kodu, kompilator, projektant i debuger', 'A program that combines a code editor, compiler, designer and debugger'], ['Językiem programowania', 'A programming language'], ['Systemem operacyjnym', 'An operating system'], ['Rodzajem okna dialogowego', 'A kind of dialog window']], ['IDE = Integrated Development Environment, np. Visual Studio.', 'IDE = Integrated Development Environment, e.g. Visual Studio.']),
  Q(1, ['Które obciążenie (workload) zaznaczysz w instalatorze Visual Studio, żeby tworzyć aplikacje WPF?', 'Which workload do you tick in the Visual Studio installer to build WPF apps?'], [['Programowanie aplikacji klasycznych .NET', '.NET desktop development'], ['Programowanie gier w C++', 'Game development with C++'], ['Programowanie w Pythonie', 'Python development'], ['Node.js', 'Node.js development']], ['WPF jest częścią obciążenia „.NET desktop development”.', 'WPF is part of the ".NET desktop development" workload.']),
  XF(1, ['Uzupełnij atrybut, aby przycisk miał napis <code>OK</code>.', 'Fill in the attribute so the button shows <code>OK</code>.'], WIN(c`    <Button ___="OK" Width="100"/>`), [['Content']], ['Napis na przycisku to jego zawartość – właściwość Content.', 'A button caption is its content – the Content property.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = "Kapi";
wynik.Text = "Bob";`), ['Bob', 'Kapi', 'KapiBob', 'Kapi Bob'], ['Drugie przypisanie zastępuje pierwsze – = nie dokleja tekstu.', 'The second assignment replaces the first – = does not append text.']),
  Q(2, ['Jakim poleceniem w terminalu (np. w VS Code) utworzysz nowy projekt WPF?', 'Which terminal command (e.g. in VS Code) creates a new WPF project?'], ['dotnet new wpf', 'dotnet run wpf', 'npm init wpf', 'new WpfApp'], ['dotnet new wpf tworzy projekt, dotnet run go uruchamia.', 'dotnet new wpf creates the project, dotnet run starts it.']),
  WO(2, ['Przycisk kliknięto <b>trzy razy</b>. Co pokaże <code>wynik</code> (na starcie: „Kapi”)?', 'The button was clicked <b>three times</b>. What does <code>result</code> show (at start: "Kapi")?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    wynik.Text += "!";
}`), ['Kapi!!!', 'Kapi!', '!!!', 'Kapi'], ['Każde kliknięcie wywołuje metodę jeszcze raz i dokleja jeden wykrzyknik.', 'Each click calls the method again and appends one exclamation mark.'], { xaml: XBTN, act: "ui.click('przycisk'); ui.click('przycisk'); ui.click('przycisk')" }),
  XB(2, WIN(c`    <StackPanel Margin="10">
        <TextBlock Text="Kapi" FontSize="abc"/>
    </StackPanel>`), 'FontSize="abc"', '<TextBlock Text="Kapi" FontSize="20"/>', ['FontSize to liczba – „abc” nie jest poprawną wartością tej właściwości.', 'FontSize is a number – "abc" is not a valid value for it.']),
  WF(2, ['Uzupełnij typ drugiego parametru metody obsługi kliknięcia.', 'Fill in the type of the click handler\'s second parameter.'], MW('', c`private void Przycisk_Click(object sender, ___ e)
{
    wynik.Text = "Klik";
}`), [['RoutedEventArgs']], ['Zdarzenie Click przekazuje RoutedEventArgs – informacje o zdarzeniu.', 'The Click event passes RoutedEventArgs – information about the event.'], { xaml: XBTN, act: "ui.click('przycisk')", expect: 'Klik' }),
]);
MORE('struktura', [
  Q(1, ['Jak zaczyna się komentarz <b>dokumentujący</b> (z którego Visual Studio robi podpowiedzi)?', 'How does a <b>documentation</b> comment start (the one Visual Studio turns into tooltips)?'], ['///', '//', '/*', '#'], ['/// &lt;summary&gt;…&lt;/summary&gt; opisuje klasę lub metodę – IntelliSense pokazuje ten opis.', '/// &lt;summary&gt;…&lt;/summary&gt; describes a class or method – IntelliSense shows the description.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string imie = "Kapi";
string Imie = "Bob";
wynik.Text = imie + Imie;`), ['KapiBob', 'KapiKapi', 'BobBob', 'CS0128'], ['C# rozróżnia wielkość liter – imie i Imie to dwie różne zmienne.', 'C# is case-sensitive – name and Name are two different variables.']),
  Q(2, ['Co daje linia <code>using System.Windows.Controls;</code>?', 'What does the line <code>using System.Windows.Controls;</code> give you?'], [['Możesz pisać Button, TextBox, ListBox bez pełnej nazwy przestrzeni', 'You can write Button, TextBox, ListBox without the full namespace'], ['Instaluje bibliotekę z internetu', 'It installs a library from the internet'], ['Tworzy nowe okno', 'It creates a new window'], ['Włącza debuger', 'It turns on the debugger']], ['using skraca nazwy – zamiast System.Windows.Controls.Button piszesz Button.', 'using shortens names – instead of System.Windows.Controls.Button you write Button.']),
  WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`string tekst = 'Kapi';
wynik.Text = tekst;`), ['CS1012', 'CS1010', 'CS0029', 'CS1002'], ['Apostrofy są dla jednego znaku (char). Tekst zapisujemy w cudzysłowie: "Kapi" (CS1012 – za dużo znaków w literale znakowym).', 'Single quotes are for one character (char). Text goes in double quotes: "Kapi" (CS1012 – too many characters in a character literal).']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = "Ka" + "pi" + 2 + 0 + 2 + 6;`), ['Kapi2026', 'Kapi10', 'Kapi 2026', 'CS0019'], ['Najpierw powstaje tekst "Kapi", potem każda liczba jest doklejana jako tekst – nie dodawana.', 'First the text "Kapi" is built, then each number is appended as text – not added.']),
  Q(2, ['Którą nazwę metody zapisano zgodnie z konwencją C#?', 'Which method name follows the C# convention?'], [['PoliczSume', 'CountSum'], ['policzSume', 'countSum'], ['POLICZ_SUME', 'COUNT_SUM'], ['policz_sume', 'count_sum']], ['Metody i klasy – PascalCase (każde słowo wielką literą), zmienne lokalne – camelCase.', 'Methods and classes – PascalCase (each word capitalised), local variables – camelCase.']),
  Q(2, ['Co robi skrót <b>Ctrl+Shift+B</b> w Visual Studio?', 'What does <b>Ctrl+Shift+B</b> do in Visual Studio?'], [['Kompiluje rozwiązanie bez uruchamiania', 'Builds the solution without running it'], ['Uruchamia z debugerem', 'Runs with the debugger'], ['Zamyka projekt', 'Closes the project'], ['Formatuje kod', 'Formats the code']], ['Kompilacja pokaże błędy w Liście błędów, zanim uruchomisz program.', 'Building shows errors in the Error List before you run the program.']),
]);

/* ===== Dział 3: Dane ===== */
MORE('zmienne', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int a = 3;
int b = a;
a = 10;
wynik.Text = b.ToString();`), ['3', '10', '13', '0'], ['b dostało KOPIĘ wartości a (3). Późniejsza zmiana a nie zmienia b.', 'b got a COPY of a\'s value (3). Changing a later does not change b.']),
  Q(1, ['Jakiego typu użyjesz dla odpowiedzi „tak/nie” (np. czy kapibara jest głodna)?', 'Which type do you use for a "yes/no" answer (e.g. is the capybara hungry)?'], ['bool', 'string', 'char', 'int'], ['bool przechowuje true albo false.', 'bool stores true or false.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var x = 5 / 2;
var y = 5 / 2.0;
wynik.Text = x + " " + y;`), ['2 2.5', '2.5 2.5', '2 2', '2.5 2'], ['var bierze typ z wyrażenia: 5 / 2 to int (2), 5 / 2.0 to double (2.5).', 'var takes the type from the expression: 5 / 2 is an int (2), 5 / 2.0 is a double (2.5).']),
  WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`int liczba;
wynik.Text = liczba.ToString();`), ['CS0165', 'CS0103', 'CS0029', 'NullReferenceException'], ['Zmienna lokalna nie ma wartości, dopóki jej nie przypiszesz (CS0165).', 'A local variable has no value until you assign one (CS0165).']),
]);
MORE('konwersje', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = (int.Parse("12") + 3).ToString();`), ['15', '123', '12 3', 'CS0029'], ['int.Parse zamienia "12" na liczbę 12, więc 12 + 3 = 15.', 'int.Parse turns "12" into the number 12, so 12 + 3 = 15.']),
  WF(1, ['Uzupełnij: zamień tekst „2.5” na liczbę z ułamkiem.', 'Fill in: turn the text "2.5" into a number with a fraction.'], MW(c`double d = ___.Parse("2.5");
wynik.Text = (d * 2).ToString();`), [['double']], ['double.Parse zamienia tekst na double.', 'double.Parse turns text into a double.'], { expect: '5' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = $"{7.5:F2} {3.14159:F1}";`), ['7.50 3.1', '7.5 3.14', '7.50 3.14', '8 3'], ['Format F2 = dokładnie 2 miejsca po przecinku, F1 = jedno (z zaokrągleniem).', 'Format F2 = exactly 2 decimal places, F1 = one (rounded).']),
  WB(2, MW(c`string tekst = "12";
int liczba = tekst;
wynik.Text = (liczba * 2).ToString();`), 'int liczba = tekst;', 'int liczba = int.Parse(tekst);', ['Tekstu nie da się wpisać do int bez konwersji (CS0029) – potrzebny jest int.Parse.', 'Text cannot go into an int without conversion (CS0029) – int.Parse is needed.']),
]);
MORE('operatory', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int x = 10;
x -= 3;
x *= 2;
wynik.Text = x.ToString();`), ['14', '17', '7', '20'], ['10 − 3 = 7, potem 7 · 2 = 14.', '10 − 3 = 7, then 7 · 2 = 14.']),
  Q(1, ['Który operator daje <b>resztę z dzielenia</b>?', 'Which operator gives the <b>remainder</b> of a division?'], ['%', '/', '\\', '#'], ['7 % 3 = 1, bo 7 = 2 · 3 + 1.', '7 % 3 = 1, because 7 = 2 · 3 + 1.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = (10 > 5 && 3 > 4) + " " + (10 > 5 || 3 > 4) + " " + !(1 == 1);`), ['False True False', 'True True False', 'False False True', 'True False True'], ['&& wymaga obu prawd, || wystarczy jedna, ! odwraca wartość.', '&& needs both to be true, || needs just one, ! flips the value.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string a = "Ka";
a += "pi";
wynik.Text = a + a.Length;`), ['Kapi4', 'Kapi2', 'KaKapi4', 'Kapi 4'], ['+= dokleja tekst ("Kapi"), Length to 4 znaki.', '+= appends text ("Kapi"), Length is 4 characters.']),
]);

/* ===== Dział 4: Sterowanie ===== */
MORE('warunki', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`bool deszcz = true;
wynik.Text = deszcz ? "parasol" : "okulary";`), [['parasol', 'umbrella'], ['okulary', 'sunglasses'], 'True', ['parasolokulary', 'umbrellasunglasses']], ['Warunek jest prawdziwy, więc operator ?: wybiera pierwszą wartość.', 'The condition is true, so the ?: operator picks the first value.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int x = 10;
if (x > 5) wynik.Text = "A";
if (x > 8) wynik.Text = "B";`), ['B', 'A', 'AB', 'BA'], ['To dwa osobne if (bez else) – oba się wykonują, a drugie przypisanie nadpisuje pierwsze.', 'These are two separate ifs (no else) – both run and the second assignment overwrites the first.']),
  Q(1, ['Który operator oznacza „<b>nie równa się</b>”?', 'Which operator means "<b>not equal</b>"?'], ['!=', '<>', '=!', '~='], ['!= to zaprzeczenie ==.', '!= is the opposite of ==.']),
  WO(2, ['Zaznaczono pole <code>zgoda</code> i kliknięto przycisk. Co pokaże <code>wynik</code>?', 'The <code>agree</code> box was ticked and the button clicked. What does <code>result</code> show?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    if (zgoda.IsChecked == true)
        wynik.Text = "tak";
    else
        wynik.Text = "nie";
}`), ['tak', 'nie', 'True', 'takNie'], ['IsChecked zaznaczonego CheckBoxa to true.', 'IsChecked of a ticked CheckBox is true.'], { xaml: XAGE, act: "ui.click('zgoda'); ui.click('przycisk')" }),
  WF(2, ['Uzupełnij operator: kapibara wchodzi tylko wtedy, gdy ma co najmniej 18 lat <b>i</b> bilet.', 'Fill in the operator: the capybara enters only if it is at least 18 <b>and</b> has a ticket.'], MW(c`int wiek = 20;
bool bilet = true;
if (wiek >= 18 ___ bilet)
    wynik.Text = "wchodzi";
else
    wynik.Text = "stop";`), [['&&']], ['„i” to &&: oba warunki muszą być prawdziwe.', '"and" is &&: both conditions must be true.'], { expect: 'wchodzi', en: { expect: 'enters' } }),
  WB(2, MW(c`int x = 3;
wynik.Text = "malo";
if (x > 5);
    wynik.Text = "duzo";`), 'if (x > 5);', 'if (x > 5)', ['Średnik po if kończy instrukcję – if steruje „pustą instrukcją”, a następna linia wykonuje się zawsze.', 'A semicolon after if ends the statement – the if controls an "empty statement" and the next line always runs.'], { noerr: true, expect: 'malo', q: ['Dla x = 3 okno powinno pokazać <code>malo</code>. Kliknij linię z błędem.', 'For x = 3 the window should show <code>few</code>. Click the line with the bug.'] }),
]);
MORE('wybor', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string d = "So";
switch (d)
{
    case "Pn": wynik.Text = "praca"; break;
    case "So":
    case "Nd": wynik.Text = "weekend"; break;
    default: wynik.Text = "?"; break;
}`), ['weekend', 'praca', '?', 'So'], ['switch działa też dla napisów. "So" trafia do etykiety wspólnej z "Nd".', 'switch works for strings too. "Sa" lands on the label shared with "Su".']),
  Q(1, ['Czym kończy się zwykle każda gałąź <code>case</code> w C#?', 'What usually ends every <code>case</code> branch in C#?'], ['break;', 'end;', 'stop;', 'continue;'], ['break wychodzi ze switch. Bez niego kompilator zgłosi CS0163.', 'break leaves the switch. Without it the compiler reports CS0163.']),
  WO(2, ['W ComboBoxie wybrano <b>Niedzielę</b> (indeks 6). Co pokaże <code>wynik</code>?', '<b>Sunday</b> (index 6) was picked in the ComboBox. What does <code>result</code> show?'], MW('', c`private void Wybor_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    wynik.Text = wybor.SelectedIndex switch
    {
        0 or 1 or 2 or 3 or 4 => "praca",
        _ => "weekend"
    };
}`), ['weekend', 'praca', '6', 'Niedziela'], ['6 nie pasuje do wzorca 0 or 1 or … 4, więc zadziała _.', '6 does not match 0 or 1 or … 4, so _ is used.'], { xaml: XDAY, act: "ui.select('wybor', 6)" }),
  WF(2, ['Uzupełnij słowo kluczowe wyrażenia wyboru.', 'Fill in the keyword of the selection expression.'], MW(c`int ocena = 6;
wynik.Text = ocena ___
{
    6 => "A",
    _ => "B"
};`), [['switch']], ['wartość switch { wzorzec => wynik, … } to wyrażenie switch.', 'value switch { pattern => result, … } is a switch expression.'], { expect: 'A' }),
]);
MORE('petle', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int n = 1;
while (n < 50)
    n *= 2;
wynik.Text = n.ToString();`), ['64', '32', '50', '128'], ['1, 2, 4, 8, 16, 32, 64 – przy 64 warunek n < 50 jest fałszywy.', '1, 2, 4, 8, 16, 32, 64 – at 64 the condition n < 50 is false.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
for (int i = 10; i > 0; i -= 3)
    s += i + " ";
wynik.Text = s;`), ['10 7 4 1', '10 7 4 1 -2', '10 7 4', '9 6 3'], ['Pętla może liczyć w dół: 10, 7, 4, 1 – następne −2 nie spełnia i > 0.', 'A loop can count down: 10, 7, 4, 1 – the next −2 fails i > 0.']),
  WF(1, ['Uzupełnij słowo kluczowe pętli, która przechodzi po każdym elemencie tablicy.', 'Fill in the keyword of the loop that visits every element of an array.'], MW(c`string[] imiona = { "Kapi", "Bob" };
___ (string s in imiona)
    lista.Items.Add(s);
wynik.Text = lista.Items.Count.ToString();`), [['foreach']], ['foreach (typ x in kolekcja) – po kolei każdy element.', 'foreach (type x in collection) – each element in turn.'], { xaml: XLIST0, expect: '2' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int i = 0;
while (true)
{
    i += 3;
    if (i > 10) break;
}
wynik.Text = i.ToString();`), ['12', '10', '9', '13'], ['while (true) kręci się, aż break ją przerwie: 3, 6, 9, 12 → 12 > 10.', 'while (true) spins until break stops it: 3, 6, 9, 12 → 12 > 10.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`for (int a = 1; a <= 3; a++)
    for (int b = 1; b <= 2; b++)
        lista.Items.Add(a * b);
wynik.Text = lista.Items.Count + " " + lista.Items[5];`), ['6 6', '5 6', '6 5', '6 3'], ['3 · 2 = 6 pozycji: 1, 2, 2, 4, 3, 6. Pozycja o indeksie 5 (szósta) to 6.', '3 · 2 = 6 items: 1, 2, 2, 4, 3, 6. The item at index 5 (sixth) is 6.'], { xaml: XLIST0 }),
  WK(2, ['Odliczanie: po kliknięciu <code>przycisk</code> wyczyść <code>lista</code> i dodaj liczby od n w dół do 1 (n z <code>pole</code>), a w <code>wynik</code> pokaż <code>Start!</code>.', 'Countdown: after clicking <code>button</code> clear <code>list</code> and add the numbers from n down to 1 (n from <code>box</code>), and show <code>Go!</code> in <code>result</code>.'],
    [XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
    [XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int n = int.Parse(pole.Text);
    lista.Items.Clear();
    for (int i = n; i >= 1; i--)
        lista.Items.Add(i);
    wynik.Text = "Start!";
}`)],
    "const T = n => { ui.type('pole', String(n)); ui.click('przycisk'); const it = ui.el('lista').items.map(x => app.it.str(x)).join(','); const exp = []; for (let i = n; i >= 1; i--) exp.push(i); if (it !== exp.join(',')) throw new Error('«Dla n =|For n =» ' + n + ' «lista powinna być|the list should be» ' + exp.join(', ') + ' «a jest|but is» ' + it.split(',').join(', ')); if (ui.text('wynik') !== 'Start!') throw new Error('«wynik ma pokazać Start!|result should show Go!»'); }; try { T(5); T(1); T(3); } catch (e) { return e.message; } return '';",
    ['<code>for (int i = n; i &gt;= 1; i--) lista.Items.Add(i);</code> – pamiętaj o <code>lista.Items.Clear()</code> przed pętlą.', '<code>for (int i = n; i &gt;= 1; i--) list.Items.Add(i);</code> – remember <code>list.Items.Clear()</code> before the loop.']),
]);

/* ===== Dział 5: Metody ===== */
MORE('metody1', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Podwoj(21).ToString();`, c`int Podwoj(int x) => x * 2;`), ['42', '21', '212', '23'], ['Podwoj(21) zwraca 21 · 2.', 'Twice(21) returns 21 · 2.']),
  Q(1, ['Czym różni się <b>parametr</b> od <b>argumentu</b>?', 'What is the difference between a <b>parameter</b> and an <b>argument</b>?'], [['Parametr jest w definicji metody, argument – wartość podana przy wywołaniu', 'A parameter is in the method definition, an argument is the value passed in the call'], ['To dokładnie to samo', 'They are exactly the same'], ['Argument jest zawsze typu string', 'An argument is always a string'], ['Parametr to wynik metody', 'A parameter is the result of a method']], ['int Kwadrat(int x) – x to parametr; Kwadrat(4) – 4 to argument.', 'int Square(int x) – x is the parameter; Square(4) – 4 is the argument.']),
  WF(1, ['Uzupełnij typ wyniku metody, która niczego nie zwraca.', 'Fill in the result type of a method that returns nothing.'], MW(c`Pokaz("Kapi");`, c`___ Pokaz(string t)
{
    wynik.Text = t;
}`), [['void']], ['Metoda tylko coś robi (ustawia tekst), nic nie oddaje – void.', 'The method only does something (sets text) and returns nothing – void.'], { expect: 'Kapi' }),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Plus1(Plus1(5)).ToString();`, c`int Plus1(int x) => x + 1;`), ['7', '6', '5', '11'], ['Najpierw wewnętrzne Plus1(5) = 6, potem Plus1(6) = 7.', 'First the inner Plus1(5) = 6, then Plus1(6) = 7.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Zmien();
wynik.Text = x.ToString();`, c`void Zmien()
{
    int x = 5;
    x++;
}`, '', c`int x = 1;`), ['1', '6', '5', '2'], ['W metodzie powstaje NOWA zmienna lokalna x, która zasłania pole. Pole x zostaje równe 1.', 'The method creates a NEW local x that hides the field. The field x stays 1.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Powitaj() + "|" + Powitaj("Bob");`, c`string Powitaj(string imie = "Kapi") => "Hej " + imie;`), ['Hej Kapi|Hej Bob', 'Hej |Hej Bob', 'Hej Bob|Hej Bob', 'CS7036'], ['Parametr domyślny można pominąć – wtedy dostaje wartość "Kapi".', 'A default parameter can be omitted – then it gets the value "Kapi".']),
  WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`wynik.Text = Kwadrat("3").ToString();`, c`int Kwadrat(int x) => x * x;`), ['CS1503', 'CS0029', 'CS7036', 'FormatException'], ['Metoda oczekuje int, a dostała string (CS1503). Kompilator nie zamienia typów sam.', 'The method expects an int but got a string (CS1503). The compiler does not convert types by itself.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Parzysta(4) + " " + Parzysta(7);`, c`bool Parzysta(int n) => n % 2 == 0;`), ['True False', 'False True', 'True True', '0 1'], ['Metoda zwraca bool – wynik porównania n % 2 == 0.', 'The method returns a bool – the result of n % 2 == 0.']),
]);
MORE('przeciazanie', [
  Q(1, ['Co to jest <b>przeciążanie</b> metod?', 'What is method <b>overloading</b>?'], [['Kilka metod o tej samej nazwie, ale z różnymi parametrami', 'Several methods with the same name but different parameters'], ['Metoda, która wykonuje się za długo', 'A method that runs too long'], ['Wywołanie metody w pętli', 'Calling a method in a loop'], ['Metoda bez parametrów', 'A method with no parameters']], ['Np. Pole(double r) i Pole(double a, double b).', 'E.g. Area(double r) and Area(double a, double b).']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Max(3, 9) + " " + Max(3, 9, 5);`, c`int Max(int a, int b) => a > b ? a : b;
int Max(int a, int b, int c) => Max(Max(a, b), c);`), ['9 9', '9 5', '3 9', '9 3'], ['Wersja trzyparametrowa korzysta z dwuparametrowej.', 'The three-parameter version uses the two-parameter one.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Opis(5) + Opis(5.0) + Opis("5");`, c`string Opis(int x) => "i";
string Opis(double x) => "d";
string Opis(string x) => "s";`), ['ids', 'iis', 'dds', 'sss'], ['5 to int, 5.0 to double, "5" to string – każde wywołanie trafia do swojej wersji.', '5 is an int, 5.0 a double, "5" a string – each call goes to its own version.']),
  WF(2, ['Uzupełnij parametr drugiej wersji metody tak, by <code>Pole(2.0, 3.0)</code> liczyło prostokąt.', 'Fill in the second version\'s parameter so that <code>Area(2.0, 3.0)</code> computes a rectangle.'], MW(c`wynik.Text = Pole(2.0, 3.0).ToString();`, c`double Pole(double a) => a * a;
double Pole(double a, ___ b) => a * b;`), [['double']], ['Dwa parametry double – druga wersja metody Pole.', 'Two double parameters – the second version of Area.'], { expect: '6' }),
]);
MORE('rekurencja', [
  Q(1, ['Co się stanie, gdy metoda rekurencyjna <b>nie ma warunku stopu</b>?', 'What happens when a recursive method <b>has no stop condition</b>?'], [['Wywołuje się bez końca, aż przepełni się stos (StackOverflowException)', 'It calls itself forever until the stack overflows (StackOverflowException)'], ['Zwróci 0', 'It returns 0'], ['Kompilator jej nie skompiluje', 'The compiler will not compile it'], ['Wykona się dokładnie raz', 'It runs exactly once']], ['Każde wywołanie zajmuje miejsce na stosie – w końcu go zabraknie.', 'Every call takes space on the stack – eventually it runs out.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Odliczaj(3);`, c`string Odliczaj(int n)
{
    if (n == 0) return "Start!";
    return n + " " + Odliczaj(n - 1);
}`), ['3 2 1 Start!', 'Start! 1 2 3', '3 2 1 0', '3 Start!'], ['Każde wywołanie dokleja swoją liczbę przed wynikiem mniejszego odliczania.', 'Each call puts its number in front of the smaller countdown.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Fib(6).ToString();`, c`int Fib(int n)
{
    if (n < 2) return n;
    return Fib(n - 1) + Fib(n - 2);
}`), ['8', '6', '5', '13'], ['0, 1, 1, 2, 3, 5, 8 – Fib(6) = 8.', '0, 1, 1, 2, 3, 5, 8 – Fib(6) = 8.']),
  WB(2, MW(c`wynik.Text = Silnia(5).ToString();`, c`int Silnia(int n)
{
    return n * Silnia(n - 1);
}`), 'return n * Silnia(n - 1);', 'return n <= 1 ? 1 : n * Silnia(n - 1);', ['Brakuje warunku stopu – metoda wywołuje się bez końca. Dla n ≤ 1 trzeba zwrócić 1.', 'The stop condition is missing – the method calls itself forever. For n ≤ 1 it must return 1.'], { runtime: true, cause: true, expect: '120', q: ['Po uruchomieniu okno się zamyka z wyjątkiem StackOverflowException. Kliknij linię, którą trzeba poprawić (Silnia(5) = 120).', 'After starting, the window closes with a StackOverflowException. Click the line to fix (Factorial(5) = 120).'] }),
]);

/* ===== Dział 6: Klasy ===== */
MORE('klasy1', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var a = new Kapibara();
var b = new Kapibara();
a.Wiek = 3;
b.Wiek = 5;
wynik.Text = (a.Wiek + b.Wiek).ToString();`, '', KAPI_CLS), ['8', '5', '3', '10'], ['Każdy obiekt ma własne pola: 3 + 5.', 'Each object has its own fields: 3 + 5.']),
  Q(1, ['Czym jest <b>pole</b> klasy?', 'What is a class <b>field</b>?'], [['Zmienną należącą do obiektu (jego dane)', 'A variable that belongs to the object (its data)'], ['Metodą bez parametrów', 'A method with no parameters'], ['Plikiem z kodem', 'A code file'], ['Kontrolką TextBox', 'A TextBox control']], ['Pola przechowują stan obiektu, np. Imie i Wiek kapibary.', 'Fields hold the object\'s state, e.g. a capybara\'s Name and Age.']),
  WF(1, ['Uzupełnij znak, którym odwołujemy się do składowej obiektu.', 'Fill in the character used to reach an object\'s member.'], MW(c`var k = new Kapibara();
k___Imie = "Kapi";
wynik.Text = k.Imie;`, '', KAPI_CLS), [['.']], ['Kropka: obiekt.Składowa.', 'A dot: object.Member.'], { expect: 'Kapi' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var stado = new List<Kapibara>();
for (int i = 0; i < 3; i++)
    stado.Add(new Kapibara { Wiek = i });
wynik.Text = stado.Count + " " + stado[2].Wiek;`, '', KAPI_CLS), ['3 2', '3 3', '2 2', '3 0'], ['Trzy nowe obiekty z wiekiem 0, 1, 2. Element o indeksie 2 ma wiek 2.', 'Three new objects with ages 0, 1, 2. The element at index 2 has age 2.']),
]);
MORE('konstruktory', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara();
wynik.Text = k.Wiek.ToString();`, '', c`class Kapibara
{
    public int Wiek = 1;
    public Kapibara()
    {
        Wiek += 2;
    }
}`), ['3', '1', '2', '0'], ['Najpierw inicjator pola (1), potem konstruktor dodaje 2.', 'First the field initialiser (1), then the constructor adds 2.']),
  Q(1, ['Jaki typ wyniku ma konstruktor?', 'What result type does a constructor have?'], [['Żadnego – nawet void', 'None – not even void'], ['void', 'void'], ['object', 'object'], ['Taki jak nazwa klasy', 'The same as the class name']], ['Konstruktor ma nazwę klasy i nie ma typu wyniku.', 'A constructor has the class name and no result type.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara(4);
wynik.Text = k.wiek.ToString();`, '', c`class Kapibara
{
    public int wiek;
    public Kapibara(int wiek)
    {
        wiek = wiek;
    }
}`), ['0', '4', '8', 'CS0128'], ['Parametr wiek zasłania pole – wiek = wiek przypisuje parametr do samego siebie. Pole zostaje 0. Trzeba this.wiek = wiek.', 'The parameter age hides the field – age = age assigns the parameter to itself. The field stays 0. Use this.age = age.']),
  WF(2, ['Uzupełnij słowo, które wskazuje na pole <b>obiektu</b>, a nie na parametr.', 'Fill in the word that points to the object\'s <b>field</b>, not the parameter.'], MW(c`var k = new Kapibara(4);
wynik.Text = k.wiek.ToString();`, '', c`class Kapibara
{
    public int wiek;
    public Kapibara(int wiek)
    {
        ___.wiek = wiek;
    }
}`), [['this']], ['this to bieżący obiekt – this.wiek to pole, samo wiek – parametr.', 'this is the current object – this.age is the field, plain age – the parameter.'], { expect: '4' }),
]);
MORE('hermetyzacja', [
  Q(1, ['Do czego służą akcesory <code>get</code> i <code>set</code> właściwości?', 'What are a property\'s <code>get</code> and <code>set</code> accessors for?'], [['get – odczyt wartości, set – zapis (z możliwością sprawdzenia)', 'get – reading the value, set – writing it (with optional checks)'], ['get – tworzy obiekt, set – go usuwa', 'get – creates the object, set – deletes it'], ['Oba tylko do odczytu', 'Both are read-only'], ['Do obsługi kliknięć', 'For handling clicks']], ['W set nowa wartość to value – można ją sprawdzić przed zapisaniem.', 'In set the new value is value – you can check it before storing.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara();
k.Imie = "Bob";
wynik.Text = k.Imie.ToUpper();`, '', c`class Kapibara
{
    public string Imie { get; set; }
}`), ['BOB', 'Bob', 'bob', 'Imie'], ['Właściwość automatyczna zapamiętuje "Bob", ToUpper zamienia na wielkie litery.', 'The auto-property stores "Bob", ToUpper makes it upper case.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara { Rok = 2023 };
wynik.Text = k.Wiek.ToString();`, '', c`class Kapibara
{
    public int Rok { get; set; }
    public int Wiek => 2026 - Rok;
}`), ['3', '2023', '2026', '0'], ['Wiek to właściwość wyliczana (tylko get) – liczy się przy każdym odczycie.', 'Age is a computed property (get only) – it is calculated on every read.']),
  WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Kapibara();
k.Wiek = 5;`, '', c`class Kapibara
{
    public int Wiek => 3;
}`), ['CS0200', 'CS0272', 'CS0122', 'CS0131'], ['Właściwość ma tylko get – jest tylko do odczytu (CS0200).', 'The property has only get – it is read-only (CS0200).']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = Przelicznik.NaKg(2500).ToString();`, '', c`static class Przelicznik
{
    public static double NaKg(double gramy) => gramy / 1000;
}`), ['2.5', '2500', '2', '0.4'], ['Klasa statyczna (jak Math) – metodę wołamy przez nazwę klasy, bez new.', 'A static class (like Math) – we call the method through the class name, without new.']),
]);

/* ===== Dział 7: Dziedziczenie, polimorfizm, interfejsy ===== */
MORE('dziedzicz', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara();
k.Imie = "Kapi";
wynik.Text = k.Imie;`, '', c`class Zwierze
{
    public string Imie;
}

class Kapibara : Zwierze { }`), ['Kapi', 'CS1061', 'Zwierze', 'null'], ['Kapibara dziedziczy pole Imie z klasy Zwierze, choć sama nic nie deklaruje.', 'Capybara inherits the Name field from Animal, even though it declares nothing itself.']),
  Q(1, ['Jak nazywa się klasa, z której <b>dziedziczymy</b>?', 'What do we call the class we <b>inherit from</b>?'], [['Klasa bazowa', 'The base class'], ['Klasa pochodna', 'The derived class'], ['Klasa statyczna', 'A static class'], ['Klasa zaprzyjaźniona', 'A friend class']], ['class Kapibara : Zwierze – Zwierze to klasa bazowa, Kapibara – pochodna.', 'class Capybara : Animal – Animal is the base class, Capybara – the derived one.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara();
wynik.Text = k.Jedz() + " " + k.Plyn();`, '', c`class Zwierze
{
    public string Jedz() => "mniam";
}

class Kapibara : Zwierze
{
    public string Plyn() => "plum";
}`), ['mniam plum', 'plum', 'mniam', 'CS1061'], ['Kapibara ma odziedziczoną metodę Jedz i własną Plyn.', 'Capybara has the inherited Eat and its own Swim.']),
  WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Kapibara();
wynik.Text = k.Opis();`, '', c`class Zwierze
{
    private string imie = "Kapi";
}

class Kapibara : Zwierze
{
    public string Opis() => imie;
}`), ['CS0122', 'CS0103', 'CS0534', 'CS0506'], ['Pola private nie widać nawet w klasie pochodnej (CS0122). Pomoże protected.', 'A private field is not visible even in a derived class (CS0122). protected helps.']),
]);
PH([['"mniam"', '"yum"']]);
MORE('polimorfizm', [
  Q(1, ['Co oznacza <b>polimorfizm</b>?', 'What does <b>polymorphism</b> mean?'], [['Ta sama metoda wywołana na różnych obiektach działa po swojemu w każdej klasie', 'The same method called on different objects behaves in each class\'s own way'], ['Klasa ma wiele konstruktorów', 'A class has many constructors'], ['Zmienna zmienia typ podczas działania', 'A variable changes its type at run time'], ['Program działa na wielu komputerach', 'A program runs on many computers']], ['Np. z.Glos() zwraca „kwik” dla kapibary i „hau” dla psa.', 'E.g. a.Sound() returns "squeak" for a capybara and "woof" for a dog.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Zwierze[] t = { new Kapibara(), new Pies(), new Zwierze() };
string s = "";
foreach (Zwierze z in t)
    s += z.Glos() + " ";
wynik.Text = s;`, '', c`class Zwierze
{
    public virtual string Glos() => "?";
}

class Kapibara : Zwierze
{
    public override string Glos() => "kwik";
}

class Pies : Zwierze
{
    public override string Glos() => "hau";
}`), ['kwik hau ?', '? ? ?', 'kwik hau', 'kwik kwik kwik'], ['Każdy obiekt w tablicy typu Zwierze odpowiada swoją wersją Glos().', 'Each object in the Animal array answers with its own Sound().']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara { Imie = "Kapi" };
wynik.Text = $"[{k}]";`, '', c`class Kapibara
{
    public string Imie;
    public override string ToString() => ">> " + Imie;
}`), ['[>> Kapi]', '[Kapibara]', '[Kapi]', '[]'], ['Interpolacja (i ListBox) wywołuje ToString() – tu nadpisane.', 'Interpolation (and a ListBox) calls ToString() – overridden here.']),
  WF(2, ['Uzupełnij słowo, które pozwala nadpisać metodę w klasach pochodnych.', 'Fill in the word that lets derived classes override the method.'], MW(c`Zwierze z = new Kapibara();
wynik.Text = z.Glos();`, '', c`class Zwierze
{
    public ___ string Glos() => "?";
}

class Kapibara : Zwierze
{
    public override string Glos() => "kwik";
}`), [['virtual']], ['virtual w bazowej + override w pochodnej = polimorfizm.', 'virtual in the base + override in the derived class = polymorphism.'], { expect: 'kwik' }),
]);
MORE('interfejsy', [
  Q(1, ['Jaką literą zwyczajowo zaczyna się nazwa interfejsu w C#?', 'Which letter traditionally starts an interface name in C#?'], ['I', 'C', 'T', 'X'], ['Np. IPlywa, IValueConverter, INotifyPropertyChanged.', 'E.g. ISwimmer, IValueConverter, INotifyPropertyChanged.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`IPlywa p = new Kapibara();
wynik.Text = p.Plyn();`, '', c`interface IPlywa { string Plyn(); }

class Kapibara : IPlywa
{
    public string Plyn() => "plum";
}`), ['plum', 'IPlywa', 'Kapibara', 'CS0144'], ['Zmienna typu interfejsu wskazuje na obiekt Kapibara i wywołuje jego metodę.', 'An interface-type variable points to the Capybara object and calls its method.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var t = new List<IPlywa> { new Kapibara(), new Kaczka(), new Kaczka() };
int kaczek = 0;
foreach (IPlywa p in t)
    if (p is Kaczka) kaczek++;
wynik.Text = t.Count + " " + kaczek;`, '', c`interface IPlywa { }
class Kapibara : IPlywa { }
class Kaczka : IPlywa { }`), ['3 2', '3 1', '2 2', '3 3'], ['Lista typu interfejsu może trzymać różne klasy. is sprawdza rzeczywisty typ.', 'A list of an interface type can hold different classes. is checks the actual type.']),
]);
MORE('abstrakcja', [
  Q(2, ['Co może mieć klasa abstrakcyjna, czego <b>nie ma</b> klasyczny interfejs?', 'What can an abstract class have that a classic interface <b>does not</b>?'], [['Pola, konstruktory i gotowe metody wspólne dla klas pochodnych', 'Fields, constructors and ready methods shared by derived classes'], ['Metody bez treści', 'Methods without a body'], ['Nazwę zaczynającą się od I', 'A name starting with I'], ['Możliwość wielokrotnego dziedziczenia', 'Multiple inheritance']], ['Klasa abstrakcyjna to „niedokończona” klasa z częścią kodu; interfejs to sama umowa.', 'An abstract class is an "unfinished" class with some code; an interface is just a contract.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Figura f = new Kolo();
wynik.Text = f.Nazwa;`, '', c`abstract class Figura
{
    public string Nazwa;
    protected Figura(string n) { Nazwa = n; }
}

class Kolo : Figura
{
    public Kolo() : base("koło") { }
}`), ['koło', 'Figura', 'Kolo', 'CS0144'], ['Klasa abstrakcyjna może mieć konstruktor – pochodna woła go przez : base(…).', 'An abstract class can have a constructor – the derived class calls it with : base(…).'], { en: { opts: ['circle', 'Figure', 'Circle', 'CS0144'] } }),
]);

/* ===== Dział 8: Typy i kolekcje ===== */
MORE('enumstr', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Nastroj n = Nastroj.Glodny;
wynik.Text = n == Nastroj.Glodny ? "je" : "spi";`, '', c`enum Nastroj { Wesoly, Spiacy, Glodny }`), ['je', 'spi', 'Glodny', '2'], ['Wartości enuma porównujemy ==, jak liczby.', 'Enum values are compared with ==, like numbers.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "Kapi2026";
wynik.Text = s.Contains("20") + " " + s.StartsWith("K");`), ['True True', 'True False', 'False True', '20 K'], ['Contains szuka fragmentu w środku, StartsWith – na początku.', 'Contains looks for a fragment anywhere, StartsWith – at the start.']),
  WF(1, ['Uzupełnij metodę, która zamienia litery na wielkie.', 'Fill in the method that turns letters into capitals.'], MW(c`wynik.Text = "kapi".___();`), [['ToUpper']], ['ToUpper – wielkie, ToLower – małe litery.', 'ToUpper – capitals, ToLower – lower case.'], { expect: 'KAPI' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = $"[{7,3}][{7,-3}][{3.14159:F2}]";`), ['[  7][7  ][3.14]', '[7][7][3.14]', '[  7][  7][3.14]', '[7  ][  7][3.1]'], ['{x,3} wyrównuje do prawej na 3 znakach, {x,-3} – do lewej, :F2 – 2 miejsca po przecinku.', '{x,3} right-aligns in 3 characters, {x,-3} left-aligns, :F2 – 2 decimal places.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
foreach (Pora p in Enum.GetValues(typeof(Pora)))
    s += (int)p;
wynik.Text = s;`, '', c`enum Pora { Rano, Poludnie, Wieczor }`), ['012', 'RanoPoludnieWieczor', '123', '3'], ['Enum.GetValues zwraca wszystkie wartości enuma, a (int) – ich numery od 0.', 'Enum.GetValues returns all values of the enum, and (int) – their numbers from 0.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string email = "kapi@cappysoft.pl";
wynik.Text = email.Substring(0, email.IndexOf('@'));`), ['kapi', 'kapi@', 'cappysoft.pl', '4'], ['IndexOf(\'@\') = 4, więc Substring(0, 4) to 4 pierwsze znaki.', 'IndexOf(\'@\') = 4, so Substring(0, 4) is the first 4 characters.']),
]);
MORE('struktury', [
  Q(1, ['Który z tych typów WPF jest <b>strukturą</b> (typem wartościowym)?', 'Which of these WPF types is a <b>struct</b> (a value type)?'], ['Thickness', 'Button', 'Window', 'TextBox'], ['Thickness (np. Margin) to mała paczka czterech liczb – struktura. Kontrolki to klasy.', 'Thickness (e.g. Margin) is a small bundle of four numbers – a struct. Controls are classes.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var p = new Punkt(3, 4);
wynik.Text = (p.X + p.Y).ToString();`, '', c`struct Punkt
{
    public int X, Y;
    public Punkt(int x, int y) { X = x; Y = y; }
}`), ['7', '34', '12', '0'], ['Struktura też może mieć konstruktor z parametrami.', 'A struct can have a constructor with parameters too.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var p = new Punkt { X = 2, Y = 5 };
var q = p;
q.Y = 10;
wynik.Text = p.Suma() + " " + q.Suma();`, '', c`struct Punkt
{
    public int X, Y;
    public int Suma() => X + Y;
}`), ['7 12', '12 12', '7 7', '12 7'], ['q to kopia p – zmiana q.Y nie dotyka p.', 'q is a copy of p – changing q.Y does not touch p.']),
]);
MORE('kolekcje', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var l = new List<string> { "B", "C" };
l.Insert(0, "A");
wynik.Text = l.Count + " " + l[0];`), ['3 A', '3 B', '2 A', '3 C'], ['Insert(0, …) wstawia na początek listy.', 'Insert(0, …) puts the item at the start of the list.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var wiek = new Dictionary<string, int>();
wiek["Kapi"] = 3;
wiek["Bob"] = 5;
wiek["Kapi"] = 4;
wynik.Text = wiek.Count + " " + wiek["Kapi"];`), ['2 4', '3 4', '2 3', '3 3'], ['Ten sam klucz nie powtarza się – drugie przypisanie zmienia wartość.', 'A key does not repeat – the second assignment changes the value.']),
  Q(1, ['Której kolekcji użyjesz, gdy elementy <b>nie mogą się powtarzać</b>?', 'Which collection do you use when items <b>must not repeat</b>?'], ['HashSet<T>', 'List<T>', 'Queue<T>', 'Stack<T>'], ['HashSet ignoruje duplikaty (Add zwraca wtedy false).', 'HashSet ignores duplicates (Add then returns false).']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var h = new HashSet<string>();
h.Add("a");
h.Add("b");
h.Add("a");
wynik.Text = h.Count + " " + h.Add("c") + " " + h.Add("c");`), ['2 True False', '3 True True', '3 True False', '2 False False'], ['Drugie "a" nie wchodzi, pierwsze "c" tak (True), drugie "c" – nie (False).', 'The second "a" does not get in, the first "c" does (True), the second "c" does not (False).']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var d = new Dictionary<string, int> { ["a"] = 2, ["b"] = 5 };
int s = 0;
foreach (var para in d)
    s += para.Value;
wynik.Text = s + " " + d.Keys.Count;`), ['7 2', '2 5', '7 7', '5 2'], ['foreach po słowniku daje pary klucz–wartość (KeyValuePair).', 'foreach over a dictionary gives key–value pairs (KeyValuePair).']),
  WF(2, ['Uzupełnij metodę, która <b>wyjmuje</b> pierwszy element z kolejki.', 'Fill in the method that <b>takes out</b> the first element of the queue.'], MW(c`var q = new Queue<string>();
q.Enqueue("Kapi");
q.Enqueue("Bob");
wynik.Text = q.___() + q.Count;`), [['Dequeue']], ['Enqueue – na koniec, Dequeue – z początku (i usuwa).', 'Enqueue – at the end, Dequeue – from the front (and removes).'], { expect: 'Kapi1' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var l = new List<int> { 30, 10, 20 };
l.Sort();
wynik.Text = string.Join(",", l) + " " + l.IndexOf(30);`), ['10,20,30 2', '30,10,20 0', '10,20,30 0', '30,20,10 2'], ['Sort układa rosnąco, więc 30 trafia na indeks 2.', 'Sort orders ascending, so 30 ends up at index 2.']),
]);

/* ===== Dział 9: Pliki i wyjątki ===== */
MORE('pliki', [
  Q(1, ['W której przestrzeni nazw są klasy <code>File</code>, <code>StreamReader</code> i <code>StreamWriter</code>?', 'Which namespace holds <code>File</code>, <code>StreamReader</code> and <code>StreamWriter</code>?'], ['System.IO', 'System.Windows', 'System.Text', 'System.Linq'], ['IO = input/output – wejście i wyjście, w tym pliki.', 'IO = input/output, files included.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`File.WriteAllText("a.txt", "Ka");
File.AppendAllText("a.txt", "pi");
wynik.Text = File.ReadAllText("a.txt");`), ['Kapi', 'pi', 'Ka', 'Ka\npi'], ['AppendAllText dopisuje na końcu bez nowej linii.', 'AppendAllText appends at the end without a new line.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`bool przed = File.Exists("k.txt");
File.WriteAllText("k.txt", "Kapi");
wynik.Text = przed + " " + File.Exists("k.txt");`), ['False True', 'True True', 'False False', 'True False'], ['Przed zapisem pliku nie ma, WriteAllText go tworzy.', 'Before saving there is no file, WriteAllText creates it.']),
  WF(1, ['Uzupełnij metodę, która zapisuje cały tekst do pliku (nadpisując go).', 'Fill in the method that writes all the text to a file (overwriting it).'], MW(c`File.___("a.txt", "Kapi");
wynik.Text = File.ReadAllText("a.txt");`), [['WriteAllText']], ['WriteAllText zapisuje, ReadAllText czyta.', 'WriteAllText writes, ReadAllText reads.'], { expect: 'Kapi' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`File.WriteAllLines("t.txt", new[] { "Kapi", "Bob", "Ola" });
string[] linie = File.ReadAllLines("t.txt");
wynik.Text = linie.Length + " " + linie[1];`), ['3 Bob', '3 Kapi', '2 Bob', '1 Kapi'], ['WriteAllLines zapisuje każdy element w osobnej linii.', 'WriteAllLines writes each element on its own line.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var w = new StreamWriter("a.txt");
w.Write("a");
w.WriteLine("b");
w.Write("c");
w.Close();
wynik.Text = File.ReadAllLines("a.txt").Length.ToString();`), ['2', '3', '1', '0'], ['Write nie kończy linii, WriteLine tak: "ab" i "c" – dwie linie. Close zapisuje i zamyka plik.', 'Write does not end the line, WriteLine does: "ab" and "c" – two lines. Close saves and closes the file.']),
  WF(2, ['Uzupełnij instrukcję, która sama zamknie plik po zakończeniu bloku.', 'Fill in the statement that closes the file by itself after the block.'], MW(c`___ (var w = new StreamWriter("a.txt"))
{
    w.WriteLine("Kapi");
}
wynik.Text = File.ReadAllText("a.txt").Trim();`), [['using']], ['using wywołuje Dispose() (zamknięcie pliku) nawet przy wyjątku.', 'using calls Dispose() (closing the file) even on an exception.'], { expect: 'Kapi' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`File.WriteAllLines("o.txt", new[] { "1", "2", "3" });
int suma = 0;
foreach (string linia in File.ReadAllLines("o.txt"))
    suma += int.Parse(linia);
wynik.Text = suma.ToString();`), ['6', '123', '3', '0'], ['Każdą linię zamieniamy na liczbę i dodajemy.', 'Each line is turned into a number and added.']),
]);
MORE('trycatch', [
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
try { s += "A"; }
catch { s += "B"; }
s += "C";
wynik.Text = s;`), ['AC', 'ABC', 'A', 'BC'], ['Gdy nie ma wyjątku, catch się nie wykonuje.', 'When there is no exception, catch does not run.']),
  Q(1, ['Kiedy wykonuje się blok <code>finally</code>?', 'When does the <code>finally</code> block run?'], [['Zawsze – z wyjątkiem i bez niego', 'Always – with or without an exception'], ['Tylko gdy był wyjątek', 'Only when there was an exception'], ['Tylko gdy nie było wyjątku', 'Only when there was no exception'], ['Nigdy', 'Never']], ['finally służy do sprzątania, np. zamknięcia pliku.', 'finally is for cleaning up, e.g. closing a file.']),
  WE(1, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`int x = int.Parse("abc");
wynik.Text = x.ToString();`), ['FormatException', 'CS0029', 'OverflowException', 'NullReferenceException'], ['"abc" to nie liczba – int.Parse rzuca FormatException.', '"abc" is not a number – int.Parse throws FormatException.']),
  WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`try
{
    int x = int.Parse("x");
    wynik.Text = "OK";
}
catch (FormatException)
{
    wynik.Text = "F!";
}`), ['F!', 'OK', 'OKF!', 'x'], ['Wyjątek przerywa try przed "OK" i sterowanie skacze do catch.', 'The exception stops the try before "OK" and control jumps to catch.']),
  Q(1, ['Jaki wyjątek rzuci dzielenie liczby całkowitej przez zero?', 'Which exception does dividing an integer by zero throw?'], ['DivideByZeroException', 'FormatException', 'ArithmeticError', 'NullReferenceException'], ['Dla int: DivideByZeroException. (Dla double wynikiem jest nieskończoność, bez wyjątku.)', 'For int: DivideByZeroException. (For double the result is infinity, no exception.)']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`try
{
    throw new ArgumentException("ups");
}
catch (Exception e)
{
    wynik.Text = e.Message;
}`), [['ups', 'oops'], 'ArgumentException', 'Exception', 'e.Message'], ['catch (Exception) łapie każdy wyjątek, a Message to tekst podany w konstruktorze.', 'catch (Exception) catches any exception, and Message is the text given in the constructor.']),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
try
{
    int[] t = new int[3];
    t[3] = 1;
    s += "A";
}
catch (IndexOutOfRangeException) { s += "I"; }
catch (Exception) { s += "E"; }
finally { s += "F"; }
wynik.Text = s;`), ['IF', 'AIF', 'EF', 'IEF'], ['Indeks 3 jest poza tablicą 0–2. Łapie pierwszy pasujący catch (I), potem finally (F).', 'Index 3 is outside the array 0–2. The first matching catch (I) handles it, then finally (F).']),
  WE(2, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`int[] t = new int[3];
t[3] = 1;`), ['IndexOutOfRangeException', 'ArgumentOutOfRangeException', 'CS0029', 'OverflowException'], ['Tablica ma indeksy 0, 1, 2. Dla List byłby ArgumentOutOfRangeException.', 'The array has indexes 0, 1, 2. A List would throw ArgumentOutOfRangeException.']),
  WF(2, ['Uzupełnij typ wyjątku, który trzeba złapać.', 'Fill in the exception type to catch.'], MW(c`try
{
    int zero = 0;
    wynik.Text = (10 / zero).ToString();
}
catch (___)
{
    wynik.Text = "∞";
}`), [['DivideByZeroException', 'Exception', 'ArithmeticException']], ['Najdokładniej: DivideByZeroException (Exception też by złapał).', 'Most precisely: DivideByZeroException (Exception would catch it too).'], { expect: '∞' }),
  WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`try
{
    throw new BladKapi("pusto");
}
catch (BladKapi e)
{
    wynik.Text = "Kapi: " + e.Message;
}`, '', c`class BladKapi : Exception
{
    public BladKapi(string m) : base(m) { }
}`), ['Kapi: pusto', 'BladKapi', 'Kapi: ', 'Exception'], ['Własny wyjątek dziedziczy po Exception, a : base(m) przekazuje komunikat do Message.', 'A custom exception inherits from Exception, and : base(m) passes the message on to Message.'], { en: { opts: ['Kapi: empty', 'KapiError', 'Kapi: ', 'Exception'] } }),
  Q(2, ['Co zawiera <code>e.Message</code> w bloku <code>catch (Exception e)</code>?', 'What does <code>e.Message</code> contain in <code>catch (Exception e)</code>?'], [['Opis błędu (tekst)', 'A description of the error (text)'], ['Numer linii', 'The line number'], ['Nazwę pliku', 'The file name'], ['Kod CS błędu kompilacji', 'The CS code of a compile error']], ['Typ wyjątku daje e.GetType().Name, a miejsce – e.StackTrace.', 'The exception type comes from e.GetType().Name, and the place – e.StackTrace.']),
]);
