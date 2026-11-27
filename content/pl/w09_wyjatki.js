// Dział 9: Pliki i wyjątki – File, StreamWriter/StreamReader, try/catch/finally, throw, własne wyjątki, lista błędów

Object.assign(DICT, { notatnik: 'notepad', tresc: 'content', Bezpieczne: 'Safe', BladKapi: 'KapiError', ZaMaloPomaranczy: 'NotEnoughOrangesException', Zjedz: 'Eat', zapas: 'stock', Zapas: 'Stock', dzielna: 'dividend', dzielnik: 'divisor' });
PH([['Za duża liczba!', 'Number too big!'], ['Błąd: ', 'Error: '], ['ujemny', 'negative'], ['Notatnik Kapi', "Kapi's notepad"], ['Zapisano ✔', 'Saved ✔'], ['Plik pusty', 'Empty file'], ['Dzielenie Kapi', "Kapi's division"], ['Podziel', 'Divide'], ['To nie liczba!', 'Not a number!'], ['Nie dziel przez zero!', 'Do not divide by zero!'],
  ['koniec', 'end'], ['Kapi nie ma tylu pomarańczy!', "Kapi doesn't have that many oranges!"], ['Zostało: ', 'Left: '], ['// zawsze się wykona', '// always runs'], ['// najpierw szczegółowe wyjątki', '// specific exceptions first'], ['// potem ogólny', '// then the general one'],
  ['// using zamknie plik nawet przy błędzie', '// using closes the file even on error'], ['Brak pliku', 'No file'], ['Linii: ', 'Lines: ']]);

const XNOTE = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="pole" Height="60" AcceptsReturn="True" TextWrapping="Wrap" Text="Kupić pomarańcze"/>
        <StackPanel Orientation="Horizontal" Margin="0,6">
            <Button x:Name="przycisk" Content="Zapisz" Click="Przycisk_Click" Width="90"/>
            <Button x:Name="przycisk2" Content="Wczytaj" Click="Przycisk2_Click" Width="90" Margin="6,0,0,0"/>
        </StackPanel>
        <TextBlock x:Name="wynik" FontSize="16" TextWrapping="Wrap"/>
    </StackPanel>`, 'Notatnik Kapi', 260, 340);
PH([['Kupić pomarańcze', 'Buy oranges']]);
const XDIV = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="poleA" Text="10"/>
        <TextBox x:Name="poleB" Text="0" Margin="0,4"/>
        <Button x:Name="przycisk" Content="Podziel" Click="Przycisk_Click"/>
        <TextBlock x:Name="wynik" FontSize="18" Margin="0,8,0,0"/>
    </StackPanel>`, 'Dzielenie Kapi', 260, 320);

CHB({
  id: 'wyjatki', icon: {},
  name: { neutral: 'PlikiIWyjatki' },
  topic: ['File, StreamWriter, StreamReader, using, try / catch / finally, throw, własne wyjątki, lista możliwych błędów', 'File, StreamWriter, StreamReader, using, try / catch / finally, throw, custom exceptions, a list of possible errors'],
  outcomes: ['Programuje obsługę wyjątków: stosuje szkielet try i catch, stosuje instrukcję throw, opracowuje listę możliwych błędów wykonania aplikacji i definiuje ich obsługę; wykonuje operacje wejścia i wyjścia na plikach.',
    'Programs exception handling: uses the try and catch skeleton and the throw statement, prepares a list of possible run-time errors of the app and defines how to handle them; performs file input/output.'],
  lessons: [
    {
      id: 'pliki', title: ['Obsługa plików', 'Working with files'],
      theory: [`<p>Klasa <code>File</code> (przestrzeń <code>System.IO</code>) ma gotowe metody do pracy z plikami tekstowymi:</p>
<ul><li><code>File.WriteAllText(sciezka, tekst)</code> – zapisuje (nadpisuje) cały plik, <code>File.AppendAllText</code> – dopisuje na końcu,</li>
<li><code>File.ReadAllText(sciezka)</code> – wczytuje cały plik, <code>File.ReadAllLines(sciezka)</code> – tablicę linii,</li>
<li><code>File.Exists(sciezka)</code> – czy plik istnieje? (odczyt nieistniejącego pliku → <code>FileNotFoundException</code>).</li></ul>
<p>Do pracy linia po linii służą <b>strumienie</b>: <code>StreamWriter</code> (<code>WriteLine</code>) i <code>StreamReader</code> (<code>ReadLine</code> zwraca <code>null</code> na końcu pliku). Strumień trzeba zamknąć – najwygodniej instrukcją <code>using</code>, która zamknie plik nawet przy błędzie:</p>
<pre>using (var w = new StreamWriter("notatki.txt"))
{
    w.WriteLine("Kapi");
}</pre>
<p>W prawdziwej aplikacji WPF plik wybiera użytkownik w oknie dialogowym <code>SaveFileDialog</code> / <code>OpenFileDialog</code> (z <code>Microsoft.Win32</code>): <code>if (dlg.ShowDialog() == true) File.WriteAllText(dlg.FileName, pole.Text);</code>. W tej aplikacji pliki są wirtualne – żyją, dopóki działa okno.</p>`,
      `<p>The <code>File</code> class (namespace <code>System.IO</code>) has ready methods for text files:</p>
<ul><li><code>File.WriteAllText(path, text)</code> – writes (overwrites) the whole file, <code>File.AppendAllText</code> – appends to the end,</li>
<li><code>File.ReadAllText(path)</code> – reads the whole file, <code>File.ReadAllLines(path)</code> – an array of lines,</li>
<li><code>File.Exists(path)</code> – does the file exist? (reading a missing file → <code>FileNotFoundException</code>).</li></ul>
<p>For line-by-line work there are <b>streams</b>: <code>StreamWriter</code> (<code>WriteLine</code>) and <code>StreamReader</code> (<code>ReadLine</code> returns <code>null</code> at the end of the file). A stream must be closed – most conveniently with a <code>using</code> statement, which closes the file even on error:</p>
<pre>using (var w = new StreamWriter("notes.txt"))
{
    w.WriteLine("Kapi");
}</pre>
<p>In a real WPF app the user picks the file in a <code>SaveFileDialog</code> / <code>OpenFileDialog</code> (from <code>Microsoft.Win32</code>): <code>if (dlg.ShowDialog() == true) File.WriteAllText(dlg.FileName, box.Text);</code>. In this app files are virtual – they live as long as the window runs.</p>`],
      ex: [
        EX(XNOTE, CSF('', c`const string PLIK = "notatki.txt";

private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    File.AppendAllText(PLIK, pole.Text + "\n");
    wynik.Text = "Zapisano ✔";
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    if (!File.Exists(PLIK)) { wynik.Text = "Brak pliku"; return; }
    string[] linie = File.ReadAllLines(PLIK);
    wynik.Text = $"Linii: {linie.Length}\n" + string.Join("\n", linie);
}`).replace('using System;', 'using System;\nusing System.IO;'), { s: 'file', name: 'notatki.txt', lines: ['Kupić pomarańcze', 'Kupić pomarańcze'], cap: ['Każde „Zapisz” dopisuje linię do pliku, a „Wczytaj” czyta wszystkie linie. Kliknij dwa razy Zapisz, potem Wczytaj.', 'Each "Save" appends a line to the file and "Load" reads all lines. Click Save twice, then Load.'] }, { act: "ui.click('przycisk'); ui.click('przycisk'); ui.click('przycisk2')", sceneEn: { name: 'notes.txt', lines: ['Buy oranges', 'Buy oranges'] } }),
      ],
      tasks: [
        Q(1, ['Która metoda <b>dopisuje</b> tekst na końcu pliku (nie kasując zawartości)?', 'Which method <b>appends</b> text to the end of a file (without erasing its content)?'], ['File.AppendAllText', 'File.WriteAllText', 'File.ReadAllText', 'File.Exists'], ['WriteAllText nadpisuje cały plik, AppendAllText dopisuje.', 'WriteAllText overwrites the whole file, AppendAllText appends.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`File.WriteAllText("a.txt", "Kapi");
File.WriteAllText("a.txt", "Bob");
wynik.Text = File.ReadAllText("a.txt");`), ['Bob', 'KapiBob', 'Kapi', 'Kapi\nBob'], ['Drugie WriteAllText nadpisało plik.', 'The second WriteAllText overwrote the file.']),
        WE(1, ['Co się stanie po uruchomieniu (pliku nie ma)?', 'What happens after starting (the file does not exist)?'], MW(c`wynik.Text = File.ReadAllText("brak.txt");`), ['FileNotFoundException', 'NullReferenceException', 'CS0103', 'IOException'], ['Odczyt nieistniejącego pliku rzuca FileNotFoundException. Sprawdź wcześniej File.Exists.', 'Reading a missing file throws FileNotFoundException. Check File.Exists first.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`using (var w = new StreamWriter("t.txt"))
{
    w.WriteLine("a");
    w.WriteLine("b");
    w.Write("c");
}
string[] linie = File.ReadAllLines("t.txt");
wynik.Text = linie.Length + linie[2];`), ['3c', '2c', '3b', '1abc'], ['Trzy linie: a, b, c. Write nie dodaje końca linii, ale c i tak jest osobną (ostatnią) linią.', 'Three lines: a, b, c. Write adds no line break, but c is still a separate (last) line.']),
        WF(2, ['Uzupełnij: czytaj plik linia po linii, aż <code>ReadLine()</code> zwróci <code>null</code>.', 'Fill in: read the file line by line until <code>ReadLine()</code> returns <code>null</code>.'], MW(c`File.WriteAllText("p.txt", "1\n2\n3");
int suma = 0;
using (var r = new StreamReader("p.txt"))
{
    string linia;
    while ((linia = r.ReadLine()) != ___)
        suma += int.Parse(linia);
}
wynik.Text = suma.ToString();`), [['null']], ['ReadLine zwraca null, gdy skończy się plik.', 'ReadLine returns null at the end of the file.'], { expect: '6' }),
        WK(3, ['Notatnik: przycisk <code>przycisk</code> zapisuje tekst z <code>pole</code> do pliku <code>notatka.txt</code> (nadpisując go) i pokazuje w <code>wynik</code> <code>Zapisano ✔</code>. Przycisk <code>przycisk2</code> wczytuje plik do <code>pole</code>, a gdy pliku nie ma – pokazuje w <code>wynik</code> <code>Brak pliku</code>.', 'Notepad: the <code>button</code> saves the text from <code>box</code> to the file <code>notatka.txt</code> (overwriting it) and shows <code>Saved ✔</code> in <code>result</code>. The <code>button2</code> loads the file into <code>box</code>, and when there is no file – shows <code>No file</code> in <code>result</code>.'],
          [XNOTE, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`).replace('using System;', 'using System;\nusing System.IO;')],
          [XNOTE, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    File.WriteAllText("notatka.txt", pole.Text);
    wynik.Text = "Zapisano ✔";
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    if (File.Exists("notatka.txt"))
        pole.Text = File.ReadAllText("notatka.txt");
    else
        wynik.Text = "Brak pliku";
}`).replace('using System;', 'using System;\nusing System.IO;')],
          "ui.click('przycisk2'); if (ui.text('wynik') !== 'Brak pliku') return '«Bez pliku Wczytaj ma pokazać: Brak pliku|Without the file Load should show: No file»'; ui.type('pole', 'Kapi 🦫'); ui.click('przycisk'); if (ui.text('wynik') !== 'Zapisano ✔') return '«Po zapisie pokaż: Zapisano ✔|After saving show: Saved ✔»'; ui.type('pole', ''); ui.click('przycisk2'); if (ui.text('pole') !== 'Kapi 🦫') return '«Wczytaj ma przywrócić zapisany tekst do pola|Load must bring the saved text back into the box»'; ui.type('pole', 'B'); ui.click('przycisk'); ui.type('pole', ''); ui.click('przycisk2'); if (ui.text('pole') !== 'B') return '«Zapis ma nadpisywać plik|Saving must overwrite the file»'; return '';",
          ['Zapis: <code>File.WriteAllText("notatka.txt", pole.Text);</code>. Odczyt: <code>if (File.Exists(…)) pole.Text = File.ReadAllText(…); else …</code>', 'Save: <code>File.WriteAllText("notatka.txt", box.Text);</code>. Load: <code>if (File.Exists(…)) box.Text = File.ReadAllText(…); else …</code>'], { en: { q: 'Notepad: the <code>button</code> saves the text from <code>box</code> to the file <code>notatka.txt</code> (overwriting it) and shows <code>Saved ✔</code> in <code>result</code>. The <code>button2</code> loads the file into <code>box</code>, and when there is no file – shows <code>No file</code> in <code>result</code>.' } }),
      ],
    },
    {
      id: 'trycatch', title: ['Przechwytywanie i obsługa wyjątków', 'Catching and handling exceptions'],
      theory: [`<p><b>Wyjątek</b> to błąd w czasie działania programu (np. dzielenie przez zero, zły format liczby, brak pliku). Nieobsłużony wyjątek w aplikacji WPF <b>zamyka całe okno</b>! Dlatego kod, który może zawieść, obejmujemy blokiem <code>try</code>:</p>
<pre>try
{
    int a = int.Parse(poleA.Text);
    int b = int.Parse(poleB.Text);
    wynik.Text = (a / b).ToString();
}
catch (FormatException)         { wynik.Text = "To nie liczba!"; }
catch (DivideByZeroException)   { wynik.Text = "Nie dziel przez zero!"; }
catch (Exception ex)            { wynik.Text = ex.Message; }   // wszystko inne
finally                         { /* wykona się ZAWSZE */ }</pre>
<ul><li>Bloki <code>catch</code> sprawdzane są po kolei – <b>najpierw szczegółowe</b>, na końcu ogólny <code>Exception</code> (odwrotna kolejność to błąd <code>CS0160</code>).</li>
<li><code>ex.Message</code> to opis błędu; <code>finally</code> wykonuje się zawsze – z błędem czy bez (np. zamyka plik).</li>
<li><code>throw new ArgumentException("…");</code> <b>zgłasza</b> wyjątek, gdy dane są niepoprawne. Własny wyjątek to klasa dziedzicząca po <code>Exception</code>.</li></ul>
<p>Projektując aplikację, warto spisać <b>listę możliwych błędów</b> i ich obsługę, np.: puste pole → komunikat; litery zamiast liczby (<code>FormatException</code> / <code>TryParse</code>); dzielenie przez 0; brak pliku (<code>FileNotFoundException</code>); indeks poza zakresem; brak obiektu (<code>NullReferenceException</code>).</p>`,
      `<p>An <b>exception</b> is an error while the program runs (e.g. division by zero, a bad number format, a missing file). An unhandled exception in a WPF app <b>closes the whole window</b>! That is why code that may fail goes into a <code>try</code> block:</p>
<pre>try
{
    int a = int.Parse(boxA.Text);
    int b = int.Parse(boxB.Text);
    result.Text = (a / b).ToString();
}
catch (FormatException)         { result.Text = "Not a number!"; }
catch (DivideByZeroException)   { result.Text = "Do not divide by zero!"; }
catch (Exception ex)            { result.Text = ex.Message; }   // everything else
finally                         { /* ALWAYS runs */ }</pre>
<ul><li><code>catch</code> blocks are checked in order – <b>specific ones first</b>, the general <code>Exception</code> last (the reverse order is error <code>CS0160</code>).</li>
<li><code>ex.Message</code> is the error description; <code>finally</code> always runs – with or without an error (e.g. to close a file).</li>
<li><code>throw new ArgumentException("…");</code> <b>raises</b> an exception when data is invalid. A custom exception is a class deriving from <code>Exception</code>.</li></ul>
<p>When designing an app it pays to write down a <b>list of possible errors</b> and how to handle them, e.g.: empty box → a message; letters instead of a number (<code>FormatException</code> / <code>TryParse</code>); division by 0; missing file (<code>FileNotFoundException</code>); index out of range; missing object (<code>NullReferenceException</code>).</p>`],
      ex: [
        EX(XDIV, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    try
    {
        int a = int.Parse(poleA.Text);
        int b = int.Parse(poleB.Text);
        wynik.Text = $"{a} / {b} = {a / b}";
    }
    catch (FormatException)                 // najpierw szczegółowe wyjątki
    {
        wynik.Text = "To nie liczba!";
    }
    catch (DivideByZeroException)
    {
        wynik.Text = "Nie dziel przez zero!";
    }
    catch (Exception ex)                    // potem ogólny
    {
        wynik.Text = ex.Message;
    }
}`), { s: 'err', err: 'DivideByZeroException', caught: true, cap: ['Kapi łapie wyjątek siatką catch – okno działa dalej i mówi, co poszło nie tak. Bez try…catch aplikacja by się zamknęła.', 'Kapi catches the exception in the catch net – the window keeps working and says what went wrong. Without try…catch the app would close.'] }, { act: "ui.click('przycisk')" }),
        EX(XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    try
    {
        int ile = int.Parse(pole.Text);
        Zjedz(ile);
        wynik.Text = "Zostało: " + zapas;
    }
    catch (ZaMaloPomaranczy ex)
    {
        wynik.Text = ex.Message;
    }
    finally
    {
        pole.Text = "";                     // zawsze się wykona
    }
}

void Zjedz(int ile)
{
    if (ile > zapas) throw new ZaMaloPomaranczy();
    zapas -= ile;
}`, c`class ZaMaloPomaranczy : Exception
{
    public ZaMaloPomaranczy() : base("Kapi nie ma tylu pomarańczy!") { }
}`, c`int zapas = 5;`), { s: 'err', err: 'ZaMaloPomaranczy', caught: true, cap: ['Własny wyjątek: Zjedz rzuca (throw) ZaMaloPomaranczy, gdy zapas jest za mały. Wpisz 3, potem jeszcze raz 3.', 'A custom exception: Eat throws NotEnoughOrangesException when the stock is too small. Type 3, then 3 again.'] }, { act: "ui.type('pole', '7'); ui.click('przycisk')", lvl: 2, sceneEn: { err: 'NotEnoughOrangesException' } }),
      ],
      tasks: [
        Q(1, ['W którym bloku umieszczamy kod, który <b>może</b> rzucić wyjątek?', 'Which block holds the code that <b>may</b> throw an exception?'], ['try', 'catch', 'finally', 'throw'], ['try – próbujemy; catch – łapiemy błąd; finally – sprzątamy.', 'try – we attempt; catch – we catch the error; finally – we clean up.']),
        WO(1, ['Użytkownik wpisał <code>10</code> i <code>0</code> i kliknął przycisk. Co pokaże <code>wynik</code>?', 'The user typed <code>10</code> and <code>0</code> and clicked the button. What does <code>result</code> show?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    try
    {
        int a = int.Parse(poleA.Text), b = int.Parse(poleB.Text);
        wynik.Text = (a / b).ToString();
    }
    catch (FormatException) { wynik.Text = "F"; }
    catch (DivideByZeroException) { wynik.Text = "Z"; }
}`), ['Z', 'F', '0', 'FZ'], ['10 / 0 rzuca DivideByZeroException – trafia do drugiego catch.', '10 / 0 throws DivideByZeroException – it lands in the second catch.'], { xaml: XDIV, act: "ui.click('przycisk')" }),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
try
{
    s += "A";
    int x = int.Parse("x");
    s += "B";
}
catch (FormatException)
{
    s += "C";
}
finally
{
    s += "D";
}
wynik.Text = s;`), ['ACD', 'ABCD', 'AD', 'ABD'], ['Po wyjątku reszta try (B) jest pomijana, wykonuje się catch (C), a finally (D) – zawsze.', 'After the exception the rest of try (B) is skipped, catch (C) runs and finally (D) always runs.']),
        Q(2, ['Dlaczego kompilator odrzuci ten kod (błąd CS0160)?', 'Why will the compiler reject this code (error CS0160)?'], [['catch (Exception) łapie wszystko, więc catch (FormatException) pod nim nigdy się nie wykona', 'catch (Exception) catches everything, so catch (FormatException) below it can never run'], ['Brakuje bloku finally', 'The finally block is missing'], ['int.Parse nie może być w bloku try', 'int.Parse cannot be inside try'], ['Blok catch nie może przypisywać tekstu', 'A catch block cannot assign text']], ['Szczegółowe wyjątki piszemy pierwsze, ogólny Exception – na końcu.', 'Specific exceptions go first, the general Exception – last.'], { code: MW(c`try
{
    wynik.Text = int.Parse("5").ToString();
}
catch (Exception) { wynik.Text = "?"; }
catch (FormatException) { wynik.Text = "F"; }`) }),
        WF(2, ['Uzupełnij: zgłoś wyjątek, gdy wiek jest ujemny.', 'Fill in: raise an exception when the age is negative.'], MW(c`try
{
    UstawWiek(-2);
}
catch (ArgumentException ex)
{
    wynik.Text = "Błąd: " + ex.Message;
}`, c`void UstawWiek(int w)
{
    if (w < 0) ___ new ArgumentException("ujemny");
}`), [['throw']], ['throw zgłasza wyjątek – sterowanie przechodzi do pasującego catch.', 'throw raises an exception – control jumps to the matching catch.'], { expect: 'Błąd: ujemny' }),
        WB(2, MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(poleA.Text);
    int b = int.Parse(poleB.Text);
    wynik.Text = (a / b).ToString();
}`), 'int b = int.Parse(poleB.Text);', 'int b = int.Parse(poleB.Text); if (b == 0) { wynik.Text = "Nie dziel przez zero!"; return; }', ['Program zatrzymuje się w linii dzielenia (DivideByZeroException), ale przyczyną jest brak sprawdzenia dzielnika zaraz po jego wczytaniu. Pomoże if albo try/catch.', 'The program stops at the division (DivideByZeroException), but the cause is that the divisor is not checked right after it is read. An if or try/catch helps.'], { xaml: XDIV, act: "ui.click('przycisk')", runtime: true, cause: true, expect: 'Nie dziel przez zero!', q: ['Po kliknięciu (10 i 0) aplikacja się zamyka z wyjątkiem. Kliknij linię, po której trzeba dodać sprawdzenie, żeby okno pokazało komunikat „Nie dziel przez zero!”.', 'After clicking (10 and 0) the app closes with an exception. Click the line after which a check must be added so the window shows "Do not divide by zero!".'] }),
        Q(3, ['Która pozycja <b>nie pasuje</b> do listy możliwych błędów kalkulatora z dwoma polami <code>TextBox</code>?', 'Which item <b>does not belong</b> on the list of possible errors of a calculator with two <code>TextBox</code> fields?'], [['CS1002 – brak średnika (to błąd kompilacji, a nie błąd wykonania)', 'CS1002 – missing semicolon (a compile error, not a run-time error)'], ['FormatException – litery zamiast liczby', 'FormatException – letters instead of a number'], ['DivideByZeroException – dzielenie przez 0', 'DivideByZeroException – division by 0'], ['OverflowException – liczba za duża dla int', 'OverflowException – the number is too big for int']], ['Lista błędów wykonania dotyczy sytuacji, które zdarzają się w działającej aplikacji. Błędy kompilacji wyłapuje kompilator przed uruchomieniem.', 'The list of run-time errors is about situations in a running app. Compile errors are caught by the compiler before the app starts.']),
        WK(3, ['Bezpieczny kalkulator: po kliknięciu <code>przycisk</code> podziel liczbę z <code>poleA</code> przez liczbę z <code>poleB</code> (całkowicie) i pokaż wynik w <code>wynik</code>. Obsłuż błędy: litery → <code>To nie liczba!</code>, dzielenie przez 0 → <code>Nie dziel przez zero!</code>, za duża liczba (<code>OverflowException</code>) → <code>Za duża liczba!</code>. Aplikacja nie może się zamknąć.', 'A safe calculator: after clicking <code>button</code> divide the number from <code>boxA</code> by the number from <code>boxB</code> (integer division) and show the result in <code>result</code>. Handle errors: letters → <code>Not a number!</code>, division by 0 → <code>Do not divide by zero!</code>, a number that is too big (<code>OverflowException</code>) → <code>Number too big!</code>. The app must not close.'],
          [XDIV, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int a = int.Parse(poleA.Text);
    int b = int.Parse(poleB.Text);
    wynik.Text = (a / b).ToString();
}`)],
          [XDIV, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    try
    {
        int a = int.Parse(poleA.Text);
        int b = int.Parse(poleB.Text);
        wynik.Text = (a / b).ToString();
    }
    catch (FormatException) { wynik.Text = "To nie liczba!"; }
    catch (DivideByZeroException) { wynik.Text = "Nie dziel przez zero!"; }
    catch (OverflowException) { wynik.Text = "Za duża liczba!"; }
}`)],
          "const T = (a, b, o) => { ui.type('poleA', a); ui.type('poleB', b); ui.click('przycisk'); if (app.error) throw new Error('«Aplikacja zamknęła się z wyjątkiem dla|The app closed with an exception for» ' + a + ', ' + b); const r = ui.text('wynik'); if (r !== o) throw new Error('«Dla|For» ' + a + ', ' + b + ' «oczekiwano|expected» ' + o + ', «jest|got» ' + r); }; try { T('10', '3', '3'); T('-9', '2', '-4'); T('abc', '2', 'To nie liczba!'); T('10', '0', 'Nie dziel przez zero!'); T('99999999999', '1', 'Za duża liczba!'); T('8', '', 'To nie liczba!'); } catch (e) { return e.message; } return '';",
          ['Obejmij wszystko blokiem try i dodaj trzy bloki catch: FormatException, DivideByZeroException, OverflowException.', 'Wrap everything in a try block and add three catch blocks: FormatException, DivideByZeroException, OverflowException.']),
      ],
    },
  ],
});
