// Dział 6: Klasy i obiekty – pola, metody, konstruktory, destruktor, hermetyzacja, właściwości, składniki statyczne

PH([[' zł · kont: ', ' PLN · accounts: '], ['Jestem kapibarą', 'I am a capybara'], ['"Jestem "', '"I am "'], ['Stado Kapi', "Kapi's herd"], ['Dodaj kapibarę', 'Add a capybara'], ['Bank Kapi', "Kapi's bank"], ['Wpłać 10', 'Deposit 10'], ['Wypłać 30', 'Withdraw 30'], ['Za mało środków', 'Insufficient funds'],
  ['Kwota musi być dodatnia', 'The amount must be positive'], ['{Imie} ({Wiek} l.)', '{Name} ({Age} y.)'], ['Kapibary w stadzie: ', 'Capybaras in the herd: '], ['Nowa', 'New'],
  ['// przeciążony konstruktor', '// an overloaded constructor'], ['// konstruktor kopiujący', '// copy constructor'], ['// destruktor (finalizator)', '// destructor (finalizer)'], ['// pole statyczne – wspólne dla wszystkich obiektów', '// a static field – shared by all objects'],
  ['// pole prywatne', '// a private field'], ['// właściwość z walidacją', '// a property with validation'], ['// tylko do odczytu z zewnątrz', '// read-only from outside']]);

const XHERD = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="pole" Text="Kapi"/>
        <Button x:Name="przycisk" Content="Dodaj kapibarę" Click="Przycisk_Click" Margin="0,6"/>
        <ListBox x:Name="lista" Height="110"/>
        <TextBlock x:Name="wynik" FontSize="16"/>
    </StackPanel>`, 'Stado Kapi', 300, 340);
const XBANK = WIN(c`    <StackPanel Margin="12">
        <StackPanel Orientation="Horizontal">
            <Button x:Name="przycisk" Content="Wpłać 10" Click="Przycisk_Click" Width="100"/>
            <Button x:Name="przycisk2" Content="Wypłać 30" Click="Przycisk2_Click" Width="100" Margin="6,0,0,0"/>
        </StackPanel>
        <TextBlock x:Name="wynik" FontSize="20" Margin="0,8,0,0"/>
    </StackPanel>`, 'Bank Kapi', 200, 320);
const KAPI_CLS = c`class Kapibara
{
    public string Imie;
    public int Wiek;

    public string Przedstaw()
    {
        return $"{Imie} ({Wiek} l.)";
    }
}`;

CHB({
  id: 'klasy', icon: {},
  name: { neutral: 'KlasyIObiekty' },
  topic: ['klasa, obiekt, pola, metody, new, konstruktory (w tym kopiujący), destruktor, modyfikatory dostępu, hermetyzacja, właściwości get/set, static', 'class, object, fields, methods, new, constructors (incl. copy), destructor, access modifiers, encapsulation, get/set properties, static'],
  outcomes: ['Stosuje obiektowe podejście do rozwiązywania problemów; charakteryzuje pojęcia klasa, obiekt, metoda, pole, hermetyzacja; dzieli zagadnienie na klasy; powołuje obiekty; definiuje pola, metody, konstruktory (w tym kopiujący), destruktor i instrukcje inicjujące; określa zakres widoczności i kwalifikatory dostępu; definiuje i stosuje składniki statyczne; rozróżnia klasy dziedziczone i zaprzyjaźnione.',
    'Uses an object-oriented approach to problems; explains class, object, method, field, encapsulation; splits a problem into classes; creates objects; defines fields, methods, constructors (incl. copy), a destructor and initialisers; sets visibility and access modifiers; defines and uses static members; tells inherited classes from friend classes.'],
  lessons: [
    {
      id: 'klasy1', title: ['Klasy i obiekty', 'Classes and objects'],
      theory: [`<p><b>Klasa</b> to przepis (szablon) – opisuje, jakie dane i zachowania ma mieć rzecz. <b>Obiekt</b> to konkretny egzemplarz utworzony z klasy operatorem <code>new</code>. Z jednej klasy <code>Kapibara</code> zrobimy wiele kapibar – każda ma własne dane.</p>
<pre>class Kapibara
{
    public string Imie;          // pola – dane obiektu
    public int Wiek;
    public string Przedstaw()    // metoda – zachowanie
        =&gt; $"{Imie} ({Wiek} l.)";
}
…
Kapibara k = new Kapibara();     // nowy obiekt
k.Imie = "Kapi";                 // kropka = dostęp do składowej
wynik.Text = k.Przedstaw();</pre>
<p>Okno WPF też jest obiektem klasy (<code>MainWindow</code>), a każda kontrolka – obiektem klas <code>Button</code>, <code>TextBox</code>… Gdy piszesz <code>wynik.Text</code>, odwołujesz się do właściwości obiektu <code>wynik</code>.</p>
<p>Klasy to <b>typy referencyjne</b>: zmienna przechowuje <b>adres</b> obiektu, nie sam obiekt. Po <code>var b = a;</code> obie zmienne wskazują na <b>ten sam</b> obiekt. Zmienna bez obiektu ma wartość <code>null</code> – odwołanie do jej składowych kończy się <code>NullReferenceException</code>.</p>`,
      `<p>A <b>class</b> is a recipe (a template) – it describes what data and behaviour a thing has. An <b>object</b> is a concrete instance created from the class with the <code>new</code> operator. From one <code>Capybara</code> class we can make many capybaras – each with its own data.</p>
<pre>class Capybara
{
    public string Name;          // fields – the object's data
    public int Age;
    public string Introduce()    // a method – behaviour
        =&gt; $"{Name} ({Age} y.)";
}
…
Capybara k = new Capybara();     // a new object
k.Name = "Kapi";                 // the dot = access to a member
result.Text = k.Introduce();</pre>
<p>A WPF window is an object of a class too (<code>MainWindow</code>), and every control is an object of <code>Button</code>, <code>TextBox</code>… When you write <code>result.Text</code>, you use a property of the <code>result</code> object.</p>
<p>Classes are <b>reference types</b>: a variable stores the <b>address</b> of the object, not the object itself. After <code>var b = a;</code> both variables point to <b>the same</b> object. A variable with no object holds <code>null</code> – using its members ends with a <code>NullReferenceException</code>.</p>`],
      ex: [
        EX(XHERD, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    Kapibara k = new Kapibara();   // nowy obiekt
    k.Imie = pole.Text;
    k.Wiek = stado.Count + 1;
    stado.Add(k);
    lista.Items.Add(k.Przedstaw());
    wynik.Text = "Kapibary w stadzie: " + stado.Count;
}`, KAPI_CLS, c`List<Kapibara> stado = new List<Kapibara>();`), { s: 'class', cls: { name: 'Kapibara', fields: ['string Imie', 'int Wiek'], methods: ['Przedstaw()'] }, objs: [{ name: 'k1', vals: ['"Kapi"', '1'] }, { name: 'k2', vals: ['"Bob"', '2'] }], cap: ['Klasa Kapibara to plan (niebieski rysunek), a każde kliknięcie tworzy z niej nowy obiekt z własnym imieniem i wiekiem.', 'The Capybara class is a blueprint, and each click creates a new object from it with its own name and age.'] }, { act: "ui.click('przycisk'); ui.type('pole', 'Bob'); ui.click('przycisk')" }),
      ],
      tasks: [
        Q(1, ['Który operator tworzy nowy obiekt klasy?', 'Which operator creates a new object of a class?'], ['new', 'class', 'this', 'void'], ['new Kapibara() rezerwuje pamięć i tworzy obiekt.', 'new Capybara() allocates memory and creates the object.'], { en: {} }),
        Q(1, ['Czym jest <b>obiekt</b>?', 'What is an <b>object</b>?'], [['Konkretnym egzemplarzem utworzonym z klasy', 'A concrete instance created from a class'], ['Plikiem z kodem klasy', 'A file with the class code'], ['Metodą klasy', 'A method of a class'], ['Typem danych int', 'The int data type']], ['Klasa to przepis, obiekt – upieczone według niego ciasto.', 'A class is the recipe, an object is the cake baked from it.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Kapibara k = new Kapibara();
k.Imie = "Kapi";
k.Wiek = 3;
wynik.Text = k.Przedstaw();`, '', KAPI_CLS), ['Kapi (3 l.)', 'Kapi 3', '(3 l.) Kapi', 'Przedstaw()'], ['Metoda Przedstaw składa tekst z pól obiektu k.', 'The method Introduce builds text from the fields of k.'], { en: { opts: ['Kapi (3 y.)', 'Kapi 3', '(3 y.) Kapi', 'Introduce()'] } }),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Kapibara a = new Kapibara();
a.Wiek = 2;
Kapibara b = a;
b.Wiek = 9;
wynik.Text = a.Wiek.ToString();`, '', KAPI_CLS), ['9', '2', '11', '0'], ['b = a kopiuje adres – a i b to ten sam obiekt, więc zmiana przez b widać przez a.', 'b = a copies the address – a and b are the same object, so a change through b is visible through a.']),
        WE(2, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`Kapibara k = null;
wynik.Text = k.Imie;`, '', KAPI_CLS), ['NullReferenceException', 'CS0165', 'CS0103', 'FormatException'], ['k nie wskazuje na żaden obiekt (null), więc k.Imie rzuca NullReferenceException.', 'k points to no object (null), so k.Name throws NullReferenceException.']),
        WF(2, ['Uzupełnij, aby utworzyć obiekt i pokazać jego przedstawienie.', 'Fill in to create an object and show its introduction.'], MW(c`Kapibara k = ___ Kapibara();
k.Imie = "Bob";
k.Wiek = 4;
wynik.Text = k.___();`, '', KAPI_CLS), [['new'], ['Przedstaw']], ['new tworzy obiekt, a k.Przedstaw() wywołuje jego metodę.', 'new creates the object and k.Introduce() calls its method.'], { expect: 'Bob (4 l.)', en: { expect: 'Bob (4 y.)' } }),
        WK(3, ['Utwórz klasę <code>Licznik</code> z <b>publicznym polem</b> <code>int Wartosc</code> i metodą <code>void Zwieksz()</code> (dodaje 1). W oknie trzymaj jeden obiekt <code>Licznik</code> jako pole klasy okna; każde kliknięcie <code>przycisk</code> wywołuje <code>Zwieksz()</code> i pokazuje wartość w <code>wynik</code>.', 'Create a class <code>Counter</code> with a <b>public field</b> <code>int Wartosc</code> and a method <code>void Increase()</code> (adds 1). Keep one <code>Counter</code> object as a field of the window; every click on <code>button</code> calls <code>Increase()</code> and shows the value in <code>result</code>.'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`, c`// Twoja klasa Licznik`)],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    licznik.Zwieksz();
    wynik.Text = licznik.Wartosc.ToString();
}`, c`class Licznik
{
    public int Wartosc;
    public void Zwieksz() { Wartosc++; }
}`, c`Licznik licznik = new Licznik();`)],
          "if (!/class\\s+Licznik/.test(app.files['MainWindow.xaml.cs'])) return '«Brakuje klasy Licznik|The Counter class is missing»'; if (!/Zwieksz\\s*\\(/.test(app.files['MainWindow.xaml.cs'])) return '«Brakuje metody Zwieksz()|The Increase() method is missing»'; for (let i = 1; i <= 3; i++) { ui.click('przycisk'); if (ui.text('wynik') !== String(i)) return '«Po|After» ' + i + ' «kliknięciach wynik powinien pokazać|clicks the result should show» ' + i; } return '';",
          ['Pole okna: <code>Licznik licznik = new Licznik();</code>, w metodzie obsługi: <code>licznik.Zwieksz(); wynik.Text = licznik.Wartosc.ToString();</code>.', 'Window field: <code>Counter counter = new Counter();</code>, in the handler: <code>counter.Increase(); result.Text = counter.Wartosc.ToString();</code>.'], { en: { q: 'Create a class <code>Counter</code> with a <b>public field</b> <code>int Wartosc</code> (value) and a method <code>void Increase()</code> (adds 1). Keep one <code>Counter</code> object as a field of the window; every click on <code>button</code> calls <code>Increase()</code> and shows the value in <code>result</code>.' } }),
      ],
    },
    {
      id: 'konstruktory', title: ['Konstruktory i destruktor', 'Constructors and the destructor'],
      theory: [`<p><b>Konstruktor</b> to specjalna metoda, która wykonuje się przy tworzeniu obiektu (<code>new</code>). Ma <b>tę samą nazwę co klasa</b> i <b>nie ma typu wyniku</b>. Służy do nadania polom wartości początkowych:</p>
<pre>public Kapibara(string imie, int wiek)
{
    Imie = imie;
    Wiek = wiek;
}
…
var k = new Kapibara("Kapi", 3);</pre>
<ul><li>Jeśli nie napiszesz żadnego konstruktora, C# doda <b>domyślny</b> (bez parametrów). Gdy dodasz własny z parametrami, domyślny znika.</li>
<li>Konstruktory można <b>przeciążać</b>, a jeden może wywołać drugi <b>instrukcją inicjującą</b> <code>: this(…)</code> (w klasie pochodnej – <code>: base(…)</code>).</li>
<li><b>Konstruktor kopiujący</b> przyjmuje obiekt tej samej klasy i tworzy jego kopię: <code>public Kapibara(Kapibara inna) : this(inna.Imie, inna.Wiek) { }</code>.</li>
<li><b>Inicjator obiektu</b> ustawia pola/właściwości zaraz po konstruktorze: <code>new Kapibara { Imie = "Bob", Wiek = 2 }</code>.</li>
<li><b>Destruktor</b> (w C# – <b>finalizator</b>) <code>~Kapibara() { … }</code> wywołuje automatycznie <b>odśmiecacz</b> (Garbage Collector), gdy obiekt nie jest już potrzebny. Nie wiemy dokładnie kiedy, dlatego zasoby (pliki) zwalnia się raczej <code>Dispose()</code> / <code>using</code>.</li></ul>`,
      `<p>A <b>constructor</b> is a special method that runs when an object is created (<code>new</code>). It has <b>the same name as the class</b> and <b>no result type</b>. It gives fields their starting values:</p>
<pre>public Capybara(string name, int age)
{
    Name = name;
    Age = age;
}
…
var k = new Capybara("Kapi", 3);</pre>
<ul><li>If you write no constructor, C# adds a <b>default</b> one (no parameters). When you add your own with parameters, the default one disappears.</li>
<li>Constructors can be <b>overloaded</b>, and one can call another with an <b>initialiser</b> <code>: this(…)</code> (in a derived class – <code>: base(…)</code>).</li>
<li>A <b>copy constructor</b> takes an object of the same class and creates its copy: <code>public Capybara(Capybara other) : this(other.Name, other.Age) { }</code>.</li>
<li>An <b>object initialiser</b> sets fields/properties right after the constructor: <code>new Capybara { Name = "Bob", Age = 2 }</code>.</li>
<li>A <b>destructor</b> (in C# – a <b>finalizer</b>) <code>~Capybara() { … }</code> is called automatically by the <b>Garbage Collector</b> when the object is no longer needed. We don't know exactly when, so resources (files) are rather released with <code>Dispose()</code> / <code>using</code>.</li></ul>`],
      ex: [
        EX(XOUT, CSF(c`var k1 = new Kapibara("Kapi", 3);
var k2 = new Kapibara("Bob");          // przeciążony konstruktor
var k3 = new Kapibara(k1);             // konstruktor kopiujący
k3.Imie = "Kopia";
wynik.Text = $"{k1.Przedstaw()}\n{k2.Przedstaw()}\n{k3.Przedstaw()}";`, '', c`class Kapibara
{
    public string Imie;
    public int Wiek;

    public Kapibara(string imie, int wiek)
    {
        Imie = imie;
        Wiek = wiek;
    }

    public Kapibara(string imie) : this(imie, 1) { }

    public Kapibara(Kapibara inna) : this(inna.Imie, inna.Wiek) { }

    ~Kapibara() { }                    // destruktor (finalizator)

    public string Przedstaw() => $"{Imie} ({Wiek} l.)";
}`), { s: 'class', cls: { name: 'Kapibara', fields: ['string Imie', 'int Wiek'], methods: ['Kapibara(imie, wiek)', 'Kapibara(imie) : this(imie, 1)', 'Kapibara(inna)', '~Kapibara()'] }, objs: [{ name: 'k1', vals: ['"Kapi"', '3'] }, { name: 'k2', vals: ['"Bob"', '1'] }, { name: 'k3', vals: ['"Kopia"', '3'] }], cap: ['Trzy konstruktory, trzy obiekty: pełny, skrócony (z wiekiem 1) i kopia k1, której potem zmieniamy imię – oryginał zostaje bez zmian.', 'Three constructors, three objects: full, short (age 1) and a copy of k1 whose name we then change – the original stays the same.'] }, { sceneEn: { objs: [{ name: 'k1', vals: ['"Kapi"', '3'] }, { name: 'k2', vals: ['"Bob"', '1'] }, { name: 'k3', vals: ['"Copy"', '3'] }] } }),
      ],
      tasks: [
        Q(1, ['Jak nazywa się konstruktor klasy <code>Kapibara</code>?', 'What is the name of the constructor of the class <code>Capybara</code>?'], [['Kapibara', 'Capybara'], ['Init', 'Init'], ['Konstruktor', 'Constructor'], ['New', 'New']], ['Konstruktor ma tę samą nazwę co klasa i nie ma typu wyniku.', 'A constructor has the same name as the class and no result type.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara("Kapi", 3);
wynik.Text = k.Imie + k.Wiek;`, '', c`class Kapibara
{
    public string Imie;
    public int Wiek;
    public Kapibara(string imie, int wiek)
    {
        Imie = imie;
        Wiek = wiek;
    }
}`), ['Kapi3', 'Kapi 3', '3Kapi', 'Kapi'], ['Konstruktor zapisał argumenty w polach, a + skleja tekst z liczbą.', 'The constructor stored the arguments in the fields, and + joins text with a number.']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Kapibara();
wynik.Text = k.Imie;`, '', c`class Kapibara
{
    public string Imie;
    public Kapibara(string imie) { Imie = imie; }
}`), ['CS7036', 'CS0103', 'CS0029', 'CS1002'], ['Klasa ma tylko konstruktor z parametrem – domyślny (bez parametrów) zniknął, więc brakuje argumentu (CS7036).', 'The class only has a constructor with a parameter – the default (parameterless) one is gone, so an argument is missing (CS7036).']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var a = new Kapibara("Kapi", 3);
var b = new Kapibara(a);
b.Wiek = 10;
wynik.Text = a.Wiek + " " + b.Wiek;`, '', c`class Kapibara
{
    public string Imie;
    public int Wiek;
    public Kapibara(string imie, int wiek) { Imie = imie; Wiek = wiek; }
    public Kapibara(Kapibara inna) : this(inna.Imie, inna.Wiek) { }
}`), ['3 10', '10 10', '3 3', '10 3'], ['Konstruktor kopiujący tworzy NOWY obiekt z tymi samymi danymi – zmiana b nie wpływa na a.', 'The copy constructor creates a NEW object with the same data – changing b does not affect a.']),
        WF(2, ['Uzupełnij instrukcję inicjującą: konstruktor z jednym parametrem ma wywołać konstruktor dwuparametrowy z wiekiem 1.', 'Fill in the initialiser: the one-parameter constructor should call the two-parameter one with age 1.'], MW(c`var k = new Kapibara("Bob");
wynik.Text = k.Imie + k.Wiek;`, '', c`class Kapibara
{
    public string Imie;
    public int Wiek;
    public Kapibara(string imie, int wiek) { Imie = imie; Wiek = wiek; }
    public Kapibara(string imie) : ___(imie, 1) { }
}`), [['this']], [': this(…) wywołuje inny konstruktor tej samej klasy.', ': this(…) calls another constructor of the same class.'], { expect: 'Bob1' }),
        Q(3, ['Kiedy wykonuje się <b>destruktor</b> (finalizator) <code>~Kapibara()</code>?', 'When does the <b>destructor</b> (finalizer) <code>~Capybara()</code> run?'], [['Gdy odśmiecacz (GC) usuwa obiekt, którego nikt już nie używa – nie wiadomo dokładnie kiedy', 'When the Garbage Collector removes an object nobody uses any more – we don\'t know exactly when'], ['Zaraz po konstruktorze', 'Right after the constructor'], ['Przy każdym wywołaniu metody', 'On every method call'], ['Gdy wpiszemy delete k;', 'When we write delete k;']], ['W C# pamięcią zarządza Garbage Collector – nie ma delete. Do natychmiastowego sprzątania służy Dispose/using.', 'In C# the Garbage Collector manages memory – there is no delete. Dispose/using is for immediate cleanup.']),
      ],
    },
    {
      id: 'hermetyzacja', title: ['Hermetyzacja, właściwości i składniki statyczne', 'Encapsulation, properties and static members'],
      theory: [`<p><b>Hermetyzacja</b> (enkapsulacja) to ukrywanie wnętrza obiektu: dane są <b>prywatne</b>, a z zewnątrz dostępne tylko przez kontrolowane metody i właściwości. Dzięki temu nikt nie ustawi np. ujemnego salda.</p>
<p><b>Modyfikatory dostępu:</b> <code>public</code> – wszędzie, <code>private</code> – tylko w tej klasie (domyślny dla składowych), <code>protected</code> – w tej klasie i klasach pochodnych, <code>internal</code> – w tym samym projekcie (zestawie).</p>
<p><b>Właściwość</b> wygląda z zewnątrz jak pole, ale ma akcesory <code>get</code> (odczyt) i <code>set</code> (zapis, nowa wartość to <code>value</code>):</p>
<pre>private int wiek;                // pole prywatne
public int Wiek
{
    get { return wiek; }
    set { if (value &gt;= 0) wiek = value; }   // walidacja
}
public string Imie { get; set; }            // właściwość automatyczna
public decimal Saldo { get; private set; }  // z zewnątrz tylko odczyt</pre>
<p><b>Składnik statyczny</b> (<code>static</code>) należy do <b>klasy</b>, a nie do obiektu – jest jeden, wspólny dla wszystkich obiektów. Wywołujemy go przez nazwę klasy: <code>Kapibara.Ile</code>, <code>Math.Sqrt(2)</code>. Metoda statyczna nie ma dostępu do pól obiektu (nie ma <code>this</code>).</p>`,
      `<p><b>Encapsulation</b> means hiding the inside of an object: the data is <b>private</b> and available from outside only through controlled methods and properties. That way nobody can set, say, a negative balance.</p>
<p><b>Access modifiers:</b> <code>public</code> – everywhere, <code>private</code> – only in this class (the default for members), <code>protected</code> – in this class and derived classes, <code>internal</code> – in the same project (assembly).</p>
<p>A <b>property</b> looks like a field from outside, but has a <code>get</code> accessor (read) and a <code>set</code> accessor (write, the new value is <code>value</code>):</p>
<pre>private int age;                 // a private field
public int Age
{
    get { return age; }
    set { if (value &gt;= 0) age = value; }    // validation
}
public string Name { get; set; }            // an auto-property
public decimal Balance { get; private set; } // read-only from outside</pre>
<p>A <b>static member</b> (<code>static</code>) belongs to the <b>class</b>, not to an object – there is one, shared by all objects. We use it through the class name: <code>Capybara.Count</code>, <code>Math.Sqrt(2)</code>. A static method has no access to an object's fields (there is no <code>this</code>).</p>`],
      more: [`<p><b>Klasy zaprzyjaźnione:</b> w C++ słowo <code>friend</code> daje innej klasie lub funkcji dostęp do prywatnych składowych. W C# nie ma <code>friend</code> – podobny efekt daje <code>internal</code> (dostęp w obrębie projektu) i atrybut <code>[InternalsVisibleTo("Testy")]</code> (dostęp dla wskazanego projektu, np. testów). To coś innego niż <b>dziedziczenie</b>: klasa pochodna <b>jest</b> rodzajem klasy bazowej i dostaje jej składowe <code>protected</code>/<code>public</code>, a klasa „zaprzyjaźniona” tylko <b>korzysta</b> z cudzego wnętrza.</p>`,
      `<p><b>Friend classes:</b> in C++ the <code>friend</code> keyword gives another class or function access to private members. C# has no <code>friend</code> – a similar effect comes from <code>internal</code> (access within the project) and the <code>[InternalsVisibleTo("Tests")]</code> attribute (access for a chosen project, e.g. tests). This differs from <b>inheritance</b>: a derived class <b>is</b> a kind of the base class and gets its <code>protected</code>/<code>public</code> members, while a "friend" class only <b>uses</b> someone else's insides.</p>`],
      ex: [
        EX(XBANK, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    konto.Wplac(10);
    Pokaz();
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    if (!konto.Wyplac(30))
        MessageBox.Show("Za mało środków");
    Pokaz();
}

void Pokaz() => wynik.Text = $"Saldo: {konto.Saldo} zł · kont: {Konto.Ile}";`, c`class Konto
{
    public static int Ile = 0;               // pole statyczne – wspólne dla wszystkich obiektów
    public decimal Saldo { get; private set; } // tylko do odczytu z zewnątrz

    public Konto() { Ile++; }

    public void Wplac(decimal kwota)
    {
        if (kwota > 0) Saldo += kwota;
    }

    public bool Wyplac(decimal kwota)
    {
        if (kwota > Saldo) return false;
        Saldo -= kwota;
        return true;
    }
}`, c`Konto konto = new Konto();`), { s: 'class', cls: { name: 'Konto', fields: ['static int Ile', 'decimal Saldo { get; private set; }'], methods: ['Wplac(kwota)', 'Wyplac(kwota)'] }, objs: [{ name: 'konto', vals: ['Ile = 1', 'Saldo = 20'] }], cap: ['Saldo jest schowane – można je zmienić tylko metodami Wplac i Wyplac, które pilnują zasad. Kliknij „Wpłać 10” dwa razy, a potem „Wypłać 30”.', 'The balance is hidden – it can only change through Deposit and Withdraw, which enforce the rules. Click "Deposit 10" twice, then "Withdraw 30".'] }, { act: "ui.click('przycisk'); ui.click('przycisk')", sceneEn: { objs: [{ name: 'account', vals: ['Count = 1', 'Balance = 20'] }] } }),
      ],
      tasks: [
        Q(1, ['Który modyfikator sprawia, że składowa jest widoczna <b>tylko wewnątrz swojej klasy</b>?', 'Which modifier makes a member visible <b>only inside its own class</b>?'], ['private', 'public', 'protected', 'internal'], ['private ukrywa składową przed innymi klasami – to podstawa hermetyzacji.', 'private hides the member from other classes – the basis of encapsulation.']),
        WE(1, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Konto();
k.saldo = 1000;`, '', c`class Konto
{
    private decimal saldo;
}`), ['CS0122', 'CS0103', 'CS0029', 'CS0200'], ['saldo jest prywatne – z zewnątrz klasy nie ma do niego dostępu (CS0122).', 'balance is private – there is no access to it from outside the class (CS0122).']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var k = new Kapibara();
k.Wiek = 5;
k.Wiek = -3;
wynik.Text = k.Wiek.ToString();`, '', c`class Kapibara
{
    private int wiek;
    public int Wiek
    {
        get { return wiek; }
        set { if (value >= 0) wiek = value; }
    }
}`), ['5', '-3', '0', '2'], ['Setter odrzuca wartości ujemne, więc zostaje poprzednie 5.', 'The setter rejects negative values, so the previous 5 stays.']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`var k = new Konto();
k.Saldo = 5;`, '', c`class Konto
{
    public decimal Saldo { get; private set; }
}`), ['CS0272', 'CS0122', 'CS0200', 'CS0029'], ['Setter jest prywatny – z zewnątrz można Saldo tylko odczytać (CS0272).', 'The setter is private – from outside Balance can only be read (CS0272).']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`new Kapibara();
new Kapibara();
var k = new Kapibara();
wynik.Text = Kapibara.Ile + " " + k.Nr;`, '', c`class Kapibara
{
    public static int Ile = 0;
    public int Nr;
    public Kapibara()
    {
        Ile++;
        Nr = Ile;
    }
}`), ['3 3', '1 1', '3 1', '1 3'], ['Ile jest statyczne – jedno dla wszystkich obiektów, rośnie przy każdym new. Trzecia kapibara dostaje Nr = 3.', 'Count is static – one for all objects, it grows with every new. The third capybara gets Nr = 3.']),
        WF(2, ['Uzupełnij setter: zapisz w polu nową wartość właściwości.', 'Fill in the setter: store the new property value in the field.'], MW(c`var k = new Kapibara();
k.Imie = "Kapi";
wynik.Text = k.Imie;`, '', c`class Kapibara
{
    private string imie = "";
    public string Imie
    {
        get { return imie; }
        set { imie = ___; }
    }
}`), [['value']], ['W setterze nowa wartość nazywa się value.', 'In a setter the new value is called value.'], { expect: 'Kapi' }),
        WB(3, MW(c`wynik.Text = Kapibara.Opis();`, '', c`class Kapibara
{
    public string Imie = "Kapi";
    public static string Opis()
    {
        return "Jestem " + Imie;
    }
}`), 'return "Jestem "', 'return "Jestem kapibarą";', ['Metoda statyczna należy do klasy, a nie do obiektu – nie ma dostępu do pola Imie obiektu (CS0120).', 'A static method belongs to the class, not an object – it has no access to the object\'s Name field (CS0120).'], { fixEn: 'return "I am a capybara";' }),
        WK(3, ['Napisz klasę <code>Konto</code> z właściwością <code>decimal Saldo { get; private set; }</code> i metodą <code>void Wplac(decimal kwota)</code>, która dla kwoty ≤ 0 rzuca <code>ArgumentException</code>. W oknie: przycisk <code>przycisk</code> wpłaca kwotę z <code>pole</code> i pokazuje saldo w <code>wynik</code>; gdy pojawi się wyjątek, pokaż w <code>wynik</code> jego komunikat (<code>ex.Message</code>).', 'Write a class <code>Account</code> with a property <code>decimal Balance { get; private set; }</code> and a method <code>void Deposit(decimal amount)</code> that throws <code>ArgumentException</code> for an amount ≤ 0. In the window: the <code>button</code> deposits the amount from <code>box</code> and shows the balance in <code>result</code>; if an exception happens, show its message (<code>ex.Message</code>) in <code>result</code>.'],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`, c`// Twoja klasa Konto`)],
          [XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    try
    {
        konto.Wplac(decimal.Parse(pole.Text));
        wynik.Text = konto.Saldo.ToString();
    }
    catch (ArgumentException ex)
    {
        wynik.Text = ex.Message;
    }
}`, c`class Konto
{
    public decimal Saldo { get; private set; }
    public void Wplac(decimal kwota)
    {
        if (kwota <= 0) throw new ArgumentException("Kwota musi być dodatnia");
        Saldo += kwota;
    }
}`, c`Konto konto = new Konto();`)],
          "const src = app.files['MainWindow.xaml.cs']; if (!/Saldo\\s*\\{\\s*get\\s*;\\s*private\\s+set\\s*;\\s*\\}/.test(src)) return '«Saldo ma mieć prywatny setter: { get; private set; }|Balance needs a private setter: { get; private set; }»'; if (!/throw\\s+new\\s+ArgumentException/.test(src)) return '«Wplac ma rzucać ArgumentException|Deposit must throw ArgumentException»'; ui.type('pole', '10'); ui.click('przycisk'); if (ui.text('wynik') !== '10') return '«Po wpłacie 10 saldo powinno wynosić 10|After depositing 10 the balance should be 10»'; ui.type('pole', '5'); ui.click('przycisk'); if (ui.text('wynik') !== '15') return '«Po wpłacie 5 saldo powinno wynosić 15|After depositing 5 the balance should be 15»'; ui.type('pole', '-3'); ui.click('przycisk'); if (app.error) return '«Wyjątek nie został złapany|The exception was not caught»'; if (!ui.text('wynik') || ui.text('wynik') === '15') return '«Dla -3 pokaż komunikat wyjątku|For -3 show the exception message»'; ui.type('pole', '1'); ui.click('przycisk'); if (ui.text('wynik') !== '16') return '«Saldo po błędnej wpłacie nie może się zmienić|The balance must not change after a bad deposit»'; return '';",
          ['W klasie: <code>if (kwota &lt;= 0) throw new ArgumentException("…");</code>. W oknie: <code>try { konto.Wplac(decimal.Parse(pole.Text)); … } catch (ArgumentException ex) { wynik.Text = ex.Message; }</code>.', 'In the class: <code>if (amount &lt;= 0) throw new ArgumentException("…");</code>. In the window: <code>try { account.Deposit(decimal.Parse(box.Text)); … } catch (ArgumentException ex) { result.Text = ex.Message; }</code>.']),
      ],
    },
  ],
});
