# Metoda Piernikowskiego: zarządzanie projektami IT i ludźmi, gdy działają modele

*Wydanie 6, ostateczne, 24 grudnia 2026, z EDZIO Ledger v0.6.8 — poprawione błędy z R-025, bez zmiany ustaleń (D-051, R-026). Wydanie 5 (24 grudnia 2026, v0.6.7) dodało — 30 pojedynczych metod (rozdział 4), siedem narzędzi (rozdział 5), cztery dodatkowe przebiegi grafu zespołu (rozdział 6), dwa kolejne narzędzia do diagramów, ich historia i rysunek F17 (rozdział 9), trzy narzędzia do prototypów (rozdział 10) oraz Dekalog na zgłoszeniach tego badania (rozdział 3) (D-046). Tekst wydania 5 przeszedł sprawdzenia mechaniczne (R-023) i jeden przegląd jednym modelem (R-024). Autor zakończył przegląd wydania 6 24 grudnia 2026 (D-024). Poprawka z 23 grudnia 2026 — Rocket Internet i Zalora mają daty 2011–2012 w rozdziale 2 oraz na rysunku F6 i w tabeli F12. Wydanie polskie, 20 grudnia 2026 (D-039). Przekład wydania 4 z 20 grudnia 2026 — pięć wykresów danych, F6, F8, F10, F15 i F16, z plików korpusu, które rozdziały już cytują (D-042, R-020). Wydanie 3 dodało przeglądy parametrów modelu metodą Monte Carlo (tabela 6.1, D-041, R-019). Wydanie 2 oceniło wynik I-09 (R-016), a jego poprawka dodała rysunki Mermaid F2, F4, F13 i F18 (R-018). Fakty, liczby, daty i identyfikatory są takie same jak w wersji angielskiej. Przekład wykonał model. Pierwszy tekst polski sprawdził mechanicznie przegląd R-017, a autor zatwierdził wydanie polskie 20 grudnia 2026 (D-039).
Przeglądy modelem to przeglądy jednym modelem (jeden model w sześciu rolach, nie niezależne). Liczby wskazują pliki korpusu, z których pochodzą.*

## Streszczenie

Badanie pyta, jak zarządzać projektami IT i ludźmi, gdy modele działają jak operacyjni wykonawcy. Proponują,
budują i sprawdzają pracę, a decyzje zostają przy ludziach. Odpowiedź opiera się na trzech rodzajach dowodów. Pierwszy
to dwadzieścia lat mojej historii projektów, czytanej jako datowany ciąg. Drugi to oceniony rejestr 44 źródeł o ośmiu
rodzinach metod projektowych i o metodzie proponowanej. Trzeci to rejestr pracy — 657 zgłoszeń na GitHubie
zaplanowanych z modelami. Pierwsze pochodzi z września 2024, pozostałe 656 powstały od grudnia 2025.

Krótka odpowiedź brzmi tak. Pracę prowadzi się w jednym wersjonowanym systemie, w którym każdy krok zostawia zapis.
Modele proponują i sprawdzają. Przy każdej decyzji stoi nazwana osoba, a jej intuicja to składnik, który zdobywa wagę
dzięki ocenionym wynikom. Badanie nazywa to metodą proponowaną (M). Na obecnych dowodach, ocenionych częściowo na
wskaźnikach zastępczych z rejestru pracy (rozdział 4), metoda mieści się w środkowym paśmie dziewięciu wierszy (osiem
rodzin i metoda proponowana). Stoi obok dostarczania iteracyjnego, uczenia się na walidacji i pomiaru dostarczania, za
zarządzaniem sterowanym planem. Jest zaprojektowana i częściowo pokazana, nie udowodniona. Ma zapisy i kroki wykonane
przez model. Nie ma jeszcze dowodów efektu ani zapisu sytuacji, w której człowiek zdecydował wbrew modelowi.

Motto to reguła metody — *in data we trust*. Twierdzenie się liczy, gdy wspiera je zapis. Wynik modelu się liczy, gdy
sprawdziło go coś spoza modelu.

## 1. Pytanie i dlaczego jest nowe

Metody projektowe zakładają, że pracę wykonują ludzie, a narzędzia przechowują zapis. Scrum, Kanban, stage-gate i OKR
dzielą pracę między ludzi i dają im rytuały do koordynacji. W mojej praktyce od 2025 modele piszą zgłoszenia, kod,
testy, badania i przeglądy. Są szybkie przy zamkniętych zadaniach i słabe przy otwartych problemach. Nie męczą się.
Zgadzają się same ze sobą. Metoda, która to pomija, albo marnuje tę szybkość, albo za bardzo ufa wynikom.

Pytanie ma trzy części:
- **Praca.** Które kroki może wykonać model i jaki zapis musi zostawić każdy krok?
- **Decyzje.** Gdzie musi zdecydować człowiek i jak później sprawdzić tę decyzję?
- **Ludzie.** Jak lider przydziela niepewną pracę ludziom i modelom bez zgadywania i bez oceniania ludzi?

**Rysunek F3. Program jako graf zgłoszeń.** Dziewięć z dwunastu zgłoszeń podrzędnych epiku głównego. Sześć zasila publikację, graf zespołu zasila model, a wyszukiwanie AI zasila stronę. Pominięto podstawy, rejestr metod i backlog v2. Etykieta: struktura zgłoszeń według planu (D-006, D-011, D-027).

```mermaid
flowchart TB
  E[Epik główny BRO-307] --> L[BRO-300 soczewka]
  E --> W[BRO-301 rejestr pracy]
  E --> M[BRO-302 model]
  E --> G[BRO-305 graf zespołu]
  E --> X[BRO-306 macierz GitHub]
  E --> F[BRO-308 przepływy jako kod]
  E --> R[BRO-309 prototypy]
  E --> S[BRO-304 wyszukiwanie AI]
  L --> P[BRO-303 publikacja]
  W --> P
  M --> P
  G --> M
  X --> P
  F --> P
  R --> P
  P --> O1[PDF i kopia Markdown]
  P --> O2[Strona i ściąga]
  P --> O3[Dziennik dowodów EDZIO Ledger]
  S --> O2
```

## 2. Dwadzieścia lat, jedna metoda: oś czasu

Badanie czyta 18 case studies i 6 publikacji jako jeden datowany ciąg (corpus/timeline.json, przegląd R-004). To zapis
jednego praktyka. Pokazuje, jak metoda rosła, a nie to, że działa gdzie indziej.

| Lata | Praca | Co przeszło dalej |
|---|---|---|
| 2006–2011 | PEQU.dsg, niezależne studio: okładki, plakaty, grafika na samochody, opakowania | Rzemiosło i terminy. Daty z zarchiwizowanych stron studia (Wayback Machine, 2008–2014) |
| 2011–2015 | Rocket Internet i jego spółki (Zalora, Lazada), Amerano, DropGifts, Ścigacz, nu3, Kiveda, Delivery Hero, ZenMate | E-commerce oparty na danych w tempie fabryki: wspólne komponenty, testy A/B, mobile first |
| 2016–2018 | Siroop, szwajcarski marketplace wielu sprzedawców (Coop i Swisscom) | Design engineering wewnątrz dużego programu |
| 2019–2021 | **Widoczna przerwa.** W tym wyborze nie ma case study. CV wymienia GG Brands (2019–2022, inżynieria). Repozytorium portfolio zaczyna się w sierpniu 2019, a historia jego danych w grudniu 2019. Case study GG Brands było w repozytorium danych od listopada 2020 do lipca 2022 | Praktyka inżynierska i repozytorium, które później objęło rejestr |
| 2022–2024 | Spool i KASU, protokoły DeFi | Produkty, w których błędna liczba kosztuje pieniądze |
| 2025 | TVA, system tradingowy zaczynający od badań | Badania przed budową. Repozytorium od kwietnia 2025, 123 zgłoszenia |
| 2026 | ACHERON (specyfikacja śledczej AI), EDZIO (silnik badawczy), sześć badań, prototyp asystenta | Modele jako operacyjni wykonawcy. GitHub jako system pracy |

**Tor systemu pracy.** Przed 2024 zapis nie mówi, gdzie planowano pracę. Pierwsze zgłoszenie rejestru pochodzi z
września 2024. Zgłoszenia TVA zaczynają się w grudniu 2025. ACHERON przeszedł z Google Docs na GitHub w marcu 2026
(pierwsze zgłoszenie ma datę 18 marca 2026). Od tej chwili każde case study i każda publikacja wskazuje GitHub jako
system pracy. Metoda ma więc około roku w swojej postaci na GitHubie i dwadzieścia lat w nawykach, które porządkuje.

**Czego oś czasu nie pokaże.** To wybór opublikowanych prac, wybranych do publikacji. Lata bez case study widać jako
lukę. Nikt ich nie uzupełniał.

**Rysunek F6. Dwadzieścia lat w torach.** 18 case studies według lat, 6 publikacji z grudnia 2026 i system pracy, GitHub od 2024-09. Brak case study w latach 2019–2021. Etykieta: daty z osi czasu — bez szacunku modelu.

![Oś czasu case studies, publikacji i systemu pracy z luką w latach 2019–2021](../figures/F6-pl.png)

## 3. In data we trust: rejestr dowodów i wzorzec przeglądu

### Rejestr

Każde twierdzenie w tym badaniu łączy się z zapisem — ocenionym źródłem, datowanym plikiem, zgłoszeniem albo commitem.
Źródła ocenia się przed użyciem (corpus/../literature.json, 44 pozycje). A albo B to recenzowane prace empiryczne, C
słabsze prace empiryczne, P książki z praktyki, WP working papers, N normy i standardy, M własne dokumenty metodyczne
autora. Każda pozycja wskazuje zapis, z którym ją sprawdzono (Crossref, Open Library albo strona samego źródła). Źródło,
które nie przeszło sprawdzenia, wypadło. Liczby, których nie dało się sprawdzić, przepisano bez liczby.

### Wzorzec przeglądu: MAGI i ACHIRAL

Wzorzec przeglądu pochodzi z ACHERONA (wersja 17, § 10). Trzy soczewki proponują, trzech przeciwników atakuje. Wszyscy
pracują na jednym zamrożonym stanie:

| Rola | Pyta |
|---|---|
| Casper | Co mówią pomiary? |
| Melchior | Czy język twierdzi więcej niż dane? |
| Balthasar | Jaki jest kontrprzykład i o co zapytać dalej? |
| Samael | Czy to artefakt sposobu zebrania danych? |
| Asmodeus | Jaki jest najlepszy argument za zostawieniem wszystkiego bez zmian? |
| Lilith | Które ustalenia to to samo ustalenie liczone dwa razy? |

W tym badaniu jeden model gra wszystkie sześć ról, więc przeglądy nie są niezależne. Zgoda między nimi liczy się raz.
To propozycje — decyduje właściciel. W programie odbyło się 26 rund przeglądu (rozdział 12). Jedna z nich
(R-005) wykazała, że tekst modelu twierdził więcej niż jego liczby. Siedem poprawek osłabiło sformułowania, pokazało oba mianowniki i usunęło dwa błędy w kodzie.

**Rysunek F4. Wzorzec przeglądu.** Jeden zamrożony stan, trzy soczewki, które proponują, i trzech przeciwników, którzy atakują — potem decyzja właściciela. Etykieta: wzorzec ustalony w D-013, z ACHERONA w wersji 17, § 10. Jeden model gra wszystkie sześć ról.

```mermaid
flowchart TB
  S[Zamrożony stan<br/>dokumenty, dane, zgłoszenia] --> MAGI
  subgraph MAGI[MAGI proponuje]
    direction LR
    C[Casper<br/>pomiary]
    M[Melchior<br/>język wobec danych]
    B[Balthasar<br/>kontrprzykłady]
  end
  MAGI --> F[Ustalenia z oceną<br/>P1–P3, każde z poprawką]
  F --> ACH
  subgraph ACH[ACHIRAL atakuje]
    direction LR
    SA[Samael<br/>artefakty zbierania danych]
    A[Asmodeus<br/>argument za brakiem zmian]
    L[Lilith<br/>ustalenia liczone dwa razy]
  end
  ACH --> U[Każde ustalenie podtrzymane,<br/>obalone albo scalone]
  U --> O{Właściciel decyduje}
  O --> R[Zapis decyzji D-nnn]
```

### Każda bramka ma etykietę

| Bramka | Etykieta | Liczy się jako |
|---|---|---|
| Testy, walidatory, kontrola wycieków, kontrola faktów | Mechaniczna | Sprawdzenie, które może nie przejść |
| MAGI i ACHIRAL | Przegląd jednym modelem | Jedna opinia, nie sześć |
| Lektura autora | Ludzka, nie niezależna | Decyduje człowiek, to nie recenzja naukowa |

### Dekalog programu

Reguły metody zapisane jako dziesięć testów, które plan może zdać (PASS), oblać (FAIL) albo zostawić nierozstrzygnięte
(UNKNOWN) (corpus/lens.json). Nazwani właściciele decyzji. Zapisy decyzji. Jeden wersjonowany system pracy. Problem przed
rozwiązaniem. Najbardziej ryzykowne założenie sprawdzone. Małe partie według kosztu opóźnienia. Zespoły idą za
zależnościami. Dostarczanie mierzone w kilku wymiarach. Wynik modelu sprawdzony, zanim się liczy. Przepisy jako kryteria
akceptacji. Test bez danych wejściowych to UNKNOWN, nigdy PASS. Na trzech planach badań testy przeszły 2, 3 i 6 razy na
10 (corpus/lens-examples.json). Najnowszy plan przeszedł najwięcej. Tego należy się spodziewać po metodzie uczącej się
na własnym zapisie. Taki wynik faworyzowałaby jednak także soczewka napisana przez tego samego autora.

**Rysunek F8. Dekalog programu na trzech planach.** Macierz kropek dziesięciu testów na trzech planach badań: 2, 3 i 6 PASS. Model ocenił FAIL 12 razy — to UNKNOWN, bo czytano tylko plany. Etykieta: odczyt planów przez jeden model, jeden czytelnik.

![Macierz kropek dziesięciu testów Dekalogu na trzech planach badań, PASS albo UNKNOWN](../figures/F8-pl.png)

**Te same testy na zgłoszeniach.** Tamten odczyt widział tylko plany. Dla tego badania testy powtórzono na jego planie, 13
zgłoszeniach i wszystkich komentarzach, razem z dziennikiem decyzji (corpus/lens-tickets.json).

| Werdykt | Testy |
|---|---|
| Pokazane | Właściciele decyzji, zapisy decyzji, jeden system pracy, małe partie, zespoły idą za zależnościami, wynik modelu sprawdzony |
| Mieszane | Najbardziej ryzykowne założenie — nazwane wcześnie, sprawdzone w czwartej sesji. Miary dostarczania — określone, ale żadnej oszczędności nie da się wykazać |
| Brak zapisu | Problem uzgodniony przed rozwiązaniem. Przepisy jako kryteria akceptacji od pierwszego zgłoszenia |

Badanie ocenia tu samo siebie, a czyta jeden model. Drugi model odrzucił cztery werdykty, bo ich cytaty tego nie
pokazywały. Zostały w pliku razem z powodem. Żaden z tych odczytów nie jest niezależny.

## 4. Osiem rodzin metod i metoda proponowana, ocenione

Badanie grupuje metody projektowe w osiem rodzin, dodaje metodę proponowaną jako dziewiąty wiersz i ocenia każdy według pięciu kryteriów (corpus/methods.json):

- **C1 dowody efektu**, mechanicznie: najlepsza ocena wśród źródeł danej rodziny (A albo B 3, C 2, P albo WP 1, N
  albo M 0),
- **C2 śledzenie decyzji**: kto, co, kiedy i dlaczego zdecydował, z możliwością późniejszego sprawdzenia,
- **C3 wykonalność przez agenta**: model potrafi przeprowadzić kroki metody na tekstowych artefaktach,
- **C4 zachowany osąd człowieka**: metoda wskazuje, gdzie decyduje człowiek i czego model nie może rozstrzygnąć,
- **C5 zakres skali**: od zespołu 1–3 osób po międzynarodowy program.

C2–C5 to mediana trzech soczewek jednego modelu, w skali 0–3. To szacunki, nie pomiary.

| Pasmo | Rodzina | Suma |
|---|---|---|
| Górne | Zarządzanie sterowane planem (PMBOK 7, Stage-Gate) | 11 |
| Środkowe | Dostarczanie iteracyjne (Scrum, Kanban, Shape Up) | 9 |
| Środkowe | Uczenie się na walidacji (Lean Startup, eksperymenty kontrolowane, HEART) | 9 |
| Środkowe | Pomiar dostarczania (DORA, SPACE) | 9 |
| Środkowe | Metoda proponowana: praca prowadzona przez agentów z rejestrem dowodów | 9 |
| Dolne | Odkrywanie i ramowanie projektu (Double Diamond, Design Sprint, drzewa szans) | 7 |
| Dolne | Przepływ, koszt opóźnienia i cele (WSJF, teoria ograniczeń, OKR) | 7 |
| Dolne | Skalowany agile (SAFe) | 7 |
| Dolne | Rozpoznawanie sytuacji i projekt organizacji (Cynefin, Team Topologies, prawo Conwaya) | 7 |

**Odczyt.** Pasma, nie miejsca w rankingu. Przesunięcie o jeden punkt mieści się w rozrzucie soczewek. Zarządzanie
sterowane planem prowadzi w śledzeniu decyzji i w nazwanych decyzjach, nie w dowodach efektu. Żadna rodzina nie ma w C1
więcej niż 2. Dowody, że jakakolwiek metoda projektowa powoduje lepsze wyniki, są skąpe.

**Metoda proponowana i jej limity.** Pierwszy przegląd (R-002) wykazał, że metodę proponowaną oceniono na podstawie jej
własnego projektu. Jej kryteria powtarzały to, co obiecuje. Dlatego C2–C4 ograniczono do 2, dopóki nie pokażą ich
prawdziwe zapisy. W PM S4 limity sprawdzono na rejestrze pracy według reguł ustalonych przed ponowną oceną (D-023). C2
podniesiono — 12 zgłoszeń ma dziennik decyzji, a każde zamknięte zgłoszenie ma datę. C3 podniesiono — 59% z 547 zgłoszeń
spoza masowej migracji powstało w partiach, co jest wskaźnikiem zastępczym kroków wykonanych przez model. C4 zostało z
limitem. Wszystkie zgłoszenia należą do jednego konta, więc zapis nie pokaże, gdzie zdecydował człowiek. Metoda
przesunęła się z 7 na 9. Jej C1 wynosi 0. Zapisy to nie dowody efektu.

**Rysunek F7. Metody wobec pięciu kryteriów.** Szacunki jednego modelu dla C2–C5, metodę proponowaną ocenił ten sam model. Pasma — 11 górne, 9 środkowe, 7 dolne. Metoda proponowana ma 0 za dowody. Etykieta: C1 mechaniczne — C2 do C5 to szacunki jednego modelu (jeden model w sześciu rolach).

![Mapa cieplna dziewięciu rodzin metod ocenionych według pięciu kryteriów](../figures/F7-pl.png)

### Te same kryteria, metoda po metodzie

Rodzina może zasłonić metody, z których się składa. Ocenę powtórzono więc dla 30 pojedynczych metod, z ośmioma dodanymi
źródłami (corpus/methods-single.json, corpus/literature-extended.json). Metodzie liczą się tylko źródła opisujące ją albo
sprawdzające. Rodzina niczego jej nie przekazuje.

| Pasmo | Metody, z sumą na 15 |
|---|---|
| Górne | Zapisy decyzji architektonicznych 12, eksperymenty kontrolowane online 11, OKR 10, Stage-Gate 10, dokumentacja jako kod 10, continuous delivery 10 |
| Środkowe | Scrum 8, Kanban 8, HEART 8, SAFe 8, miary DORA 8, metoda proponowana 8 |
| Dolne | Pozostałe 18, od 7 do 3 |

- **Pasmo rodziny nie przechodzi na metody.** Zarządzanie sterowane planem prowadzi wśród rodzin z wynikiem 11. Osobno
  Stage-Gate ma 10, a PMBOK 7 ma 6.
- **Metody, które zostawiają tekst, wypadają lepiej.** Zapisów decyzji, dokumentacji jako kodu i continuous delivery nie
  było w tabeli rodzin. Trzy z pięciu kryteriów nagradzają zapisy i kroki wykonalne przez model, a wokół tego zbudowano
  także metodę proponowaną. Wskazały to soczewki przeglądu i zostaje to ograniczeniem.
- **Dowody efektu są skąpe także tutaj.** Tylko eksperymenty online mają 3 w C1, dzięki jednemu badaniu obserwacyjnemu
  start-upów. Siedem kolejnych ma badanie albo przegląd. Pozostałe 22 opierają się na praktyce, normie albo tekście własnego
  autora.
- **Pierwsze miejsce jest sporne.** Wszystkie trzy atakujące soczewki uznały ocenę zapisów decyzji za zbyt wysoką. Mediany
  zostają według wcześniejszej reguły (D-018), więc tabelę czyta się pasmami.

Obie tabele pochodzą z osobnych przebiegów jednego modelu, więc ich sum nie porównuje się punkt po punkcie.

## 5. Rejestr pracy: 657 zgłoszeń zaplanowanych z modelami na GitHubie

Rejestr obejmuje 657 zgłoszeń w sześciu repozytoriach, od września 2024 do grudnia 2026 (corpus/work-ledger.json). Jego
pola ustalono i opublikowano przed eksploracją danych (pequdev/bro#443).

| Miara | Wartość |
|---|---|
| Zgłoszenia, zamknięte | 657, 414 |
| Mediana czasu do zamknięcia | 0,18 dnia |
| Utworzone w partiach (5 lub więcej w ciągu 10 minut) | 65% |
| Zamknięte przez pull request | 29% |
| Z dziennikiem decyzji | 12 |

Co pokazuje rejestr. Planowanie z modelami jest szybkie i drobnoziarniste. Połowa z 414 zamkniętych zgłoszeń zamknęła
się w ciągu 0,18 dnia (około czterech godzin), a 243 z 657 wciąż są otwarte. Praktyka jest taka, że model pisze zgłoszenia partiami, a człowiek je przegląda i zamyka. Tego sam rejestr nie pokaże. Wszystkie zgłoszenia należą do jednego konta, więc autorstwo propozycji
to wskaźnik zastępczy (flaga partii). Ta flaga łapie też migrację 110 zgłoszeń ACHERONA z Google Docs w marcu 2026.
Praca planowana wcześniej poza GitHubem w rejestrze się nie znajduje.

**GitHub jako system pracy: zmierzony przypadek.** Założenie tego programu wymagało 72 operacji na GitHubie (zgłoszenia,
zgłoszenia podrzędne, zależności, kamienie milowe, powiązane gałęzie). Zajęło 317 sekund czasu API agenta (D-008).
Szacunek na poziomie naciśnięć klawiszy dla tych samych kroków strukturalnych wykonanych ręcznie w interfejsie WWW (Card,
Moran i Newell 1980: jeden krok umysłowy, cztery kroki wskazania i kliknięcia oraz dwadzieścia naciśnięć klawiszy na
operację) daje 875 sekund, czyli 2,8 razy dłużej. Te dwie liczby nie są tego samego rodzaju. Jedna to zmierzony czas
modelu wywołującego API, druga to szacunek człowieka klikającego, z tymi samymi krokami dla każdej operacji. Pisanie
tekstu pominięto po obu stronach. Porównanie z GitLabem, Jirą z Confluence, Notionem i Google Workspace idzie według
macierzy zarejestrowanej z góry (corpus/github-matrix-prereg.json). Jej narzędzia, kryteria, wagi i regułę obalenia
ustalono, zanim przeczytałem jakąkolwiek stronę dostawcy. Teza upada przy skali, w której GitHub nie jest pierwszy wobec
GitLaba i najlepszego narzędzia opartego na klikaniu, w co najmniej dwóch z trzech zestawów wag.

**Rysunek F10. Przypadek zmierzony.** 72 operacje: 317 sekund API agenta wobec szacunku 875. Na narzędzie 5 zadań GitHuba zajmuje 43,8 sekundy w tym samym szacunku. Etykieta: czas agenta zmierzony (D-008) — czasy ręczne to szacunki naciśnięć klawiszy.

![Wykresy słupkowe czasu API agenta wobec szacunków naciśnięć, dla 72 operacji i na narzędzie](../figures/F10-pl.png)

**Wynik macierzy: nierozstrzygnięty.** Pięć narzędzi odczytano z ich własnych stron cenników i pomocy 19 grudnia 2026
(corpus/github-matrix-sources.json). Rejestracja z góry nic nie mówiła o lukach — ceny w trzech walutach, ceny „contact
sales” i funkcje, których żadna strona nie podała. Uzupełniają to dwa zestawy reguł. D-036 powstało po przeczytaniu
stron, a przed jakąkolwiek oceną. Przelicza ceny po kursie EBC z 18 grudnia, pozwala raz ponownie odczytać luki i ocenia
wszystko, co nadal nieznane, na dwa sposoby. Raz w najgorszym wariancie dla danego narzędzia, raz w najlepszym. D-037
powstało po ocenie, gdy przegląd R-010 wykazał nierówne stosowanie reguł. Drugi odczyt jest teraz zapisany fakt po
fakcie. Komórka, której nie podaje żadna strona, jest nieznana dla każdego narzędzia. Gdy cena i dziennik audytu zależą
od tego samego planu, ocenia się je w parze. GitHub przechodzi przy danej skali tylko wtedy, gdy jest pierwszy nawet
przy własnych niewiadomych w najgorszym wariancie i cudzych w najlepszym.

| Wagi | Niewiadome GitHuba w najlepszym wariancie | Niewiadome GitHuba w najgorszym wariancie |
|---|---|---|
| Równe | GitHub pierwszy | Google Workspace pierwszy |
| Start-up (czas i koszt) | GitHub pierwszy | GitHub pierwszy do 50 osób, Google Workspace pierwszy od 1000 |
| Enterprise (zasięg, historia, audyt) | GitHub pierwszy | Google Workspace pierwszy, GitLab także przed GitHubem |

Wiersze obowiązują dla zespołów 1–3 i 10–50 osób oraz dla programu od 1000 osób, chyba że komórka mówi inaczej. GitHub
nie przechodzi testu przy żadnej skali. Nie jest też obalony, bo wychodzi pierwszy w każdym zestawie wag, gdy jego
niewiadome rozstrzygną się na jego korzyść. W siedmiu z dziewięciu komórek skali i wag o pierwszym miejscu decydują
granice (corpus/github-matrix.json). Otwarte fakty na narzędzie, licząc każde zadanie bez opisu na stronach oraz
historię, audyt i cenę, gdy są otwarte: GitHub 2, GitLab 2, Jira z Confluence 1, Notion 5, Google Workspace 7.

Co macierz pokazuje:
- **Jeden fakt o GitHubie rozstrzyga zespoły do 50 osób.** Otwarte fakty GitHuba to plany z zgłoszeniami podrzędnymi,
  zależnościami zgłoszeń i gałęziami tworzonymi ze zgłoszenia (razem ustalają jego cenę). Do tego pytanie, czy dziennik
  audytu da się wyeksportować w planie poniżej Enterprise. Dokumentacja opisuje eksport JSON albo CSV, ale nie wskazuje
  planu, a API dziennika audytu jest tylko w Enterprise. Gdy sam fakt eksportu jest w najlepszym wariancie, a cała
  reszta w niekorzystnym, GitHub wychodzi pierwszy we wszystkich trzech zestawach wag przy 1–3 i 10–50 osobach. Same
  trzy fakty o planach nie zmieniają żadnej komórki. Od 1000 osób nie wystarcza żaden.
- **GitHub i GitLab dzieli jedno kliknięcie** tam, gdzie oba są opisane. Pięć zadań GitHuba zajmuje 43,8 sekundy w
  szacunku naciśnięć klawiszy jednym modelem, wszystkie natywnie. Trzy opisane zadania GitLaba wymagają tych samych
  kroków z dokładnością do jednego kliknięcia. Przeczytane strony nie podały historii opisu (T3) ani komentarzy do linii
  w diffie merge requestu (T5), więc te dwa są otwarte. Rejestracja z góry mówiła, co oznacza bliski wynik z GitLabem.
  Argument dotyczy pracy pod kontrolą wersji, nie GitHuba jako marki.
- **Jira z Confluence, narzędzie oparte na klikaniu z jednym otwartym faktem, wypada poniżej GitHuba w każdej
  komórce.** Do zatwierdzeń potrzebuje planów Premium (26,72 USD za stanowisko za oba, Confluence Approvals ze
  streszczenia strony pomocy), a do Mermaid aplikacji zewnętrznej z Marketplace. Jej pięć zadań zajmuje 54,0 sekundy.
- **Notion i Google Workspace prowadzą tylko dzięki swoim niewiadomym.** Dziennik audytu Notiona jest w planie
  Enterprise, z ceną „contact sales”. Żadna przeczytana strona nie podaje Mermaid ani kroku zatwierdzenia. Google
  Workspace opisuje podzadania w Google Tasks. Żadna przeczytana strona nie podaje jednak powiązania blokującego, kamienia
  milowego, łącza do gałęzi ani Mermaid, a strona zatwierdzeń w Drive zwróciła „not found”. Każda komórka, którą wygrywa,
  bierze się z tych luk ocenionych w najlepszym wariancie i z jego niepodanej ceny Enterprise od 1000 osób.

Ograniczenia. Liczby naciśnięć klawiszy to szacunki jednego modelu z pisemnych procedur, nie mierzone przebiegi. Ceny to
ceny katalogowe odczytane jednego dnia i przeliczone po kursie z jednego dnia. Część faktów pochodzi ze streszczenia
długiej strony przez model, a nie z cytatu. Plik źródeł oznacza każdy taki fakt. Wag nie zmieniono po zebraniu danych.
Reguły luk zmieniono (D-037), a oba zestawy reguł są w dzienniku decyzji. Kolejny odczyt nastawiony tylko na otwarte
fakty GitHuba faworyzowałby jedno narzędzie. Dlatego macierz wychodzi taka, jaka jest, razem z faktami, które by ją
rozstrzygnęły.

**Rysunek F16. Macierz GitHuba według skali i zestawu wag.** Mapa cieplna zarejestrowanej z góry macierzy: GitHub jest pierwszy w każdej kolumnie, gdy jego niewiadome są w najlepszym razie, i w jednej albo żadnej w najgorszym. Etykieta: strony dostawców czytane w dniu odczytu — liczby naciśnięć to szacunki jednego modelu, niewiadome oceniane w obie strony.

![Mapa cieplna ocen pięciu narzędzi według wag i niewiadomych GitHuba, z wartościami dla dużych zespołów](../figures/F16-pl.png)

### Siedem narzędzi: dodane Linear i Azure DevOps

W macierzy brakowało dwóch narzędzi. Zmiana zapisana przed przeczytaniem ich stron (D-045) dodała Linear jako narzędzie
oparte na klikaniu i Azure DevOps jako drugą kontrolę obok GitLaba. Zadania, kryteria, wagi i reguły zostały te same.
Strony przeczytano 24 grudnia 2026. Drugi odczyt zrobił model, który widział strony, a nie oceny
(corpus/github-matrix-extended.json, corpus/second-read.json).

Werdykt nadal jest nierozstrzygnięty przy każdej skali, a argument za GitHubem osłabł:
- **GitHub w najgorszym wariancie nie prowadzi już nigdzie.** Przy pięciu narzędziach (rysunek F16) utrzymywał wagi start-upu do 50 osób.
  Przy siedmiu granice decydują o wszystkich dziewięciu komórkach.
- **Fakt eksportu rozstrzyga mniej.** W najlepszym wariancie, gdy cała reszta jest niekorzystna, daje GitHubowi pierwsze
  miejsce tylko przy 10–50 osobach i równych wagach.
- **Azure DevOps jest najbliżej GitHuba.** Opisuje wszystkie pięć zadań i jako jedyne z siedmiu nie ma otwartego faktu.
  Jego zadania zajmują 51,6 sekundy w szacunku naciśnięć klawiszy wobec 43,8 GitHuba, głównie dlatego, że kamień milowy
  wymaga ustawienia ścieżki iteracji.
- **Linear opisuje trzy z pięciu zadań.** Nazwę gałęzi kopiuje się do połączonego GitHuba, więc działa obok hostingu kodu.
  Żadna przeczytana strona nie podaje diffu linii ani zatwierdzania dokumentów. Cztery jego fakty są otwarte.

To wspiera wcześniejszy odczyt. Argument dotyczy pracy pod kontrolą wersji, nie GitHuba jako marki.

**Rysunek F9. Rejestr pracy według kwartałów.** Skumulowany wykres słupkowy 657 zgłoszeń według kwartału otwarcia, zamknięte wobec wciąż otwartych. Większość przypada na ostatni kwartał 2026, łącznie 414 zamkniętych. Etykieta: liczby z GitHub — bez szacunku modelu.

![Skumulowany wykres słupkowy zgłoszeń na kwartał, zamkniętych i otwartych](../figures/F9-pl.png)

## 6. Model: intuicja jako składnik, który zdobywa wagę

Metoda zostawia człowieka przy każdej decyzji. Pytanie brzmi, ile jego pierwszy osąd ma ważyć wobec rejestru dowodów.
Model odpowiada jednym wzorem (dokumentacja: model, edzio.lenses.operator, przebieg w corpus/model-run.json):

w = v · max(0, 2·E[θ] − 1)

- θ to odsetek trafień operatora, wyuczony z ocenionych wyników. Relacje spisane po fakcie liczą się w połowie.
- v mówi, na ile środowisko sprzyja intuicji. To średnia geometryczna regularności, informacji zwrotnej i praktyki —
  warunków, które Kahneman i Klein (2009) wskazują dla eksperckiej intuicji.
- Zapis na poziomie rzutu monetą nie daje wagi. Środowisko bez informacji zwrotnej nie daje wagi bez względu na zapis.

**Zapis decyzji.** Operator zapisuje pierwszy osąd, zanim zobaczy jakikolwiek wynik modelu, i nigdy go nie poprawia.
Model proponuje, przeciwnicy atakują, operator decyduje. W dniu sprawdzenia wynik odczytuje się ze źródeł i ocenia.
Silnik odrzuca każdą późniejszą zmianę daty zapisu, pierwszego osądu, propozycji modelu, oczekiwania i flagi
prospektywnej.

**Rysunek F13. Życie zapisu decyzji.** Od pierwszego osądu do oceny. Silnik odrzuca każdą zmianę zablokowanego pola. Etykieta: stany i pola, których pilnuje edzio.lenses.operator (R-005, D-034).

```mermaid
stateDiagram-v2
  [*] --> Zapisany: pierwszy osąd zapisany
  Zapisany --> Zaproponowany: propozycja modelu
  Zaproponowany --> Zdecydowany: właściciel decyduje
  Zdecydowany --> DoSprawdzenia: nadchodzi data sprawdzenia
  DoSprawdzenia --> Oceniony: wynik odczytany ze źródeł
  Oceniony --> [*]
  note right of Zapisany
    Zablokowane po zapisie: data, pierwszy osąd,
    propozycja modelu, oczekiwanie, data sprawdzenia,
    prawdopodobieństwo, flaga prospektywna, słowa właściciela
  end note
  note right of Oceniony
    Decyzja, wynik i ocena —
    zapisane raz, potem stałe
  end note
```

**Wynik dla tego praktyka.** Wszystkie jedenaście przypadków oceniono ze źródeł: 9 trafień, 2 chybienia, dwa z nich
prospektywne (corpus/intuition-record.json). Zapis decyzji D-021 liczył dziewięć. Prospektywne trafienie I-10 dodano 19
grudnia, dzień przed datą sprawdzenia (R-006). I-09, cięcie zakresu z D-017, oceniono 20 grudnia, dzień przed jego datą,
gdy obie części były już rozstrzygnięte. PM S2 zmieściło się w jednym 5-godzinnym oknie, a wydanie wyszło 19 grudnia,
dwa dni przed terminem. Waga wynosi 0,34–0,45 zależnie od deklarowanej regularności, licząc tylko zamknięte zgłoszenia (0,29–0,45, gdy otwarte liczą się jako brak informacji zwrotnej, jak na rysunku F11), a jej pasmo 90% sięga od 0,005 do
0,69 (20 000 losowań Monte Carlo), więc dolny koniec jest blisko 0. Tylko dwa przypadki oceniono po decyzji, więc zapis nie odróżnia jeszcze
umiejętności od mądrości po fakcie. Reguła wynika sama. Pierwszy osąd sprawdza się w rejestrze, zanim się na nim
działa. I ocenia się dalej.

**Co porusza wagą.** Każdy parametr zmieniano osobno wokół przebiegu opisanego wyżej, z tymi samymi losowaniami w każdej
komórce (po 5000), a potem pełna siatka skrzyżowała wszystkie pięć — 1800 komórek (corpus/model-run.json, `sweeps`).
Najbardziej porusza medianą regularność, jedyne wejście deklarowane, a nie mierzone. Obniżka dla relacji spisanych po
fakcie prawie nie rusza mediany, ale rusza dolną granicą pasma — 0, gdy te relacje się pomija, i 0,081, gdy liczą się w
całości. W całej siatce mediana sięga od 0,121 do 0,797. Przekracza 0,5 w 13,5% komórek, a dolna granica pasma
przekracza 0,05 w 17,9%. Główny wynik się trzyma, a następnym pomiarem powinna być regularność.

**Tabela 6.1. Co porusza wagą.** Mediana wagi, gdy zmienia się jeden parametr, a reszta zostaje jak w przebiegu wyżej. Etykieta: wrażliwość modelu, nie dowód o operatorze.

| Parametr | Sprawdzone wartości | Mediana wagi | Rozpiętość |
|---|---|---|---|
| Regularność (deklarowana) | 0,1–0,9 | 0,255–0,530 | 0,275 |
| A priori trafności | Beta(2,2), Beta(1,1), Beta(0,5, 0,5) | 0,342–0,492 | 0,150 |
| Informacja zwrotna | 3–30 dni, zamknięte albo wszystkie | 0,342–0,433 | 0,091 |
| Próg praktyki | 100, 1000 albo 10 000 zgłoszeń | 0,386–0,433 | 0,047 |
| Waga relacji po fakcie | 0–1 | 0,423–0,439 | 0,016 |

**Jeszcze niesprawdzone.** Żaden zapis nie ma jeszcze propozycji modelu, więc odsetek odrzuceń jest nieznany. Sześć
sprawdzeń w przebiegu testuje kod wobec wzoru, nie model wobec świata.

### Graf zespołu

Lider czyta zespół intuicyjnie. Kto przyjmuje niejasność, kto potrzebuje zamkniętego zadania, gdzie przed terminem
narasta niepewność. Graf zespołu zapisuje ten odczyt (corpus/team-graph.json). Każdy węzeł (rola, w tym badaniu nigdy
nazwana osoba) ma koc Markowa — to, co do niego dociera, i to, co wysyła — oraz deklarowaną pojemność na otwartą
niepewność. Każde zgłoszenie niesie swoją niepewność jako znormalizowaną entropię. Lider przydziela pracę. Przeciążenie
to niepewność przydzielona ponad pojemność.

W syntetycznym przebiegu 2000 sprintów z pięcioma rolami, z których jedna to agent modelowy o małej pojemności na
otwarte problemy, przydział według pojemności dał mniejsze przeciążenie niż przydział według roli i liczby zgłoszeń w
89,5% sprintów. Ta wygrana wynika z konstrukcji i jest sprawdzeniem kodu. Przydatna obserwacja jest inna. Równe
rozkładanie niepewności wypadło nieco gorzej niż liczenie zgłoszeń.

**Dlaczego równe rozkładanie wypadło gorzej.** Opublikowany przebieg nie zapisał obciążenia na rolę, więc nie mógł tego
wyjaśnić. Wyjaśniają to cztery kolejne przebiegi na tym samym ziarnie (corpus/team-graph-nodes.json). Agent modelowy ma
najmniejszą pojemność, a do tego bierze trzy z czterech rodzajów pracy. Zmiana po jednej rzeczy naraz daje takie średnie
przeciążenie całego zespołu na sprint:

| Agent modelowy | Najmniej zgłoszeń | Równa niepewność | Wolna pojemność, od największych |
|---|---|---|---|
| Jak zadeklarowano: pojemność 2,0, trzy rodzaje | 0,78 | 0,83 | 0,17 |
| Pojemność 3,0, trzy rodzaje | 0,23 | 0,14 | 0,05 |
| Pojemność 2,0, jeden rodzaj | 1,09 | 1,08 | 0,90 |
| Pojemność 3,0, jeden rodzaj | 0,91 | 0,89 | 0,88 |

Równy przydział wypada gorzej tylko w przypadku zadeklarowanym, gdy jedna rola ma jednocześnie małą pojemność i wiele
rodzajów pracy. Różnice są małe, więc cztery przypadki uruchomiono ponownie na 20 ziarnach. Równy przydział był gorszy na
wszystkich 20 w przypadku zadeklarowanym, o 0,04 do 0,07, a w trzech pozostałych na żadnym. Ta kolejność należy do jednego syntetycznego zespołu. Nie jest regułą ani dowodem o prawdziwych zespołach.

**Granice.** Pojemności deklaruje się razem z członkiem zespołu i można je poprawić. Nigdy nie wyprowadza się ich z
tekstu, głosu, obrazu ani biometrii. Graf nigdy nie zasila decyzji o rekrutacji, wynagrodzeniu, awansie ani zwolnieniu.
W odczycie autora EU AI Act (to nie porada prawna) przydział zadań na podstawie cech jednostki podlega pkt 4 załącznika
III, więc użycie wobec nazwanych osób wymaga najpierw przeglądu prawnego.

**Rysunek F11. Waga planistyczna decyzji jednego operatora.** Wynik modelu, nie ocena osoby. Pasmo 90% od 0,005 do 0,69 przy 20 000 losowań, mediana 0,428. Sześć szacunków zastępczych od 0,29 do 0,45. Etykieta: wynik modelu ze wskaźników zastępczych — retrospektywny rozkład a priori, wyniki prospektywne: 2.

![Wykres punktowy wagi planistycznej decyzji jednego operatora, z pasmem](../figures/F11-pl.png)

**Rysunek F12. Zapis intuicji.** Jedenaście pierwszych osądów: trafienia 9, chybienia 2. Dziewięć ocenionych po fakcie i dwa trafienia prospektywne, każde ocenione przed datą sprawdzenia. Etykieta: oceny odczytane ze źródeł (D-021) — relacje retrospektywne ważą połowę, a I-10 i I-09 oceniono dzień przed datą sprawdzenia, gdy wynik był już przesądzony (R-006, rozdział 12).

![Wykres jednostkowy jedenastu pierwszych osądów: trafienie, chybienie albo w toku](../figures/F12-pl.png)

**Rysunek F14. Syntetyczny graf zespołu — przeciążenie według reguły przydziału.** Test kodu, nie wynik (R-005). W syntetycznym zespole pięciu ról przydział według deklarowanej pojemności daje przeciążenie 0,17, według rodzaju 0,78 i 0,83, po kolei 0,53, losowo 1,19. Etykieta: symulacja syntetyczna — wygrana wynika z konstrukcji.

![Wykres słupkowy przeciążenia według reguły przydziału w syntetycznym zespole](../figures/F14-pl.png)

## 7. Siedem przesłanek i na ile każda się trzyma

Każda przesłanka, jej status i źródła są w corpus/premises.json.

| Przesłanka | Status |
|---|---|
| Modelom można ufać jako operacyjnym wykonawcom (dowód hipotezy Riemanna w Lean wspomagany modelem, listopad 2026) | Kontekst bez oceny (D-014). Jego źródła czytano przez agenta, nie bezpośrednio. W tym odczycie formalny dowód sprawdziła maszyna, a prowadzili go ludzie. Zaufanie bierze się z aparatu sprawdzającego wynik, nie z modelu |
| Crawlery AI intensywnie odpytują tę stronę | Potwierdzone dla crawlerów: 1940 próbkowanych zapytań od 8 crawlerów AI w 29 dni (corpus/crawl-summary.json) |
| Ścigacz odniósł sukces na intuicji, bez formalnych badań | Ocenione ze źródeł: 11 z 11 przypadków, 9 trafień, 2 chybienia. Dwa prospektywne trafienia (I-10, I-09) oceniono dzień przed datami sprawdzenia (R-006) |
| Trzy lata planowania z AI | Rejestr tego nie pokazuje. 27 miesięcy od pierwszego zgłoszenia na GitHubie, 656 z 657 zgłoszeń od grudnia 2025 |
| GitHub wystarcza jako system pracy przy każdej skali | Nierozstrzygnięte według reguły zarejestrowanej z góry. Pierwszy w każdym zestawie wag, jeśli niepodane fakty rozstrzygną się na jego korzyść. Przy nich w najgorszym wariancie wśród siedmiu narzędzi nie jest pierwszy nigdzie (wśród pierwszych pięciu tylko w wagach start-upu do 50 osób) |
| Niepewność zespołu da się zapisać w notacji | Notacja i syntetyczny przebieg, nie pomiar |
| Zapisy decyzji zamieniają intuicję w skalibrowany składnik | Zbudowane. Ocenione dwa prospektywne wyniki |

**Rysunek F15. Crawlery AI na stronie.** 1940 próbkowanych zapytań od 8 crawlerów AI w 29 dni, najwięcej o zasoby. 120 o kopie w Markdown, 1410 z odpowiedzią 200. Etykieta: próbkowane liczby Cloudflare — bez szacunku modelu.

![Trzy wykresy słupkowe zapytań crawlerów AI do strony: według crawlera, celu i odpowiedzi](../figures/F15-pl.png)

## 8. Jak prowadzono to badanie: GitOps i dziennik decyzji

To badanie prowadzono metodą, którą opisuje. Każdy artefakt miał jedno miejsce w Git. Zgłoszenia na intencję. Gałąź na
zgłoszenie na pracę. Repozytorium danych z commitem przed kodem, który na nie wskazuje. Skrypty, które ponownie liczą
każdą liczbę. Zapisy decyzji jako komentarze przy danym zgłoszeniu. Model pisał, budował i sprawdzał. Autor decydował.
Każdą decyzję zapisywano z powodem, zanim praca ruszyła dalej.

| Warstwa | Miejsce | Sprawdzenie |
|---|---|---|
| Intencja | Jedno zgłoszenie główne z 12 zgłoszeniami podrzędnymi i ich zależnościami | Datowane, powiązane, zamyka je autor |
| Praca | Gałąź na zgłoszenie, scalana przez pull requesty | Prowadzi do swojego zgłoszenia |
| Dane | Repozytorium danych przypięte commitem | Kontrakt danych sprawdzany przy każdej zmianie |
| Metoda | Skrypty badania do ponownego uruchomienia i przetestowane moduły silnika | Stałe ziarna, ponowna ocena bez wywołania modelu |
| Decyzje | 77 zapisów: 51 decyzji i 26 przeglądów | Indeks odbudowany ze zgłoszeń |
| Osąd | Zapis intuicji | Pierwsze osądy zablokowane, oceniane w dniu sprawdzenia |

**Rysunek F2. Warstwy GitOps.** Każda warstwa programu ma jedno miejsce w Git i sprawdzenie, które może się nie udać. Siódma warstwa, wydanie, zamyka program. Etykieta: warstwy ustalone w D-029.

```mermaid
flowchart LR
  G[(Git — jedno miejsce<br/>na każdy artefakt)]
  G --> I[Intencja<br/>zgłoszenia] --> I2[Datowane, powiązane,<br/>zamyka je autor]
  G --> W[Praca<br/>gałąź na zgłoszenie] --> W2[Prowadzi do<br/>swojego zgłoszenia]
  G --> D[Dane<br/>repozytorium przypięte commitem] --> D2[Kontrakt danych<br/>przy każdej zmianie]
  G --> M[Metoda<br/>skrypty do ponownego uruchomienia] --> M2[Stałe ziarna, ocena<br/>bez wywołania modelu]
  G --> R[Decyzje<br/>zapisy D-nnn i R-nnn] --> R2[Indeks odbudowany<br/>ze zgłoszeń]
  G --> J[Osąd<br/>zapis intuicji] --> J2[Pierwsze osądy zablokowane,<br/>oceniane w dniu sprawdzenia]
  G --> L[Wydanie<br/>scalenie, wydanie rejestru, strona] --> L2[Tag raz, niezmienny —<br/>poprawka to nowe wydanie]
```

**Pętla.** Idzie od pomysłu przez zapis, propozycję, atak i decyzję do aktualizacji. Gdy decyzja coś przewiduje, pętla
dodaje datę sprawdzenia i ocenę. Pętli nie było od początku. Kształtowała się przez pierwsze piętnaście zapisów, gdy
ustalano konwencję dziennika, wzorzec przeglądu i rejestr dowodów. Pierwsze siedem zapisów spisano razem, już po
decyzjach, które zapisują. Od trzynastego zapisu każdy rodzaj zapisu trzymał się konwencji, choć tylko część przeszła
własny przegląd. 26 przeglądów obejmuje plan, oś czasu, metody (dwa), model, zapis GitOps, rysunki, przepływy,
prototypy, macierz GitHub, rozdział o danych, rozdział zamykający, prace wydawnicze, całą publikację, jej stronę,
wydanie 2, wydanie polskie, rysunki Mermaid, wydanie 3, wykresy danych, zamykające pull requesty, moduł grafu zespołu, wydanie 5 (dwa), cały program i wydanie 6. Rodzaje zapisów:
- zakres: cięcie badań, by zdążyć z wydaniem, i podział sesji pisania,
- metoda: reguły osi czasu, test limitów i model,
- dowody: które eksporty zachować, a które wyprowadzić,
- granice: oceny tylko ze źródeł, nigdy z profilu osoby,
- same przeglądy.

Z 77 zapisów 53 opublikowano jednego dnia roboczego, 19 grudnia 2026, między 06:25 a 17:32 UTC. Pozostałe dziewięć doszło 20 grudnia — z wydaniami 2–4, wydaniem polskim i rysunkami Mermaid. Kolejne piętnaście doszło 24 grudnia — z przeglądami zamykającymi, modułem grafu zespołu oraz wydaniami 5 i 6 (indeks odbudowany przy wydaniu).

**Co odkryło o sobie:**
- **Formaty.** Formaty zapisów są mieszane. 21 zapisów to wiersze tabel, 51 ma własny nagłówek, a 5 siedzi w
innym zapisie (R-005, D-040, D-047 i D-051). Indeks odbudowany ze zgłoszeń odzyskuje wszystkie. Nowe zapisy mają już jeden format — wyjątkami są R-018, zapisany w D-040, R-023 i R-024, zapisane w D-047, oraz R-026, zapisany w D-051.
- **Tempo.** Program założono w 72 operacjach na GitHubie (zmierzony przypadek w corpus/work-ledger.json).
- **Słaby punkt.** Wszystkie zgłoszenia należą do jednego konta i żaden zapis nie pokazuje jeszcze, by autor odrzucił
  propozycję modelu. Zapis pokazuje podjęte decyzje, nie zmienione.

**Rysunek F1. Pętla decyzji.** Przepływ od zgłoszenia przez pierwszy osąd, propozycję modelu i decyzję właściciela do zapisu w dzienniku i daty sprawdzenia, która ocenia osąd. Etykieta: pętla zaprojektowana i stosowana od D-013 (kształtowana od D-008 do D-015) — dotąd 9 relacji, 2 prospektywne (F11).

```mermaid
flowchart LR
  T[Zgłoszenie] --> J[Pierwszy osąd<br/>zapisany przed odpowiedzią modelu]
  J --> P[Propozycja modelu<br/>MAGI i ACHIRAL, jeden model]
  P --> D{Właściciel decyduje}
  D --> L[Dziennik decyzji<br/>własny nagłówek, zamknięte pola]
  L --> W[Praca w Git<br/>gałąź, commit, PR]
  L --> K[Data sprawdzenia]
  K --> S[Ocena — trafienie albo chybienie]
  S --> J
```

**Rysunek F5. Decyzje i przeglądy według rodzaju.** Wykres słupkowy 77 zapisów według rodzaju: przegląd 26, metoda 16, zapis 15, dane wejściowe 10, zakres 7, granica 3. Etykieta: liczby zapisów — rodzaj nadał autor.

![Wykres słupkowy zapisanych decyzji i przeglądów według rodzaju](../figures/F5-pl.png)

## 9. Przepływy jako kod: diagramy, które żyją w repozytorium

Połowę kariery przepracowałem jako projektant, więc ten rozdział nie twierdzi, że design się skończył. Teza jest węższa.
Mapy procesów, ścieżki użytkownika i relacje w projekcie można zapisać tekstem. Mogą leżeć w Git obok pracy, którą
opisują. Model może je rysować, przeglądać i sprawdzać. Format to Mermaid — kilka linijek tekstu, które renderer zamienia
w schemat blokowy, diagram sekwencji albo diagram stanów.

**Gdzie działa.** GitHub renderuje Mermaid w Markdown od 14 lutego 2022. Dokumentacja wymienia zgłoszenia, dyskusje,
pull requesty, wiki i pliki Markdown. Diagram w zgłoszeniu albo w pull requeście czyta się i komentuje tam, gdzie zapada
decyzja. Bez kroku eksportu.

**Ile z tego używa badanie.** Case studies na pequ.dev mają 26 diagramów Mermaid, a publikacje 2. Dokumenty planu i
badań mają jeszcze 6 w 3 plikach, a siedem rysunków w tym badaniu (F1, F2, F3, F4, F13, F17 i F18) powstaje ze źródła Mermaid. Pierwszy diagram trafił do
repozytorium 13 listopada 2026. Od tego czasu 26 commitów zmieniło linię, która go zawiera. Przy każdym uruchomieniu
testów, także w CI, strona parsuje każdy diagram w każdym języku parserem samego Mermaid. Zepsuta krawędź wywraca test,
zanim zobaczy ją czytelnik. Sprawdzenie parsera dowodzi składni, a nie tego, że diagram jest prawdziwy.

**Przykład.** F1 rysuje pętlę decyzji, od pierwszego osądu przez datę sprawdzenia i ocenę z powrotem do następnego
osądu. W przeglądzie rysunków (R-007) jeden recenzent przeczytał krawędzie jako tekst i zestawił je z F11, który
wtedy podawał jeden wynik prospektywny. Ustalenie brzmiało tak. Krawędzie sprawdzenia i oceny mogły zadziałać najwyżej
raz, a rysunek pokazywał rutynowy cykl. Recenzent nie widział dziennika decyzji i ustalenie zostało w przeglądzie
otwarte. W odpowiedzi autor zmienił etykietę F1, by mówiła, co działało, a co było tylko zaprojektowane. Diagram jest
tekstem, więc recenzent mógł go zestawić z zapisem krawędź po krawędzi, jak każde inne twierdzenie.

**Co jeszcze nie działa.** W danych strony diagram to jeden ciąg JSON. Git pokazuje wtedy każdą zmianę jako jedną
zmienioną linię, a recenzent porównuje obie wersje na oko. W Markdown każda krawędź to osobna linia i diff jest
dokładny. Dlatego diagramy w tym tekście to bloki Markdown.

**Cztery narzędzia w opisie dostawców.** Odczytane 19 grudnia 2026 ze stron cenników i pomocy dostawców
(corpus/flows-tools.json). Ceny i funkcje się zmieniają. Pusta komórka oznacza, że strona tego nie podała.

| | Miro | FigJam | Lucidchart | draw.io | Mermaid (GitHub) |
|---|---|---|---|---|---|
| Za darmo | 3 edytowalne tablice | Bez limitu szkiców | 3 edytowalne dokumenty, po 75 kształtów | Za darmo, bez rejestracji | Tu bez ceny |
| Najtańszy płatny | Starter, 8 USD za członka miesięcznie, rocznie | Miejsce Collab, 3 USD miesięcznie (rozliczenie niepodane) | Individual, 9 USD miesięcznie, rocznie | Brak | Tu bez ceny |
| Historia wersji | Od planu Starter | Co 30 minut, 30 dni za darmo | Od planu Team | Tam, gdzie przechowywany jest plik | Każdy commit, diff linii w Markdown |
| Warsztaty | Minutnik, głosowanie, tryb prywatny | Wspólny minutnik, głosowanie, czat przy kursorze | | | Brak w opisie |
| Mermaid | Wśród kształtów diagramów (Business), na tablicy przez MCP (Starter) | | Diagram jako kod (Mermaid 11.14, tylko po angielsku) | Wstawianie jako kształty albo SVG, źródło zachowane | Natywnie |
| Generowanie AI | Diagramy z promptu | Tablice i diagramy z promptu | | | Przez model, bez ceny |

Cen planów GitHuba i kosztu modelu nie odczytano, więc ostatnia kolumna jest bez ceny, a nie darmowa. Pusta komórka
oznacza, że przeczytana strona tego nie podała, a nie że narzędziu brakuje funkcji.

**Dwa kolejne narzędzia.** Whimsical i Visio przeczytano 24 grudnia 2026 (corpus/flows-tools-extended.json).

| | Whimsical | Visio |
|---|---|---|
| Za darmo | Tak, z historią z 7 dni | |
| Najtańszy płatny | Pro, 10 USD za edytora miesięcznie, rozliczenie roczne | Plan 1, 5 USD za użytkownika miesięcznie, według cennika |
| Historia wersji | 90 dni w Pro, bez limitu w Business | |
| Mermaid | Obsługiwany na tablicach | |
| Eksport | | Word, PowerPoint i SVG |

**Co pokazują tabele.** Cztery z sześciu narzędzi przyjmują już Mermaid. Przepływy jako kod nie tyle konkurują z
tablicami, ile je zasilają. Ten sam tekst może leżeć w repozytorium, renderować się w pull requeście i otwierać na
tablicy.

**Rysunek F17. Jeden proces, dwa miejsca przechowywania.** Ta sama zmiana przepływu, wykonana na tablicy i jako tekst w repozytorium. Etykieta: odczyt autora z opisanych kroków, nie mierzone porównanie.

```mermaid
%%{init: {"flowchart": {"rankSpacing": 24, "nodeSpacing": 110, "padding": 8}}}%%
flowchart TB
  idea[Przepływ wymaga zmiany] --> where{{Gdzie jest zapisany?}}
  where -->|Na tablicy| canvas[Edycja kształtów]
  canvas --> version[Narzędzie zapisuje wersję]
  version --> export[Eksport albo link w zgłoszeniu]
  export --> eye[Porównanie okiem]
  where -->|W repozytorium| text[Edycja tekstu Mermaid]
  text --> commit[Git zapisuje commit]
  commit --> check[Parser sprawdza składnię]
  check --> diff[Przegląd diffu linii]
  eye --> decide{{Decyduje człowiek}}
  diff --> decide
  decide -->|Zatwierdzone| record[Decyzja zapisana w zgłoszeniu]
  decide -->|Do poprawy| idea
```

| Krok | Na tablicy | Jako tekst w repozytorium |
|---|---|---|
| Zmiana | Przeciąganie i łączenie kształtów | Edycja linii albo prośba do modelu |
| Historia | W narzędziu, tak długo, jak pozwala plan | Każdy commit |
| Sprawdzenie przed przeglądem | Przeczytane strony żadnego nie podają | Parser — tylko składnia, nie to, czy przepływ jest prawdziwy |
| Przegląd | Komentarze na tablicy | Diff linii i komentarze w pull requeście |
| Lepsze do | Warsztatów i wczesnych szkiców | Przepływów, o których zespół już zdecydował |

**Jak narzędzia do tego doszły.** Najpierw było rysowanie, potem współdzielenie, na końcu tekst.

| Rok | Zdarzenie | Źródło |
|---|---|---|
| 1992 | Wychodzi Visio 1.0 | Wikipedia |
| 2005 | Twórcy draw.io zaczynają budować oprogramowanie do diagramów | Twórca |
| 2008 | Pierwsze wydanie Lucidchart | Wikipedia |
| 2011 | Startuje Miro, jako RealtimeBoard | Twórca |
| 2014 | Pierwsza wersja Mermaid | Repozytorium |
| 2021 | Premiera FigJam | Twórca |
| 2022 | GitHub renderuje Mermaid w Markdownie | Twórca |

**Gdzie wygrywają tablice.**
- **Warsztaty na żywo.** Miro i FigJam mają narzędzia moderacji: minutniki, głosowanie, tryb prywatny i kursory na żywo.
  Dokumentacja diagramów GitHuba opisuje tylko renderowanie.
- **Ludzie, którzy nie piszą kodu** (odczyt autora, nie ze stron dostawców). Tablica nie wymaga składni. Mermaid wymaga
  kilku reguł albo modelu, który je napisze, i człowieka, który sprawdzi wynik.
- **Swobodne myślenie** (odczyt autora). Karteczka może leżeć w dowolnym miejscu tablicy. Diagram Mermaid najpierw
  potrzebuje struktury.

**Reguła robocza.** Szkicuje się i prowadzi warsztaty na tablicy. Gdy przepływ staje się czymś, o czym zespół decyduje,
trafia do repozytorium jako tekst, obok zgłoszenia. Tam pracują na nim przegląd, diffy i sprawdzenia.

*Ograniczenia: strony dostawców przeczytane jednego dnia, bez testowania produktów. Strona pomocy Miro o historii tablicy
odrzuciła zapytanie, więc okres przechowywania nie jest sprawdzony. Żadna przeczytana strona nie mówi, czy wersje można
porównać jako tekst. Dwie daty w historii opierają się na Wikipedii, bo stron twórców nie dało się odczytać. Przegląd jednym modelem (R-008: jeden
model w sześciu rolach, nie niezależny).*

## 10. Prototypy budowane przez model, które rozwijają ludzie

Ten rozdział nie twierdzi, że design albo programowanie się skończyły. Proponuje inny punkt wyjścia dla prototypu.
Zakodowany prototyp, zbudowany z modelem wewnątrz automatycznych bramek dostępności, który potem oceniają, rozwijają i
przejmują projektanci i front-end developerzy. Ludzie zachowują osąd, system i rozwój. Dowody poniżej pokazują pierwszą
połowę na jednym prototypie. Drugiej połowy, czyli przejęcia przez projektanta i developera, jeszcze nie sprawdzono.

**Czym jest prototyp w Figmie.** Figma opisuje swoje prototypy jako interaktywne przepływy ramek i połączeń, we
wszystkich planach. Zaawansowane prototypowanie dodaje zmienne i logikę if/else. Przewodnik po prototypowaniu nic nie
mówi o kodzie produkcyjnym. Figma ma teraz też Figma Make, które z promptu generuje „a functional prototype or web app” i
zostawia go do edycji na tablicy. Make jest w miejscu Full, za 16 USD miesięcznie w planie Professional (okres
rozliczenia niepodany), z 3000 kredytów AI miesięcznie. Wynik można opublikować jako stronę. Użycie w lokalnej bazie kodu
ma oznaczenie „coming soon”, a strona nie wymienia frameworka.

**Czego wymagają przepisy.** WCAG 2.2 to rekomendacja W3C, w obecnym wydaniu z 12 grudnia 2024. Dodała do 2.1 dziewięć
kryteriów sukcesu i usunęła jedno. Komisja Europejska wymienia usługi bankowe i e-commerce wśród usług objętych
Europejskim aktem o dostępności. Czy dany produkt podlega aktowi, to pytanie prawne, na które to badanie nie odpowiada.
Prototyp poniżej traktuje WCAG jako bramkę od pierwszego ekranu.

**Co mogą, a czego nie mogą testy automatyczne.** W badaniu Deque na ponad 2000 własnych audytów testy automatyczne
znalazły 57,38% problemów, licząc według liczby. Licząc według kryteriów, problemy automatyczne mieściły się w 16 z 50
kryteriów WCAG 2.1 AA. Obie liczby to dane dostawcy dla jego własnych reguł. Tak czy inaczej, część pracy wymaga
człowieka.

**Dowody z tej pracy.**
- **Prototyp asystenta TM Mob** (koncepcja dla aplikacji brokera, zbudowana z agentami AI w grudniu 2026 na
  symulowanym brokerze). Każdy ekran i każde okno dialogowe przechodzi axe, łącznie z kontrastem kolorów, przy 1440 i 375
  pikselach szerokości, po angielsku i po polsku, w obu motywach, bez zgłoszonych naruszeń. Ile wyników kontrastu axe nie
  rozstrzygnął, nie zapisano. Test w przeglądarce przechodzi samą klawiaturą konfigurację, zamiar transakcji,
  nadpisanie, stratę i cofnięcie zgody. Dwuminutowy licznik decyzji można wstrzymać albo wydłużyć, bo limit czasu,
  którego ludzie nie mogą zmienić, nie spełnia WCAG 2.2.1. Deklaracja dostępności mówi, czego sprawdzenia nie potrafią.
  Prototypu nie testowano z traderami używającymi czytnika ekranu, brajla ani z osłabionym wzrokiem.
- **Jak powstał.** Z modelem do kodowania, w ramach pliku z regułami pracy, którego bramki „hold for people and agents
  alike”. Repozytorium jest prywatne, a jego jedyny commit wymienia model jako współautora. Historia to jeden commit,
  więc nie zapisuje, ile kodu model napisał za pierwszym razem, a ile zmienił autor.
- **Host, w którym działa.** Prototyp to remote Module Federation, który pequ.dev ładuje w czasie działania. Gdy zawiedzie,
  na jego miejscu jest obraz ekranów. Badanie federacji stojące za tym wzorcem przeprowadziło 440 przebiegów z
  wstrzykiwaniem błędów na czterech wzorcach hosta.
- **Własny audyt strony** (listopad 2026). axe-core przeszedł 37 ścieżek przy dwóch szerokościach, 74 załadowania stron
  po angielsku i po polsku. Znalazł dwie poważne reguły na stronie głównej i problemy z landmarkami w 72 z 74
  załadowań. Wszystko poprawiono do zera naruszeń. Przeoczył też trzy linki społecznościowe bez nazwy, bo podczas
  skanu menu było zamknięte. Znalazła je osobna próba z otwartym menu. Oznaczył też 3615 wyników kontrastu jako
  nierozstrzygnięte. Przejrzano je ręcznie, co dało jedno ustalenie o kontraście.

Audyt to uczciwy środek tego rozdziału. Prototyp zbudowany przez model, który przechodzi axe, przeszedł tę część, którą
widzi maszyna. Reszta to wciąż praca człowieka. Otworzyć menu. Odczytać kontrast na zdjęciu. A przede wszystkim
przetestować z ludźmi, dla których jest produkt.

**Proponowany przepływ przekazania, jeszcze nie sprawdzony z projektantem ani developerem.** Na prototypie TM Mob
działały tylko pierwsze kroki: reguły zadania, budowa przez model i automatyczne bramki, z testem klawiatury.

```mermaid
flowchart LR
  B[Zadanie z regułami<br/>WCAG 2.2 AA, limity produktu] --> M[Model buduje<br/>zakodowany prototyp]
  M --> A[Automatyczne bramki<br/>axe, ścieżki klawiatury, obie szerokości]
  A -->|nie przechodzi| M
  A --> D[Przegląd projektanta<br/>przepływy, warsztat wizualny, ton]
  D -->|zmiany| M
  D --> F[Developer rozwija<br/>testy idą razem z kodem]
  F --> U[Testy z ludźmi<br/>także z technologią asystującą]
```

Reguły każdego przekazania:
- Zadanie podaje reguły, zanim powstanie jakikolwiek ekran.
- Bramki działają przy każdej zmianie, nie raz.
- Projektant może odesłać prototyp tyle razy, ile trzeba.
- Developer dostaje testy razem z kodem.
- Żaden prototyp nie jest nazywany dostępnym, dopóki nie wypróbują go ludzie używający technologii asystującej.

**Cztery narzędzia projektowe obok.** Pytanie brzmi, z czym może pracować developer albo test dostępności. Framer, Axure
RP i ProtoPie przeczytano 24 grudnia 2026, razem ze stroną Figmy o dostępności (corpus/prototypes-extended.json).

| | Co powstaje | Dostępność według dokumentacji |
|---|---|---|
| Framer | Strona internetowa z komponentami React w kodzie | Znaczniki semantyczne ze stylów tekstu i panel dostępności, kontrast sprawdza się poza narzędziem |
| Axure RP | HTML | Kolejność tabulacji według panelu Outline, stronę czytają zewnętrzne testery (blog dostawcy, 2017) |
| ProtoPie | Interaktywny prototyp, nagrania przekazania w płatnych planach | Nie znaleziono strony |
| Figma | Interaktywny prototyp | Prototyp da się odczytać czytnikiem ekranu, tylko na komputerze |

Framer i Axure RP dają HTML, który odczyta tester. Strona Axure pochodzi z 2017 roku i nie sprawdzono jej dla obecnej
wersji. W odczycie autora to nadal mniej niż prototyp zbudowany z komponentów samego produktu, bo
taki musi przejść te same testy co produkt. Dostępności wyników Figma Make nie czytano.

**Gdzie wygrywa Figma.**
- **Eksploracja.** Wiele kierunków obok siebie na jednej tablicy, tanio wyrzucanych (odczyt autora).
- **Warsztat wizualny.** Krój, odstępy i kolor ocenia się okiem i poprawia od razu, zanim cokolwiek zostanie zakodowane
  (odczyt autora).
- **Przekazanie, które już ma.** Dev Mode daje developerom wygenerowany kod i zasoby w płatnych planach, a adnotacje
  niosą kontekst projektanta.
- **Ona też idzie w stronę kodu.** Figma Make tworzy prototypy oparte na kodzie. Dla zespołu pytanie brzmi mniej
  „Figma czy kod”, a bardziej, gdzie leży źródło prawdy, gdy przepływ jest już rozstrzygnięty.

*Ograniczenia: strony dostawców przeczytane 19 i 24 grudnia 2026, bez testowania żadnego z produktów. Tekst Axure o
dostępności jest z 2017 i nie sprawdzono go dla wersji 11. Syntetyczną makietę zostawiono na później.
Kosztu modelu nie wyceniono. Dowody prototypu pochodzą z koncepcyjnej pracy jednej osoby, nie z używanego produktu.
Przegląd jednym modelem (R-009: jeden model w sześciu rolach, nie niezależny).*

## 11. Dane i gdzie je znaleźć

Każdy plik, na którym opiera się to badanie, jest w jednym manifeście w wydaniu EDZIO Ledger 0.6.8
(kontrakt 1.6.0), razem z każdym plikiem sześciu badań opublikowanych wcześniej i prototypu z rozdziału 10. To
286 plików, wygenerowanych 2026-12-24 z commitu 7705376 prywatnego repozytorium danych.
Każdy plik należy do jednego z trzech poziomów (D-030, przyjęte w D-032). Każdy wpis ma swój sha256, rozmiar, liczbę
wierszy, gdy plik jest tabelą, i datę eksportu (2026-12-24 dla każdego wpisu tutaj). Czytelnik, który policzy
skrót pliku i dostanie sha256 z manifestu, ma plik cytowany w rozdziale. Zmieniony plik dałby inny skrót.

- **Twierdzenia.** Twierdzenia, które opublikowane raporty już podają, w tabeli twierdzeń rejestru na stronie
  publikacji. Przeglądy za nimi to przeglądy jednym modelem albo przez autora (rozdział 12), nigdy recenzje naukowe.
  Wydanie 0.6.8 ma 156 twierdzeń dla 7 badań. To każde badanie z publicznym wydaniem.
- **Dane otwarte.** 72 plików tego badania na licencji CC BY 4.0 (kod zostaje na MIT). 49 jest
  identycznych z plikiem prywatnym. Pozostałe 23 to wydania publiczne — ze zmienionym słownictwem albo
  polami z listy dozwolonych, z liczbami bez zmian. `source_sha256` to skrót pliku prywatnego. Czytelnik zobaczy, czy oba
  się zgadzają, ale nie sprawdzi zmienionego pliku wobec źródła, które zostaje prywatne.
- **Wymienione, trzymane prywatnie.** 214 plików, wymienionych ze skrótem, rozmiarem, liczbą wierszy, datą i
  powodem, dla którego są prywatne. Nigdy z treścią ani ścieżką.

**Rysunek F18. Mapa danych.** Każdy plik wydania według poziomu: twierdzenia, dane otwarte, pliki prywatne. Etykieta: liczby z manifestu EDZIO Ledger 0.6.8 (D-030, D-032).

```mermaid
flowchart LR
  S[Prywatne repozytorium danych<br/>commit 7705376] --> L[EDZIO Ledger 0.6.8<br/>niezmienne wydanie]
  L --> C[Twierdzenia — 156<br/>dla 7 badań]
  L --> M[Manifest — 286 plików<br/>każdy z sha256]
  M --> O[Dane otwarte — 72 plików, CC BY 4.0<br/>49 identycznych, 23 wydań publicznych]
  M --> H[Prywatne — 214 plików<br/>skrót, rozmiar, wiersze, data, powód]
  O --> R[Czytelnik liczy skrót<br/>i porównuje z manifestem]
```

Manifest jest pod adresem https://pequdev.github.io/edzio-ledger/v0.6.8/evidence/manifest.json, sha256
`2e036729f171436e8ef4b8924c238eff3b0f9de83b673a9630d82f0f8d326439`.
Otwarty plik jest pod https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/ z dopisaną ścieżką `path` z manifestu. Każde wydanie jest niezmienne w swojej wersji
(RFC-001 rejestru). Poprawka to nowe wydanie. Prywatne pliki wcześniejszych badań są policzone poniżej, nie wymienione
po kolei. Manifest wymienia każdy ze skrótem. Strona publikacji będzie linkować widok rejestru dla tego badania.

**Tabela 11.1. Pliki według badania i poziomu, EDZIO Ledger v0.6.8.**

| Badanie | Twierdzenia | Otwarte | Prywatne | Dlaczego prywatne (pliki) |
|---|---|---|---|---|
| To badanie | 13 | 72 | 19 | plik roboczy w prywatnym repozytorium (8), surowe logi strony (3), własne relacje właściciela (2), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (2), szkic — zastępuje go opublikowane wydanie (2), własne relacje właściciela — F12 publikuje pochodną tabelę przypadków (D-035) (1), w całości odwołuje się do prywatnych zgłoszeń i prywatnej soczewki (1) |
| Co firma widzi, zanim zobaczy portal | 25 | 0 | 62 | plik roboczy w prywatnym repozytorium (41), treści osób trzecich (prawo autorskie) (20), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (1) |
| Connected health z zewnątrz | 25 | 0 | 34 | plik roboczy w prywatnym repozytorium (28), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (6) |
| Design systemy w dużej skali | 1 | 0 | 25 | plik roboczy w prywatnym repozytorium (19), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (6) |
| Co widzi trader, zanim ruszą pieniądze | 17 | 0 | 21 | plik roboczy w prywatnym repozytorium (18), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (3) |
| Prototyp zbudowany przez model (rozdział 10) | to nie badanie | 0 | 20 | plik roboczy w prywatnym repozytorium (20) |
| Gdzie kupujący się wahają | 27 | 0 | 18 | plik roboczy w prywatnym repozytorium (14), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (4) |
| Gdy remote zawiedzie | 48 | 0 | 15 | plik roboczy w prywatnym repozytorium (13), plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev (2) |

**Tabela 11.2. Dane otwarte tego badania.** Skróty są przycięte do 12 znaków, manifest ma je w całości. „Cytowany w”
wymienia rozdziały, których tekst wskazuje plik, jego rysunek albo zapis przeglądu. „Wydanie” mówi, czy plik otwarty jest
identyczny z prywatnym, czy jest zmienioną kopią.

| Plik | Rodzaj | Wiersze | Rozmiar | Cytowany w | sha256 | Wydanie |
|---|---|---|---|---|---|---|
| [literature.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/literature.json) | korpus | 44 | 38 KiB | 3, 12 | `f16db02ef58b` | zmieniony |
| [corpus/timeline.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/timeline.json) | korpus | 24 | 15 KiB | 2 | `bafb3d3ff477` | zmieniony |
| [corpus/methods.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/methods.json) | korpus | 9 | 31 KiB | 4 | `9808f0748180` | zmieniony |
| [corpus/lens.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/lens.json) | korpus | 10 | 4 KiB | 3 | `b704c75958b8` | zmieniony |
| [corpus/lens-examples.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/lens-examples.json) | korpus |  | 10 KiB | 3 | `df84ba72b62c` | zmieniony |
| [corpus/github-matrix-prereg.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-prereg.json) | korpus |  | 3 KiB | 5 | `08e2cf5361f9` | zmieniony |
| [corpus/premises.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/premises.json) | korpus |  | 5 KiB | 7 | `e6243e4544a0` | zmieniony |
| [corpus/work-ledger.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/work-ledger.json) | korpus | 657 | 213 KiB | 5, 8 | `85b51037b57f` | identyczny |
| [corpus/model-run.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/model-run.json) | korpus |  | 8 KiB | 6, 12 | `b0e0d6002535` | identyczny |
| [corpus/team-graph.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/team-graph.json) | korpus |  | 3 KiB | 6 | `df9fe3e55fa5` | zmieniony |
| [corpus/crawl-summary.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/crawl-summary.json) | korpus |  | 2 KiB | 7 | `ed6569b88a8e` | zmieniony |
| [corpus/decisions.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/decisions.json) | korpus | 77 | 39 KiB | 12 | `109eafe31d12` | zmieniony |
| [corpus/timeline-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/timeline-review.json) | korpus | 6 | 32 KiB | 2, 12 | `97b341b59f3e` | identyczny |
| [corpus/model-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/model-review.json) | korpus | 6 | 48 KiB | 3, 6, 8, 12 | `ad795f6c172b` | zmieniony |
| [corpus/gitops-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/gitops-review.json) | korpus | 6 | 40 KiB | 6, 7, 12 | `cc240b09a150` | zmieniony |
| [corpus/figures-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/figures-review.json) | korpus | 6 | 37 KiB | 9, 12 | `21181948d5c4` | identyczny |
| [corpus/flows-tools.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/flows-tools.json) | korpus |  | 7 KiB | 9, 12 | `d1edceb965e7` | zmieniony |
| [corpus/flows-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/flows-review.json) | korpus | 6 | 46 KiB | 9, 12 | `e53993b13078` | identyczny |
| [corpus/prototypes-sources.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/prototypes-sources.json) | korpus |  | 7 KiB | 12 | `e9955cda27d5` | zmieniony |
| [corpus/prototypes-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/prototypes-review.json) | korpus | 6 | 37 KiB | 10, 12 | `4482e88f27ac` | zmieniony |
| [corpus/github-matrix-sources.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-sources.json) | korpus |  | 20 KiB | 5, 12 | `70f29c1bd723` | identyczny |
| [corpus/github-matrix.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix.json) | korpus |  | 23 KiB | 5, 12 | `ca21362d2da6` | identyczny |
| [corpus/matrix-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/matrix-review.json) | korpus | 6 | 50 KiB | 5, 12 | `ecf7c1902e20` | identyczny |
| [corpus/closing-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/closing-review.json) | korpus | 6 | 44 KiB | 12 | `1cc1ec06d497` | zmieniony |
| [corpus/data-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/data-review.json) | korpus | 6 | 50 KiB | tylko rozdział 11 | `05b9a144cc1f` | zmieniony |
| [corpus/release-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/release-review.json) | korpus | 6 | 41 KiB | tylko rozdział 11 | `d43739966bf4` | identyczny |
| [corpus/final-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/final-review.json) | korpus | 6 | 42 KiB | tylko rozdział 11 | `3dda1c1cf978` | identyczny |
| [corpus/page-review.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/page-review.json) | korpus | 6 | 38 KiB | tylko rozdział 11 | `33ae862bec62` | identyczny |
| [corpus/edition2-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition2-check.json) | korpus |  | 2 KiB | tylko rozdział 11 | `c51f8a0f5f35` | zmieniony |
| [corpus/polish-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/polish-check.json) | korpus |  | 3 KiB | tylko rozdział 11 | `b46456572ccb` | zmieniony |
| [corpus/mermaid-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/mermaid-check.json) | korpus |  | 4 KiB | tylko rozdział 11 | `235b949a732f` | zmieniony |
| [corpus/edition3-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition3-check.json) | korpus |  | 3 KiB | tylko rozdział 11 | `eeb3972d1449` | zmieniony |
| [corpus/charts-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/charts-check.json) | korpus |  | 4 KiB | tylko rozdział 11 | `d99b7012bb17` | zmieniony |
| [corpus/methods-single.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/methods-single.json) | korpus | 30 | 50 KiB | 4 | `c3f1110ebc5e` | identyczny |
| [corpus/literature-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/literature-extended.json) | korpus | 8 | 6 KiB | 4, 12 | `cdda53faef57` | identyczny |
| [corpus/github-matrix-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-extended.json) | korpus |  | 29 KiB | 5 | `357a7bca8d47` | identyczny |
| [corpus/github-matrix-extended-sources.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/github-matrix-extended-sources.json) | korpus |  | 8 KiB | tylko rozdział 11 | `ae64068ab41c` | identyczny |
| [corpus/flows-tools-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/flows-tools-extended.json) | korpus |  | 5 KiB | 9 | `9576cbab0afa` | identyczny |
| [corpus/prototypes-extended.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/prototypes-extended.json) | korpus |  | 4 KiB | 10 | `caf2dec634d8` | identyczny |
| [corpus/team-graph-nodes.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/team-graph-nodes.json) | korpus |  | 9 KiB | 6 | `89c7dc086080` | zmieniony |
| [corpus/second-read.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/second-read.json) | korpus |  | 22 KiB | 5, 12 | `19620659538f` | identyczny |
| [corpus/edition5-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition5-check.json) | korpus |  | 5 KiB | tylko rozdział 11 | `2405ef79a599` | identyczny |
| [corpus/edition6-check.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/edition6-check.json) | korpus |  | 2 KiB | tylko rozdział 11 | `5b43aa529955` | identyczny |
| [corpus/cheat-sheet.md](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/corpus/cheat-sheet.md) | korpus |  | 3 KiB | tylko rozdział 11 | `6e119cb5abc2` | identyczny |
| [figures/figures.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/figures.json) | rysunek | 13 | 21 KiB | tylko rozdział 11 | `9cc170f9e4fa` | identyczny |
| [figures/figures-pl.json](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/figures-pl.json) | rysunek | 13 | 22 KiB | tylko rozdział 11 | `37755254fa8f` | identyczny |
| [figures/F10-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F10-pl.png) | rysunek |  | 129 KiB | 5 | `41177f580dd4` | identyczny |
| [figures/F10.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F10.png) | rysunek |  | 123 KiB | 5 | `8a467006270b` | identyczny |
| [figures/F11-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F11-pl.png) | rysunek |  | 134 KiB | 6 | `46a54a4e47d8` | identyczny |
| [figures/F11.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F11.png) | rysunek |  | 111 KiB | 6, 12 | `8643bfac8327` | identyczny |
| [figures/F12-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F12-pl.png) | rysunek |  | 65 KiB | 6 | `ce2a21598dfc` | identyczny |
| [figures/F12.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F12.png) | rysunek |  | 60 KiB | 6, 12 | `23ed03850c02` | identyczny |
| [figures/F14-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F14-pl.png) | rysunek |  | 76 KiB | 6 | `d79091ece560` | identyczny |
| [figures/F14.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F14.png) | rysunek |  | 66 KiB | 6 | `f7bed36fe086` | identyczny |
| [figures/F15-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F15-pl.png) | rysunek |  | 163 KiB | 7 | `fc1f59ef1199` | identyczny |
| [figures/F15.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F15.png) | rysunek |  | 158 KiB | 7, 12 | `f4879204e463` | identyczny |
| [figures/F16-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F16-pl.png) | rysunek |  | 143 KiB | 5 | `1f471a27aae5` | identyczny |
| [figures/F16.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F16.png) | rysunek |  | 133 KiB | 5, 12 | `a2c64ce39a35` | identyczny |
| [figures/F5-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F5-pl.png) | rysunek |  | 50 KiB | 8 | `5c2662b32b1b` | identyczny |
| [figures/F5.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F5.png) | rysunek |  | 42 KiB | 8, 12 | `98b3b3111394` | identyczny |
| [figures/F6-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F6-pl.png) | rysunek |  | 113 KiB | 2 | `5a028571d7b5` | identyczny |
| [figures/F6.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F6.png) | rysunek |  | 111 KiB | 2, 12 | `f674b7cc1ad5` | identyczny |
| [figures/F7-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F7-pl.png) | rysunek |  | 148 KiB | 4 | `6f44b1142d5a` | identyczny |
| [figures/F7.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F7.png) | rysunek |  | 130 KiB | 4 | `72478d4a8dfa` | identyczny |
| [figures/F8-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F8-pl.png) | rysunek |  | 153 KiB | 3 | `039b962290aa` | identyczny |
| [figures/F8.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F8.png) | rysunek |  | 141 KiB | 3 | `8b445f468c3b` | identyczny |
| [figures/F9-pl.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F9-pl.png) | rysunek |  | 64 KiB | 5 | `c8846d45192f` | identyczny |
| [figures/F9.png](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F9.png) | rysunek |  | 56 KiB | 5 | `52fcfc779f9f` | identyczny |
| [figures/F1-pl.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F1-pl.svg) | rysunek |  | 22 KiB | tylko rozdział 11 | `3cfb433f499b` | identyczny |
| [figures/F1.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F1.svg) | rysunek |  | 22 KiB | 8, 9 | `a32678e050b4` | identyczny |
| [figures/F3-pl.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F3-pl.svg) | rysunek |  | 34 KiB | tylko rozdział 11 | `ba6cfa991159` | identyczny |
| [figures/F3.svg](https://raw.githubusercontent.com/pequdev/edzio-ledger/v0.6.8/evidence/piernikowski-method/figures/F3.svg) | rysunek |  | 34 KiB | 1 | `e83274396221` | identyczny |

**Tabela 11.3. Pliki tego badania trzymane prywatnie.** 19 plików. Powód podaje sam manifest.

| Id w manifeście | Rodzaj | Wiersze | Rozmiar | Powód | sha256 |
|---|---|---|---|---|---|
| held/001 | log strony | 72 | 4 KiB | surowe logi strony | `00c6f9783d37` |
| held/002 | log strony | 153 | 7 KiB | surowe logi strony | `03d5475fca2c` |
| held/003 | log strony | 14 | 2 KiB | surowe logi strony | `25ed57850ab1` |
| held/004 | korpus | 6 | 30 KiB | plik roboczy w prywatnym repozytorium | `89f15dddea22` |
| held/005 | korpus |  | 38 KiB | plik roboczy w prywatnym repozytorium | `3071e665c626` |
| held/006 | korpus | 11 | 12 KiB | własne relacje właściciela — F12 publikuje pochodną tabelę przypadków (D-035) | `c97a71e01ad9` |
| held/007 | korpus | 10 | 13 KiB | plik roboczy w prywatnym repozytorium | `a321521130cc` |
| held/008 | korpus | 36 | 16 KiB | własne relacje właściciela | `429a3467036a` |
| held/009 | korpus |  | 67 KiB | własne relacje właściciela | `4ec3185d5c65` |
| held/010 | korpus | 6 | 62 KiB | w całości odwołuje się do prywatnych zgłoszeń i prywatnej soczewki | `cd0150988006` |
| held/011 | korpus | 6 | 32 KiB | plik roboczy w prywatnym repozytorium | `7c73362a657a` |
| held/012 | korpus | 24 | 126 KiB | plik roboczy w prywatnym repozytorium | `879fcfb56888` |
| held/013 | korpus | 6 | 34 KiB | plik roboczy w prywatnym repozytorium | `e70b0bf6bcb7` |
| held/014 | dokument |  | 1683 KiB | plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev | `715e3ccce47e` |
| held/015 | dokument |  | 1555 KiB | plik roboczy w prywatnym repozytorium — publiczne wydania są na pequ.dev | `eb17ad26db60` |
| held/016 | dane robocze | 13 | 4 KiB | plik roboczy w prywatnym repozytorium | `1adecd918c70` |
| held/017 | szkic |  | 103 KiB | szkic — zastępuje go opublikowane wydanie | `8431a04fda5a` |
| held/018 | szkic |  | 97 KiB | szkic — zastępuje go opublikowane wydanie | `002ffc07a4ca` |
| held/019 | dane robocze | 22 | 15 KiB | plik roboczy w prywatnym repozytorium | `e0327d977faa` |

Powody pochodzą z samego manifestu. „Plik roboczy w prywatnym repozytorium”, powód większości plików prywatnych, oznacza
plik użyty w pracy, którego publicznego wydania nie przygotowano. Część ma za to publiczne wydanie na pequ.dev. Zapis
intuicji to held/006 (`c97a71e01ad9`), trzymany prywatnie
jako własne relacje właściciela (D-032). Jego liczby zbiorcze są w rozdziale 6, a tabela przypadków jest otwarta w
figures/figures.json i narysowana na rysunku F12 (D-035).

## 12. Ograniczenia, źródła i zapis przeglądów

### Czego to badanie nie pokaże

- **Jeden autor, jedno konto.** Każde zgłoszenie, zapis i commit pochodzą z jednego miejsca pracy. Autorstwo propozycji
  zgłoszenia to wskaźnik zastępczy (flaga partii, rozdział 5). Żaden zapis nie pokazuje jeszcze, by autor odrzucił
  propozycję modelu. Zapis pokazuje podjęte decyzje, nie zmienione.
- **Przeglądy, które nie są niezależne.** Jeden model grał wszystkie sześć ról przeglądu, więc zgoda między nimi liczy
  się raz. Przegląd autora (D-024) to decyzja człowieka, nie recenzja naukowa, i liczy się dopiero po opublikowaniu jego
  werdyktu. Autor zatwierdził całą publikację 19 grudnia 2026, po streszczeniu i rozdziałach 1–7 (D-028). To było wydanie 1. 20 grudnia zatwierdził wydanie polskie (D-039). 24 grudnia zakończył przegląd wydania 6, które zawiera też tekst dodany w wydaniu 5. Badania nie
  przeczytał nikt spoza programu.
- **Mało wyników.** Zapis intuicji ocenia jedenaście przypadków, a tylko dwa z nich przewidziano przed wynikiem
  (rozdział 7). I-10 oceniono w dniu przewidywania, a I-09 dzień później, każdy dzień przed datą sprawdzenia (R-006).
  Oba wyniki były rozstrzygnięte w chwili oceny. Waga planistyczna w rozdziale 6 to wynik modelu z szerokim pasmem, nie
  skalibrowana miara.
- **Szacunki, nie pomiary czasu.** Liczby naciśnięć klawiszy w rozdziale 5 to szacunki jednego modelu z pisemnych
  procedur. 317 sekund czasu agenta jest zmierzone. 875 sekund pracy ręcznej nie jest.
- **Nierozstrzygnięte tam, gdzie to najważniejsze.** Macierz GitHub ani nie potwierdza, ani nie obala tezy przy żadnej
  skali. Rejestracja z góry ustaliła kryteria, wagi i regułę obalenia, zanim przeczytałem jakąkolwiek stronę dostawcy.
  Nie ustaliła jednak, jak oceniać luki. Reguły luk powstały po przeczytaniu stron, a przed oceną (D-036), i zmieniły się
  raz po ocenie (D-037).
- **Propozycje jeszcze niesprawdzone.** Przepływu przekazania z rozdziału 10 nie przeprowadzono z projektantem ani
  developerem. Graf zespołu w rozdziale 6 używa syntetycznych węzłów na poziomie ról, a jego wynik przydziału wynika z
  konstrukcji.
- **Mądrość po fakcie.** Każdy tekst case study powstał w 2026, więc oś czasu porównuje epoki po prostych tytułach
  decyzji, a nie po tym, jak opisywano pracę w tamtym czasie.
- **Prawo.** Odczyt EU AI Act w tym badaniu to pogląd autora, nie porada prawna.

### Źródła

Źródła dzielą się na cztery rodzaje. Każdy ma własny plik z adresem URL i datą:
- **Literatura:** 44 ocenione pozycje (corpus/../literature.json). Każda wskazuje zapis, z którym ją sprawdzono —
  Crossref, Open Library albo stronę samego źródła. 26 sprawdzono 19 grudnia 2026, 18 przeszło bez zmian z
  wcześniejszych badań (rozdział 3). Osiem kolejnych, do pojedynczych metod w rozdziale 4, sprawdzono 24 grudnia 2026.
  Bibliografia wymienia je osobno.
- **Strony dostawców:** przeczytane 19 grudnia 2026, cytowane tam, gdzie strona na to pozwalała, z „nie podano” tam,
  gdzie nie (corpus/flows-tools.json, corpus/prototypes-sources.json, corpus/github-matrix-sources.json). Narzędzia
  dodane w wydaniu 5 przeczytano 24 grudnia 2026, a drugi odczyt poprawił dwa z 38 faktów (corpus/second-read.json).
  Część faktów pochodzi ze streszczenia długiej strony przez model. Pliki oznaczają które.
- **Własne zapisy badania:** zgłoszenia, commity, rejestr pracy i indeks decyzji, odbudowywany skryptem
  (corpus/decisions.json).
- **Odpowiedzi autora,** zapisane przy zgłoszeniach jego słowami, z lekką korektą gramatyki (D-012).

Rozdział 11 wymienia każdy zbiór danych według poziomu — otwarty, tylko twierdzenia albo prywatny z powodem.

### Zapis przeglądów

Odbyło się 26 rund przeglądu: piętnaście 19 grudnia 2026, pięć 20 grudnia (R-016–R-020) i sześć 24 grudnia (R-021–R-026). Każda ma własny skrypt i plik
wynikowy (D-034, w wierszu R-006). Poniżej z tym, co każda zmieniła. R-017 sprawdził pierwszy przekład (mechanicznie, D-039), a nowy tekst wydań 5 i 6 sprawdzają R-023 i R-026.

| Przegląd | Co czytał | Co się zmieniło |
|---|---|---|
| R-001 | Plan | Przyjęto wszystkie 11 propozycji (D-014): minimalne wydanie, macierz GitHub zarejestrowana z góry, węzły grafu zespołu na poziomie ról, miary wyniku, pierwsze osądy z datami sprawdzenia, oznaczone bramki |
| R-002 | Macierz metod | Własna metoda badania oceniła się na pierwszym miejscu. Usunięto oceny zapożyczone z badań, które nie testują danej rodziny, a metodzie dano limit „zaprojektowana, nie pokazana” (D-018) |
| R-003 | Poprawiona macierz, runda 2 | Pasma zamiast miejsc, bo jeden punkt mieści się w rozrzucie soczewek. Przegląd na tym się zatrzymał. Kolejna runda mierzyłaby szum tego samego modelu |
| R-004 | Oś czasu | Sześć reguł: trzy przyjęte zgodnie z propozycją, dwie rozszerzone o datowane zapisy, a datę startu ACHERONA podał autor (D-019) |
| R-005 | Model i graf zespołu | Siedem poprawek (D-026): słabsze sformułowania, oba mianowniki, „sprawdzenia implementacji, nie walidacja” i dwa błędy pochodzenia danych w kodzie zapisu intuicji |
| R-006 | GitOps i dziennik decyzji | Czasy komentarzy co do minuty, formaty zapisów policzone po id, pętla datowana od chwili, gdy nabrała kształtu. Pierwszy przebieg użył promptu i pliku wynikowego przeglądu osi czasu (znalazł to R-007). Zgodnie z D-034 przywrócono plik R-004, a R-005 i R-006 powtórzono z własnymi (commit danych 0748a0a) |
| R-007 | Rysunki | Pięć podpisów i etykiet przepisanych tak, by sprawdzenie kodu nie brzmiało jak ustalenie i by żaden rysunek nie wyglądał na ocenę osoby |
| R-008 | Rozdział 9, przepływy jako kod | Przykład, który twierdził więcej niż jego źródło, kolumna bez ceny czytana jako darmowa i dwa punkty o tablicach oznaczone jako odczyt autora |
| R-009 | Rozdział 10, prototypy | Twierdzenie o budowie przez model sprawdzone w repozytorium, przepływ oznaczony jako „jeszcze niesprawdzony”, liczbom dostawców przywrócono zastrzeżenia |
| R-010 | Macierz z rozdziału 5 | Reguły luk stosowane równo, cena i audyt w parze według planu, przebieg po jednym fakcie (D-037). Werdykt pozostał nierozstrzygnięty |
| R-011 | Rozdział 12, ograniczenia, źródła i zapis przeglądów | Sześć poprawek: streszczenie nie twierdzi już, że tylko R-010 zmienił ocenę, powtórzenie R-006 i przesunięta komórka cytują swoje commity danych, a sprawdzenie literatury, rejestracja z góry, przegląd autora i I-10 dostały swoje ograniczenia |
| R-012 | Rozdział 11, dane i gdzie je znaleźć | Siedem poprawek, wszystkie z manifestu: reguła linków do plików otwartych, 16 z 32 plików otwartych oznaczonych jako identyczne ze źródłem, data eksportu nazwana wprost, brakujące w 0.6.2 twierdzenia powiedziane otwarcie, etykieta przeglądu, zapis intuicji nazwany po id w manifeście i źródło reguły wydań |
| R-013 | Prace wydawnicze: polskie rysunki, PDF wobec szkicu, twierdzenia wcześniejszego badania | Sześć problemów: zastrzeżenie o I-10 przeniesione do F12, erratum z przyczyną dla poprawionej liczby, etykiety twierdzeń przycięte do cytatów, bramka wierności słów w PDF, przetłumaczona polska tabela. Jedną propozycję odrzucono, bo wartości twierdzeń już czyta się ze źródła |
| R-014 | Cała publikacja przed wydaniem: szkic, sprawdzenie słów w PDF, indeks decyzji i zapisy przeglądów | Dziewięć problemów: sformułowania o przeglądzie autora w rozdziałach 9 i 10, przesłanka o Riemannie oznaczona jako bez oceny zgodnie z D-014, wyjaśnione liczby intuicji, otwarte zgłoszenia obok czasu realizacji, zakres rejestru, osiem rodzin plus metoda proponowana, zgłoszenia podrzędne F3, indeks decyzji ostatniego wydania, wskaźnik zastępczy za środkowym pasmem. Cytowania na rozdział zostawiono na v2 |
| R-015 | Strona publikacji: jej Markdown i pola wyszukiwania wobec publikacji | Siedem problemów: twierdzenia przesunięte do następnego wydania, przeglądy nazwane propozycjami, zmierzona strona proporcji 2,8, projekt metody oddzielony od ustaleń z zachowaniem zastrzeżeń, wczesna ocena I-10, reguły luk macierzy GitHub. 52 zapisy zostawiono na następne wydanie |
| R-016 | Wydanie 2: wynik I-09 wobec szkicu, strony, rysunków F1, F11 i F12 oraz cytatów twierdzeń (mechanicznie, bez modelu) | 18 z 18 sprawdzeń przechodzi po dwóch poprawkach: zdanie w rozdziale 9 w czasie przeszłym, a cytat z okładki zostawiony sprawdzeniu PDF |
| R-017 | Wydanie polskie wobec angielskiego wydania 2 — liczby w każdym rozdziale, typografia, rysunki (mechanicznie, bez modelu) | 21 z 21 sprawdzeń przechodzi po trzech poprawkach: numery wersji przyjęte w zapisie z kropkami, średniki w listach zamienione na przecinki, tabela w rozdziale 9 skrócona, by zmieściła się na stronie |
| R-018 | Rysunki Mermaid F2, F4, F13 i F18 wobec ich źródeł, w obu wydaniach (mechanicznie, bez modelu) | 30 z 30 sprawdzeń przechodzi po poprawce wzorca podpisu w samym sprawdzeniu. F4 przerysowano z góry na dół po przeczytaniu wyrenderowanej strony |
| R-019 | Wydanie 3 — tabela 6.1 i tekst o przeglądach parametrów wobec corpus/model-run.json, liczby zapisów, F5 i ten rozdział wobec odbudowanego indeksu decyzji (mechanicznie, bez modelu) | 25 z 25 sprawdzeń przechodzi, gdy indeks zawiera ten zapis, a F5 jest z niego odbudowany (13 z 25 w chwili publikacji zapisu) |
| R-020 | Wydanie 4 — wykresy danych F6, F8, F10, F15 i F16 wobec plików korpusu, ich bloki rysunków w obu wydaniach, galeria strony i polski rejestr (mechanicznie, bez modelu) | 24 z 24 sprawdzeń przechodzi, gdy indeks zawiera ten zapis (23 z 24 przy publikacji zapisu), po dwóch poprawkach z pierwszego przebiegu: nieaktualny polski obraz w galerii i surowe identyfikatory publikacji w tabeli F6 |
| R-021 | Zamykające pull requesty programu (jedna runda, ten sam model) | Dziewięć różnych ustaleń. Data ponownego przebiegu modelu i liczba odstępstw są teraz wyliczane, sformułowania D-043 poprawione, a brakujące w nim zmiany zapisane. Dwa ustalenia odrzucono: kontrolę obrazów i ładowanie skryptu |
| R-022 | Graf zespołu jako moduł silnika (jedna runda, ten sam model) | Przyczyna podana w D-044 poprawiona po czterech kolejnych przebiegach, każdy wynik dla węzła zwracany z granicami użycia, wektor konfiguracji tylko dla agenta programowego, a opublikowany przebieg przypięty testem |
| R-023 | Wydanie 5 — nowy tekst obu wydań wobec plików korpusu (mechanicznie, bez modelu) | 32 z 32 sprawdzeń przechodzą |
| R-024 | Wydanie 5 — nowy tekst obu wydań (jedna runda, ten sam model) | Sześć poprawek w tekście i jedno ustalenie odrzucone. Graf zespołu uruchomiono ponownie na 20 ziarnach, bo pierwszy tekst opierał się na jednym |
| R-025 | Cały program — oba wydania językowe, strona, twierdzenia, kod i dzienniki (jedna runda, ten sam model) | 28 ustaleń, z czego 12 potwierdzonych, 10 częściowo, a 6 odrzuconych. Dwa opisy rysunków na stronie miały wcześniejszą liczbę albo wydanie. Wymienione tam błędy poprawia wydanie 6 |
| R-026 | Wydanie 6 — każda poprawka w obu językach i pliki danych wobec wydania 5 (mechanicznie, bez modelu) | 21 z 21 sprawdzeń przechodzi |

**Co przeglądy znalazły łącznie.** Najczęściej powtarzało się jedno ustalenie — tekst twierdził więcej niż jego dowody.
Poprawki osłabiały twierdzenia, dodawały źródła i etykiety. Niektóre rundy zmieniły więcej niż słowa. R-001 zmienił
plan (D-014). R-002 ponownie ocenił macierz metod i przesunął własną metodę badania z pierwszego miejsca do dolnego
pasma (D-018). R-010 wyrównał reguły luk macierzy między pięcioma narzędziami (D-037). Przy najgorszych granicach
GitHuba GitHub stracił komórkę start-upu od 1000 osób (corpus/github-matrix.json, commity danych 1a7a700 i 2e4eab6).
Trzy przeglądy znalazły też błędy we własnej maszynerii badania. Kod blokował za mało (R-005). Zapisy nie miały czasu
(R-006). Skrypt przeglądu nadpisał wynik innego (R-007). Przegląd prowadzony przez ten sam model, który napisał tekst,
znajduje to, co ten model widzi. Tego, czego nie widzi, ma szukać zewnętrzny czytelnik, którego badanie jeszcze nie ma.

**Poprawka, 23 grudnia 2026.** Wcześniejsze kopie datowały Rocket Internet i Zalorę na lata 2010–2012. Autor dołączył do
Rocketa w sierpniu 2011 i pracował tam na pełny etat do października 2012, także przy Zalorze. Tabela w rozdziale 2 i
rysunek F6 są poprawione. Wydania rejestru do 0.6.6 mają wcześniejsze daty, a 0.6.7 i 0.6.8 (rozdział 11) mają już poprawione. Żadna ocena,
twierdzenie ani wniosek się nie zmienia.

## Bibliografia

44 pozycje rejestru dowodów (rozdział 3, literature.json), według pierwszego autora. Cytowane prace zachowują oryginalny język. Ocena pochodzi z rejestru: A metaanaliza albo duży randomizowany eksperyment terenowy, B eksperymenty zarejestrowane z góry albo powtórzone albo duże badanie obserwacyjne z mocnym schematem, C pojedynczy eksperyment, badanie korelacyjne albo rozwojowe, przegląd bez nowych danych, WP working paper jeszcze bez recenzji, N normatywne — norma, prawo albo wytyczne regulatora, podaje wymóg, a nie dowód efektu, P praktyka — metoda ekspercka, książka albo badanie branżowe bez opublikowanej metody, M własna metoda właściciela (ACHERON), nigdy cytowana jako dowód. Data mówi, kiedy pozycję ostatnio sprawdzono wobec jej zapisu.

Amershi, S.; Weld, D.; Vorvoreanu, M.; Fourney, A.; et al. (2019). Guidelines for Human-AI Interaction. CHI 2019. https://doi.org/10.1145/3290605.3300233 Ocena C, sprawdzono 2026-12-08.

Anderson DJ (2010). Kanban. Blue Hole Press. https://openlibrary.org/isbn/9780984521401 Ocena P, sprawdzono 2026-12-19.

Cagan M (2017). Inspired. Wiley. https://openlibrary.org/isbn/9781119387503 Ocena P, sprawdzono 2026-12-19.

Card SK, Moran TP, Newell A (1980). The keystroke-level model for user performance time with interactive systems. Communications of the ACM. https://doi.org/10.1145/358886.358895 Ocena C, sprawdzono 2026-12-19.

Cataldo M, Herbsleb JD, Carley KM (2008). Socio-technical congruence. Proceedings of the Second ACM-IEEE International Symposium on Empirical Software Engineering and Measurement. https://doi.org/10.1145/1414004.1414008 Ocena C, sprawdzono 2026-12-19.

Conway ME (1968). How Do Committees Invent?. Datamation 14(4), April 1968. https://www.melconway.com/Home/Committees_Paper.html Ocena P, sprawdzono 2026-12-04.

Cooper RG (1990). Stage-gate systems: A new tool for managing new products. Business Horizons. https://doi.org/10.1016/0007-6813(90)90040-I Ocena P, sprawdzono 2026-12-19.

Design Council (2005). The Double Diamond. Design Council (UK). https://www.designcouncil.org.uk/our-resources/the-double-diamond/ Ocena P, sprawdzono 2026-12-19.

Dietvorst, B. J.; Simmons, J. P.; Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. Journal of Experimental Psychology: General 144(1). https://doi.org/10.1037/xge0000033 Ocena B, sprawdzono 2026-12-08.

Dingsøyr T, Nerur S, Balijepally V, Moe NB (2012). A decade of agile methodologies: Towards explaining agile software development. Journal of Systems and Software. https://doi.org/10.1016/j.jss.2012.02.033 Ocena C, sprawdzono 2026-12-19.

Doerr J (2018). Measure What Matters. Portfolio. https://openlibrary.org/isbn/9780525536222 Ocena P, sprawdzono 2026-12-19.

Edmondson A (1999). Psychological Safety and Learning Behavior in Work Teams. Administrative Science Quarterly 44(2), 350–383. https://doi.org/10.2307/2666999 Ocena C, sprawdzono 2026-12-04.

ETSI, CEN, CENELEC (2021). EN 301 549 V3.2.1 Accessibility requirements for ICT products and services. Harmonised European Standard. https://www.etsi.org/deliver/etsi_en/301500_301599/301549/03.02.01_60/en_301549v030201p.pdf Ocena N, sprawdzono 2026-12-04.

European Parliament and Council (2019). Directive (EU) 2019/882 on the accessibility requirements for products and services. Official Journal of the European Union L 151. https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32019L0882 Ocena N, sprawdzono 2026-12-05.

European Parliament and Council (2024). Regulation (EU) 2024/1689 (Artificial Intelligence Act). Official Journal of the European Union. https://eur-lex.europa.eu/eli/reg/2024/1689/oj Ocena N, sprawdzono 2026-12-08.

Forsgren N, Humble J, Kim G (2018). Accelerate: The Science of Lean Software and DevOps. IT Revolution Press. https://openlibrary.org/isbn/9781942788331 Ocena C, sprawdzono 2026-12-04.

Forsgren N, Storey M-A, Maddila C, Zimmermann T, Houck B, Butler J (2021). The SPACE of Developer Productivity. ACM Queue. https://doi.org/10.1145/3454122.3454124 Ocena P, sprawdzono 2026-12-19.

Gentle A (2017). Docs Like Code. Lulu. https://openlibrary.org/search?q=docs+like+code+gentle Ocena P, sprawdzono 2026-12-19.

Gilardi, F., Alizadeh, M., Kubli, M. (2023). ChatGPT outperforms crowd workers for text-annotation tasks. Proceedings of the National Academy of Sciences 120(30). https://doi.org/10.1073/pnas.2305016120 Ocena C, sprawdzono 2026-12-11.

Goldratt EM, Cox J (1986). The Goal. North River Press. https://openlibrary.org/isbn/0884270610 Ocena P, sprawdzono 2026-12-19.

Hayes AF, Krippendorff K (2007). Answering the call for a standard reliability measure for coding data. Commun Methods Meas 1(1):77–89. https://doi.org/10.1080/19312450709336664 Ocena P, sprawdzono 2026-12-02.

Humble J, Farley D (2010). Continuous Delivery. Addison-Wesley. https://openlibrary.org/isbn/9780321601919 Ocena P, sprawdzono 2026-12-19.

Kahneman D, Klein G (2009). Conditions for intuitive expertise: A failure to disagree. American Psychologist. https://doi.org/10.1037/a0016755 Ocena C, sprawdzono 2026-12-19.

Kalliamvakou, E., Gousios, G., Blincoe, K., Singer, L., German, D. M., Damian, D. (2014). The promises and perils of mining GitHub. Proceedings of the 11th Working Conference on Mining Software Repositories (MSR 2014), 92–101. https://doi.org/10.1145/2597073.2597074 Ocena C, sprawdzono 2026-12-11.

Kirchhoff M, Parr T, Palacios E, Friston K, Kiverstein J (2018). The Markov blankets of life: autonomy, active inference and the free energy principle. Journal of The Royal Society Interface. https://doi.org/10.1098/rsif.2017.0792 Ocena C, sprawdzono 2026-12-19.

Knapp J, Zeratsky J, Kowitz B (2016). Sprint. Simon & Schuster. https://openlibrary.org/isbn/9781501121746 Ocena P, sprawdzono 2026-12-19.

Kohavi R, Tang D, Xu Y (2020). Trustworthy Online Controlled Experiments. Cambridge University Press. https://openlibrary.org/isbn/9781108724265 Ocena P, sprawdzono 2026-12-19.

Kurtz CF, Snowden DJ (2003). The new dynamics of strategy: Sense-making in a complex and complicated world. IBM Systems Journal. https://doi.org/10.1147/sj.423.0462 Ocena P, sprawdzono 2026-12-19.

Lee, J. D.; See, K. A. (2004). Trust in Automation: Designing for Appropriate Reliance. Human Factors 46(1). https://doi.org/10.1518/hfes.46.1.50_30392 Ocena C, sprawdzono 2026-12-08.

Nygard M (2011). Documenting Architecture Decisions. Cognitect blog. https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions Ocena P, sprawdzono 2026-12-19.

Parasuraman, R.; Sheridan, T. B.; Wickens, C. D. (2000). A model for types and levels of human interaction with automation. IEEE Transactions on Systems, Man, and Cybernetics, Part A 30(3). https://doi.org/10.1109/3468.844354 Ocena C, sprawdzono 2026-12-08.

pequ.dev (2026). ACHERON whitepaper v17, § 11.3 and § 13.1. unpublished whitepaper. https://pequ.dev/ Ocena M, sprawdzono 2026-12-02.

Project Management Institute (2021). A Guide to the Project Management Body of Knowledge (PMBOK Guide), Seventh Edition. Project Management Institute. https://openlibrary.org/isbn/9781628256642 Ocena N, sprawdzono 2026-12-19.

Reinertsen DG (2009). The Principles of Product Development Flow. Celeritas Publishing. https://openlibrary.org/isbn/9781935401001 Ocena P, sprawdzono 2026-12-19.

Ries E (2011). The Lean Startup. Crown Business. https://openlibrary.org/isbn/9780307887894 Ocena P, sprawdzono 2026-12-19.

Rodden K, Hutchinson H, Fu X (2010). Measuring the user experience on a large scale. Proceedings of the SIGCHI Conference on Human Factors in Computing Systems. https://doi.org/10.1145/1753326.1753687 Ocena C, sprawdzono 2026-12-19.

Scaled Agile, Inc. (2023). SAFe Framework. framework.scaledagile.com. https://framework.scaledagile.com/ Ocena P, sprawdzono 2026-12-19.

Schwaber K, Sutherland J (2020). The Scrum Guide. scrumguides.org. https://scrumguides.org/scrum-guide.html Ocena P, sprawdzono 2026-12-19.

Serrador P, Pinto JK (2015). Does Agile work? A quantitative analysis of agile project success. International Journal of Project Management. https://doi.org/10.1016/j.ijproman.2015.01.006 Ocena C, sprawdzono 2026-12-19.

Singer R (2019). Shape Up: Stop Running in Circles and Ship Work that Matters. Basecamp. https://basecamp.com/shapeup Ocena P, sprawdzono 2026-12-19.

Skelton M, Pais M (2019). Team Topologies: Organizing Business and Technology Teams for Fast Flow. IT Revolution Press. https://openlibrary.org/isbn/9781942788812 Ocena P, sprawdzono 2026-12-04.

Taibi, D., Mezzalira, L. (2022). Micro-Frontends: Principles, Implementations, and Pitfalls. ACM SIGSOFT Software Engineering Notes 47(4), 25–29. https://doi.org/10.1145/3561846.3561853 Ocena C, sprawdzono 2026-12-11.

Torres T (2021). Continuous Discovery Habits. Product Talk LLC. https://www.producttalk.org/continuous-discovery-habits/ Ocena P, sprawdzono 2026-12-02.

W3C (2023). Web Content Accessibility Guidelines (WCAG) 2.2. W3C Recommendation. https://www.w3.org/TR/WCAG22/ Ocena N, sprawdzono 2026-12-05.

### Dodane w wydaniu 5

8 źródeł dodanych dla pojedynczych metod (rozdział 4, corpus/literature-extended.json). Czytano streszczenia albo zapisy katalogowe, nie pełne teksty.

Ahmad MO, Markkula J, Oivo M (2013). Kanban in software development: A systematic literature review. Euromicro SEAA. https://doi.org/10.1109/seaa.2013.28 Ocena C, sprawdzono 2026-12-24.

Beck K (1999). Embracing change with extreme programming. Computer. https://doi.org/10.1109/2.796139 Ocena P, sprawdzono 2026-12-24.

Brown T (2009). Change by Design. HarperBusiness. https://openlibrary.org/works/OL2329685W Ocena P, sprawdzono 2026-12-24.

Koning R, Hasan S, Chatterji A (2022). Experimentation and Start-up Performance: Evidence from A/B Testing. Management Science. https://doi.org/10.1287/mnsc.2021.4209 Ocena B, sprawdzono 2026-12-24.

Mabin VJ, Balderstone SJ (2003). The performance of the theory of constraints methodology. International Journal of Operations & Production Management. https://doi.org/10.1108/01443570310476636 Ocena C, sprawdzono 2026-12-24.

Poppendieck M, Poppendieck T (2003). Lean Software Development. Addison-Wesley. https://openlibrary.org/works/OL9188185W Ocena P, sprawdzono 2026-12-24.

Stray V, Gundelsby JH, Ulfsnes R, Moe NB (2022). How agile teams make Objectives and Key Results (OKRs) work. ICSSP. https://doi.org/10.1145/3529320.3529332 Ocena C, sprawdzono 2026-12-24.

Verwijs C, Russo D (2023). A Theory of Scrum Team Effectiveness. ACM Transactions on Software Engineering and Methodology. https://doi.org/10.1145/3571849 Ocena C, sprawdzono 2026-12-24.
