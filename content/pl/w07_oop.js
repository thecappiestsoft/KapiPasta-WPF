// Dział 7: Programowanie obiektowe – dziedziczenie, polimorfizm, interfejsy, klasy i metody abstrakcyjne

PH([['Zoo Kapi', "Kapi's zoo"], ['Wszyscy mówią!', 'Everyone speaks!'], ['// klasa bazowa', '// base class'], ['// klasa pochodna', '// derived class'], ['// wywołanie konstruktora bazowego', '// call the base constructor'],
  ['// metoda wirtualna', '// a virtual method'], ['// nadpisanie', '// override'], ['// interfejs = umowa', '// an interface = a contract'], ['// tablica typu bazowego', '// an array of the base type'],
  ['Kształty Kapi', "Kapi's shapes"], ['"koło"', '"circle"'], ['"kwadrat"', '"square"'], ['Zwierząt: ', 'Animals: '], ['Kapibar: ', 'Capybaras: '], ['Kaczka też biega: ', 'The duck runs too: '], [' mówi: ', ' says: '], ['tup tup', 'tap tap'], ['// ListBox pokaże ToString()', '// the ListBox shows ToString()'], ['// każde zwierzę MUSI to umieć', '// every animal MUST be able to do this']]);
Object.assign(DICT, { IPlywa: 'ISwimmer', IBiega: 'IRunner', IOpis: 'IDescribable', Kaczka: 'Duck', kaczka: 'duck', Pojazd: 'Vehicle', Auto: 'Car', Rower: 'Bike', Kola: 'Wheels', Pracownik: 'Worker', Szef: 'Boss', Pensja: 'Salary', Figura: 'Figure', figury: 'figures', Pole: 'Area', Nazwa: 'Kind', chlup: 'splosh', Biegnij: 'Run', plywacy: 'swimmers' });

const XZOO = WIN(c`    <StackPanel Margin="12">
        <Button x:Name="przycisk" Content="Wszyscy mówią!" Click="Przycisk_Click"/>
        <ListBox x:Name="lista" Height="110" Margin="0,6"/>
        <TextBlock x:Name="wynik" FontSize="16"/>
    </StackPanel>`, 'Zoo Kapi', 260, 340);
const ZOO = c`abstract class Zwierze                  // klasa bazowa
{
    public string Imie { get; }
    protected Zwierze(string imie) { Imie = imie; }
    public abstract string Glos();      // każde zwierzę MUSI to umieć
    public virtual string Opis() => $"{Imie}: {Glos()}";
}

class Kapibara : Zwierze                // klasa pochodna
{
    public Kapibara(string imie) : base(imie) { }   // wywołanie konstruktora bazowego
    public override string Glos() => "kwik 🦫";
}

class Pies : Zwierze
{
    public Pies(string imie) : base(imie) { }
    public override string Glos() => "hau 🐶";
    public override string Opis() => base.Opis() + " (merda ogonem)";
}`;
PH([['(merda ogonem)', '(wags its tail)']]);

CHB({
  id: 'oop', icon: {},
  name: { neutral: 'Dziedziczenie' },
  topic: ['dziedziczenie, base, protected, polimorfizm (virtual/override), klasy i metody abstrakcyjne, interfejsy, is/as', 'inheritance, base, protected, polymorphism (virtual/override), abstract classes and methods, interfaces, is/as'],
  outcomes: ['Charakteryzuje pojęcia dziedziczenie i polimorfizm; buduje hierarchię dziedziczenia klas; wydziela metody i pola do odpowiednich klas w hierarchii; definiuje klasy bazowe i pochodne; stosuje metody wirtualne, definiuje klasy abstrakcyjne; planuje aplikację z zastosowaniem hermetyzacji, dziedziczenia i polimorfizmu.',
    'Explains inheritance and polymorphism; builds a class inheritance hierarchy; puts methods and fields into the right classes of the hierarchy; defines base and derived classes; uses virtual methods and defines abstract classes; plans an app using encapsulation, inheritance and polymorphism.'],
  lessons: [
    {
      id: 'dziedzicz', title: ['Dziedziczenie', 'Inheritance'],
      theory: [`<p><b>Dziedziczenie</b> pozwala zbudować nową klasę na bazie istniejącej. Klasa <b>pochodna</b> dostaje pola, właściwości i metody klasy <b>bazowej</b> i może dodać własne. Zapisujemy to dwukropkiem: <code>class Kapibara : Zwierze</code> – „kapibara <b>jest</b> zwierzęciem”.</p>
<ul><li>Wspólne cechy (imię, wiek) umieszczamy w klasie bazowej, a szczegóły – w pochodnych. Tak powstaje <b>hierarchia</b> klas.</li>
<li>Składowe <code>protected</code> są widoczne w klasie bazowej i we wszystkich pochodnych, ale nie na zewnątrz.</li>
<li>Konstruktor pochodnej wywołuje konstruktor bazowej przez <code>: base(…)</code>. Gdy bazowa nie ma konstruktora bez parametrów, to wywołanie jest obowiązkowe.</li>
<li>W C# klasa może dziedziczyć tylko po <b>jednej</b> klasie (ale może implementować wiele interfejsów). Słowo <code>sealed</code> zabrania dalszego dziedziczenia.</li></ul>
<p>WPF jest zbudowany na dziedziczeniu: <code>Button</code> → <code>ButtonBase</code> → <code>ContentControl</code> → <code>Control</code> → <code>FrameworkElement</code> → <code>UIElement</code>. Dlatego każda kontrolka ma np. <code>Width</code>, <code>Margin</code> czy <code>Visibility</code>. Twoje okno też dziedziczy: <code>MainWindow : Window</code>.</p>`,
      `<p><b>Inheritance</b> lets you build a new class on top of an existing one. The <b>derived</b> class gets the fields, properties and methods of the <b>base</b> class and can add its own. We write it with a colon: <code>class Capybara : Animal</code> – "a capybara <b>is</b> an animal".</p>
<ul><li>Shared features (name, age) go into the base class, details – into derived classes. That forms a class <b>hierarchy</b>.</li>
<li><code>protected</code> members are visible in the base class and all derived classes, but not outside.</li>
<li>A derived constructor calls the base constructor with <code>: base(…)</code>. When the base has no parameterless constructor, this call is required.</li>
<li>In C# a class can inherit from only <b>one</b> class (but can implement many interfaces). The word <code>sealed</code> forbids further inheritance.</li></ul>
<p>WPF is built on inheritance: <code>Button</code> → <code>ButtonBase</code> → <code>ContentControl</code> → <code>Control</code> → <code>FrameworkElement</code> → <code>UIElement</code>. That is why every control has e.g. <code>Width</code>, <code>Margin</code> or <code>Visibility</code>. Your window inherits too: <code>MainWindow : Window</code>.</p>`],
      ex: [
        EX(XZOO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    Zwierze[] zoo = { new Kapibara("Kapi"), new Pies("Burek"), new Kapibara("Bob") };   // tablica typu bazowego
    lista.Items.Clear();
    foreach (Zwierze z in zoo)
        lista.Items.Add(z.Opis());
    wynik.Text = $"Zwierząt: {zoo.Length}";
}`, ZOO), { s: 'inherit', base: { name: 'Zwierze', members: ['Imie', 'abstract Glos()', 'virtual Opis()'] }, kids: [{ name: 'Kapibara', members: ['override Glos()'], says: 'kwik 🦫' }, { name: 'Pies', members: ['override Glos()', 'override Opis()'], says: 'hau 🐶' }], cap: ['Kapibara i Pies dziedziczą po Zwierze imię i metodę Opis, a każde po swojemu odpowiada na Glos().', 'Capybara and Dog inherit the name and Describe from Animal, and each answers Sound() in its own way.'] }, { act: "ui.click('przycisk')", sceneEn: { kids: [{ name: 'Capybara', members: ['override Sound()'], says: 'squeak 🦫' }, { name: 'Dog', members: ['override Sound()', 'override Describe()'], says: 'woof 🐶' }] } }),
      ],
      tasks: [
        Q(1, ['Jak zapisać, że klasa <code>Kapibara</code> dziedziczy po klasie <code>Zwierze</code>?', 'How do you write that the class <code>Capybara</code> inherits from <code>Animal</code>?'], [['class Kapibara : Zwierze', 'class Capybara : Animal'], ['class Kapibara extends Zwierze', 'class Capybara extends Animal'], ['class Kapibara(Zwierze)', 'class Capybara(Animal)'], ['class Zwierze : Kapibara', 'class Animal : Capybara']], ['W C# klasę bazową podajemy po dwukropku.', 'In C# the base class goes after a colon.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara();
k.Imie = "Kapi";
wynik.Text = k.Imie + " " + k.Plywaj();`, '', c`class Zwierze
{
    public string Imie;
}

class Kapibara : Zwierze
{
    public string Plywaj() => "plum";
}`), ['Kapi plum', 'plum Kapi', 'Kapi', 'CS1061'], ['Kapibara ma własną metodę Plywaj i odziedziczone pole Imie.', 'Capybara has its own Swim method and the inherited Name field.']),
        Q(1, ['Który modyfikator udostępnia składową klasie bazowej i pochodnym, ale <b>nie</b> reszcie programu?', 'Which modifier makes a member available to the base and derived classes but <b>not</b> the rest of the program?'], ['protected', 'private', 'public', 'static'], ['protected = „rodzinne” – widoczne w hierarchii dziedziczenia.', 'protected = "family only" – visible within the inheritance hierarchy.']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Kapibara("Kapi");`, '', c`class Zwierze
{
    public Zwierze(string imie) { }
}

class Kapibara : Zwierze
{
    public Kapibara(string imie) { }
}`), ['CS7036', 'CS0103', 'CS0534', 'CS0029'], ['Zwierze nie ma konstruktora bez parametrów, więc Kapibara musi wywołać : base(imie) (CS7036).', 'Animal has no parameterless constructor, so Capybara must call : base(name) (CS7036).']),
        WF(2, ['Uzupełnij, aby konstruktor kapibary przekazał imię do konstruktora klasy bazowej.', 'Fill in so the capybara constructor passes the name to the base class constructor.'], MW(c`var k = new Kapibara("Bob");
wynik.Text = k.Imie;`, '', c`class Zwierze
{
    public string Imie;
    public Zwierze(string imie) { Imie = imie; }
}

class Kapibara : Zwierze
{
    public Kapibara(string imie) : ___(imie) { }
}`), [['base']], [': base(…) wywołuje konstruktor klasy bazowej.', ': base(…) calls the base class constructor.'], { expect: 'Bob' }),
        WE(3, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`Zwierze z = new Zwierze();
Kapibara k = (Kapibara)z;`, '', c`class Zwierze { }
class Kapibara : Zwierze { }`), ['InvalidCastException', 'CS0029', 'NullReferenceException', 'CS0266'], ['Każda kapibara jest zwierzęciem, ale nie każde zwierzę jest kapibarą – rzutowanie w dół się nie udaje.', 'Every capybara is an animal, but not every animal is a capybara – the downcast fails.']),
      ],
    },
    {
      id: 'polimorfizm', title: ['Polimorfizm', 'Polymorphism'],
      theory: [`<p><b>Polimorfizm</b> („wielopostaciowość”) to możliwość traktowania różnych obiektów pochodnych jak obiektów klasy bazowej, przy czym każdy zachowuje się <b>po swojemu</b>. Klucz to metody wirtualne:</p>
<ul><li>W klasie bazowej metodę oznaczamy <code>virtual</code> – „można ją nadpisać”.</li>
<li>W pochodnej piszemy jej nową wersję z <code>override</code>. Wywołanie <code>z.Glos()</code> na zmiennej typu <code>Zwierze</code> uruchomi wersję z <b>rzeczywistej</b> klasy obiektu (kapibary, psa…).</li>
<li><code>base.Metoda()</code> wywołuje wersję z klasy bazowej (np. żeby ją uzupełnić).</li>
<li>Bez <code>virtual</code> nie da się użyć <code>override</code> (błąd <code>CS0506</code>). Słowo <code>new</code> tylko <b>ukrywa</b> metodę – wtedy przez zmienną bazową wywoła się wersja bazowa.</li></ul>
<p>Operator <code>is</code> sprawdza typ obiektu (<code>if (z is Kapibara k) …</code>), a <code>as</code> rzutuje lub zwraca <code>null</code>. Każda klasa dziedziczy po <code>object</code>, więc może nadpisać np. <code>ToString()</code> – ListBox pokazuje właśnie wynik <code>ToString()</code> dodanych obiektów!</p>`,
      `<p><b>Polymorphism</b> ("many forms") means treating different derived objects as objects of the base class, while each behaves <b>in its own way</b>. Virtual methods are the key:</p>
<ul><li>In the base class we mark a method <code>virtual</code> – "it can be overridden".</li>
<li>In the derived class we write its new version with <code>override</code>. Calling <code>a.Sound()</code> on an <code>Animal</code> variable runs the version from the object's <b>actual</b> class (capybara, dog…).</li>
<li><code>base.Method()</code> calls the base class version (e.g. to extend it).</li>
<li>Without <code>virtual</code> you cannot use <code>override</code> (error <code>CS0506</code>). The word <code>new</code> only <b>hides</b> a method – then calling through a base variable runs the base version.</li></ul>
<p>The <code>is</code> operator checks an object's type (<code>if (a is Capybara k) …</code>), and <code>as</code> casts or returns <code>null</code>. Every class inherits from <code>object</code>, so it can override e.g. <code>ToString()</code> – a ListBox shows exactly the <code>ToString()</code> result of the objects you add!</p>`],
      ex: [
        EX(XZOO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    lista.Items.Clear();
    lista.Items.Add(new Kapibara("Kapi"));   // ListBox pokaże ToString()
    lista.Items.Add(new Pies("Burek"));
    int ile = 0;
    foreach (Zwierze z in lista.Items)
        if (z is Kapibara) ile++;
    wynik.Text = $"Kapibar: {ile}";
}`, c`class Zwierze
{
    public string Imie;
    public Zwierze(string imie) { Imie = imie; }
    public virtual string Glos() => "...";              // metoda wirtualna
    public override string ToString() => $"{Imie} mówi: {Glos()}";
}

class Kapibara : Zwierze
{
    public Kapibara(string imie) : base(imie) { }
    public override string Glos() => "kwik";            // nadpisanie
}

class Pies : Zwierze
{
    public Pies(string imie) : base(imie) { }
    public override string Glos() => "hau";
}`), { s: 'inherit', base: { name: 'Zwierze', members: ['virtual Glos()', 'override ToString()'], says: '...' }, kids: [{ name: 'Kapibara', members: ['override Glos()'], says: 'kwik' }, { name: 'Pies', members: ['override Glos()'], says: 'hau' }], cap: ['Jedna lista, różne obiekty: każdy odpowiada na Glos() po swojemu, a ListBox wyświetla ich ToString().', 'One list, different objects: each answers Sound() its own way, and the ListBox shows their ToString().'] }, { act: "ui.click('przycisk')", sceneEn: { kids: [{ name: 'Capybara', members: ['override Sound()'], says: 'squeak' }, { name: 'Dog', members: ['override Sound()'], says: 'woof' }] } }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Zwierze z = new Kapibara();
wynik.Text = z.Glos();`, '', c`class Zwierze
{
    public virtual string Glos() => "?";
}

class Kapibara : Zwierze
{
    public override string Glos() => "kwik";
}`), ['kwik', '?', '?kwik', 'Zwierze'], ['Metoda jest wirtualna, więc wywołuje się wersja z rzeczywistej klasy obiektu – Kapibara.', 'The method is virtual, so the version from the actual object class – Capybara – runs.']),
        Q(1, ['Jakim słowem oznaczysz w klasie pochodnej nową wersję metody wirtualnej?', 'Which word marks a new version of a virtual method in a derived class?'], ['override', 'virtual', 'new', 'base'], ['virtual w bazowej, override w pochodnej.', 'virtual in the base class, override in the derived one.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Zwierze z = new Kapibara();
wynik.Text = z.Glos();`, '', c`class Zwierze
{
    public string Glos() => "?";
}

class Kapibara : Zwierze
{
    public new string Glos() => "kwik";
}`), ['?', 'kwik', '?kwik', 'CS0506'], ['new tylko ukrywa metodę. Zmienna jest typu Zwierze, a metoda nie jest wirtualna – wywołuje się wersja bazowa.', 'new only hides the method. The variable is an Animal and the method is not virtual – the base version runs.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Zwierze z = new Kapibara();
wynik.Text = z.Glos();`, '', c`class Zwierze
{
    public virtual string Glos() => "...";
}

class Kapibara : Zwierze
{
    public override string Glos() => base.Glos() + "kwik";
}`), ['...kwik', 'kwik', '...', 'kwik...'], ['base.Glos() zwraca "..." z klasy bazowej, a kapibara dokleja swoje "kwik".', 'base.Sound() returns "..." from the base class and the capybara adds its "squeak".'], { en: { opts: ['...squeak', 'squeak', '...', 'squeak...'] } }),
        WB(3, MW(c`var k = new Kapibara();
wynik.Text = k.Glos();`, '', c`class Zwierze
{
    public string Glos() => "?";
}

class Kapibara : Zwierze
{
    public override string Glos() => "kwik";
}`), 'public string Glos() => "?";', 'public virtual string Glos() => "?";', ['Nadpisać (override) można tylko metodę virtual, abstract albo override (CS0506).', 'You can override only a virtual, abstract or override method (CS0506).'], { cause: true }),
        WK(3, ['Nadpisz w klasie <code>Kapibara</code> metodę <code>ToString()</code> tak, aby zwracała <code>Imie (Wiek)</code>, np. <code>Kapi (3)</code>. Po kliknięciu <code>przycisk</code> dodaj do <code>lista</code> obiekt <code>new Kapibara("Kapi", 3)</code> – ListBox sam pokaże jego <code>ToString()</code>. W <code>wynik</code> pokaż liczbę pozycji listy.', 'Override <code>ToString()</code> in the class <code>Capybara</code> so it returns <code>Name (Age)</code>, e.g. <code>Kapi (3)</code>. After clicking <code>button</code> add the object <code>new Capybara("Kapi", 3)</code> to <code>list</code> – the ListBox shows its <code>ToString()</code> by itself. Show the number of list items in <code>result</code>.'],
          [XZOO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`, c`class Kapibara
{
    public string Imie;
    public int Wiek;
    public Kapibara(string imie, int wiek) { Imie = imie; Wiek = wiek; }
}`)],
          [XZOO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    lista.Items.Add(new Kapibara("Kapi", 3));
    wynik.Text = lista.Items.Count.ToString();
}`, c`class Kapibara
{
    public string Imie;
    public int Wiek;
    public Kapibara(string imie, int wiek) { Imie = imie; Wiek = wiek; }
    public override string ToString() => $"{Imie} ({Wiek})";
}`)],
          "if (!/override\\s+string\\s+ToString\\s*\\(/.test(app.files['MainWindow.xaml.cs'])) return '«Nadpisz metodę ToString() (override)|Override the ToString() method»'; ui.click('przycisk'); ui.click('przycisk'); const it = ui.el('lista').items; if (it.length !== 2) return '«Po dwóch kliknięciach lista powinna mieć 2 pozycje|After two clicks the list should have 2 items»'; const t = app.it.str(it[0]); if (!/Kapi \\(3\\)/.test(t)) return '«ToString() ma zwracać: Kapi (3), a zwraca: |ToString() should return: Kapi (3), but returns: »' + t; if (ui.text('wynik') !== '2') return '«wynik ma pokazać liczbę pozycji|result should show the number of items»'; return '';",
          ['W klasie: <code>public override string ToString() =&gt; $"{Imie} ({Wiek})";</code>', 'In the class: <code>public override string ToString() =&gt; $"{Name} ({Age})";</code>']),
      ],
    },
    {
      id: 'interfejsy', title: ['Interfejsy', 'Interfaces'],
      theory: [`<p><b>Interfejs</b> to umowa: lista metod i właściwości, które klasa <b>obiecuje</b> mieć – bez ich treści. Nazwy interfejsów zaczynamy od <code>I</code>:</p>
<pre>interface IPlywa
{
    string Plyn();
}
class Kapibara : Zwierze, IPlywa      // jedna klasa bazowa + interfejsy
{
    public string Plyn() =&gt; "plum!";
}</pre>
<ul><li>Klasa może implementować <b>wiele</b> interfejsów (a dziedziczyć tylko po jednej klasie).</li>
<li>Musi zaimplementować <b>wszystkie</b> składowe interfejsu – inaczej błąd <code>CS0535</code>.</li>
<li>Zmienna typu interfejsu może wskazywać na dowolny obiekt, który go implementuje: <code>IPlywa p = new Kapibara();</code> – to też polimorfizm.</li></ul>
<p>W WPF interfejsy są wszędzie: <code>IValueConverter</code> (konwertery w wiązaniu danych – poznasz je w dziale o Binding), <code>INotifyPropertyChanged</code> (powiadamianie okna o zmianie danych), <code>IEnumerable</code> (wszystko, po czym chodzi <code>foreach</code>).</p>`,
      `<p>An <b>interface</b> is a contract: a list of methods and properties a class <b>promises</b> to have – without their bodies. Interface names start with <code>I</code>:</p>
<pre>interface ISwimmer
{
    string Swim();
}
class Capybara : Animal, ISwimmer     // one base class + interfaces
{
    public string Swim() =&gt; "splash!";
}</pre>
<ul><li>A class can implement <b>many</b> interfaces (but inherit from only one class).</li>
<li>It must implement <b>all</b> members of the interface – otherwise error <code>CS0535</code>.</li>
<li>A variable of an interface type can point to any object that implements it: <code>ISwimmer s = new Capybara();</code> – that is polymorphism too.</li></ul>
<p>Interfaces are everywhere in WPF: <code>IValueConverter</code> (converters in data binding – you'll meet them in the Binding chapter), <code>INotifyPropertyChanged</code> (telling the window that data changed), <code>IEnumerable</code> (anything <code>foreach</code> can walk through).</p>`],
      ex: [
        EX(XZOO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    IPlywa[] plywacy = { new Kapibara(), new Kaczka() };
    lista.Items.Clear();
    foreach (IPlywa p in plywacy)
        lista.Items.Add(p.Plyn());
    wynik.Text = "Kaczka też biega: " + (plywacy[1] is IBiega);
}`, c`interface IPlywa { string Plyn(); }       // interfejs = umowa
interface IBiega { string Biegnij(); }

class Kapibara : IPlywa
{
    public string Plyn() => "Kapibara: plum 🦫";
}

class Kaczka : IPlywa, IBiega
{
    public string Plyn() => "Kaczka: chlup 🦆";
    public string Biegnij() => "Kaczka: tup tup";
}`), { s: 'inherit', base: { name: 'IPlywa', members: ['string Plyn()'] }, kids: [{ name: 'Kapibara', members: ['Plyn()'], says: 'plum 🦫' }, { name: 'Kaczka : IPlywa, IBiega', members: ['Plyn()', 'Biegnij()'], says: 'chlup 🦆' }], cap: ['Interfejs IPlywa to umowa „umiem pływać”. Podpisują ją kapibara i kaczka, a kaczka dodatkowo IBiega.', 'The ISwimmer interface is a contract: "I can swim". The capybara and the duck sign it, and the duck also signs IRunner.'] }, { act: "ui.click('przycisk')", sceneEn: { base: { name: 'ISwimmer', members: ['string Swim()'] }, kids: [{ name: 'Capybara', members: ['Swim()'], says: 'splash 🦫' }, { name: 'Duck : ISwimmer, IRunner', members: ['Swim()', 'Run()'], says: 'splosh 🦆' }] } }),
      ],
      tasks: [
        Q(1, ['Ile interfejsów może implementować jedna klasa w C#?', 'How many interfaces can one class implement in C#?'], [['Dowolnie wiele', 'Any number'], ['Tylko jeden', 'Only one'], ['Najwyżej dwa', 'At most two'], ['Żadnego, jeśli dziedziczy po klasie', 'None if it inherits from a class']], ['Klasa bazowa może być jedna, interfejsów – wiele: class Kaczka : Zwierze, IPlywa, IBiega.', 'There can be one base class but many interfaces: class Duck : Animal, ISwimmer, IRunner.']),
        WE(1, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`IPlywa p = new Kapibara();`, '', c`interface IPlywa
{
    string Plyn();
}

class Kapibara : IPlywa { }`), ['CS0535', 'CS0534', 'CS0144', 'CS0103'], ['Kapibara obiecała (IPlywa), że ma metodę Plyn(), ale jej nie ma (CS0535).', 'Capybara promised (ISwimmer) to have Swim(), but it does not (CS0535).']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`object o = new Kapibara();
string s = "";
if (o is IPlywa) s += "P";
if (o is IBiega) s += "B";
wynik.Text = s == "" ? "-" : s;`, '', c`interface IPlywa { }
interface IBiega { }
class Kapibara : IPlywa { }`), ['P', 'PB', 'B', '-'], ['Kapibara implementuje tylko IPlywa.', 'Capybara implements only ISwimmer.']),
        WF(2, ['Uzupełnij deklarację tak, aby <code>Kapibara</code> implementowała interfejs <code>IOpis</code>.', 'Fill in the declaration so that <code>Capybara</code> implements the <code>IDescribable</code> interface.'], MW(c`IOpis o = new Kapibara();
wynik.Text = o.Opis();`, '', c`interface IOpis
{
    string Opis();
}

class Kapibara ___ IOpis
{
    public string Opis() => "Kapi 🦫";
}`), [[':']], ['Interfejsy (i klasę bazową) podajemy po dwukropku.', 'Interfaces (and the base class) go after a colon.'], { expect: 'Kapi 🦫' }),
      ],
    },
    {
      id: 'abstrakcja', title: ['Klasy i metody abstrakcyjne', 'Abstract classes and methods'],
      theory: [`<p><b>Klasa abstrakcyjna</b> (<code>abstract class</code>) to klasa „niedokończona” – służy tylko jako baza dla innych. <b>Nie można</b> utworzyć jej obiektu (<code>new Zwierze()</code> to błąd <code>CS0144</code>).</p>
<p><b>Metoda abstrakcyjna</b> nie ma treści – tylko nagłówek zakończony średnikiem: <code>public abstract double Pole();</code>. Każda (nieabstrakcyjna) klasa pochodna <b>musi</b> ją nadpisać (<code>override</code>), inaczej błąd <code>CS0534</code>.</p>
<p>Klasa abstrakcyjna może mieć też zwykłe pola, konstruktory i gotowe metody – tym różni się od interfejsu. Wybór:</p>
<ul><li><b>klasa abstrakcyjna</b> – gdy klasy są „rodziną” i dzielą kod (np. <code>Figura</code> → <code>Kolo</code>, <code>Kwadrat</code>),</li>
<li><b>interfejs</b> – gdy różne, niespokrewnione klasy mają umieć to samo (np. <code>IPlywa</code> dla kapibary, kaczki i statku).</li></ul>
<p>W WPF abstrakcyjne są np. <code>Shape</code> (bazowa dla <code>Rectangle</code>, <code>Ellipse</code>) i <code>Brush</code> (bazowa dla pędzli).</p>`,
      `<p>An <b>abstract class</b> (<code>abstract class</code>) is an "unfinished" class – it only serves as a base for others. You <b>cannot</b> create its object (<code>new Animal()</code> is error <code>CS0144</code>).</p>
<p>An <b>abstract method</b> has no body – just a header ending with a semicolon: <code>public abstract double Area();</code>. Every (non-abstract) derived class <b>must</b> override it (<code>override</code>), otherwise error <code>CS0534</code>.</p>
<p>An abstract class can also have normal fields, constructors and ready methods – that is the difference from an interface. Choosing:</p>
<ul><li><b>abstract class</b> – when the classes are a "family" and share code (e.g. <code>Figure</code> → <code>Circle</code>, <code>Square</code>),</li>
<li><b>interface</b> – when different, unrelated classes must be able to do the same thing (e.g. <code>ISwimmer</code> for a capybara, a duck and a ship).</li></ul>
<p>In WPF, for example <code>Shape</code> (the base of <code>Rectangle</code>, <code>Ellipse</code>) and <code>Brush</code> (the base of brushes) are abstract.</p>`],
      ex: [
        EX(WIN(c`    <StackPanel Margin="12">
        <ListBox x:Name="lista" Height="90"/>
        <TextBlock x:Name="wynik" FontSize="18" Margin="0,6,0,0"/>
    </StackPanel>`, 'Kształty Kapi', 220, 320), CSF(c`Figura[] figury = { new Kolo(1), new Kwadrat(2), new Kolo(2) };
double suma = 0;
foreach (Figura f in figury)
{
    lista.Items.Add($"{f.Nazwa}: {f.Pole():F2}");
    suma += f.Pole();
}
wynik.Text = $"Razem: {suma:F2}";`, '', c`abstract class Figura
{
    public abstract string Nazwa { get; }
    public abstract double Pole();
}

class Kolo : Figura
{
    double r;
    public Kolo(double r) { this.r = r; }
    public override string Nazwa => "koło";
    public override double Pole() => Math.PI * r * r;
}

class Kwadrat : Figura
{
    double a;
    public Kwadrat(double a) { this.a = a; }
    public override string Nazwa => "kwadrat";
    public override double Pole() => a * a;
}`), { s: 'inherit', base: { name: 'abstract Figura', members: ['abstract Nazwa', 'abstract Pole()'] }, kids: [{ name: 'Kolo', members: ['override Pole() = πr²'] }, { name: 'Kwadrat', members: ['override Pole() = a²'] }], cap: ['Figura to tylko pomysł – nie da się jej narysować. Koło i kwadrat mówią, jak naprawdę policzyć pole.', 'A Figure is just an idea – you cannot draw it. The circle and the square say how to really compute the area.'] }, { sceneEn: { base: { name: 'abstract Figure', members: ['abstract Kind', 'abstract Area()'] }, kids: [{ name: 'Circle', members: ['override Area() = πr²'] }, { name: 'Square', members: ['override Area() = a²'] }] } }),
      ],
      tasks: [
        WE(1, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var z = new Zwierze();`, '', c`abstract class Zwierze { }`), ['CS0144', 'CS0534', 'CS0535', 'CS7036'], ['Nie można tworzyć obiektów klasy abstrakcyjnej (CS0144).', 'You cannot create objects of an abstract class (CS0144).']),
        Q(1, ['Co ma <b>metoda abstrakcyjna</b>?', 'What does an <b>abstract method</b> have?'], [['Tylko nagłówek (bez treści) – pochodne muszą ją nadpisać', 'Only a header (no body) – derived classes must override it'], ['Treść, której nie można zmienić', 'A body that cannot be changed'], ['Słowo static', 'The word static'], ['Zawsze typ void', 'Always the void type']], ['public abstract double Pole(); – treść piszą klasy pochodne z override.', 'public abstract double Area(); – derived classes write the body with override.']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Kapibara();`, '', c`abstract class Zwierze
{
    public abstract string Glos();
}

class Kapibara : Zwierze { }`), ['CS0534', 'CS0535', 'CS0144', 'CS0506'], ['Kapibara nie nadpisała abstrakcyjnej metody Glos() (CS0534).', 'Capybara did not override the abstract method Sound() (CS0534).']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Figura[] t = { new Kwadrat(2), new Kwadrat(3) };
double s = 0;
foreach (var f in t) s += f.Pole();
wynik.Text = s.ToString();`, '', c`abstract class Figura
{
    public abstract double Pole();
}

class Kwadrat : Figura
{
    double a;
    public Kwadrat(double a) { this.a = a; }
    public override double Pole() => a * a;
}`), ['13', '5', '10', '25'], ['4 + 9 = 13.', '4 + 9 = 13.']),
        WK(3, ['Dopisz klasę <code>Prostokat : Figura</code> z konstruktorem <code>Prostokat(double a, double b)</code>, która nadpisuje <code>Pole()</code> (a·b). Po kliknięciu <code>przycisk</code> w <code>wynik</code> ma się pokazać suma pól figur z tablicy (kwadrat 2 + prostokąt 2×5 = <code>14</code>).', 'Add a class <code>Rect : Figure</code> with a constructor <code>Rect(double a, double b)</code> that overrides <code>Area()</code> (a·b). After clicking <code>button</code>, <code>result</code> must show the sum of the areas of the figures in the array (square 2 + rectangle 2×5 = <code>14</code>).'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    Figura[] figury = { new Kwadrat(2), new Prostokat(2, 5) };
    double suma = 0;
    foreach (Figura f in figury) suma += f.Pole();
    wynik.Text = suma.ToString();
}`, c`abstract class Figura
{
    public abstract double Pole();
}

class Kwadrat : Figura
{
    double a;
    public Kwadrat(double a) { this.a = a; }
    public override double Pole() => a * a;
}

// Twoja klasa Prostokat`)],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    Figura[] figury = { new Kwadrat(2), new Prostokat(2, 5) };
    double suma = 0;
    foreach (Figura f in figury) suma += f.Pole();
    wynik.Text = suma.ToString();
}`, c`abstract class Figura
{
    public abstract double Pole();
}

class Kwadrat : Figura
{
    double a;
    public Kwadrat(double a) { this.a = a; }
    public override double Pole() => a * a;
}

class Prostokat : Figura
{
    double a, b;
    public Prostokat(double a, double b) { this.a = a; this.b = b; }
    public override double Pole() => a * b;
}`)],
          "if (!/class\\s+Prostokat\\s*:\\s*Figura/.test(app.files['MainWindow.xaml.cs'])) return '«Prostokat ma dziedziczyć po Figura|Rect must inherit from Figure»'; ui.click('przycisk'); if (ui.text('wynik') !== '14') return '«Suma pól powinna wynosić 14, a jest: |The sum of areas should be 14, got: »' + ui.text('wynik'); return '';",
          ['<code>class Prostokat : Figura { double a, b; public Prostokat(double a, double b) { this.a = a; this.b = b; } public override double Pole() =&gt; a * b; }</code>', '<code>class Rect : Figure { double a, b; public Rect(double a, double b) { this.a = a; this.b = b; } public override double Area() =&gt; a * b; }</code>']),
      ],
    },
  ],
});
