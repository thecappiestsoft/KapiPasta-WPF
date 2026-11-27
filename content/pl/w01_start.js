// Dział 1: Start – Visual Studio, pierwszy projekt WPF, struktura programu i składnia C#

const XHELLO = WIN(c`    <StackPanel Margin="15">
        <Image Source="kapi.png" Height="90"/>
        <TextBlock Text="Witaj, świecie! 🦫" FontSize="24" HorizontalAlignment="Center"/>
        <TextBlock Text="Moja pierwsza aplikacja WPF" Foreground="Gray" HorizontalAlignment="Center"/>
    </StackPanel>`, 'Pierwsze okno', 240, 380);
const XBTN = WIN(c`    <StackPanel Margin="15">
        <TextBlock x:Name="wynik" Text="Kapi" FontSize="22"/>
        <Button x:Name="przycisk" Content="Kliknij mnie" Click="Przycisk_Click" Margin="0,10,0,0"/>
    </StackPanel>`, 'Okno Kapi', 200, 340);

CHB({
  id: 'start', icon: {},
  name: { neutral: 'Start' },
  topic: ['Visual Studio, projekt WPF, Hello World, struktura programu i składnia C#', 'Visual Studio, a WPF project, Hello World, program structure and C# syntax'],
  outcomes: ['Dobiera środowisko programistyczne (Visual Studio) do aplikacji desktopowych; stosuje IDE i RAD; rozpoznaje narzędzia tworzenia aplikacji; przestrzega zasad programowania (struktura programu, składnia, komentarze).',
    'Chooses a development environment (Visual Studio) for desktop apps; uses an IDE and RAD tools; recognises the tools used to build apps; follows programming rules (program structure, syntax, comments).'],
  
  lessons: [
    {
      id: 'hello', title: ['Instalacja Visual Studio i Hello World', 'Installing Visual Studio and Hello World'],
      theory: [`<p>Aplikacje WPF piszemy w <b>Visual Studio</b> (Windows) – to <b>IDE</b>, czyli zintegrowane środowisko: edytor kodu, projektant okien, kompilator i debuger w jednym programie. Wersja <b>Community</b> jest bezpłatna dla uczniów.</p>
<ol><li>Pobierz instalator ze strony <code>visualstudio.microsoft.com</code> i uruchom go.</li>
<li>W oknie <i>Obciążenia</i> zaznacz <b>Programowanie aplikacji klasycznych platformy .NET</b> (<i>.NET desktop development</i>) – to w nim jest WPF.</li>
<li>Po instalacji: <b>Utwórz nowy projekt → Aplikacja WPF</b> (C#), nazwa np. <code>KapiPasta</code>, platforma <b>.NET 8</b> lub nowsza.</li>
<li>Naciśnij <b>F5</b> – program kompiluje się i otwiera puste okno. Gratulacje, to Twoja pierwsza aplikacja okienkowa! 🎉</li></ol>
<p>Można też użyć <b>Visual Studio Code</b> z rozszerzeniem <i>C# Dev Kit</i>: projekt tworzy polecenie <code>dotnet new wpf</code>, a uruchamia <code>dotnet run</code>. VS Code nie ma jednak graficznego projektanta okien – XAML piszemy ręcznie.</p>
<p><b>Hello World</b> w WPF to okno z napisem. Napis to kontrolka <code>TextBlock</code> w pliku <code>MainWindow.xaml</code>. Gdy dodamy przycisk z atrybutem <code>Click="Przycisk_Click"</code>, Visual Studio utworzy w pliku <code>MainWindow.xaml.cs</code> metodę, która wykona się po kliknięciu.</p>
<p>W tej aplikacji każdy przykład możesz od razu uruchomić przyciskiem <b>▶ Uruchom</b> – zadziała prawdziwe okienko (symulator KapiWPF), tak jak po F5 w Visual Studio.</p>`,
      `<p>We write WPF apps in <b>Visual Studio</b> (Windows) – an <b>IDE</b>, an integrated development environment: code editor, window designer, compiler and debugger in one program. The <b>Community</b> edition is free for students.</p>
<ol><li>Download the installer from <code>visualstudio.microsoft.com</code> and run it.</li>
<li>In <i>Workloads</i> tick <b>.NET desktop development</b> – WPF is part of it.</li>
<li>After installing: <b>Create a new project → WPF Application</b> (C#), name e.g. <code>KapiPasta</code>, framework <b>.NET 8</b> or newer.</li>
<li>Press <b>F5</b> – the program builds and opens an empty window. Congratulations, that's your first desktop app! 🎉</li></ol>
<p>You can also use <b>Visual Studio Code</b> with the <i>C# Dev Kit</i> extension: <code>dotnet new wpf</code> creates the project and <code>dotnet run</code> starts it. VS Code has no visual window designer, though – you write XAML by hand.</p>
<p><b>Hello World</b> in WPF is a window with text. The text is a <code>TextBlock</code> control in <code>MainWindow.xaml</code>. When we add a button with <code>Click="Button_Click"</code>, Visual Studio creates a method in <code>MainWindow.xaml.cs</code> that runs after a click.</p>
<p>In this app you can run every example with <b>▶ Run</b> – a real little window opens (the KapiWPF simulator), just like after F5 in Visual Studio.</p>`],
      more: [`<p><b>F5</b> uruchamia program z <b>debugerem</b> (działają punkty przerwania – F9, krokowanie – F10/F11), <b>Ctrl+F5</b> – bez debugera (szybciej). <b>Ctrl+Shift+B</b> tylko kompiluje. Okno <b>Lista błędów</b> pokazuje błędy z kodem (np. <code>CS1002</code>) i numerem wiersza – dwuklik przenosi do miejsca błędu.</p>
<p><b>RAD</b> (Rapid Application Development) to szybkie budowanie aplikacji z gotowych klocków: przeciągasz kontrolki z <b>Przybornika</b> na okno, ustawiasz je w oknie <b>Właściwości</b>, a dwuklik na przycisku tworzy metodę obsługi zdarzenia.</p>`,
      `<p><b>F5</b> starts the program with the <b>debugger</b> (breakpoints – F9 and stepping – F10/F11 work), <b>Ctrl+F5</b> – without the debugger (faster). <b>Ctrl+Shift+B</b> only builds. The <b>Error List</b> window shows errors with a code (e.g. <code>CS1002</code>) and a line number – double-click jumps to the error.</p>
<p><b>RAD</b> (Rapid Application Development) means building apps quickly from ready-made blocks: you drag controls from the <b>Toolbox</b> onto the window, set them in the <b>Properties</b> window, and double-clicking a button creates its event handler.</p>`],
      ex: [
        EX(XHELLO, CSF(''), { s: 'compile', steps: ['📄 MainWindow.xaml', '🛠️ Kompilator', '📦 KapiPasta.exe', '🪟 Okno', '▶ Działa!'], cap: ['Po F5 Visual Studio kompiluje XAML i C# do pliku .exe i otwiera okno. Naciśnij ▶ nad kodem, żeby zobaczyć Hello World Kapi.', 'After F5 Visual Studio compiles XAML and C# into an .exe file and opens the window. Press ▶ above the code to see Kapi\'s Hello World.'] },
          { sceneEn: { steps: ['📄 MainWindow.xaml', '🛠️ Compiler', '📦 KapiPasta.exe', '🪟 Window', '▶ Runs!'] } }),
        EX(XBTN, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    wynik.Text = "Witaj, świecie! 🦫";
}`), { s: 'say', cap: ['Po kliknięciu przycisku wykonuje się metoda Przycisk_Click i zmienia tekst w TextBlocku „wynik”.', 'After the click the method Button_Click runs and changes the text of the TextBlock "result".'] },
          { act: "ui.click('przycisk')" }),
      ],
      tasks: [
        Q(1, ['Jakim klawiszem w Visual Studio uruchomisz aplikację <b>z debugerem</b>?', 'Which key in Visual Studio starts the app <b>with the debugger</b>?'], ['F5', 'Ctrl+F5', 'F10', 'Alt+F4'], ['F5 – start z debugerem, Ctrl+F5 – bez debugera.', 'F5 – start with the debugger, Ctrl+F5 – without it.']),
        Q(1, ['Jaki szablon projektu wybierzesz, żeby zbudować aplikację okienkową w WPF?', 'Which project template do you choose to build a WPF desktop app?'], [['Aplikacja WPF', 'WPF Application'], ['Aplikacja konsolowa', 'Console App'], ['Biblioteka klas', 'Class Library'], ['Aplikacja internetowa ASP.NET Core', 'ASP.NET Core Web App']], ['Szablon „Aplikacja WPF” tworzy okno MainWindow (XAML + C#) i plik App.xaml.', 'The "WPF Application" template creates the MainWindow window (XAML + C#) and App.xaml.']),
        XF(1, ['Uzupełnij atrybut, aby TextBlock pokazał napis <code>Witaj, świecie!</code>.', 'Fill in the attribute so the TextBlock shows <code>Witaj, świecie!</code>.'], WIN(c`    <TextBlock ___="Witaj, świecie!" FontSize="24"/>`), [['Text']], ['Tekst TextBlocka to właściwość Text.', 'The text of a TextBlock is the Text property.']),
        WO(1, ['Okno ma TextBlock o nazwie <code>wynik</code>. Co w nim zobaczysz?', 'The window has a TextBlock named <code>result</code>. What will you see in it?'], MW(c`wynik.Text = "Hej, " + "Kapi!";`), ['Hej, Kapi!', 'Hej,Kapi!', '"Hej, " + "Kapi!"', 'wynik.Text'], ['Operator + skleja dwa napisy w jeden. Spacja jest w pierwszym napisie.', 'The + operator joins two strings into one. The space is inside the first string.']),
        WB(1, MW(c`wynik.Text = "Hej!"`), 'wynik.Text', 'wynik.Text = "Hej!";', ['Każda instrukcja w C# kończy się średnikiem (CS1002).', 'Every C# statement ends with a semicolon (CS1002).']),
        Q(2, ['Który plik projektu WPF wskazuje okno startowe (<code>StartupUri</code>)?', 'Which file of a WPF project sets the start window (<code>StartupUri</code>)?'], ['App.xaml', 'MainWindow.xaml', 'Program.cs', 'KapiPasta.csproj'], ['W App.xaml jest StartupUri="MainWindow.xaml" – to okno otwiera się po starcie.', 'App.xaml contains StartupUri="MainWindow.xaml" – this window opens on start.']),
        WO(2, ['Przycisk <code>przycisk</code> kliknięto <b>dwa razy</b>. Co pokaże <code>wynik</code>?', 'The button <code>button</code> was clicked <b>twice</b>. What does <code>result</code> show?'], MW('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    wynik.Text += "🦫";
}`), ['Kapi🦫🦫', 'Kapi🦫', '🦫🦫', 'Kapi'], ['Na starcie wynik ma tekst „Kapi” (z XAML). Każde kliknięcie dopisuje jedną kapibarę (+=).', 'At start the result has the text "Kapi" (from XAML). Each click appends one capybara (+=).'], { xaml: XBTN, act: "ui.click('przycisk'); ui.click('przycisk');" }),
        WK(2, ['Po kliknięciu przycisku <code>przycisk</code> TextBlock <code>wynik</code> ma pokazać <code>Hej!</code>. Dodaj w XAML zdarzenie <code>Click</code> i napisz metodę obsługi w code-behind.', 'After clicking the button <code>button</code> the TextBlock <code>result</code> should show <code>Hey!</code>. Add the <code>Click</code> event in XAML and write the handler in the code-behind.'],
          [WIN(c`    <StackPanel Margin="15">
        <TextBlock x:Name="wynik" FontSize="22"/>
        <Button x:Name="przycisk" Content="Kliknij mnie"/>
    </StackPanel>`), CSF('')],
          [WIN(c`    <StackPanel Margin="15">
        <TextBlock x:Name="wynik" FontSize="22"/>
        <Button x:Name="przycisk" Content="Kliknij mnie" Click="Przycisk_Click"/>
    </StackPanel>`), CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    wynik.Text = "Hej!";
}`)],
          "ui.click('przycisk'); if (ui.text('wynik') !== 'Hej!') return '«Po kliknięciu wynik ma pokazać: Hej!|After the click the result should show: Hey!»'; return '';",
          ['W XAML: <code>Click="Przycisk_Click"</code>, w C#: metoda <code>private void Przycisk_Click(object sender, RoutedEventArgs e)</code> z instrukcją <code>wynik.Text = "Hej!";</code>.', 'In XAML: <code>Click="Button_Click"</code>, in C#: a method <code>private void Button_Click(object sender, RoutedEventArgs e)</code> with <code>result.Text = "Hey!";</code>.']),
        Q(3, ['Czym różni się <b>F5</b> od <b>Ctrl+F5</b> w Visual Studio?', 'What is the difference between <b>F5</b> and <b>Ctrl+F5</b> in Visual Studio?'], [['F5 uruchamia z debugerem (działają punkty przerwania), Ctrl+F5 bez debugera', 'F5 runs with the debugger (breakpoints work), Ctrl+F5 without it'], ['F5 tylko kompiluje, Ctrl+F5 uruchamia', 'F5 only builds, Ctrl+F5 runs'], ['F5 zapisuje plik, Ctrl+F5 zamyka okno', 'F5 saves the file, Ctrl+F5 closes the window'], ['Nie ma żadnej różnicy', 'There is no difference']], ['Debuger pozwala zatrzymać program w punkcie przerwania i podejrzeć wartości zmiennych.', 'The debugger lets you stop the program at a breakpoint and look at variable values.']),
        Q(3, ['Co oznacza skrót <b>RAD</b> w kontekście Visual Studio?', 'What does <b>RAD</b> mean in the context of Visual Studio?'], [['Szybkie tworzenie aplikacji z gotowych kontrolek (Przybornik, Właściwości, projektant)', 'Rapid building of apps from ready-made controls (Toolbox, Properties, designer)'], ['Rodzaj błędu kompilacji', 'A kind of compile error'], ['Format pliku z wyglądem okna', 'A file format for window layouts'], ['Tryb pracy bez debugera', 'A mode without the debugger']], ['RAD – Rapid Application Development: przeciągasz kontrolki na okno i ustawiasz ich właściwości myszką.', 'RAD – Rapid Application Development: you drag controls onto the window and set their properties with the mouse.']),
      ],
    },
    {
      id: 'struktura', title: ['Struktura programu i składnia C#', 'Program structure and C# syntax'],
      theory: [`<p>Projekt WPF składa się z kilku plików:</p>
<ul><li><code>App.xaml</code> + <code>App.xaml.cs</code> – cała <b>aplikacja</b>: zasoby wspólne i okno startowe (<code>StartupUri</code>),</li>
<li><code>MainWindow.xaml</code> – <b>wygląd</b> okna (XAML),</li>
<li><code>MainWindow.xaml.cs</code> – <b>code-behind</b>: logika okna w C#,</li>
<li><code>KapiPasta.csproj</code> – ustawienia projektu (wersja .NET, <code>&lt;UseWPF&gt;true&lt;/UseWPF&gt;</code>).</li></ul>
<p>Plik C# okna wygląda tak: na górze <code>using</code> (z jakich bibliotek korzystamy), potem <code>namespace</code> (przestrzeń nazw – „nazwisko” naszych klas), w niej <code>public partial class MainWindow : Window</code> – klasa okna. Słowo <code>partial</code> znaczy, że klasa jest podzielona na dwa pliki: część z XAML i część z C#. Konstruktor <code>MainWindow()</code> wywołuje <code>InitializeComponent()</code>, czyli buduje kontrolki z XAML.</p>
<p><b>Zasady składni C#:</b></p>
<ul><li>każda instrukcja kończy się średnikiem <code>;</code>,</li>
<li>bloki kodu (klasy, metody, if, pętle) obejmujemy klamrami <code>{ }</code>,</li>
<li>C# <b>rozróżnia wielkość liter</b>: <code>wynik</code> i <code>Wynik</code> to dwie różne nazwy,</li>
<li>komentarze: <code>// do końca linii</code>, <code>/* blok */</code>, <code>/// dokumentacja</code> – kompilator je pomija,</li>
<li>nazwy klas i metod piszemy <b>PascalCase</b> (<code>MainWindow</code>, <code>Przycisk_Click</code>), zmienne <b>camelCase</b> (<code>liczbaKapibar</code>); nazwa nie może zaczynać się cyfrą ani być słowem kluczowym (<code>class</code>, <code>int</code>…).</li></ul>`,
      `<p>A WPF project consists of several files:</p>
<ul><li><code>App.xaml</code> + <code>App.xaml.cs</code> – the whole <b>application</b>: shared resources and the start window (<code>StartupUri</code>),</li>
<li><code>MainWindow.xaml</code> – the <b>look</b> of the window (XAML),</li>
<li><code>MainWindow.xaml.cs</code> – the <b>code-behind</b>: the window's logic in C#,</li>
<li><code>KapiPasta.csproj</code> – project settings (.NET version, <code>&lt;UseWPF&gt;true&lt;/UseWPF&gt;</code>).</li></ul>
<p>The window's C# file looks like this: <code>using</code> at the top (which libraries we use), then <code>namespace</code> (a "surname" for our classes), and inside it <code>public partial class MainWindow : Window</code> – the window class. The word <code>partial</code> means the class is split into two files: the part from XAML and the part in C#. The constructor <code>MainWindow()</code> calls <code>InitializeComponent()</code>, which builds the controls from XAML.</p>
<p><b>C# syntax rules:</b></p>
<ul><li>every statement ends with a semicolon <code>;</code>,</li>
<li>code blocks (classes, methods, if, loops) are wrapped in braces <code>{ }</code>,</li>
<li>C# is <b>case-sensitive</b>: <code>result</code> and <code>Result</code> are two different names,</li>
<li>comments: <code>// to the end of the line</code>, <code>/* block */</code>, <code>/// documentation</code> – the compiler skips them,</li>
<li>class and method names use <b>PascalCase</b> (<code>MainWindow</code>, <code>Button_Click</code>), variables use <b>camelCase</b> (<code>capybaraCount</code>); a name cannot start with a digit or be a keyword (<code>class</code>, <code>int</code>…).</li></ul>`],
      more: [`<p>W przykładach na kolejnych lekcjach kod okna często pokazujemy bez linii <code>using</code> i <code>namespace</code> – żeby był krótszy. W Visual Studio te linie są zawsze na górze pliku (można też użyć <code>global using</code> i <i>file-scoped namespace</i>: <code>namespace KapiPasta;</code>).</p>`,
      `<p>In later lessons we often show the window code without the <code>using</code> and <code>namespace</code> lines – to keep it short. In Visual Studio these lines are always at the top of the file (you can also use <code>global using</code> and a <i>file-scoped namespace</i>: <code>namespace KapiPasta;</code>).</p>`],
      ex: [
        EX(XOUT, [c`using System.Windows;           // biblioteka z klasą Window

namespace KapiPasta             // przestrzeń nazw projektu
{
    /// <summary>Główne okno aplikacji Kapi</summary>
    public partial class MainWindow : Window
    {
        public MainWindow()     // konstruktor – start okna
        {
            InitializeComponent();   // buduje kontrolki z XAML
            /* blok komentarza:
               kompilator go pomija */
            wynik.Text = "Kapi";     // instrukcja kończy się ;
            wynik.Text += " 🦫";
        }
    }
}`, c`using System.Windows;           // the library with the Window class

namespace KapiPasta             // the project's namespace
{
    /// <summary>Kapi's main window</summary>
    public partial class MainWindow : Window
    {
        public MainWindow()     // constructor – the window starts
        {
            InitializeComponent();   // builds the controls from XAML
            /* a block comment:
               the compiler skips it */
            result.Text = "Kapi";     // a statement ends with ;
            result.Text += " 🦫";
        }
    }
}`], { s: 'cards', items: [['using System.Windows;', 'biblioteka'], ['namespace KapiPasta', 'przestrzeń nazw'], ['partial class MainWindow', 'klasa okna (XAML + C#)'], ['InitializeComponent();', 'buduje okno z XAML'], ['// komentarz', 'pomijany']], cap: ['Kapi rozkłada plik okna na części: using, namespace, klasa, konstruktor, instrukcje i komentarze.', 'Kapi takes the window file apart: using, namespace, class, constructor, statements and comments.'] },
          { sceneEn: { items: [['using System.Windows;', 'library'], ['namespace KapiPasta', 'namespace'], ['partial class MainWindow', 'window class (XAML + C#)'], ['InitializeComponent();', 'builds the window from XAML'], ['// comment', 'skipped']] } }),
      ],
      tasks: [
        Q(1, ['Czym kończy się każda instrukcja w C#?', 'What does every C# statement end with?'], ['; (średnikiem)', '. (kropką)', ': (dwukropkiem)', [', (przecinkiem)', ', (a comma)']], ['Brak średnika to błąd CS1002.', 'A missing semicolon is error CS1002.'], { pl: {}, en: { opts: ['; (a semicolon)', '. (a dot)', ': (a colon)', ', (a comma)'] } }),
        Q(1, ['Który zapis jest komentarzem jednoliniowym w C#?', 'Which is a single-line comment in C#?'], ['// to jest komentarz', '<!-- to jest komentarz -->', '# to jest komentarz', '-- to jest komentarz'], ['// komentuje do końca linii. &lt;!-- --&gt; to komentarz w XAML.', '// comments to the end of the line. &lt;!-- --&gt; is a comment in XAML.'], { en: { opts: ['// this is a comment', '<!-- this is a comment -->', '# this is a comment', '-- this is a comment'] } }),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`// wynik.Text = "A";
wynik.Text = "B";`), ['B', 'A', 'AB', '// B'], ['Pierwsza linia to komentarz – kompilator ją pomija.', 'The first line is a comment – the compiler skips it.']),
        WE(1, ['Jaki błąd zgłosi kompilator? (w XAML element nazywa się <code>wynik</code>)', 'Which error will the compiler report? (in XAML the element is named <code>result</code>)'], MW(c`Wynik.Text = "Kapi";`), ['CS0103', 'CS1002', 'CS0029', 'CS0161'], ['C# rozróżnia wielkość liter: Wynik ≠ wynik, więc nazwa Wynik nie istnieje (CS0103).', 'C# is case-sensitive: Result ≠ result, so the name Result does not exist (CS0103).']),
        WB(2, MW(c`wynik.text = "Kapi";`), 'wynik.text', 'wynik.Text = "Kapi";', ['Właściwość nazywa się Text (wielka litera). TextBlock nie ma składowej text (CS1061).', 'The property is called Text (capital letter). TextBlock has no member text (CS1061).']),
        Q(2, ['Która nazwa zmiennej jest <b>poprawna</b> w C#?', 'Which variable name is <b>valid</b> in C#?'], ['liczbaKapibar', '2kapibary', 'liczba kapibar', 'class'], ['Nazwa nie może zaczynać się cyfrą, mieć spacji ani być słowem kluczowym.', 'A name cannot start with a digit, contain spaces or be a keyword.'], { en: { opts: ['capybaraCount', '2capybaras', 'capybara count', 'class'] } }),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`wynik.Text = "Ka";
wynik.Text += "pi";
wynik.Text = wynik.Text + "!";`), ['Kapi!', 'pi!', 'Ka', 'Kapi'], ['Instrukcje wykonują się po kolei: "Ka" → "Kapi" → "Kapi!".', 'Statements run in order: "Ka" → "Kapi" → "Kapi!".']),
        WF(2, ['Uzupełnij lukę, aby zaczynał się tu <b>komentarz blokowy</b>.', 'Fill in the gap so that a <b>block comment</b> starts here.'], MW(c`___ ten fragment
   kompilator pominie */
wynik.Text = "Kapi";`), [['/*']], ['Komentarz blokowy zaczyna się od /* i kończy */.', 'A block comment starts with /* and ends with */.'], { expect: 'Kapi' }),
        Q(3, ['Co oznacza słowo <code>partial</code> w <code>public partial class MainWindow : Window</code>?', 'What does <code>partial</code> mean in <code>public partial class MainWindow : Window</code>?'], [['Klasa jest podzielona na kilka plików – część powstaje z XAML, część piszemy w C#', 'The class is split into several files – one part comes from XAML, the other we write in C#'], ['Klasa jest niedokończona i nie da się jej skompilować', 'The class is unfinished and cannot be compiled'], ['Klasa jest prywatna', 'The class is private'], ['Klasa dziedziczy po dwóch klasach naraz', 'The class inherits from two classes at once']], ['Kompilator łączy wszystkie części partial w jedną klasę MainWindow.', 'The compiler joins all partial parts into one MainWindow class.']),
        Q(3, ['W której przestrzeni nazw są klasy <code>Window</code> i <code>MessageBox</code>?', 'Which namespace contains the <code>Window</code> and <code>MessageBox</code> classes?'], ['System.Windows', 'System.IO', 'System.Collections.Generic', 'System.Linq'], ['Dlatego na górze pliku okna jest using System.Windows; kontrolki (Button, TextBox) są w System.Windows.Controls.', 'That is why the window file starts with using System.Windows; controls (Button, TextBox) are in System.Windows.Controls.']),
      ],
    },
  ],
});
