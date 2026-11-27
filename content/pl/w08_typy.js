// Dział 8: Typy złożone – typy wyliczeniowe (enum), typy łańcuchowe (string), struktury, kolekcje

Object.assign(DICT, { Kolor: 'Colour', Czerwony: 'Red', Zielony: 'Green', Niebieski: 'Blue', Zolty: 'Yellow', Rozmiary: 'Sizes', Sredni: 'Medium', Ulica: 'Street', ulica: 'street', Adres: 'Address', adres: 'address', Miasto: 'City', miasto: 'city',
  zakupy: 'shopping', Zakupy: 'Shopping', ksiazki: 'books', telefon: 'phone', telefony: 'phones', Kontakt: 'Contact', kontakty: 'contacts', kolejka: 'queue', klient: 'client', Klient: 'Client', talerze: 'plates', wyniki: 'scores', rekord: 'record',
  Pozycja: 'Position', pozycja: 'position', ruch: 'move', samoglosek: 'vowels', duze: 'upper', male: 'lower', odwrotnie: 'reversed', imiona: 'names', slowa: 'words', Pora: 'TimeOfDay' });
PH([['Nastrój Kapi', "Kapi's mood"], ['Tekstowy warsztat', 'Text workshop'], ['Lista zakupów', 'Shopping list'], ['Kontakty Kapi', "Kapi's contacts"], ['Usuń zaznaczone', 'Remove selected'], ['Pozycji: ', 'Items: '],
  ['pomarańcze', 'oranges'], ['mleko', 'milk'], ['chleb', 'bread'], ['arbuz', 'watermelon'], ['Ala ma kota', 'Kapi has a hat'], ['Kapibara pływa w rzece', 'The capybara swims in the river'], ['liter: ', 'letters: '], ['słów: ', 'words: '], ['wielkimi: ', 'upper: '], ['od tyłu: ', 'backwards: '],
  ['// kopia całej struktury', '// a copy of the whole struct'], ['// kopia adresu – ten sam obiekt', '// a copy of the address – the same object'], ['Nie ma: ', 'Not found: ']]);

const XMOOD = WIN(c`    <StackPanel Margin="12">
        <ComboBox x:Name="wybor" SelectedIndex="0" SelectionChanged="Wybor_SelectionChanged">
            <ComboBoxItem Content="Wesoly"/>
            <ComboBoxItem Content="Spiacy"/>
            <ComboBoxItem Content="Glodny"/>
        </ComboBox>
        <TextBlock x:Name="wynik" FontSize="22" Margin="0,8,0,0"/>
    </StackPanel>`, 'Nastrój Kapi', 200, 320);
const XSHOP = WIN(c`    <StackPanel Margin="12">
        <TextBox x:Name="pole" Text="mleko"/>
        <StackPanel Orientation="Horizontal" Margin="0,6">
            <Button x:Name="przycisk" Content="Dodaj" Click="Przycisk_Click" Width="90"/>
            <Button x:Name="przycisk2" Content="Usuń zaznaczone" Click="Przycisk2_Click" Width="130" Margin="6,0,0,0"/>
        </StackPanel>
        <ListBox x:Name="lista" Height="110"/>
        <TextBlock x:Name="wynik" FontSize="16"/>
    </StackPanel>`, 'Lista zakupów', 300, 340);

CHB({
  id: 'typy', icon: {},
  name: { neutral: 'TypyIKolekcje' },
  topic: ['enum, string i StringBuilder, struct (typ wartościowy), kolekcje: List, Dictionary, Queue, Stack, HashSet, LINQ', 'enum, string and StringBuilder, struct (value type), collections: List, Dictionary, Queue, Stack, HashSet, LINQ'],
  outcomes: ['Stosuje proste i złożone typy danych; deklaruje własne typy danych (enum, struct, class); stosuje typy złożone i operacje na nich; korzysta z biblioteki standardowej (kolekcje, operacje na łańcuchach, LINQ).',
    'Uses simple and complex data types; declares its own data types (enum, struct, class); uses complex types and operations on them; uses the standard library (collections, string operations, LINQ).'],
  lessons: [
    {
      id: 'enumstr', title: ['Typy wyliczeniowe (enum) i typy łańcuchowe (string)', 'Enumerations (enum) and strings'],
      theory: [`<p><b>Typ wyliczeniowy</b> (<code>enum</code>) to własny typ z zamkniętą listą nazwanych wartości:</p>
<pre>enum Nastroj { Wesoly, Spiacy, Glodny }     // 0, 1, 2
Nastroj n = Nastroj.Spiacy;</pre>
<p>Pod spodem to liczby (od 0, można nadać własne: <code>Duza = 10</code>). <code>(int)n</code> daje numer, <code>(Nastroj)2</code> – wartość, <code>n.ToString()</code> – nazwę. Enum świetnie pasuje do <code>switch</code> i do <code>ComboBox</code> (<code>SelectedIndex</code> → <code>(Nastroj)wybor.SelectedIndex</code>). WPF ma ich mnóstwo: <code>Visibility.Collapsed</code>, <code>HorizontalAlignment.Center</code>, <code>MessageBoxButton.YesNo</code>.</p>
<p><b>Łańcuch</b> (<code>string</code>) to ciąg znaków. Najważniejsze operacje:</p>
<ul><li><code>s.Length</code>, <code>s[0]</code> (znak), <code>s.ToUpper()</code>, <code>s.ToLower()</code>, <code>s.Trim()</code>,</li>
<li><code>s.Contains("x")</code>, <code>s.IndexOf("x")</code>, <code>s.StartsWith("x")</code>, <code>s.Replace("a", "b")</code>, <code>s.Substring(start, ile)</code>,</li>
<li><code>s.Split(' ')</code> – tablica słów, <code>string.Join(", ", tablica)</code> – sklejenie,</li>
<li>interpolacja z formatem: <code>$"{cena:F2} zł"</code>, <code>$"{x,5}"</code> (wyrównanie).</li></ul>
<p>String jest <b>niezmienny</b> – każda „zmiana” tworzy nowy napis. Gdy sklejasz tekst wiele razy w pętli, użyj <code>StringBuilder</code> (<code>Append</code>, <code>Insert</code>, <code>ToString()</code>).</p>`,
      `<p>An <b>enumeration</b> (<code>enum</code>) is your own type with a closed list of named values:</p>
<pre>enum Mood { Happy, Sleepy, Hungry }     // 0, 1, 2
Mood m = Mood.Sleepy;</pre>
<p>Underneath they are numbers (from 0, you can set your own: <code>Large = 10</code>). <code>(int)m</code> gives the number, <code>(Mood)2</code> – the value, <code>m.ToString()</code> – the name. An enum fits <code>switch</code> and a <code>ComboBox</code> perfectly (<code>SelectedIndex</code> → <code>(Mood)choice.SelectedIndex</code>). WPF has plenty of them: <code>Visibility.Collapsed</code>, <code>HorizontalAlignment.Center</code>, <code>MessageBoxButton.YesNo</code>.</p>
<p>A <b>string</b> is a sequence of characters. The most important operations:</p>
<ul><li><code>s.Length</code>, <code>s[0]</code> (a char), <code>s.ToUpper()</code>, <code>s.ToLower()</code>, <code>s.Trim()</code>,</li>
<li><code>s.Contains("x")</code>, <code>s.IndexOf("x")</code>, <code>s.StartsWith("x")</code>, <code>s.Replace("a", "b")</code>, <code>s.Substring(start, count)</code>,</li>
<li><code>s.Split(' ')</code> – an array of words, <code>string.Join(", ", array)</code> – joining,</li>
<li>interpolation with a format: <code>$"{price:F2} PLN"</code>, <code>$"{x,5}"</code> (alignment).</li></ul>
<p>A string is <b>immutable</b> – every "change" creates a new string. When you join text many times in a loop, use a <code>StringBuilder</code> (<code>Append</code>, <code>Insert</code>, <code>ToString()</code>).</p>`],
      ex: [
        EX(XMOOD, CSF('', c`private void Wybor_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    Nastroj n = (Nastroj)wybor.SelectedIndex;
    string ikona = n switch
    {
        Nastroj.Wesoly => ":)",
        Nastroj.Spiacy => "zzz",
        _ => ":("
    };
    wynik.Text = $"{n} ({(int)n}) {ikona}";
}`, c`enum Nastroj { Wesoly, Spiacy, Glodny }`), { s: 'row', items: ['Wesoly', 'Spiacy', 'Glodny'], hl: [1, 2], label: 'enum Nastroj', cap: ['Enum to ponumerowana lista nazw. Wybrano pozycję 1 w ComboBoxie, więc (Nastroj)1 = Spiacy.', 'An enum is a numbered list of names. Item 1 was picked in the ComboBox, so (Mood)1 = Sleepy.'] }, { act: "ui.select('wybor', 1)" }),
        EX(XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    string s = pole.Text.Trim();
    string[] slowa = s.Split(' ');
    var sb = new StringBuilder();
    for (int i = s.Length - 1; i >= 0; i--)
        sb.Append(s[i]);
    wynik.Text = $"liter: {s.Length}, słów: {slowa.Length}\n" +
                 $"wielkimi: {s.ToUpper()}\nod tyłu: {sb}";
}`).replace('using System;', 'using System;\nusing System.Text;'), { s: 'row', items: ['K', 'a', 'p', 'i'], hl: [0, 1], label: 's[0] … s[Length - 1]', cap: ['Napis to rząd znaków ponumerowanych od 0. Kapi czyta go od końca StringBuilderem. Wpisz własne zdanie!', 'A string is a row of characters numbered from 0. Kapi reads it backwards with a StringBuilder. Type your own sentence!'] }, { act: "ui.type('pole', 'Kapibara pływa w rzece'); ui.click('przycisk')", lvl: 2 }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Kolor k = Kolor.Zielony;
wynik.Text = k + " " + (int)k;`, '', c`enum Kolor { Czerwony, Zielony, Niebieski }`), ['Zielony 1', 'Zielony 2', '1 Zielony', 'Kolor.Zielony 1'], ['Wartości enuma numerowane są od 0: Czerwony = 0, Zielony = 1.', 'Enum values are numbered from 0: Red = 0, Green = 1.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "Kapi2026";
wynik.Text = s.Length + " " + s[0] + " " + s.ToUpper();`), ['8 K KAPI2026', '8 a KAPI2026', '7 K KAPI2026', '8 K kapi2026'], ['Length = 8 znaków, s[0] to pierwszy znak, ToUpper zamienia na wielkie litery.', 'Length = 8 characters, s[0] is the first one, ToUpper converts to upper case.']),
        WF(1, ['Uzupełnij: podziel tekst na słowa po spacji i pokaż ich liczbę.', 'Fill in: split the text into words by spaces and show how many there are.'], MW(c`string zdanie = "Kapi lubi pomarańcze";
string[] slowa = zdanie.___(' ');
wynik.Text = slowa.Length.ToString();`), [['Split']], ['Split dzieli napis według separatora i zwraca tablicę.', 'Split cuts a string by a separator and returns an array.'], { expect: '3' }),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`string s = "makaron";
wynik.Text = s.Substring(0, 4) + "|" + s.IndexOf("r") + "|" + s.Replace("a", "A");`), ['maka|4|mAkAron', 'mak|4|mAkAron', 'maka|5|mAkAron', 'maka|4|makaron'], ['Substring(0, 4) – 4 znaki od indeksu 0; "r" ma indeks 4; Replace zamienia każde a.', 'Substring(0, 4) – 4 characters from index 0; "r" is at index 4; Replace swaps every a.']),
        WO(2, ['W ComboBoxie wybrano pozycję o indeksie 2. Co pokaże <code>wynik</code>?', 'Item 2 was picked in the ComboBox. What does <code>result</code> show?'], MW('', c`private void Wybor_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    Nastroj n = (Nastroj)wybor.SelectedIndex;
    wynik.Text = n.ToString();
}`, c`enum Nastroj { Wesoly, Spiacy, Glodny }`), ['Glodny', 'Spiacy', '2', 'Nastroj'], ['Liczbę 2 rzutujemy na enum: (Nastroj)2 = Glodny, a ToString() daje nazwę.', 'We cast 2 to the enum: (Mood)2 = Hungry, and ToString() gives the name.'], { xaml: XMOOD, act: "ui.select('wybor', 2)" }),
        WB(3, MW(c`string s = "Kapi";
s[0] = 'k';
wynik.Text = s;`), "s[0] = 'k';", 's = "k" + s.Substring(1);', ['String jest niezmienny – nie można przypisać do s[0] (CS0200). Trzeba zbudować nowy napis.', 'A string is immutable – you cannot assign to s[0] (CS0200). Build a new string instead.']),
      ],
    },
    {
      id: 'struktury', title: ['Struktury (struct)', 'Structures (struct)'],
      theory: [`<p><b>Struktura</b> (<code>struct</code>) wygląda podobnie jak klasa – ma pola, właściwości, metody i konstruktory – ale jest <b>typem wartościowym</b>:</p>
<ul><li>przypisanie <code>b = a</code> <b>kopiuje całą zawartość</b> (dwie niezależne struktury), a przy klasie kopiowany jest tylko adres (jeden wspólny obiekt),</li>
<li>przekazana do metody też jest kopią (chyba że użyjesz <code>ref</code>),</li>
<li>nie może być <code>null</code> i nie dziedziczy po innych strukturach (może implementować interfejsy).</li></ul>
<pre>struct Punkt
{
    public int X, Y;
    public Punkt(int x, int y) { X = x; Y = y; }
}</pre>
<p>Struktur używamy do małych „paczek danych” – współrzędnych, kolorów, rozmiarów. Typy proste (<code>int</code>, <code>double</code>, <code>bool</code>) to też struktury! W WPF strukturami są np. <code>Point</code>, <code>Size</code>, <code>Thickness</code> (Margin) i <code>Color</code>.</p>`,
      `<p>A <b>structure</b> (<code>struct</code>) looks a lot like a class – it has fields, properties, methods and constructors – but it is a <b>value type</b>:</p>
<ul><li>the assignment <code>b = a</code> <b>copies the whole content</b> (two independent structs), while with a class only the address is copied (one shared object),</li>
<li>passed to a method it is a copy too (unless you use <code>ref</code>),</li>
<li>it cannot be <code>null</code> and does not inherit from other structs (it can implement interfaces).</li></ul>
<pre>struct Pos
{
    public int X, Y;
    public Pos(int x, int y) { X = x; Y = y; }
}</pre>
<p>We use structs for small "bundles of data" – coordinates, colours, sizes. Simple types (<code>int</code>, <code>double</code>, <code>bool</code>) are structs too! In WPF, for example <code>Point</code>, <code>Size</code>, <code>Thickness</code> (Margin) and <code>Color</code> are structs.</p>`],
      ex: [
        EX(XOUT, CSF(c`Punkt a = new Punkt(1, 2);
Punkt b = a;           // kopia całej struktury
b.X = 9;

Kapibara k1 = new Kapibara { Imie = "Kapi" };
Kapibara k2 = k1;      // kopia adresu – ten sam obiekt
k2.Imie = "Bob";

wynik.Text = $"struct: a.X = {a.X}, b.X = {b.X}\nclass: k1 = {k1.Imie}, k2 = {k2.Imie}";`, '', c`struct Punkt
{
    public int X, Y;
    public Punkt(int x, int y) { X = x; Y = y; }
}

class Kapibara
{
    public string Imie;
}`), { s: 'struct', a: '1', b: '9', c: 'Imie = "Bob"', cap: ['Struktura kopiuje się w całości (a.X zostaje 1), a obiekt klasy jest wspólny – zmiana przez k2 zmienia też k1.', 'A struct is copied whole (a.X stays 1), but a class object is shared – changing it through k2 changes k1 too.'] }),
      ],
      tasks: [
        Q(1, ['Czym różni się <code>struct</code> od <code>class</code>?', 'How does <code>struct</code> differ from <code>class</code>?'], [['struct jest typem wartościowym – przypisanie kopiuje dane', 'struct is a value type – assignment copies the data'], ['struct nie może mieć metod', 'struct cannot have methods'], ['struct zawsze jest statyczny', 'struct is always static'], ['Nie ma żadnej różnicy', 'There is no difference']], ['Klasa – typ referencyjny (kopiowany adres), struktura – wartościowy (kopiowana zawartość).', 'A class is a reference type (the address is copied), a struct is a value type (the content is copied).']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Punkt a = new Punkt { X = 1 };
Punkt b = a;
b.X = 5;
wynik.Text = a.X + " " + b.X;`, '', c`struct Punkt { public int X; }`), ['1 5', '5 5', '1 1', '5 1'], ['b jest kopią a – zmiana b nie zmienia a.', 'b is a copy of a – changing b does not change a.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`Punkt p = new Punkt { X = 1 };
Przesun(p);
wynik.Text = p.X.ToString();`, c`void Przesun(Punkt q) { q.X += 10; }`, c`struct Punkt { public int X; }`), ['1', '11', '10', '0'], ['Do metody trafia kopia struktury – oryginał p się nie zmienia.', 'The method gets a copy of the struct – the original p does not change.']),
        WE(2, ['Jaki błąd zgłosi kompilator?', 'Which error will the compiler report?'], MW(c`Punkt p = null;`, '', c`struct Punkt { public int X; }`), ['CS0037', 'CS0029', 'CS0144', 'NullReferenceException'], ['Struktura to typ wartościowy – nie może mieć wartości null (CS0037).', 'A struct is a value type – it cannot be null (CS0037).']),
      ],
    },
    {
      id: 'kolekcje', title: ['Kolekcje: List, Dictionary, Queue, Stack', 'Collections: List, Dictionary, Queue, Stack'],
      theory: [`<p><b>Tablica</b> (<code>int[] t = new int[5];</code>) ma stały rozmiar. Gdy nie wiemy z góry, ile będzie elementów, używamy <b>kolekcji</b> z <code>System.Collections.Generic</code>:</p>
<ul><li><code>List&lt;T&gt;</code> – lista o zmiennej długości: <code>Add</code>, <code>Insert</code>, <code>Remove</code>, <code>RemoveAt</code>, <code>Contains</code>, <code>IndexOf</code>, <code>Sort</code>, <code>Count</code>, indeks <code>lista[0]</code>,</li>
<li><code>Dictionary&lt;TKey, TValue&gt;</code> – pary klucz → wartość: <code>d["Kapi"] = 3</code>, <code>ContainsKey</code>, <code>TryGetValue</code>; odczyt nieistniejącego klucza → <code>KeyNotFoundException</code>,</li>
<li><code>Queue&lt;T&gt;</code> – kolejka FIFO (pierwszy wszedł, pierwszy wyjdzie): <code>Enqueue</code>, <code>Dequeue</code>, <code>Peek</code>,</li>
<li><code>Stack&lt;T&gt;</code> – stos LIFO (ostatni wszedł, pierwszy wyjdzie): <code>Push</code>, <code>Pop</code>, <code>Peek</code>,</li>
<li><code>HashSet&lt;T&gt;</code> – zbiór bez powtórzeń.</li></ul>
<p><code>T</code> to typ elementów (<b>typ generyczny</b>): <code>List&lt;string&gt;</code>, <code>List&lt;Kapibara&gt;</code>. Z <b>LINQ</b> (<code>using System.Linq;</code>) łatwo filtrować i liczyć: <code>lista.Where(x =&gt; x &gt; 5)</code>, <code>.Select(…)</code>, <code>.Sum()</code>, <code>.Max()</code>, <code>.OrderBy(…)</code>.</p>
<p>W WPF kolekcja często jest „za” listą na ekranie: <code>lista.ItemsSource = zakupy;</code> pokazuje elementy kolekcji w <code>ListBox</code>. Zwykła <code>List</code> nie powiadamia okna o zmianach – do tego służy <code>ObservableCollection&lt;T&gt;</code>.</p>`,
      `<p>An <b>array</b> (<code>int[] t = new int[5];</code>) has a fixed size. When we don't know in advance how many elements there will be, we use <b>collections</b> from <code>System.Collections.Generic</code>:</p>
<ul><li><code>List&lt;T&gt;</code> – a list of variable length: <code>Add</code>, <code>Insert</code>, <code>Remove</code>, <code>RemoveAt</code>, <code>Contains</code>, <code>IndexOf</code>, <code>Sort</code>, <code>Count</code>, the index <code>list[0]</code>,</li>
<li><code>Dictionary&lt;TKey, TValue&gt;</code> – key → value pairs: <code>d["Kapi"] = 3</code>, <code>ContainsKey</code>, <code>TryGetValue</code>; reading a missing key → <code>KeyNotFoundException</code>,</li>
<li><code>Queue&lt;T&gt;</code> – a FIFO queue (first in, first out): <code>Enqueue</code>, <code>Dequeue</code>, <code>Peek</code>,</li>
<li><code>Stack&lt;T&gt;</code> – a LIFO stack (last in, first out): <code>Push</code>, <code>Pop</code>, <code>Peek</code>,</li>
<li><code>HashSet&lt;T&gt;</code> – a set without duplicates.</li></ul>
<p><code>T</code> is the element type (a <b>generic type</b>): <code>List&lt;string&gt;</code>, <code>List&lt;Capybara&gt;</code>. With <b>LINQ</b> (<code>using System.Linq;</code>) it is easy to filter and count: <code>list.Where(x =&gt; x &gt; 5)</code>, <code>.Select(…)</code>, <code>.Sum()</code>, <code>.Max()</code>, <code>.OrderBy(…)</code>.</p>
<p>In WPF a collection often sits "behind" a list on screen: <code>list.ItemsSource = shopping;</code> shows the collection's elements in a <code>ListBox</code>. A plain <code>List</code> does not tell the window about changes – that is what <code>ObservableCollection&lt;T&gt;</code> is for.</p>`],
      ex: [
        EX(XSHOP, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    string s = pole.Text.Trim();
    if (s != "" && !zakupy.Contains(s))
        zakupy.Add(s);
    Odswiez();
}

private void Przycisk2_Click(object sender, RoutedEventArgs e)
{
    if (lista.SelectedIndex >= 0)
        zakupy.RemoveAt(lista.SelectedIndex);
    Odswiez();
}

void Odswiez()
{
    lista.Items.Clear();
    foreach (string z in zakupy)
        lista.Items.Add(z);
    wynik.Text = "Pozycji: " + zakupy.Count;
}`, '', c`List<string> zakupy = new List<string> { "chleb", "pomarańcze" };`), { s: 'row', items: ['chleb', 'pomarańcze', 'mleko'], hl: [2, 3], label: 'List<string> zakupy', cap: ['Lista rośnie przy każdym Add i kurczy się przy RemoveAt. ListBox pokazuje jej aktualną zawartość.', 'The list grows with each Add and shrinks with RemoveAt. The ListBox shows its current content.'] }, { act: "ui.click('przycisk')" }),
        EX(XIO, CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    string imie = pole.Text;
    if (telefony.TryGetValue(imie, out string nr))
        wynik.Text = $"{imie}: {nr}";
    else
        wynik.Text = "Nie ma: " + imie;
}`, '', c`Dictionary<string, string> telefony = new Dictionary<string, string>
{
    ["Kapi"] = "600 100 200",
    ["Bob"] = "600 300 400"
};`), { s: 'dict', pairs: [['Kapi', '600 100 200'], ['Bob', '600 300 400']], hl: 'Bob', cap: ['Słownik to szafka z kluczami: po imieniu (kluczu) od razu znajdujesz numer (wartość). Wpisz Kapi, Bob albo inne imię.', 'A dictionary is a set of lockers with keys: by name (key) you instantly find the number (value). Type Kapi, Bob or another name.'] }, { act: "ui.type('pole', 'Bob'); ui.click('przycisk')", lvl: 2 }),
      ],
      tasks: [
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var lista = new List<int> { 5, 3, 8 };
lista.Add(1);
lista.Remove(3);
wynik.Text = lista.Count + " " + lista[1];`, '', '', ''), ['3 8', '4 3', '3 3', '4 8'], ['Po Add: 5, 3, 8, 1; po Remove(3): 5, 8, 1 → Count = 3, element [1] = 8.', 'After Add: 5, 3, 8, 1; after Remove(3): 5, 8, 1 → Count = 3, element [1] = 8.']),
        Q(1, ['Która kolekcja działa według zasady „pierwszy wszedł, pierwszy wyszedł” (FIFO)?', 'Which collection works by "first in, first out" (FIFO)?'], ['Queue<T>', 'Stack<T>', 'HashSet<T>', 'Dictionary<K, V>'], ['Kolejka jak w sklepie: Enqueue na koniec, Dequeue z początku.', 'A queue like in a shop: Enqueue at the end, Dequeue from the front.']),
        WO(1, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var talerze = new Stack<string>();
talerze.Push("A");
talerze.Push("B");
talerze.Push("C");
wynik.Text = talerze.Pop() + talerze.Pop();`), ['CB', 'AB', 'BC', 'CA'], ['Stos LIFO: zdejmujemy od góry – najpierw C, potem B.', 'A LIFO stack: we take from the top – first C, then B.']),
        WF(2, ['Uzupełnij typ kolekcji: klucz to imię (tekst), wartość to wiek (liczba).', 'Fill in the collection type: the key is a name (text), the value is an age (number).'], MW(c`var wiek = new Dictionary<___, ___>();
wiek["Kapi"] = 3;
wiek["Bob"] = 5;
wynik.Text = wiek["Bob"].ToString();`), [['string'], ['int']], ['Dictionary<TKlucz, TWartość> – najpierw typ klucza, potem wartości.', 'Dictionary<TKey, TValue> – first the key type, then the value type.'], { expect: '5' }),
        WE(2, ['Co się stanie po uruchomieniu?', 'What happens after starting?'], MW(c`var wiek = new Dictionary<string, int>();
wiek["Kapi"] = 3;
wynik.Text = wiek["Ola"].ToString();`), ['KeyNotFoundException', 'IndexOutOfRangeException', 'NullReferenceException', 'CS0103'], ['Klucza „Ola” nie ma w słowniku. Bezpiecznie: ContainsKey albo TryGetValue.', 'The key "Ola" is not in the dictionary. Safely: ContainsKey or TryGetValue.']),
        WO(2, ['Co pokaże <code>wynik</code>?', 'What does <code>result</code> show?'], MW(c`var liczby = new List<int> { 4, 7, 10, 3, 8 };
var parzyste = liczby.Where(x => x % 2 == 0).ToList();
wynik.Text = parzyste.Count + " " + parzyste.Sum() + " " + liczby.Max();`), ['3 22 10', '2 22 10', '3 32 10', '3 22 8'], ['Parzyste: 4, 10, 8 → 3 sztuki, suma 22; największa liczba to 10.', 'Even ones: 4, 10, 8 → 3 of them, sum 22; the biggest number is 10.']),
        WB(3, MW(c`var lista = new List<string> { "A", "B", "C" };
wynik.Text = lista[3];`), 'lista[3]', 'wynik.Text = lista[2];', ['Lista ma 3 elementy o indeksach 0, 1, 2 – indeks 3 jest poza zakresem (ArgumentOutOfRangeException).', 'The list has 3 elements with indexes 0, 1, 2 – index 3 is out of range (ArgumentOutOfRangeException).'], { runtime: true }),
        WK(3, ['Licznik słów: po kliknięciu <code>przycisk</code> policz, ile razy każde słowo występuje w tekście z <code>pole</code> (słowa oddzielone spacjami, bez rozróżniania wielkości liter) i wpisz do <code>lista</code> pozycje <code>słowo: liczba</code> w kolejności <b>pierwszego wystąpienia</b> (np. dla <code>Kapi je Kapi</code>: <code>kapi: 2</code>, <code>je: 1</code>). W <code>wynik</code> pokaż liczbę <b>różnych</b> słów. Użyj <code>Dictionary&lt;string, int&gt;</code>.', 'Word counter: after clicking <code>button</code> count how many times each word occurs in the text from <code>box</code> (words separated by spaces, case-insensitive) and put items <code>word: count</code> into <code>list</code> in order of <b>first occurrence</b> (e.g. for <code>Kapi eats Kapi</code>: <code>kapi: 2</code>, <code>eats: 1</code>). Show the number of <b>different</b> words in <code>result</code>. Use a <code>Dictionary&lt;string, int&gt;</code>.'],
          [XSHOP.replace(' Click="Przycisk2_Click"', ''), CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    // Twój kod
}`)],
          [XSHOP.replace(' Click="Przycisk2_Click"', ''), CSF('', c`private void Przycisk_Click(object sender, RoutedEventArgs e)
{
    var ile = new Dictionary<string, int>();
    var kolejnosc = new List<string>();
    foreach (string s in pole.Text.ToLower().Split(' '))
    {
        if (s == "") continue;
        if (ile.ContainsKey(s)) ile[s]++;
        else { ile[s] = 1; kolejnosc.Add(s); }
    }
    lista.Items.Clear();
    foreach (string s in kolejnosc)
        lista.Items.Add($"{s}: {ile[s]}");
    wynik.Text = ile.Count.ToString();
}`)],
          "const it = () => ui.el('lista').items.map(x => app.it.str(x)).join('|'); const T = (v, exp, n) => { ui.type('pole', v); ui.click('przycisk'); if (it() !== exp) throw new Error('«Dla|For» \"' + v + '\" «lista powinna mieć|the list should have» ' + exp.split('|').join(', ') + ' «a ma|but has» ' + it().split('|').join(', ')); if (ui.text('wynik') !== String(n)) throw new Error('«wynik powinien pokazać|result should show» ' + n); }; if (!/Dictionary\\s*<\\s*string\\s*,\\s*int\\s*>/.test(app.files['MainWindow.xaml.cs'])) return '«Użyj Dictionary<string, int>|Use a Dictionary<string, int>»'; try { T('Kapi je Kapi', 'kapi: 2|je: 1', 2); T('a b A c b a', 'a: 3|b: 2|c: 1', 3); T('raz', 'raz: 1', 1); } catch (e) { return e.message; } return '';",
          ['<code>if (ile.ContainsKey(s)) ile[s]++; else { ile[s] = 1; kolejnosc.Add(s); }</code> – dodatkowa lista pamięta kolejność pierwszych wystąpień.', '<code>if (count.ContainsKey(s)) count[s]++; else { count[s] = 1; order.Add(s); }</code> – an extra list remembers the order of first occurrences.'], { en: {} }),
      ],
    },
  ],
});
