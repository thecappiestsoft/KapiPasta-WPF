// Kolejność działów w aplikacji (ID rozdziałów) i ich nazwy w trzech klimatach: Architekt, Rajdowcy, Krawiec.
// Nowy dział dopisz w ORDER i w THEME_NAMES.
ORDER = ['start', 'wpf1', 'dane', 'sterowanie', 'metody', 'klasy', 'oop', 'typy', 'wyjatki', 'wpf2', 'wpf3'];
// id: { klimat: [ikona, nazwa PL, nazwa EN] }
THEME_NAMES = {
  start: { architect: ['🧱', 'Fundamenty', 'Foundations'], rally: ['🚦', 'Start Rajdu', 'Rally Start'], tailor: ['📏', 'Pierwsza Miara', 'First Measurement'] },
  wpf1: { architect: ['📐', 'Plan Okna', 'Window Blueprint'], rally: ['🏎️', 'Kokpit Okien', 'Window Cockpit'], tailor: ['✂️', 'Krój Okna', 'Window Cut'] },
  dane: { architect: ['🧰', 'Magazyn Materiałów', 'Materials Store'], rally: ['⛽', 'Bak z Danymi', 'Data Fuel Tank'], tailor: ['🧶', 'Szuflada z Tkaninami', 'Fabric Drawer'] },
  sterowanie: { architect: ['🚪', 'Rozwidlenia Korytarzy', 'Branching Corridors'], rally: ['🔁', 'Zakręty i Okrążenia', 'Turns and Laps'], tailor: ['🪡', 'Ścieg za Ściegiem', 'Stitch by Stitch'] },
  metody: { architect: ['🔩', 'Prefabrykaty Metod', 'Prefab Methods'], rally: ['🔧', 'Serwis Metod', 'Method Pit Stop'], tailor: ['📒', 'Wzorniki Metod', 'Method Patterns'] },
  klasy: { architect: ['🏛️', 'Projekt Budynku', 'Building Design'], rally: ['🚗', 'Garaż Klas', 'Class Garage'], tailor: ['🧍', 'Manekiny Klas', 'Class Mannequins'] },
  oop: { architect: ['🏘️', 'Osiedle Dziedziczenia', 'Inheritance Estate'], rally: ['🏆', 'Zespół Fabryczny', 'Factory Team'], tailor: ['👔', 'Rodzina Fasonów', 'Family of Styles'] },
  typy: { architect: ['🗂️', 'Katalog Elementów', 'Component Catalogue'], rally: ['🗺️', 'Mapa Trasy', 'Route Map'], tailor: ['🧷', 'Pasmanteria', 'Haberdashery'] },
  wyjatki: { architect: ['🦺', 'Kontrola Budowy', 'Building Inspection'], rally: ['🚨', 'Awaryjny Pit-stop', 'Emergency Pit Stop'], tailor: ['🩹', 'Cerowanie Błędów', 'Darning the Bugs'] },
  wpf2: { architect: ['🛋️', 'Wnętrza i Style', 'Interiors and Styles'], rally: ['🎨', 'Tuning i Lakier', 'Tuning and Paint'], tailor: ['👗', 'Szycie na Miarę', 'Made to Measure'] },
  wpf3: { architect: ['🌆', 'Wizualizacje 3D', '3D Visualisations'], rally: ['🏁', 'Meta i Animacje', 'Finish Line and Animations'], tailor: ['✨', 'Pokaz Mody', 'Fashion Show'] },
};
for (const ch of CH) {
  const t = THEME_NAMES[ch.id]; if (!t) continue;
  const neutral = ch.name.neutral; ch.icon = {}; ch.name = { neutral };
  for (const k in t) { ch.icon[k] = t[k][0]; ch.name[k] = t[k][1]; }
}
TR.names = THEME_NAMES; // EN: content/en/zz_themes.js
