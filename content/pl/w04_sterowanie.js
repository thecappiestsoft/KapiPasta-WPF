// Dział 4: Sterowanie – instrukcje warunkowe, switch, pętle (w oknach WPF)

const XAGE = WIN(c`    <StackPanel Margin="12">
        <TextBlock Text="Wiek:"/>
        <TextBox x:Name="pole" Text="15"/>
        <CheckBox x:Name="zgoda" Content="Mam zgodę rodzica" Margin="0,6"/>
        <Button x:Name="przycisk" Content="Sprawdź" Click="Przycisk_Click"/>
        <TextBlock x:Name="wynik" FontSize="20" Margin="0,8,0,0"/>
    </StackPanel>`, 'Kapi-bilet', 280, 340);
const XDAY = WIN(c`    <StackPanel Margin="12">
        <ComboBox x:Name="wybor" SelectedIndex="0" SelectionChanged="Wybor_SelectionChanged">
            <ComboBoxItem Content="Poniedziałek"/>
            <ComboBoxItem Content="Wtorek"/>
            <ComboBoxItem Content="Środa"/>
            <ComboBoxItem Content="Czwartek"/>
            <ComboBoxItem Content="Piątek"/>
            <ComboBoxItem Content="Sobota"/>
            <ComboBoxItem Content="Niedziela"/>
        </ComboBox>
        <TextBlock x:Name="wynik" FontSize="20" Margin="0,8,0,0"/>
    </StackPanel>`, 'Plan Kapi', 220, 320);
const XLIST0 = WIN(c`    <StackPanel Margin="12">
        <ListBox x:Name="lista" Height="120"/>
        <TextBlock x:Name="wynik" FontSize="18"/>
    </StackPanel>`, 'Pętle Kapi', 260, 320);
const XLIST = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="pole" Text="5"/>
        <Button x:Name="przycisk" Content="Policz!" Click="Przycisk_Click" Margin="0,6"/>
        <ListBox x:Name="lista" Height="120"/>
        <TextBlock x:Name="wynik" FontSize="18"/>
    </StackPanel>`, 'Pętle Kapi', 300, 320);

PH([['Kapi-bilet', 'Kapi ticket'], ['Mam zgodę rodzica', 'I have parental consent'], ['Wchodzisz sam 🎢', 'You go in alone 🎢'], ['Wchodzisz ze zgodą ✅', 'You go in with consent ✅'], ['Najpierw zgoda rodzica ✋', 'Parental consent first ✋'],
  ['Poniedziałek', 'Monday'], ['Wtorek', 'Tuesday'], ['Środa', 'Wednesday'], ['Czwartek', 'Thursday'], ['Piątek', 'Friday'], ['Sobota', 'Saturday'], ['Niedziela', 'Sunday'], ['Plan Kapi', "Kapi's plan"],
  ['Kapi pływa 🏊', 'Kapi swims 🏊'], ['Kapi gotuje 🍝', 'Kapi cooks 🍝'], ['Weekend – drzemka 😴', 'Weekend – nap time 😴'], ['Kapi je pomarańcze 🍊', 'Kapi eats oranges 🍊'],
  ['Pętle Kapi', "Kapi's loops"], ['krok {i}: suma = {suma}', 'step {i}: sum = {suma}'], ['Suma 1..{ile} = {suma}', 'Sum 1..{ile} = {suma}'], ['Tabliczka {n} × {n}', 'Times table {n} × {n}'],
  ['celujący', 'excellent'], ['bardzo dobry', 'very good'], ['pięć', 'five'], ['Złe dane', 'Bad data']]);
CHB({
  id: 'sterowanie', icon: {},
  name: { neutral: 'WarunkiIPetle' },
  topic: ['if / else, operator ?:, switch (ComboBox), pętle for, while, do-while, foreach, break, continue (ListBox)', 'if / else, the ?: operator, switch (ComboBox), for, while, do-while and foreach loops, break, continue (ListBox)'],
  outcomes: ['Stosuje instrukcję warunkową i wyboru; stosuje instrukcje pętli; implementuje algorytmy w programie; wykonuje operacje logiczne; obsługuje kontrolki wyboru (CheckBox, RadioButton, ComboBox) i listy (ListBox).',
    'Uses conditional and switch statements; uses loops; implements algorithms in a program; performs logical operations; handles choice controls (CheckBox, RadioButton, ComboBox) and lists (ListBox).'],
  lessons: [
    {
      id: 'warunki', title: ['Instrukcje warunkowe if / else', 'Conditional statements if / else'],
      theory: [`<p>Instrukcja <code>if</code> wykonuje kod tylko wtedy, gdy <b>warunek</b> (wyrażenie typu <code>bool</code>) jest prawdziwy. Gałąź <code>else</code> wykonuje się w przeciwnym razie, a <code>else if</code> pozwala sprawdzić kolejne warunki po kolei – wykona się <b>pierwsza</b> pasująca gałąź.</p>
<pre>if (wiek &gt;= 18)
    wynik.Text = "dorosły";
else if (wiek &gt;= 13)
    wynik.Text = "nastolatek";
else
    wynik.Text = "dziecko";</pre>
<p>W oknach warunki często sprawdzają stan kontrolek: <code>zgoda.IsChecked == true</code> (CheckBox i RadioButton mają <code>IsChecked</code> typu <code>bool?</code> – może być też <code>null</code>, dlatego porównujemy z <code>true</code>), <code>pole.Text == ""</code>, <code>suwak.Value &gt; 50</code>.</p>
<p>Krótki wybór jednej z dwóch wartości zapiszesz <b>operatorem warunkowym</b>: <code>wynik.Text = punkty &gt;= 50 ? "zdany" : "niezdany";</code>.</p>
<p>Pamiętaj: <code>=</code> przypisuje, <code>==</code> porównuje. <code>if (x = 5)</code> to błąd <code>CS0029</code>. Gdy w gałęzi jest więcej niż jedna instrukcja, użyj klamer <code>{ }</code>.</p>`,
      `<p>The <code>if</code> statement runs code only when the <b>condition</b> (a <code>bool</code> expression) is true. The <code>else</code> branch runs otherwise, and <code>else if</code> lets you check more conditions in order – the <b>first</b> matching branch runs.</p>
<pre>if (age &gt;= 18)
    result.Text = "adult";
else if (age &gt;= 13)
    result.Text = "teenager";
else
    result.Text = "child";</pre>
<p>In windows, conditions often check the state of controls: <code>agree.IsChecked == true</code> (CheckBox and RadioButton have <code>IsChecked</code> of type <code>bool?</code> – it can also be <code>null</code>, so we compare with <code>true</code>), <code>box.Text == ""</code>, <code>slider.Value &gt; 50</code>.</p>
<p>A short choice between two values can use the <b>conditional operator</b>: <code>result.Text = points &gt;= 50 ? "passed" : "failed";</code>.</p>
<p>Remember: <code>=</code> assigns, <code>==</code> compares. <code>if (x = 5)</code> is error <code>CS0029</code>. When a branch has more than one statement, use braces <code>{ }</code>.</p>`],
      ex: [
        EX(XAGE, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int wiek = int.Parse(pole.Text);
    if (wiek >= 18)
        wynik.Text = "Wchodzisz sam 🎢";
    else if (zgoda.IsChecked == true)
        wynik.Text = "Wchodzisz ze zgodą ✅";
    else
        wynik.Text = "Najpierw zgoda rodzica ✋";
}`), { s: 'fork', cond: 'wiek >= 18', val: 'False', yes: 'Wchodzisz sam', no: 'sprawdź zgodę', cap: ['Kapi sprawdza bilet: 15 lat to za mało na wejście bez zgody, więc idzie gałęzią else if / else. Zaznacz zgodę i kliknij jeszcze raz!', 'Kapi checks the ticket: 15 is too young without consent, so he takes the else if / else branch. Tick the consent and click again!'] },
          { act: "ui.click('przycisk')", sceneEn: { cond: 'age >= 18', yes: 'You go in alone', no: 'check consent' } }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int punkty = 42;
if (punkty >= 50)
    wynik.Text = "zdany";
else
    wynik.Text = "niezdany";`), ['niezdany', 'zdany', 'zdanyniezdany', '42'], ['42 >= 50 to fałsz, więc wykonuje się gałąź else.', '42 >= 50 is false, so the else branch runs.']),
        WE(1, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`int x = 5;
if (x = 5)
    wynik.Text = "pięć";`), ['CS0029', 'CS1002', 'CS0103', 'CS0165'], ['x = 5 to przypisanie (typ int), a warunek musi być typu bool. Porównanie to ==.', 'x = 5 is an assignment (type int), but a condition must be bool. Comparison is ==.'], { en: { code: MW(c`int x = 5;
if (x = 5)
    result.Text = "five";`) } }),
        WO(1, ['Pole <code>zgoda</code> zaznaczono, a w polu wpisano <code>15</code>. Co pokaże <code>wynik</code> po kliknięciu?', 'The <code>agree</code> box was ticked and <code>15</code> typed in the box. What does <code>result</code> show after the click?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int wiek = int.Parse(pole.Text);
    if (wiek >= 18 || zgoda.IsChecked == true)
        wynik.Text = "tak";
    else
        wynik.Text = "nie";
}`), ['tak', 'nie', 'taknie', '15'], ['|| (lub) wystarczy jeden prawdziwy warunek – zgoda jest zaznaczona.', '|| (or) needs just one true condition – consent is ticked.'], { xaml: XAGE, act: "ui.click('zgoda'); ui.click('przycisk')" }),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int temp = 25;
if (temp > 30)
    wynik.Text = "goraco";
else if (temp > 20)
    wynik.Text = "cieplo";
else if (temp > 10)
    wynik.Text = "srednio";
else
    wynik.Text = "zimno";`), ['cieplo', 'goraco', 'srednio', 'cieplosrednio'], ['Wykonuje się tylko PIERWSZA gałąź z prawdziwym warunkiem: 25 > 20.', 'Only the FIRST branch with a true condition runs: 25 > 20.']),
        WF(2, ['Uzupełnij operator warunkowy: liczby od 50 w górę to <code>zdany</code>, pozostałe – <code>niezdany</code>.', 'Fill in the conditional operator: numbers from 50 up are <code>passed</code>, the rest – <code>failed</code>.'], MW(c`int punkty = 73;
wynik.Text = punkty >= 50 ___ "zdany" ___ "niezdany";`), [['?'], [':']], ['warunek ? wartośćGdyPrawda : wartośćGdyFałsz', 'condition ? valueIfTrue : valueIfFalse'], { expect: 'zdany' }),
        WB(2, MW(c`int liczba = 7;
if (liczba % 2 == 1)
    wynik.Text = "parzysta";
else
    wynik.Text = "nieparzysta";`), 'liczba % 2 == 1', 'if (liczba % 2 == 0)', ['Reszta 0 oznacza liczbę parzystą. Warunek % 2 == 1 sprawdza nieparzystość.', 'A remainder of 0 means an even number. The condition % 2 == 1 checks for odd.'], { noerr: true, expect: 'nieparzysta', q: ['Dla liczby 7 okno powinno pokazać <code>nieparzysta</code>. Kliknij linię z błędem.', 'For the number 7 the window should show <code>odd</code>. Click the line with the bug.'] }),
        WK(3, ['Zbuduj „oceniacz”: po kliknięciu <code>przycisk</code> odczytaj liczbę punktów (0–100) z <code>pole</code> i pokaż w <code>wynik</code> ocenę: od 90 → <code>6</code>, od 75 → <code>5</code>, od 60 → <code>4</code>, od 45 → <code>3</code>, od 30 → <code>2</code>, mniej → <code>1</code>. Gdy wpisano coś, co nie jest liczbą z zakresu 0–100, pokaż <code>Złe dane</code>.', 'Build a "grader": after clicking <code>button</code> read the points (0–100) from <code>box</code> and show the grade in <code>result</code>: from 90 → <code>6</code>, from 75 → <code>5</code>, from 60 → <code>4</code>, from 45 → <code>3</code>, from 30 → <code>2</code>, less → <code>1</code>. If the input is not a number from 0–100, show <code>Bad data</code>.'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    if (!int.TryParse(pole.Text, out int p) || p < 0 || p > 100)
        wynik.Text = "Złe dane";
    else if (p >= 90) wynik.Text = "6";
    else if (p >= 75) wynik.Text = "5";
    else if (p >= 60) wynik.Text = "4";
    else if (p >= 45) wynik.Text = "3";
    else if (p >= 30) wynik.Text = "2";
    else wynik.Text = "1";
}`)],
          "const T = (v, o) => { ui.type('pole', v); ui.click('przycisk'); const r = ui.text('wynik'); if (r !== o) throw new Error('«Dla|For» ' + v + ' «oczekiwano|expected» ' + o + ', «jest|got» ' + r); }; try { T('100', '6'); T('90', '6'); T('89', '5'); T('75', '5'); T('60', '4'); T('59', '3'); T('45', '3'); T('30', '2'); T('29', '1'); T('0', '1'); T('101', 'Złe dane'); T('-1', 'Złe dane'); T('xyz', 'Złe dane'); } catch (e) { return e.message; } return '';",
          ['Najpierw sprawdź złe dane (TryParse, zakres), potem progi od najwyższego: <code>else if (p &gt;= 90)</code>…', 'Check bad data first (TryParse, range), then the thresholds from the highest: <code>else if (p &gt;= 90)</code>…']),
      ],
    },
    {
      id: 'wybor', title: ['Instrukcja wyboru switch', 'The switch statement'],
      theory: [`<p>Gdy porównujemy jedną wartość z wieloma stałymi, zamiast łańcucha <code>if / else if</code> wygodniej użyć <code>switch</code>:</p>
<pre>switch (dzien)
{
    case 0: wynik.Text = "Pn"; break;
    case 5:
    case 6: wynik.Text = "Weekend!"; break;
    default: wynik.Text = "Dzień roboczy"; break;
}</pre>
<p>Każdy <code>case</code> musi kończyć się <code>break</code> (albo <code>return</code>/<code>throw</code>) – C# nie pozwala „przelecieć” do następnego <code>case</code> (błąd <code>CS0163</code>). Kilka etykiet <code>case</code> pod rząd dzieli jeden kod. <code>default</code> wykonuje się, gdy nic nie pasuje.</p>
<p>Nowoczesny C# ma też <b>wyrażenie switch</b>, które od razu zwraca wartość:</p>
<pre>wynik.Text = dzien switch { 5 or 6 =&gt; "Weekend!", _ =&gt; "Praca" };</pre>
<p>Świetnie pasuje do <code>ComboBox</code>: jego <code>SelectedIndex</code> (0, 1, 2…) mówi, którą pozycję wybrano, a zdarzenie <code>SelectionChanged</code> uruchamia się przy każdej zmianie wyboru.</p>`,
      `<p>When we compare one value with many constants, <code>switch</code> is handier than a chain of <code>if / else if</code>:</p>
<pre>switch (day)
{
    case 0: result.Text = "Mon"; break;
    case 5:
    case 6: result.Text = "Weekend!"; break;
    default: result.Text = "Workday"; break;
}</pre>
<p>Every <code>case</code> must end with <code>break</code> (or <code>return</code>/<code>throw</code>) – C# does not let you "fall through" to the next <code>case</code> (error <code>CS0163</code>). Several <code>case</code> labels in a row share one piece of code. <code>default</code> runs when nothing matches.</p>
<p>Modern C# also has the <b>switch expression</b>, which returns a value right away:</p>
<pre>result.Text = day switch { 5 or 6 =&gt; "Weekend!", _ =&gt; "Work" };</pre>
<p>It fits a <code>ComboBox</code> perfectly: its <code>SelectedIndex</code> (0, 1, 2…) tells which item is chosen, and the <code>SelectionChanged</code> event fires on every change.</p>`],
      ex: [
        EX(XDAY, CSF('', c`private void Wybor_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    switch (wybor.SelectedIndex)
    {
        case 0: wynik.Text = "Kapi pływa 🏊"; break;
        case 2: wynik.Text = "Kapi gotuje 🍝"; break;
        case 5:
        case 6: wynik.Text = "Weekend – drzemka 😴"; break;
        default: wynik.Text = "Kapi je pomarańcze 🍊"; break;
    }
}`), { s: 'ladder', steps: [['case 0', false], ['case 2', false], ['case 5', true], ['case 6', null], ['default', null]], cap: ['Kapi idzie po drabinie etykiet case: wybrano Sobotę (indeks 5), więc pasuje case 5 i wykonuje się kod wspólny dla 5 i 6.', 'Kapi walks down the case labels: Saturday was picked (index 5), so case 5 matches and the code shared by 5 and 6 runs.'] }, { act: "ui.select('wybor', 5)" }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int d = 2;
switch (d)
{
    case 1: wynik.Text = "A"; break;
    case 2: wynik.Text = "B"; break;
    default: wynik.Text = "C"; break;
}`), ['B', 'A', 'BC', 'C'], ['d = 2 pasuje do case 2. break kończy switch.', 'd = 2 matches case 2. break ends the switch.']),
        Q(1, ['Kiedy wykonuje się gałąź <code>default</code>?', 'When does the <code>default</code> branch run?'], [['Gdy żaden case nie pasuje', 'When no case matches'], ['Zawsze na końcu', 'Always at the end'], ['Gdy pasuje pierwszy case', 'When the first case matches'], ['Nigdy – to tylko komentarz', 'Never – it is just a comment']], ['default to „w każdym innym przypadku”.', 'default means "in every other case".']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`int d = 1;
switch (d)
{
    case 1: wynik.Text = "A";
    case 2: wynik.Text = "B"; break;
}`), ['CS0163', 'CS1002', 'CS0029', 'CS0161'], ['W C# case nie może „przelecieć” do następnego – brakuje break (CS0163).', 'In C# a case cannot fall through to the next one – break is missing (CS0163).']),
        WO(2, ['W ComboBoxie wybrano <b>Piątek</b> (indeks 4). Co pokaże <code>wynik</code>?', '<b>Friday</b> (index 4) was picked in the ComboBox. What does <code>result</code> show?'], MW('', c`private void Wybor_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    wynik.Text = wybor.SelectedIndex switch
    {
        5 or 6 => "Weekend",
        4 => "Prawie weekend",
        _ => "Praca"
    };
}`), [['Prawie weekend', 'Almost weekend'], ['Weekend', 'Weekend'], ['Praca', 'Work'], ['4', '4']], ['Wyrażenie switch zwraca wartość pierwszego pasującego wzorca: 4.', 'The switch expression returns the value of the first matching pattern: 4.'], { xaml: XDAY, act: "ui.select('wybor', 4)", en: { code: MW('', c`private void Choice_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    result.Text = choice.SelectedIndex switch
    {
        5 or 6 => "Weekend",
        4 => "Almost weekend",
        _ => "Work"
    };
}`) } }),
        WF(3, ['Uzupełnij wyrażenie switch: dla każdej innej wartości (wzorzec „cokolwiek”) ma być <code>?</code>.', 'Fill in the switch expression: for any other value (the "anything" pattern) it should be <code>?</code>.'], MW(c`int ocena = 7;
wynik.Text = ocena switch
{
    6 => "celujący",
    5 => "bardzo dobry",
    ___ => "?"
};`), [['_']], ['Wzorzec _ (discard) pasuje do wszystkiego – działa jak default.', 'The _ pattern (discard) matches anything – it works like default.'], { expect: '?' }),
      ],
    },
    {
      id: 'petle', title: ['Pętle for, while, do-while i foreach', 'for, while, do-while and foreach loops'],
      theory: [`<p><b>Pętla</b> powtarza kod. W C# są cztery rodzaje:</p>
<ul><li><code>for (int i = 0; i &lt; 5; i++) { … }</code> – gdy znamy liczbę powtórzeń: start; warunek; krok,</li>
<li><code>while (warunek) { … }</code> – dopóki warunek jest prawdziwy (może nie wykonać się ani razu),</li>
<li><code>do { … } while (warunek);</code> – sprawdza warunek <b>na końcu</b>, więc wykona się co najmniej raz,</li>
<li><code>foreach (var x in kolekcja) { … }</code> – po kolei dla każdego elementu tablicy lub listy.</li></ul>
<p><code>break</code> przerywa pętlę, <code>continue</code> przechodzi od razu do następnego powtórzenia. Pętle można zagnieżdżać (pętla w pętli – np. tabliczka mnożenia).</p>
<p>W WPF wyniki pętli wygodnie pokazać w <code>ListBox</code>: <code>lista.Items.Add(tekst)</code> dodaje wiersz, <code>lista.Items.Clear()</code> czyści listę, a <code>lista.Items.Count</code> mówi, ile jest pozycji. Uważaj na pętlę nieskończoną – okno przestanie odpowiadać!</p>`,
      `<p>A <b>loop</b> repeats code. C# has four kinds:</p>
<ul><li><code>for (int i = 0; i &lt; 5; i++) { … }</code> – when we know the number of repetitions: start; condition; step,</li>
<li><code>while (condition) { … }</code> – as long as the condition is true (may not run at all),</li>
<li><code>do { … } while (condition);</code> – checks the condition <b>at the end</b>, so it runs at least once,</li>
<li><code>foreach (var x in collection) { … }</code> – for each element of an array or list in turn.</li></ul>
<p><code>break</code> stops the loop, <code>continue</code> jumps straight to the next repetition. Loops can be nested (a loop inside a loop – e.g. a times table).</p>
<p>In WPF, loop results are easy to show in a <code>ListBox</code>: <code>list.Items.Add(text)</code> adds a row, <code>list.Items.Clear()</code> clears it and <code>list.Items.Count</code> tells how many items there are. Watch out for an infinite loop – the window stops responding!</p>`],
      more: [`<p>Długie obliczenia w pętli blokują <b>wątek interfejsu</b> – okno „zamarza”, dopóki metoda obsługi się nie skończy. W prawdziwych aplikacjach takie prace przenosimy do <code>async</code>/<code>await</code> albo do <code>DispatcherTimer</code> (krok co kilka milisekund – poznasz go przy animacjach).</p>`,
      `<p>Long calculations in a loop block the <b>UI thread</b> – the window "freezes" until the handler finishes. In real apps we move such work to <code>async</code>/<code>await</code> or a <code>DispatcherTimer</code> (one step every few milliseconds – you will meet it with animations).</p>`],
      ex: [
        EX(XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int ile = int.Parse(pole.Text);
    lista.Items.Clear();
    int suma = 0;
    for (int i = 1; i <= ile; i++)
    {
        suma += i;
        lista.Items.Add($"krok {i}: suma = {suma}");
    }
    wynik.Text = $"Suma 1..{ile} = {suma}";
}`), { s: 'loop', items: ['1', '2', '3', '4', '5'], acc: 'suma', accv: [1, 3, 6, 10, 15], cap: ['Kapi idzie po kolejnych liczbach i dorzuca je do sumy. Każde powtórzenie dopisuje wiersz do ListBoxa.', 'Kapi walks through the numbers and adds them to the sum. Each repetition adds a row to the ListBox.'] }, { act: "ui.click('przycisk')" }),
        EX(XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    lista.Items.Clear();
    int n = int.Parse(pole.Text);
    for (int w = 1; w <= n; w++)
    {
        string wiersz = "";
        for (int k = 1; k <= n; k++)
            wiersz += $"{w * k,4}";
        lista.Items.Add(wiersz);
    }
    wynik.Text = $"Tabliczka {n} × {n}";
}`), { s: 'grid', rows: 4, cols: 4, emo: '🍊', cap: ['Pętla w pętli: zewnętrzna wybiera wiersz, wewnętrzna wypełnia kolumny. Tak powstaje tabliczka mnożenia.', 'A loop inside a loop: the outer one picks the row, the inner one fills the columns. That is how a times table is made.'] }, { act: "ui.click('przycisk')", lvl: 2 }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
for (int i = 0; i < 4; i++)
    s += i;
wynik.Text = s;`), ['0123', '1234', '01234', '6'], ['i przyjmuje 0, 1, 2, 3 (warunek i < 4). Liczby są doklejane do tekstu.', 'i takes 0, 1, 2, 3 (condition i < 4). The numbers are appended to the text.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int[] liczby = { 3, 5, 8 };
int suma = 0;
foreach (int x in liczby)
    suma += x;
wynik.Text = suma.ToString();`), ['16', '358', '8', '3'], ['foreach przechodzi po każdym elemencie: 3 + 5 + 8 = 16.', 'foreach visits every element: 3 + 5 + 8 = 16.']),
        WF(1, ['Uzupełnij pętlę tak, aby dodała do listy liczby od 1 do 5.', 'Fill in the loop so it adds the numbers 1 to 5 to the list.'], MW(c`for (int i = 1; i ___ 5; i++)
    lista.Items.Add(i);
wynik.Text = lista.Items.Count.ToString();`), [['<=']], ['Warunek i <= 5 obejmuje też piątkę.', 'The condition i <= 5 includes 5 too.'], { xaml: XLIST0, expect: '5' }),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "";
for (int i = 1; i <= 6; i++)
{
    if (i == 3) continue;
    if (i == 5) break;
    s += i;
}
wynik.Text = s;`), ['124', '12456', '1245', '12'], ['continue pomija 3, break przerywa pętlę przy 5.', 'continue skips 3, break stops the loop at 5.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`int n = 10;
do
{
    n++;
} while (n < 5);
wynik.Text = n.ToString();`), ['11', '10', '5', '15'], ['do-while sprawdza warunek na końcu, więc ciało wykona się raz: n = 11.', 'do-while checks the condition at the end, so the body runs once: n = 11.']),
        WB(3, MW(c`int i = 1;
while (i <= 3)
{
    lista.Items.Add(i);
}
wynik.Text = "gotowe";`), 'lista.Items.Add(i);', 'lista.Items.Add(i++);', ['W pętli while nic nie zmienia i, więc warunek jest zawsze prawdziwy – pętla nieskończona. Trzeba zwiększać i.', 'Nothing in the while loop changes i, so the condition is always true – an infinite loop. i must be increased.'], { xaml: XLIST0, q: ['Okno się „zawiesza” – program działa bez końca. Kliknij linię, którą trzeba poprawić.', 'The window "hangs" – the program never ends. Click the line that needs fixing.'], runtime: true, cause: true, expect: 'gotowe' }),
        WK(3, ['Po kliknięciu <code>przycisk</code> wypełnij <code>lista</code> wszystkimi <b>dzielnikami</b> liczby z <code>pole</code> (od najmniejszego, każdy jako osobna pozycja, np. dla 12: 1, 2, 3, 4, 6, 12), a w <code>wynik</code> pokaż ich liczbę. Przed dodaniem wyczyść listę.', 'After clicking <code>button</code> fill <code>list</code> with all <b>divisors</b> of the number from <code>box</code> (smallest first, each as a separate item, e.g. for 12: 1, 2, 3, 4, 6, 12) and show how many there are in <code>result</code>. Clear the list before adding.'],
          [XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
          [XLIST, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    int n = int.Parse(pole.Text);
    lista.Items.Clear();
    for (int d = 1; d <= n; d++)
        if (n % d == 0)
            lista.Items.Add(d);
    wynik.Text = lista.Items.Count.ToString();
}`)],
          "const T = (v, list) => { ui.type('pole', v); ui.click('przycisk'); const it = ui.el('lista').items.map(x => String(x && x.p ? (x.p.Content !== undefined ? x.p.Content : x.p.Text) : (x && x.v !== undefined ? x.v : x))); if (it.join(',') !== list.join(',')) throw new Error('«Dla|For» ' + v + ' «lista powinna zawierać|the list should contain» ' + list.join(', ') + ' «a zawiera|but has» ' + it.join(', ')); if (ui.text('wynik') !== String(list.length)) throw new Error('«wynik powinien pokazać|result should show» ' + list.length); }; try { T('12', [1, 2, 3, 4, 6, 12]); T('7', [1, 7]); T('1', [1]); T('12', [1, 2, 3, 4, 6, 12]); } catch (e) { return e.message; } return '';",
          ['<code>for (int d = 1; d &lt;= n; d++) if (n % d == 0) lista.Items.Add(d);</code>', '<code>for (int d = 1; d &lt;= n; d++) if (n % d == 0) list.Items.Add(d);</code>']),
      ],
    },
  ],
});
