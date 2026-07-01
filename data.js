// Wygenerowane automatycznie z plikow .md (baza wiedzy o contencie AI).
// Mozesz rozszerzac te tablice recznie lub dopisujac nowe wpisy z poziomu aplikacji (Moje pomysly -> localStorage).
const IDEAS = [
  {
    "id": "insta_content-1",
    "source": "insta_content",
    "title": "Mity o Claude",
    "link": null,
    "hook": "Claude i ten prompt zarobi ci pięćdziesiąt, sześćdziesiąt, sto tysięcy. A to jest odcinek piąty mitów o Claude.",
    "content": "Jestem pewna, że widziałaś te posty i teraz przeanalizujmy sobie te prompty i dlaczego one nie mają prawa zadziałać? Który zaczyna się od tego, że jesteś ekspertem od personal brandingu, budowania ofert i wykorzystania AI w biznesie. I teraz powiedz mi, jak AI po tym jednym zdaniu ma faktycznie stać się ekspertem w tylu dziedzinach, bo to jest tak, jakbyś poszła do lekarza, a on powiedział ci: „wiesz co, ktoś powiedział mi, że jestem chirurgiem, więc kładź się i robimy operację”. I dokładnie tak samo działa Claude w momencie, kiedy dasz mu tylko taką instrukcję. Claude nie wie, czym jest marka osobista, nie wie jak ją budować, nie wie kiedy jej budowanie idzie dobrze, a kiedy coś jest nie tak i nie ma bladego pojęcia jak robić to dla różnych nisz. Żeby Claude pisał jak ekspert, trzeba go tego nauczyć, ale nauczenie go nie polega na napisaniu mu jednego zdania w prompcie „jesteś ekspertem”. Dokładnie tak samo jeśli chodzi o ofertę, o content, o absolutnie każdą rzecz. Claude może być niesamowitym wsparciem, ale musisz go tego nauczyć. To jest kwestia odpowiedniej dokumentacji, którą mu przekazujesz, odpowiedniego szkolenia, treningu, sprawdzania, czy robi to dobrze i jeżeli coś idzie nie tak, to po prostu bicia go po łapach i wskazywania mu, co idzie nie tak, następnie poprawienia tych promptów, na których pracujesz, ubierania ich w skille i wtedy dania mu jeszcze do tego dużej ilości informacji, które potrzebuje do tego, żeby dobrze działać. I dokładnie w ten sposób działa system AI. On zupełnie nie jest oparty na takich jednozdaniowych promptach, tylko jest oparty na kilkuset stronach wiedzy ubranej w taki sposób, żeby Claude sięgał tylko po to, co potrzebuje, żebyś nie zużywała za dużo tokenów.",
    "cta": "Brak bezpośredniego wezwania do działania wypowiedzianego w wideo.",
    "funnel": "ToFu / MoFu (Świadomość i Edukacja)",
    "funnelFull": "ToFu / MoFu (Świadomość i Edukacja). Post idealnie obala powszechne mity rynkowe i uderza w „tanich guru marketingu”. Przyciąga ludzi zmęczonych generycznymi wynikami z AI i buduje silny autorytet twórcy jako osoby, która naprawdę zna technologię głębiej niż przeciętny użytkownik.",
    "insight": "Najważniejsza lekcja to zrozumienie ograniczeń tzw. *role-promptingu* („działaj jako ekspert”). Modele językowe bez kontekstu firmy, unikalnej wiedzy właściciela, danych o grupie docelowej i dokładnych procedur (SOP) generują papkę. Prawdziwa praca z AI to tworzenie całych systemów i baz wiedzy (często liczących setki stron dokumentacji), z których model selektywnie korzysta, by zachować precyzję i nie marnować tokenów.",
    "adapt": "Wykorzystaj format „kontrowersja vs rzeczywistość małej firmy”. Twój hook: *„Wszyscy mówią Ci, żebyś pisał posty marketingowe przez ChatGPT jednym kliknięciem. To najszybsza droga do zniszczenia Twojej marki.”* Następnie pokaż małym firmom analogię: wrzucenie generycznego promptu to jak zatrudnienie stażysty pierwszego dnia i kazanie mu napisać strategię bez żadnych danych o firmie.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Marketing",
      "Branding",
      "Personal Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-2",
    "source": "insta_content",
    "title": "Limity kontekstu i subagenci",
    "link": null,
    "hook": "Jeśli regularnie uderzasz w limity Claude'a, to bardzo możliwe, że problem nie leży po stronie modelu. Problemem jest sposób, w jaki zarządzasz kontekstem.",
    "content": "I teraz pytanie, jak sobie z tym radzić? Po pierwsze, gdy robisz research, nie rób tego w głównej sesji. Wykorzystaj subagenta, który będzie wyspecjalizowany w znajdowaniu informacji, które są odpowiednie dla twojego zadania. W ten sposób agent wróci do ciebie z informacjami tylko takimi, które są dla ciebie potrzebne, nie będzie zaśmiecał całego profesjonalnego kontekstu. Po drugie, w momencie kiedy zaczynasz wiedzieć, że twoja sesja puchnie, masz już w sesji kilkaset tysięcy tokenów, to jest bardzo dobry sygnał na to, żebyś zapisał swój plan do pliku i zaczął pracę w nowej sesji. Po trzecie, do wszystkich zadań wykorzystaj subagenty. W ten sposób agenty będą miały odizolowany kontekst, nie będą powielały informacji, które nie są dla nich ważne, a kontekst twojej sesji nie będzie puchnął. I po czwarte, to dobrze zaplanowanych oraz prostych zadań nie musisz wykorzystywać najsilniejszych modeli, jakie tylko masz pod ręką. Możesz wykorzystać do tego mniejsze, tańsze modele, które dodatkowo będą działały szybciej. I pamiętaj, dobry inżynier AI nie zarządza tylko modelami, zarządza całym kontekstem oraz środowiskiem.",
    "cta": "Jeśli chcesz, w następnej rolce pokażę ci jak skonfigurować agenty, żeby działały na twoją korzyść.",
    "funnel": "MoFu (Rozważanie / Zaawansowana Edukacja)",
    "funnelFull": "MoFu (Rozważanie / Zaawansowana Edukacja). Materiał skierowany do osób, które aktywnie korzystają z AI i napotykają realne bariery techniczne (zapychające się okno kontekstowe, wysokie koszty, spadek jakości odpowiedzi). Genialnie pozycjonuje twórcę jako eksperta technicznego (AI Engineera).",
    "insight": "Praca z AI wymaga higieny okna kontekstowego. Zamiast wrzucać wszystko do jednego długiego czatu (co sprawia, że model „głupieje” i szybko zjada limity), należy stosować strategię modularną. Używaj mniejszych czatów/subagentów do brudnej roboty (np. długiego researchu), wyciągaj z nich tylko esencję, zapisuj ją, a do głównego zadania otwieraj czystą sesję z finalnymi danymi. Do prostych rzeczy wybieraj tańsze i szybsze modele.",
    "adapt": "Przełóż inżynieryjny żargon na język korzyści właściciela małej firmy (czas i pieniądze). Twoja struktura: *„Twoja firma marnuje pieniądze na drogie pakiety AI, bo nie umiesz z nich korzystać? Oto 3 błędy w zarządzaniu zadaniami, przez które Claude generuje błędy.”* Pokaż im, jak rozdzielać zadania dla AI, tak jak rozdziela się zadania pracownikom w biurze.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Humor/Meme",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-3",
    "source": "insta_content",
    "title": "Skille z procesu pracy",
    "link": null,
    "hook": "Też miałam dosyć powtarzania AI po raz pfąty co ma zrobić, kim jest i jak ma zrobić zadanie.",
    "content": "Dopóki nie ogarnęłam jak tworzyć skille z mojego procesu pracy.",
    "cta": "Skomentuj AI, a wyślę Ci tutorial jak to zrobić.",
    "funnel": "MoFu / BoFu (Generowanie Leadów / Konwersja)",
    "funnelFull": "MoFu / BoFu (Generowanie Leadów / Konwersja). Klasyczny i piekielnie skuteczny format typu Lead Magnet z automatyzacją (np. przez ManyChat). Wykorzystuje silną, powszechną frustrację i natychmiast oferuje darmowe rozwiązanie w zamian za zaangażowanie w komentarzu.",
    "insight": "Użytkownicy nienawidzą powtarzalności – wpisywania tych samych założeń biznesowych przy każdym nowym czacie. Rozwiązaniem, które przyciąga ludzi, jest koncepcja „skilli”, czyli zamiany powtarzalnych procedur operacyjnych (SOP) w gotowe, zautomatyzowane szablony lub mikro-asystentów wewnątrz narzędzi AI, którzy pamiętają kontekst na stałe.",
    "adapt": "Zastosuj ten format 1:1 do dystrybucji swoich materiałów edukacyjnych dla małych firm. Nagraj estetyczne wideo (np. praca na komputerze) z tekstem: *„Miałem dość tłumaczenia ChatGPT od nowa, czym zajmuje się moja firma i do kogo kieruję reklamy. Dopóki nie stworzyłem jednego 'Promptu-Matki'. Skomentuj marketing, a wyślę Ci ten szablon na DM.”*",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-4",
    "source": "insta_content",
    "title": "Wiadomości głosowe do Claude",
    "link": null,
    "hook": "Kiedy twoja mama pyta: „kim jest ten szczęściarz, do którego ciągle wysyłasz wiadomości głosowe?”.",
    "content": "Claude, mamo. Claude.",
    "cta": "Brak bezpośredniego wezwania do działania (wideo o charakterze czysto wiralowym).",
    "funnel": "ToFu (Budowanie zasięgów i relacji przez humor)",
    "funnelFull": "ToFu (Budowanie zasięgów i relacji przez humor). Lekki, relacyjny format memiczny oparty na trendzie audio lub scenariuszowym. Ma na celu zdobycie masowych wyświetleń, udostępnień i pokazanie ludzkiej, luźnej strony marki.",
    "insight": "Pokazuje zmianę paradygmatu w sposobie interakcji z technologią. AI przestaje być tylko „wyszukiwarką”, do której klepie się tekst na klawiaturze, a staje się codziennym partnerem do rozmowy (poprzez funkcje Voice-to-Text). Użytkownicy biznesowi coraz częściej prowadzą burze mózgów z modelami, po prostu do nich mówiąc podczas spaceru czy jazdy samochodem.",
    "adapt": "Użyj humoru, by pokazać samotność lub specyfikę pracy mikro-przedsiębiorcy wspieranego przez AI. Format POV: *„Kiedy pracownicy myślą, że mam cały sztab ludzi od marketingu, z którymi ciągle rozmawiam na głośnomówiącym... To tylko ja i aplikacja Claude na telefonie, gdy stoję w korku.”*",
    "tags": [
      "Claude",
      "Marketing",
      "Humor/Meme",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-5",
    "source": "insta_content",
    "title": "Prawdziwy potencjał AI — System Notion + Claude",
    "link": null,
    "hook": "Ludzie, którzy nie wykorzystują prawdziwego potencjału AI.",
    "content": "ChatGPT pisze moje maile. AI robi notatki ze spotkań. Obsidian ma ładny wykres. Generuję zdjęcia na LinkedIn za pomocą AI. To urocze. Mój system Notion + Claude robi: Dokumentację, Zadania, Pomysły na treści, System Głosowy (Voice OS), Kontekst osadzony w czasie, Strategię treści, Ślady decyzji, SOP i Umiejętności, Kontekst życiowy, Centrum dokumentacji, Panel sterowania Claude, Zestawy reklam, Frameworki reklamowe, Bazę danych diagramów, Dane z Whoop. Przeczytaj poniżej.",
    "cta": "Przeczytaj poniżej (wskazanie na opis posta po szczegóły).",
    "funnel": "MoFu / BoFu (Pokazanie produktu / Prezentacja możliwości)",
    "funnelFull": "MoFu / BoFu (Pokazanie produktu / Prezentacja możliwości). Post działa na zasadzie ogromnego kontrastu: wyśmiewa podstawowe, banalne zastosowania AI, którymi ekscytuje się większość rynku, a następnie uderza potężnym, zaawansowanym ekosystemem, wywołując u widza efekt „też chcę tak mieć”.",
    "insight": "Pojedyncze taski (pisanie maila czy postu) to marnowanie potencjału sztucznej inteligencji. Prawdziwy skok produktywności w małej firmie następuje wtedy, gdy połączysz narzędzie do zarządzania wiedzą (np. Notion) z modelem LLM (np. Claude) w jeden, zintegrowany „system operacyjny firmy”. Taki system spina wszystko – od strategii reklamowej, przez diagramy, aż po automatyczne generowanie assetów na podstawie bazy wiedzy.",
    "adapt": "Zastosuj schemat „Banalne użycie AI vs Moja zaawansowana machina dla małej firmy”. Nagraj ekran, jak przełączasz zaawansowane zakładki w swoim panelu Notion lub Make. Tekst na ekranie: *„Myślisz, że marketing AI dla małej firmy to proszenie ChatGPT o 'napisanie chwytliwego posta'? Urocze. Zobacz, jak mój połączony system jednym kliknięciem analizuje konkurencję, tworzy strategię lejka i generuje 15 grafik reklamowych dopasowanych do Twojej marki. Przeczytaj opis, jeśli chcesz wdrożyć to u siebie.”*",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-6",
    "source": "insta_content",
    "title": "Jak zarobić 5000$ miesięcznie dzięki agentom AI",
    "link": null,
    "hook": "Jeśli masz od 18 do 35 lat: Otwórz Claude i Selects, stwórz 10 agentów działających 24/7, sprzedaj 10 z nich po 500 dolarów, to daje 5000 dolarów miesięcznie, przeczytaj opis.",
    "content": "Jeśli masz od 18 do 35 lat: Otwórz Claude i Selects. Stwórz 10 agentów działających 24/7. Sprzedaj 10 z nich po 500 dolarów. To daje 5000 dolarów miesięcznie. Przeczytaj opis.",
    "cta": "Przeczytaj opis.",
    "funnel": "ToFu (Świadomość)",
    "funnelFull": "ToFu (Świadomość). Post stawia na masowe zasięgi i szybkie przyciągnięcie uwagi za pomocą chwytliwych obietnic finansowych oraz prostej matematyki. Targetuje szeroką grupę wiekową, grając na pragnieniu łatwego zarobku w modnej niszy sztucznej inteligencji.",
    "insight": "Istotą tego materiału jest uświadomienie sobie, że rynek przesuwa się z prostego promptowania w stronę tworzenia autonomicznych systemów agentowych (tzw. AI Agents). Zamiast oferować jednorazowe usługi, tworzy się miniaturowe programy działające w tle, które rozwiązują powtarzalne problemy firm (np. automatyczna selekcja leadów, monitoring). Pakietowanie tego jako subskrypcji lub stałej usługi (np. 500 dolarów miesięcznie za utrzymanie bota) to świetny model biznesowy.",
    "adapt": "Przełóż te liczby na język oszczędności dla lokalnego biznesu, zamiast zarobku dla nastolatków. Twój hook: „Jeśli prowadzisz małą firmę: Otwórz Claude, stwórz jednego cyfrowego asystenta za pomocą narzędzia no-code, zastąp 40 godzin żmudnej pracy biurowej i zaoszczędź 3000 zł miesięcznie. Przeczytaj opis, jak to zrobić krok po kroku.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-7",
    "source": "insta_content",
    "title": "Ukryta umiejętność w automatyzacji AI",
    "link": null,
    "hook": "Umiejętność, której nikt nie uczy w automatyzacji AI.",
    "content": "Umiejętność, której nikt nie uczy w automatyzacji AI: To nie jest n8n, to nie jest promptowanie, to nie jest kodowanie. To siedzenie z właścicielem firmy i dostrzeganie problemu, którego on sam nie widzi. Oni mówią: „jesteśmy po prostu zajęci” – Ty widzisz zepsuty system operacyjny. Oni mówią: „tak to po prostu działa” – Ty widzisz 6 godzin pracy ręcznej. Oni mówią: „radzimy sobie” – Ty widzisz pieniądze wyciekające każdego dnia. Każdy może zbudować proces pracy. Niewielu potrafi znaleźć ten właściwy do zbudowania. Narzędzia to łatwa część. Nauka dostrzegania problemu to prawdziwa umiejętność. Za to właśnie ci płacą.",
    "cta": "Brak bezpośredniego wezwania do działania w samym materiale wideo.",
    "funnel": "MoFu (Rozważanie / Budowanie autorytetu)",
    "funnelFull": "MoFu (Rozważanie / Budowanie autorytetu). Genialny post ekspercki, który odrzuca techniczny żargon i skupia się na realnej wartości biznesowej. Pokazuje potencjalnym klientom, że nie szukają zwykłego programisty, ale doradcy, który zdiagnozuje ukryte straty w ich firmie.",
    "insight": "Najlepsza lekcja dla konsultanta to zrozumienie, że przedsiębiorcy rzadko kiedy potrafią precyzyjnie nazwać swoje potrzeby technologiczne. Często maskują chaos operacyjny sformułowaniami typu „mamy dużo pracy”. Prawdziwą przewagą rynkową jest umiejętność przeprowadzenia audytu procesów (mapowania workflow) i pokazania palcem: „w tym miejscu marnujesz 6 godzin tygodniowo na bezmyślne kopiowanie danych, oto jak AI rozwiąże ten konkretny wyciek gotówki”.",
    "adapt": "Zaadaptuj strukturę kontrastu („Oni mówią vs Rzeczywistość”) do marketingu małych firm. Twój hook: „Największy sekret marketingu AI, o którym nikt Ci nie powie.” Następnie rozwiń: „Właściciele firm myślą, że potrzebują lepszych promptów do pisania postów. W rzeczywistości potrzebują automatyzacji zbierania leadów, bo 80% zapytań z Facebooka ląduje w próżni. Narzędzia są proste, znalezienie dziury w lejku to klucz.”",
    "tags": [
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-8",
    "source": "insta_content",
    "title": "Dlaczego agenty AI psują się w praktyce",
    "link": null,
    "hook": "Powody, dla których twój agent AI ciągle psuje się na produkcji.",
    "content": "Powody, dla których twój agent AI ciągle psuje się na produkcji: Testowałeś na idealnych danych – prawdziwe firmy mają nieuporządkowane dane. Zakodowałeś klucze API na sztywno – istnieją limity rotacji i zapytań. Brak logiki ponawiania prób w przypadku nieudanych kroków – jeden błąd zatrzymuje cały proces. Zbudowałeś to pod kątem optymistycznej ścieżki – przypadki graniczne to miejsce, w którym wszystko się sypie. Brak monitorowania po wdrożeniu – psuje się po cichu przez 3 dni. Zbytnio skomplikowałeś logikę – proste rozwiązania wygrywają ze skomplikowanymi za każdym razem. Brak dokumentacji – klient zmienia jedną rzecz i cały system się sypie. Zbudowanie tego to 30% pracy. To, za co klienci faktycznie płacą, to utrzymanie i stabilność.",
    "cta": "Brak bezpośredniego wezwania do działania w samym materiale wideo.",
    "funnel": "MoFu / BoFu (Edukacja ekspercka / Sprzedaż usług premium)",
    "funnelFull": "MoFu / BoFu (Edukacja ekspercka / Sprzedaż usług premium). Post dociera do świadomych odbiorców, którzy próbowali już wdrażać narzędzia AI i zderzyli się ze ścianą niestabilności systemów. Pokazuje bezwzględną przewagę praktyka nad teoretykiem.",
    "insight": "Tworzenie rozwiązań AI dla biznesu wymaga projektowania defensywnego. Dane wprowadzane przez ludzi zawsze będą pełne błędów, literówek i chaosu. Stabilna automatyzacja musi posiadać mechanizmy obsługi błędów (error handling), systemy powiadomień o awariach (np. wysyłanie alertu na Slacka, gdy API padnie) oraz maksymalnie uproszczoną architekturę. Prawdziwy biznes płaci za spokój święty i ciągłość działania, a nie za przekomedowane, delikatne systemy.",
    "adapt": "Użyj tego formatu „listy błędów”, aby przestrzec małe firmy przed amatorskim wdrażaniem AI na własną rękę. Twój hook: „Dlaczego chatboty AI w małych firmach najczęściej zawodzą po 3 dniach?” Pokaż im, że brak uwzględnienia niestandardowych zachowań klientów i brak stałego nadzoru technicznego zmienia pomocne narzędzie w wizerunkową katastrofę.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-9",
    "source": "insta_content",
    "title": "Automatyzacja pracy analityka danych",
    "link": null,
    "hook": "Jak automatyzuję swoją pracę za AI jako analityczka danych.",
    "content": "Jak automatyzuję swoją pracę za AI jako analityczka danych. Łączę Codexa z Jirą i proszę go, aby pobrał moje aktualne taski i wyestymował na podstawie poprzednich. Codex sam uzupełnia Jirę, estymacje i priorytety. Ale to nie wszystko, jak wpadnie mi coś dodatkowego, wrzucam to Codexowi, a on mi przypomni wtedy, kiedy będę robić określone zadanie. Jutro robię dokumentację danych z AI, więc zaobserwuj po więcej.",
    "cta": "Zaobserwuj po więcej.",
    "funnel": "ToFu / MoFu (Pokazanie codzienności / Budowanie zaangażowania)",
    "funnelFull": "ToFu / MoFu (Pokazanie codzienności / Budowanie zaangażowania). Dynamiczny format typu „dzień z życia eksperta” (day in the life). Świetnie buduje autorytet osobisty, pokazując, że twórca sam stosuje zaawansowane narzędzia do optymalizacji własnych obowiązków.",
    "insight": "Najważniejszy element to integracja modeli AI z systemami zarządzania projektami. Automatyczne pobieranie zadań, szacowanie czasu ich wykonania na podstawie danych historycznych oraz kontekstowe sortowanie i przypominanie o nowych wrzutkach to potężny system produktywności. Pozwala to na eliminację tzw. „zmęczenia decyzyjnego” związanego z ciągłym planowaniem dnia.",
    "adapt": "Wykorzystaj schemat „Jak automatyzuję [Twoja rola]”. Twój hook: „Jak automatyzuję marketing dla moich klientów za pomocą AI jako niezależny konsultant.” Pokaż na wideo swój ekran (np. Notion zintegrowany z ChatGPT przez Make) i opowiedz, jak system sam kategoryzuje zapytania klientów, nadaje im priorytety marketingowe i generuje pierwsze szkice strategii. Na koniec dodaj wezwanie do obserwacji.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-10",
    "source": "insta_content",
    "title": "Wizualna biblioteka materiałów w Claude",
    "link": null,
    "hook": "Uporządkuj ze mną moje materiały b-roll używając tylko jednego promptu do Claude.",
    "content": "Ponieważ ciągle otwieram i ponownie otwieram te same filmy, aby pamiętać, co jest w Discordzie... więc poprosiłam Claude o zbudowanie dla mnie wizualnej biblioteki materiałów... ze zrzutami ekranu podglądu, notatkami i polem wyboru „użyte”. 3 minuty później przeszłam od tego... do tego: przewijalnego katalogu dla każdego klipu w folderze. Teraz mogę przeskanować każdy klip bez otwierania 50 plików. Skomentuj „prompt”, a wywlę Ci mój dokładny prompt.",
    "cta": "Skomentuj „prompt”, a wyślę Ci mój dokładny prompt.",
    "funnel": "MoFu / BoFu (Lead Magnet / Generowanie potężnego zaangażowania)",
    "funnelFull": "MoFu / BoFu (Lead Magnet / Generowanie potężnego zaangażowania). Pokazuje genialną, natychmiastową transformację (efekt przed/po w 3 minuty) i rozwiązuje powszechny problem każdego twórcy treści i marketingowca – chaos w plikach wideo.",
    "insight": "Claude posiada niesamowitą zdolność do generowania gotowych mikro-aplikacji i interfejsów (np. za pomocą funkcji Artifacts lub generowania czystego kodu HTML/JS). Zamiast szukać drogich programów do zarządzania zasobami, można nakazać modelowi stworzenie spersonalizowanego, lokalnego narzędzia, które za pomocą skryptu generuje wizualne podglądy i pozwala filtrować pliki w przeglądarce. To rewolucja w domowej produktywności.",
    "adapt": "Wykorzystaj mechanizm automatyzacji komentarzy (np. ManyChat) i pokaż analogiczne rozwiązanie dla problemu małej firmy. Twój hook: „Uporządkuj wszystkie opinie klientów i pomysły na reklamy za pomocą jednego promptu w Claude.” Pokaż transformację z chaotycznego pliku tekstowego do pięknego, interaktywnego panelu HTML z kategoriami i gotowymi szablonami postów. Twój CTA: „Skomentuj SYSTEM, a wyślę Ci ten prompt na DM.”",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-11",
    "source": "insta_content",
    "title": "AI nie zastąpi zrozumienia",
    "link": null,
    "hook": "Przyszłość nie należy do ludzi, którzy używają AI.",
    "content": "Przyszłość nie należy do ludzi, którzy używają AI. Niebezpieczna część AI polega na tym, że pozwala niewykwalifikowanym ludziom czuć się wykwalifikowanymi. Każdy chce kodować z AI, nikt nie chce rozumieć. Każdy chce, aby AI generowało, nikt nie chce się zmagać. Ale historia jest zabawna: kiedy pojawiły się kalkulatory, dobrzy matematycy zyskali na wartości; kiedy pojawiła się Canva, świetni projektanci zyskali na wartości; kiedy AI pisze kod, prawdziwi inżynierowie stają się bezcenni. Ponieważ kiedy systemy się psują, prompty cię nie uratują. Zrozumienie cię uratuje. Przyszłość belongs to ludzi, którzy potrafią myśleć bez tego.",
    "cta": "Brak bezpośredniego wezwania do działania wypowiedzianego lub napisanego w materiale wideo.",
    "funnel": "ToFu (Świadomość / Polaryzacja)",
    "funnelFull": "ToFu (Świadomość / Polaryzacja). Post stawia na budowanie głębokiego autorytetu ideologicznego. Kontestuje powszechną i tanią ekscytację narzędziami AI, zmuszając widza do zatrzymania się i refleksji. Idealny format na budowanie unikalnego pozycjonowania eksperckiego w social media.",
    "insight": "Ta publikacja to głęboka lekcja strategiczna o tym, dokąd zmierza rynek. Kiedy technologia staje się powszechnie dostępna, próg wejścia spada do zera i rynek zalewa fala przeciętności. Sama umiejętność „wklepania promptu” staje się bezwartościowa. Prawdziwą przewagą konkurencyjną jest dogłębna znajomość fundamentów danej dziedziny (w Twoim przypadku: marketingu, psychologii sprzedaży, procesów biznesowych). Gdy generyczne systemy oparte na prostych komendach zaczną zawodzić, przetrwają tylko ci twórcy i konsultanci, którzy potrafią projektować architekturę procesów z głębokim zrozumieniem biznesu, a nie tylko bezmyślnie klikać „generuj”.",
    "adapt": "Wykorzystaj strukturę analogii historycznej, aby uderzyć w niszę marketingu dla małych firm. Twój hook: *„ChatGPT nie uratuje marketingu Twojej firmy.”* Następnie rozwiń strukturę: Kiedy pojawiły się gotowe szablony reklam na Facebooku, amatorzy myśleli, że są marketerami, ale to prawdziwi stratedzy zaczęli zarabiać miliony. Gdy AI pisze posty za każdego, bezcenni stają się ci przedsiębiorcy, którzy naprawdę rozumieją psychologię swojego klienta i strukturę lejka sprzedażowego. Kończysz clue: Prompty Cię nie uratują, jeśli nie rozumiesz sprzedaży.",
    "tags": [
      "ChatGPT",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-12",
    "source": "insta_content",
    "title": "31 pracowników AI od Claude",
    "link": null,
    "hook": "Claude właśnie zatrudnił dla Ciebie 31 pracowników dla Twojej marki i biznesu i każdy pracownik odpowiada za zupełnie inny dział.",
    "content": "Claude właśnie zatrudnił dla Ciebie 31 pracowników dla Twojej marki i biznesu i każdy pracownik odpowiada za zupełnie inny dział – dedykowane skille na Claude dla małych biznesów. 31 gotowych komend i każdy dopasowany do innego zadania biznesowego. Masz projekt menedżera kampanii – podajesz gotowy produkt, on buduje cały launch twojej kampanii: plan treści, grafiki, mailing, checklistę na każdy dzień. Masz asystentkę, która co poniedziałek dostarcza ci plan tygodnia. Masz specjalistkę od sprzedaży – patrzy na twoje leady, segmentuje i podpowiada, jak rozgrzać do zakupu. Nie piszesz promptów, tylko zarządzasz jak prawdziwy CEO, a Claude dobiera pracownika. Napisz w komentarzu „team”, a ja wyślę ci listę wszystkich 31 pracowników w przewodniku, jaki dla ciebie przygotowałam. Jeżeli jeszcze się nie znamy, koniecznie mnie zaobserwuj, żeby wiedzieć, jak wykorzystać sztuczną inteligencję w twojej marce i w twoim biznesie.",
    "cta": "Napisz w komentarzu słowo „team”, aby otrzymać bezpłatny przewodnik z listą pracowników, oraz zaobserwuj profil, aby dowiedzieć się, jak wykorzystać AI w biznesie.",
    "funnel": "MoFu / BoFu (Generowanie Leadów i Konwersja)",
    "funnelFull": "MoFu / BoFu (Generowanie Leadów i Konwersja). Klasyczny, niezwykle skuteczny lejek konwersyjny typu Lead Magnet z automatyzacją odpowiedzi. Pokazuje ogromną, namacalną wartość w pierwszych sekundach i natychmiast monetyzuje uwagę widza poprzez zbieranie zaangażowania.",
    "insight": "Największa wartość marketingu w tej publikacji leży w zastosowaniu genialnej metafory. Zamiast sprzedawać nudne, techniczne pojęcie „paczki promptów” lub „zaawansowanych instrukcji systemowych”, autorka opakowała produkt jako „wirtualny zespół 31 pracowników”. Pokazanie konkretnych ról biznesowych (Project Manager, asystentka, sprzedawca) i przypisanie im realnych wyników (cały launch kampanii, planowanie tygodnia, segmentacja leadów) dramatycznie podnosi wartość postrzeganą oferty. Kluczem jest zmiana tożsamości klienta: z przemęczonego przedsiębiorcy piszącego komendy staje się on dumnym CEO zarządzającym swoją cyfrową firmą.",
    "adapt": "Zastosuj ten format 1:1 do dystrybucji swoich materiałów dla małych firm, tworząc mini-zespół AI dedykowany lokalnemu marketingowi. Twój hook: *„Zatrudniłem w Twojej małej firmie 5 darmowych specjalistów od marketingu internetowego.”* W treści tłumaczysz: Jeden odpowiada za lokalne SEO, drugi pisze posty na social media w Twoim stylu, trzeci optymalizuje reklamy Meta. Ty tylko zarządzasz nimi jak szef. Na końcu dajesz CTA: Skomentuj „MARKETING”, a wyślę Ci ich gotowe profile i instrukcje na DM.",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Content Plan",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-13",
    "source": "insta_content",
    "title": "70 umiejętności marketingowych w Claude",
    "link": null,
    "hook": "Mógłbym dosłownie pocałować właściciela firmy, który mi to pokazał.",
    "content": "Mógłbym dosłownie pocałować właściciela firmy, który mi to pokazał. Claude jest najgorszy w marketingu, nie potrafi tworzyć grafik. Ale... kliknij „wybierz konektory”, wybierz „niestandardowe konektory”, skopiuj to, wklej w Claude. To daje Claude'owi ponad 70 umiejętności marketingowych i generuje 200 gotowych do opublikowania reklam. Skomentuj „CLAUDE”.",
    "cta": "Skomentuj słowem „CLAUDE”, aby otrzymać dostęp do rozwiązania/instrukcji.",
    "funnel": "MoFu (Rozważanie / Przykłady zastosowania)",
    "funnelFull": "MoFu (Rozważanie / Przykłady zastosowania). Wykorzystuje mechanizm silnej kontrowersji i polaryzacji na początku (stwierdzenie, że hitowe narzędzie jest w czymś beznadziejne), aby po chwili zaoferować sekretne, zaskakujące rozwiązanie problemu.",
    "insight": "Publikacja wprost edukuje o najnowszych możliwościach technicznych modeli LLM – w tym przypadku o integracjach zewnętrznych (Custom Connectors / MCP). Z marketingowego punktu widzenia kluczowe jest operowanie gigantyczną, vręcz szokującą korzyścią (ponad 70 umiejętności marketingowych i aż 200 gotowych reklam) osiąganą za pomocą prostego, bezwysiłkowego działania („skopiuj i wklej”). Pokazanie, jak zaawansowane ograniczenia technologiczne narzędzia można łatwo ominąć jednym sprytnym trikiem, błyskawicznie buduje wiralowość i chęć przetestowania rozwiązania przez widza.",
    "adapt": "Wykorzystaj motyw „Sekretny trik naprawiający powszechny problem”. Nagraj swój ekran w bliskim kadrze i użyj hooka: *„Właściciele małych firm oszaleli, kiedy pokazałem im tę jedną ukrytą funkcję w Claude.”* Dalej pokaż, jak za pomocą prostej integracji no-code można spiąć model z darmowym narzędziem analitycznym, co automatycznie wyciąga strategię konkurencji i tworzy plan promocji na cały miesiąc. CTA: Skomentuj „SEKRET”, a prześlę Ci instrukcję.",
    "tags": [
      "Claude",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-14",
    "source": "insta_content",
    "title": "Śmieszny mem o subskrypcji Claude",
    "link": null,
    "hook": "Kiedy ona mówi: „właśnie straciłeś najlepszą rzecz w swoim życiu”, ale moja subskrypcja Claude jest nadal aktywna.",
    "content": "Kiedy ona mówi: „właśnie straciłeś najlepszą rzecz w swoim życiu”, ale moja subskrypcja Claude jest nadal aktywna.",
    "cta": "Brak bezpośredniego wezwania do działania w materiale (wideo o charakterze wyłącznie rozrywkowym/memicznym).",
    "funnel": "ToFu (Budowanie zasięgów, relacji i społeczności)",
    "funnelFull": "ToFu (Budowanie zasięgów, relacji i społeczności). Typowy format memiczny oparty na humorze sytuacyjnym, trendzie audio i estetycznych ujęciach z życia codziennego (lifestyle premium). Ma na celu zebranie masowych udostępnień i zapoczątkowanie dyskusji w komentarzach.",
    "insight": "Materiał pokazuje potęgę tzw. *inside jokes* (wewnętrznych żartów) specyficznych dla danej grupy docelowej. Pokazywanie bezgranicznego uwielbienia dla narzędzia biznesowego (Claude) i stawianie go wyżej niż relacje osobiste w komiczny sposób niesamowicie silnie buduje poczucie przynależności do społeczności „power-userów” sztucznej inteligencji. Dla Ciebie to sygnał, że Twoja marka nie musi być stale sztywna i czysto edukacyjna – wprowadzanie luźnych, memicznych akcentów mocno skraca dystans i humanizuje wizerunek profesjonalnego eksperta.",
    "adapt": "Zaadaptuj ten humorystyczny format, by ukazać realną ulgę, jaką AI przynosi zapracowanemu przedsiębiorcy. Użyje estetycznego przebitkowego wideo z tekstem: *„Kiedy agencja marketingowa mówi, że bez ich abonamentu za 5000 zł zbankrutujesz... ale Twoja subskrypcja Claude Pro za 20$ generuje lepsze teksty sprzedażowe i nie bierze wolnego.”* To świetny sposób na pokazanie alternatywy dla drogich usług marketingowych z przymrużeniem oka.",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Narzędzia AI",
      "Personal Branding",
      "Humor/Meme",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-15",
    "source": "insta_content",
    "title": "Ile kosztuje brak agenta AI",
    "link": null,
    "hook": "Dla ludzi, którzy myślą, że nie stać ich na agenta AI.",
    "content": "Dla ludzi, którzy myślą, że nie stać ich na agenta AI: Masz handlowca, który ręcznie obsługuje follow-upy z leadami przez 2 godziny dziennie. To 10 godzin w tygodniu, 40 godzin w miesiącu, 480 godzin w roku. Przy stawce 25 funtów za godzinę, to 12 000 funtów rocznie na same follow-upy. Agent AI robi to w 3 minuty za każdym razem, nie zapominając o niczym. Koszt agenta: 500 funtów. Koszt jego braku: 12 000 funtów. Nie płacisz za automatyzację. Płacisz za to, aby przestać wykrwawiać się finansowo na rzeczach, które system może zrobić lepiej. ROI sprzedaje się samo.",
    "cta": "Brak bezpośredniego, werbalnego wezwania do działania w samym tekście (cała siła uderzenia leży w matematyce i odesłaniu do opisu).",
    "funnel": "MoFu / BoFu (Rozważanie obiekcji / Twarda sprzedaż)",
    "funnelFull": "MoFu / BoFu (Rozważanie obiekcji / Twarda sprzedaż). Post bezlitośnie rozprawia się z najpopularniejszą obiekcją finansową klientów („nie mam na to budżetu”) za pomocą czystej, chłodnej matematyki biznesowej i pokazania stopy zwrotu z inwestycji (ROI).",
    "insight": "To absolutny fundament sprzedaży B2B dla małych firm. Klienci nigdy nie kupują „funkcji systemu”, „wygody automatyzacji” czy „zaawansowanego bota”. Oni płacą wyłącznie za zatrzymanie strat finansowych lub za radykalne cięcie kosztów operacyjnych. Pokazanie tzw. *Cost of Inaction* (kosztu zaniechania działania), czyli udowodnienie właścicielowi firmy, ile realnie kosztuje go trwanie w obecnym chaosie (12 000 funtów rocznie za błędy i czas pracownika versus 500 funtów za system), błyskawicznie eliminuje barierę ceny. Matematyka biznesowa zamyka sprzedaż sama, bez agresywnych technik perswazji.",
    "adapt": "Zastosuj tę strukturę wyliczeniową w realiach polskich małych firm i ich marketingu. Twój hook: *„Dla właścicieli firm, którzy myślą, że nie stać ich na automatyzację marketingu AI.”*Treść: Rozpisz na ekranie czarno na białym koszty – ręczne odpisywanie na zapytania ofertowe z reklam na Facebooku zajmuje właścicielowi lub pracownikowi 1,5 godziny dziennie. Policz to przez stawkę godzinową i dodaj koszt utraconych klientów, którzy nie dostali odpowiedzi w 5 minut i poszli do konkurencji. Dajesz podsumowanie: Koszt wdrożenia automatycznego asystenta AI to grosze, koszt jego braku to tysiące złotych miesięcznie w utraconych zyskach. Nie płacisz za technologię, płacisz za uszczelnienie biznesu.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-16",
    "source": "insta_content",
    "title": "Pierwszy na świecie marketer AI",
    "link": null,
    "hook": "To zastąpiło marketing. To premierowy na świecie marketer AI.",
    "content": "To zastąpiło marketing. To pierwszy na świecie marketer AI. Wystarczy wpisać tutaj adres strony internetowej, a program automatycznie przeanalizuje głos Twojej marki. Robi wszystko: kampanie reklamowe, pisanie scenariuszy, konwertujące teksty, znajduje dopasowanie do influencerów, a nawet realizuje wysyłkę e-mailową. Head nie tylko tworzy reklamy, ale zarządza nimi na autopilocie, jednocześnie testując i skalując to, co działa, odkrywając marketing dla grup odbiorców, które firmy biorą pod uwagę. Nie zatrudniasz tylko narzędzia, zatrudniasz zespół marketingu influencerskiego, elitarnego marketera od cold maili i dyrektora marketingu (CMO) w jednym. Ten agent AI wygenerował już ponad 500 milionów dolarów przychodu z automatycznych kampanii. Skomentuj „tool”, aby uzyskać dostęp.",
    "cta": "Skomentuj słowem „tool”, aby uzyskać dostęp do narzędzia.",
    "funnel": "MoFu / BoFu (Rozważanie i generowanie leadów)",
    "funnelFull": "MoFu / BoFu (Rozważanie i generowanie leadów). Materiał w spektakularny sposób prezentuje gotową platformę, demonstruje jej kluczowe funkcje bezpośrednio na nagraniu ekranu i natychmiast monetyzuje uwagę widza poprzez zbieranie komentarzy intencyjnych (lejek automatyzacji wiadomości prywatnych).",
    "insight": "Prezentacja oprogramowania jako „kompletnego zespołu ekspertów w cenie jednego narzędzia” drastycznie podnosi jego wartość postrzeganą w oczach klienta. Właściciele małych firm nie chcą uczyć się obsługi kolejnych skomplikowanych paneli – oni szukają gotowych efektów biznesowych (wyszukanych influencerów, napisanych tekstów, wysłanych maili). Wykorzystanie ogromnego społecznego dowodu słuszności (500M+ przychodu) błyskawicznie zbija obiekcje dotyczące skuteczności sztucznej inteligencji w marketingu.",
    "adapt": "Jako konsultant AI dla małych firm możesz nagrać analogiczny, dynamiczny przegląd ekosystemu narzędzi lub własnego, autorskiego asystenta, którego wdrażasz u klientów. Twój hook: *„Ten system zastąpi cały dział marketingu w Twojej lokalnej firmie. Wklejasz link do swojej strony, a AI robi resztę.”* Pokaż na ekranie proces automatycznego generowania lejka dla wybranej niszowej firmy i zakończ CTA: „Skomentuj LEJEK, a wyślę Ci instrukcję, jak wdrożyć to u siebie”.",
    "tags": [
      "Agenci AI",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-17",
    "source": "insta_content",
    "title": "Przewodnik OpenAI po agentach AI",
    "link": null,
    "hook": "Przewodnik od OpenAI do tworzenia agentów AI.",
    "content": "Przewodnik od OpenAI do tworzenia agentów AI. Praktyczny przewodnik po budowaniu agentów. Wpisz hasło „AI” i odbierz dokument.",
    "cta": "Wpisz hasło „AI” w komentarzu, aby automatycznie odebrać dokument.",
    "funnel": "MoFu / BoFu (Generowanie leadów)",
    "funnelFull": "MoFu / BoFu (Generowanie leadów). Wybitnie skuteczny, czysty format typu Lead Magnet. Wykorzystuje autorytet i oficjalne materiały technologicznego lidera, aby wywołać lawinę zaangażowania w sekcji komentarzy i przenieść rozmowę do sekcji wiadomości prywatnych.",
    "insight": "Odbiorcy biznesowi czują ogromny głód wiedzy pochodzącej bezpośrednio „u źródła”. Kiedy OpenAI wydaje oficjalne instrukcje dotyczące tworzenia agentów, materiał ten automatycznie zyskuje status bezdyskusyjnego standardu rynkowego. Dystrybucja takich oficjalnych dokumentów jako pierwszy twórca w polskiej niszy błyskawicznie buduje pozycję lidera opinii i pozwala w kilka dni zbudować potężną bazę subskrybentów na DM lub liście e-mailowej.",
    "adapt": "Przechwyć oficjalne, darmowe raporty rynkowe lub dokumentacje techniczne i zaoferuj ich uproszczoną, przetłumaczoną wersję dla małych firm. Twój hook: *„OpenAI wydało oficjalny, tajny przewodnik, jak firmy mogą zastąpić powtarzalną pracę agentami AI. Przetłumaczyłem go i wyciągnąłem wnioski dla małych firm. Skomentuj RAPORT, a wyślę Ci go na DM.”*",
    "tags": [
      "Agenci AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-18",
    "source": "insta_content",
    "title": "Przewodnik Google po agentach AI dla startupów",
    "link": null,
    "hook": "Google wydało szczegółowy przewodnik dla startupów budujących agentów AI.",
    "content": "Google wydało szczegółowy przewodnik dla startupów budujących agentów AI. Spis treści: Kluczowe pojęcia dotyczące agentów AI, Architektura systemów agentowych, Jak budować agentów, Wdrażanie i monitorowanie agentów.",
    "cta": "Brak bezpośredniego wezwania do działania w materiale wideo (funkcja czysto informacyjno-newsowa).",
    "funnel": "ToFu / MoFu (Świadomość i śledzenie trendów rynkowych)",
    "funnelFull": "ToFu / MoFu (Świadomość i śledzenie trendów rynkowych). Post wykorzystuje świeży news technologiczny od światowego giganta, podając go w bardzo lekkiej, strawnej i angażującej formie wizualnej (zastosowanie memu reakcyjnego pod tekstem).",
    "insight": "Serwowanie ciężkiej, technicznej i specjalistycznej wiedzy (jak oficjalny przewodnik inżynieryjny Google Cloud) wymaga przełamania formy, by nie znudzić odbiorcy w social mediach. Połączenie poważnego nagłówka z zabawnym, dynamicznym materiałem wideo lub memem na dole ekranu drastycznie podnosi wskaźnik zatrzymania uwagi (retention rate). Pozwala to budować ekspercki wizerunek osoby „dobrze poinformowanej”, bez wpadania w ton nudnego wykładowcy.",
    "adapt": "Bądź pierwszą osobą, która tłumaczy wielkie wydarzenia technologiczne na język korzyści małego, lokalnego biznesu. Twój hook: *„Google właśnie wypuściło system automatyzacji, który na zawsze zmieni marketing małych firm. Oto co to oznacza dla Twojego budżetu.”* Pokaż fragment dokumentu, pod spodem umieść mema obrazującego przerażenie przedsiębiorców technologią, po czym w opisie podaj 3 proste wnioski i uspokajające rozwiązanie.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Personal Branding",
      "Humor/Meme",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-19",
    "source": "insta_content",
    "title": "Pięć zmysłów dla Claude",
    "link": null,
    "hook": "„Claude nie potrafi oglądać wideo, nie potrafi przeglądać postów w mediach społecznościowych, a każdy czat zaczyna się od zera. Więc dałem mu pięć zmysłów: oczy, uszy, pamięć, instynkt i smak.”",
    "content": "Wrzucam dowolną rolkę z IG do czatu. Wpisuję te trzy litery. Teraz Claude ją ogląda, rozbija całe wideo w 15 sekund. Spójrz na to. Widzi hook, zakłócenie wzorca, dokładną klatkę, na której ludzie przestają przewijać, a następnie zapisuje to w moim drugim mózgu. Karmię Claude'a treściami na żywo z Instagrama, TikToka, YouTube'a, reklam na Facebooku, Reddita, LinkedIna, Twittera i Perplexity. Widzę, co robi top 1%. Szybciej miksuję pomysły. To jest to, co już działa, a na nie jakaś halucynowana papka AI. Wszystko jest zorganizowane na tej wizualnej planszy. Więc jutro, kiedy wrócę, Claude pamięta, że to jest pięć zmysłów i 1 drugi mózg. Uruchom to na chwilę, a zyskasz szósty zmysł do tego, co zaraz zadziała.",
    "cta": "„Zapisz się na premierę, a wyślę Ci łącznik.”",
    "funnel": "BoFu – bezpośrednia rekrutacja na listę oczekujących gotowego produktu",
    "funnelFull": "BoFu – bezpośrednia rekrutacja na listę oczekujących gotowego produktu.",
    "insight": "**MEGA ANALIZA:** Dla Twojej niszy (AI i marketing dla małych firm) ten post to kopalnia złota pod kątem pozycjonowania oferty. Kluczem jest uderzenie w potężny ból rynku: ludzie mają dość „papki AI” (AI slop) i generycznych tekstów z ChatGPT. Pokazujesz im, że wartość AI nie polega na bezmyślnym generowaniu masowych postów, ale na **inteligentnej inżynierii wstecznej tego, co już działa u konkurencji**. Małe firmy nie mają budżetów na agencje badające rynek – uczysz ich, jak użyć Claude'a jako darmowego analityka, który w 15 sekund wyciąga strukturę wiralowych rolek z ich branży i pozwala im „miksować pomysły szybciej” na bazie realnych danych, a nie domysłów.",
    "adapt": "Wykorzystaj schemat kontrataku na wady AI: powiedz „ChatGPT jest ślepy na trendy, więc stworzyłem system, który...”. Głównym clue jest sprzedaż „drugiego mózgu do marketingu” – pokaż małym firmom, jak spiąć proste narzędzia, by AI pamiętało ich markę i analizowało konkurencję za nich.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-20",
    "source": "insta_content",
    "title": "Jak faktycznie zarobić na umiejętności AI",
    "link": null,
    "hook": "„99% ludzi przewinie to wideo, ponieważ nie zamierzam powiedzieć Ci, jakiej umiejętności AI powinieneś się uczyć.”",
    "content": "Nie dam Ci listy top 10 najgorętszych umiejętności AI, które zapiszesz i do których nigdy nie wrócisz. Zamiast tego powiem Ci, jak faktycznie możesz sprzedać umiejętność AI firmie. Bo to właśnie oddziela hobbystów od właścicieli biznesów. Widzisz, rzeczą, którą musisz zrozumieć, jest to, że możesz zamienić każdą umiejętność AI w biznes, o ile sprzedajesz ją ludziom, którzy jej potrzebują. Pakujesz ją we właściwy sposób i ma ona jasny, zdefiniowany rezultat, w którego osiągnięciu faktycznie pomagasz ludziom. Mam na myśli, to może być automatyzacja, chatbot, budowanie systemów, UTC, to naprawdę nie ma znaczenia. Więc oto, co faktycznie musisz teraz zrobić. Po pierwsze, wybierasz umiejętność AI. Jakąkolwiek umiejętność, to naprawdę nie ma znaczenia. Jeśli chcesz listę umiejętności, z których możesz wybierać, skomentuj poniżej słowem „daj mi”, a wyślę Ci jedną. Następnie, gdy masz już swoją umiejętność, oto o czym chcesz pomyśleć. W jakim rynku mam nieuczciwą przewagę, do którego chcę sprzedawać? Jakie są niektóre z problemów, które ma rynek, do którego chcę sprzedawać, za których rozwiązanie zapłaciliby dobre pieniądze? I jak mogę zastosować moją umiejętność AI, aby rozwiązać ten problem? Widzisz, to co tutaj robisz, to nie bierzesz swojego kawałka układanki i nie próbujesz wcisnąć go w przestrzeń, która tak naprawdę nie pasuje. Zamiast tego identyfikujesz przestrzeń, która już istnieje, i budujesz w niej kawałek układanki. I dam Ci dobry przykład. Ten gość to Kir, absolutny czarodziej AI, jeśli chodzi o generowanie obrazów. I co zrobił? Zapytał samego siebie: „Do jakiego rynku chcę sprzedawać?”. Wybrał marki suplementów. A potem pomyślał: „Jaki problem mają marki suplementów?”. Zdał sobie sprawę, że wydają dużo pieniędzy na próbę dowiedzenia się, jakie są zwycięskie reklamy. I tak pomyślał: „Jak mogę im pomóc?”. A potem zbudował usługę wokół pomagania markom suplementów w znajdowaniu zwycięskich reklam 10 razy szybciej, obcinaniu kosztów i tym samym zwiększaniu ich zysków. I ten gość zarabia teraz ponad 30 tysięcy miesięcznie. I rzecz w tym, że mógł zrobić zupełnie inną rzecz z inną umiejętnością na innym rynku, ponieważ rozumie ramę, której musi użyć. I dlatego nie musisz wiedzieć, jaka jest najlepsza umiejętność AI do nauki. Musisz po prostu wybrać jedną, a następnie nauczyć się ramy, która pomoże Ci na niej zarabiać.",
    "cta": "„skomentuj poniżej słowem „daj mi”, a wyślę Ci jedną [listę].”",
    "funnel": "MoFu – edukacja rynkowa połączona z bardzo silnym generowaniem leadów przez komentarze",
    "funnelFull": "MoFu – edukacja rynkowa połączona z bardzo silnym generowaniem leadów przez komentarze.",
    "insight": "**MEGA ANALIZA:** To jest absolutny fundament dla Twojej działalności. Twórca podaje gotową strategię, jak małe firmy powinny wdrażać AI. Większość przedsiębiorców popełnia błąd: uczy się losowych narzędzi i próbuje „wcisnąć” je na siłę do firmy. Ty musisz ich nauczyć odwrócenia tego procesu: najpierw mapujemy palący problem biznesowy (np. drogie reklamy, brak czasu na odpisywanie klientom), a potem dopasowujemy pod to konkretną automatyzację jako brakujący element układanki. Sprzedawaj małym firmom **rezultat** (cięcie kosztów, 10x szybsze działanie), a nie samą technologię AI, bo za rezultaty płaci się chętnie duże pieniądze.",
    "adapt": "Użyj uderzenia w zbieraczy darmowych materiałów: „Przestań zapisywać darmowe prompty, z których nigdy nie skorzystasz”. Zastosuj strukturę case-study (Rynek -> Problem -> Rozwiązanie przez AI -> Wynik finansowy) i zaoferuj w komentarzu checklistę audytu problemów w małej firmie.",
    "tags": [
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-21",
    "source": "insta_content",
    "title": "Submagic: pożegnaj montażystę wideo",
    "link": null,
    "hook": "„Pożegnaj się ze swoim montażystą, ponieważ ta strona właśnie wypuściła funkcję, która używa AI do cięcia Twoich wideo na pionowe klipy z niestandardowymi napisami w sekundy.”",
    "content": "Ta strona to Submagic i właśnie wypuścili funkcję magicznych klipów, gdzie możesz przesłać swoje wideo. Następnie możesz po prostu zobaczyć, że rozbija je na osi czasu, dając Ci opis tego, co dzieje się w każdym klipie i rozbiło to na 11 wiralowych klipów. Teraz możesz po prostu dodać napisy, których używałem w wielu moich wideo w przeszłości. Następnie możesz po prostu przejść do sedna i użyć ich edytora wideo, aby zmienić aspekty wideo, aby dostosować je tak, jak chcesz.",
    "cta": "„Jeśli chcesz mieć do tego dostęp, po prostu wpisz AI w komentarzach, a wyślę Ci link.”",
    "funnel": "MoFu/BoFu – demonstracja konkretnej funkcji narzędzia z prostym lejkiem na słowo kluczowe",
    "funnelFull": "MoFu/BoFu – demonstracja konkretnej funkcji narzędzia z prostym lejkiem na słowo kluczowe.",
    "insight": "**MEGA ANALIZA:** Ten format pokazuje, jak błyskawicznie zdejmować z małych firm paraliż przed działaniem. Największą barierą w marketingu dla małego biznesu jest brak czasu i wysoki koszt produkcji (np. zatrudnienie montażysty). Kiedy pokazujesz im narzędzie, które „w sekundy” robi z jednego długiego nagrania 11 gotowych postów z opisami i napisami, uderzasz w ich najczulszy punkt – oszczędność zasobów. Wniosek dla Ciebie: recenzując jakiekolwiek narzędzie AI dla swoich odbiorców, musisz pokazać interfejs w akcji (efekt „wow” na ekranie) oraz natychmiastowe przełożenie na oszczędność pieniędzy w ich portfelu.",
    "adapt": "Stwórz wideo z hookem: „Zwolnij swoją agencję od social mediów, bo to narzędzie robi...”. Pokaż nagranie ekranu, jak w kilka sekund generujesz gotowy materiał marketingowy dla lokalnego biznesu (np. fryzjera czy warsztatu) i zbieraj leady w komentarzu przez proste hasło.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-22",
    "source": "insta_content",
    "title": "Darmowy zestaw narzędzi AI kontra płatny",
    "link": null,
    "hook": "„ChachiBT 20 dolarów miesięcznie. Perplexity 0 dolarów miesięcznie.”",
    "content": "„ChachiBT 20 dolarów miesięcznie. Perplexity 0 dolarów miesięcznie. 11 Labs 22 dolary miesięcznie. Speechma 0 dolarów miesięcznie. Design AI 29 dolarów miesięcznie. Gamma 0 dolarów miesięcznie. Madness 39 dolarów miesięcznie. Genpark 0 dolarów miesięcznie. Canva 13 dolarów miesięcznie. MS Designer 0 dolarów miesięcznie. Opus Clips 30 dolarów miesięcznie. Twoshorts AI 0 dolarów miesięcznie.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu – format budujący masowy zasięg na bazie prostego zestawienia kosztów",
    "funnelFull": "ToFu – format budujący masowy zasięg na bazie prostego zestawienia kosztów.",
    "insight": "**MEGA ANALIZA:** Dla małych firm, które dopiero raczkują w świecie marketingu AI, barierą wejścia numer jeden jest strach przed kosztami. Przedsiębiorcy kalkulują subskrypcje: ChatGPT, Canva, 11Labs, narzędzia wideo – i nagle wychodzi z tego spora kwota miesięcznie. Ta publikacja dostarcza Ci genialnego argumentu edukacyjnego: pokazuje, że zaawansowane AI można wdrożyć w biznesie całkowicie bezbudżetowo. Zamiast płacić za drogie ekosystemy, mała firma może złożyć darmowy tech-stack marketingowy: szukać wiedzy przez Perplexity, generować prezentacje w Gamma, a grafiki do social mediów tworzyć w Microsoft Designer. Twoim zadaniem jest uświadomić im, że brak budżetu na starcie nie jest już wymówką do ignorowania automatyzacji.",
    "adapt": "Stwórz dynamiczne wideo zestawiające drogie oprogramowanie marketingowe z darmowymi alternatywami AI stworzonymi specjalnie dla lokalnych przedsiębiorców. Głównym clue jest pokazanie realnej oszczędności finansowej: „Nie wydawaj fortuny na start – oto darmowe zamienniki AI, które zrobią to samo za zero złotych”.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-23",
    "source": "insta_content",
    "title": "Buduj workflows, nie agentów AI",
    "link": null,
    "hook": "„Proszę, przestańcie budować agentów AI. Budujcie procesy robocze (workflows).”",
    "content": "„Wszyscy próbują budować te w pełni zautomatyzowane, kompleksowe agenty. Ale oto, z czego większość ludzi nie zdaje sobie sprawy. Większości zadań nie da się w pełni zautomatyzować. Wciąż wymagają one oceny, zatwierdzenia lub kontekstu. W przeciwnym razie wszystko się sypie. Dlatego procesy robocze (workflows) to miejsce, gdzie są teraz pieniądze. Proces roboczy automatyzuje nudne części, które faktycznie można w pełni zautomatyzować. Zbieranie danych, research, a następnie przekazanie tego człowiekowi ze wszystkimi dokładnymi informacjami, których faktycznie potrzebuje, aby dokończyć pracę bez zastanawiania się. Za to właśnie płacą właściciele firm. Nie za agenta AI, który próbuje zastąpić ludzi, ale za proces roboczy, który sprawia, że człowiek jest 10 razy szybszy.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "MoFu – ekspercka edukacja, która prostuje błędne myślenie rynku i buduje silny autorytet",
    "funnelFull": "MoFu – ekspercka edukacja, która prostuje błędne myślenie rynku i buduje silny autorytet.",
    "insight": "**MEGA ANALIZA:** To jest absolutny game-changer pozycjonowania Twoich usług doradczych lub szkoleniowych. Właściciele małych firm boją się AI, ponieważ żyją w przeświadczeniu, że technologia ma całkowicie zastąpić człowieka, co rodzi lęk przed błędami, halucynacjami bota i utratą kontroli nad klientem. Ten post daje Ci narzędzie do rozbrojenia tej bomby. Musisz uczyć rynki, że prawdziwy zysk leży w budowaniu kontrolowanych przepływów pracy (workflows). AI ma wykonywać czarną, powtarzalną robotę – zbierać dane, robić wstępny research, pписать szkice – a ostateczna decyzja, kontekst i „kliknięcie zatwierdź” zawsze należą do człowieka. W ten sposób zdejmujesz z przedsiębiorcy strach, a dajesz mu obietnicę 10-krotnego przyspieszenia pracy jego zespołu.",
    "adapt": "Wykorzystaj uderzenie inżynieryjne: „Przestań szukać automatycznych botów, które zrobią wszystko za Ciebie – to prosta droga do wpadki”. Głównym clue jest edukowanie małych firm, aby używały AI jako asystenta przygotowującego idealne dane dla człowieka, a nie jako samodzielnego decydenta.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-24",
    "source": "insta_content",
    "title": "Claude Code montuje filmy i generuje miniatury",
    "link": null,
    "hook": "„To wideo rozwaliło mi mózg. On używa Claude Code do budowania automatyzacji, które same montują dla niego filmy, zbierają wiralowe pomysły i generują miniatury.”",
    "content": "„Zostań ze mną na 60 sekund, bo zaraz rozwalę Ci mózg. Witaj z powrotem w serii Zarabianie na Technologii, gdzie dzielę się 30 sposobami w 30 dni. Po pierwsze, zbudował montażystę wideo AI. Jego prompt jest tak prosty jak: Chcę proces roboczy, który wycina ciszę i znajduje moje błędy. Claude wygenerował wszystkie skrypty w Pythonie, które wydają się dość skomplikowane, bo takie są. Wykorzystał neuronowe wykrywanie głosu, aby usunąć każdą przerwę dłuższą niż 0,5 sekundy. Jeśli pomyli linijkę, mówi po prostu słowo-klucz: wytnij, a AI automatycznie usuwa nieudany dubel. Obsługuje nawet korekcję kolorów i dodaje intro 3D. Jak, co? Następnie zbudował organizator wiralowych treści. Zlecił Claude'owi zbadanie najlepszych API do scrapowania YouTube'a i zbudowanie skryptów, które znajdują najlepsze cytaty przy użyciu systemu punktacji. Szuka filmów radzących sobie lepiej niż średnia kanału, dodaje mnożnik za świeżość i nakłada bonusowe punkty za niszę. Pobiera transkrypcję, podsumowuje hook i zrzuca wszystko do arkusza Google z wariantami tytułów. Potem miniatury AI. Wkleja link do miniatury, którą chce skopiować, a Claude podmienia jego twarz. Zwykle podmiany twarzy przez AI wyglądają bardzo dziwnie, ponieważ kąty się nie zgadzają. Zauważył to i poprosił Claude'a o rozwiązanie tego problemu. Rozwiązaniem jest użycie MediaPipe do przeanalizowania kąta twarzy na oryginalnej miniaturze i przeszukanie folderu z jego istniejącymi zdjęciami w celu znalezienia najbardziej pasującej pozy. To jest po prostu szalone. Za zbudowanie takiego systemu normalnie płaci się inżynierowi oprogramowania tysiące dolarów. Ale dzisiaj nic Cię nie powstrzymuje, tylko Twoja wola, by zacząć działać.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu/MoFu – niesamowity pokaz możliwości technologicznych, który silnie inspiruje i buduje potrzebę posiadania takich systemów",
    "funnelFull": "ToFu/MoFu – niesamowity pokaz możliwości technologicznych, który silnie inspiruje i buduje potrzebę posiadania takich systemów.",
    "insight": "**MEGA ANALIZA:** Kluczowy wniosek dla Twojej niszy to ostateczne rozbicie bariery technicznej u małych przedsiębiorców. Wiele firm uważa, że automatyzacje marketingu czy zaawansowane zbieranie danych wymagają drogich programistów i pisania kodu za tysiące dolarów. Ten przypadek udowadnia, że za pomocą modeli językowych (np. Claude Code) skomplikowane skrypty w Pythonie, zaawansowane analizy kątów twarzy czy automatyczne systemy wycinania wpadek w wideo na jedno słowo-klucz można wygenerować za pomocą zwykłego języka naturalnego. Pokazując takie systemy, uczysz właścicieli firm, że jedynym ograniczeniem jest ich własna wyobraźnia i gotowość do działania, a nie brak umiejętności programistycznych.",
    "adapt": "Przetłumacz ten format na realia małego biznesu, pokazując jak za pomocą AI tworzysz system, który całkowicie wyręcza ich w najtrudniejszych elementach marketingu (np. automatyczny reaserch konkurencji prosto do pliku Excel). Głównym clue jest udowodnienie, że skomplikowane technicznie zaplecze staje się banalnie proste dzięki odpowiedniemu promptowaniu.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-25",
    "source": "insta_content",
    "title": "Znowu uderzyłem w limity Claude'a",
    "link": null,
    "hook": "„Właśnie znowu uderzyłem w limity Claude'a.”",
    "content": "„Więc witam Was po tej stronie internetu, gdzie czekamy na zresetowanie tych limitów, ponieważ, jak wszyscy wiecie, nie ma mowy, żebym robił tę robotę ręcznie.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu – format relacyjny, bazujący na humorze i wspólnym doświadczeniu zaawansowanych użytkowników AI",
    "funnelFull": "ToFu – format relacyjny, bazujący na humorze i wspólnym doświadczeniu zaawansowanych użytkowników AI.",
    "insight": "**MEGA ANALIZA:** Choć post jest bardzo krótki, kryje w sobie genialną obserwację psychologiczną dotyczącą produktywności, którą możesz wykorzystać w marketingu dla małych firm. Pokazuje on moment, w którym człowiek tak bardzo przyzwyczaił się do potęgi i wygody oferowanej przez AI, że woli bezczynnie czekać na reset limitów systemowych, niż wrócić do wykonywania danej pracy w sposób tradycyjny i manualny. To doskonały dowód na to, jak automatyzacja zmienia standardy operacyjne – gdy raz wdrożysz wydajne narzędzia AI do marketingu czy obsługi klienta w małej firmie, powrót do ręcznego klepania maili czy postów staje się wręcz fizycznie nieakceptowalny. Wykorzystaj ten motyw, aby pokazać firmom, jak uzależniająco skuteczna jest automatyzacja.",
    "adapt": "Nagraj krótką, żartobliwą rolkę pokazującą, jak siedzisz z założonymi rękami i czekasz na odblokowanie ChatGPT, bo ręczne pisanie strategii marketingowej dla klienta wydaje się teraz stratą czasu. Głównym clue jest zilustrowanie, że praca z AI jest tak efektywna, że manualne wykonywanie powtarzalnych zadań po prostu przestaje mieć sens.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-26",
    "source": "insta_content",
    "title": "Sekret inwestowania w infrastrukturę AI",
    "link": null,
    "hook": "„Wszyscy gonią za startupami AI, ale 24-latek, który został zwolniony z OpenAI, mówi, że wszyscy szukają w złym miejscu.”",
    "content": "„Ta teza nazywa się świadomością sytuacyjną (situational awareness), zapakowana w 165-stronicowy plik PDF, który rozbiliśmy w zeszłym roku. Od tego czasu zamienił 225 milionów w 5,5 miliarda. Ale większość inwestorów wciąż o tym nie słyszała. A jeśli ma rację, AI przekształci każdy rynek, jaki znacie. I witajcie w szóstym dniu 50-dniowej szkoły surowego inwestowania. Pomagamy Wam stać się lepszymi inwestorami po 60 sekund na raz. Leopold Aschenbrenner mówi, że AGI – maszyny mądrzejsze od ludzi – mogą pojawić się do 2027 roku. A dzisiejszym wąskim gardłem nie jest oprogramowanie ani chipy, ale energia i infrastruktura. Podczas gdy wszyscy kupują Nvidię, Leopold pozbył się każdej posiadanej akcji. Zamiast tego stawia na kilofy i łopaty: ogniwa paliwowe, centra danych i sieci energetyczne. Bo jeśli widziałeś wszystko od środka w OpenAI, a Twoja narzeczona jest szefową sztabu u ich największego rywala, Anthropic, prawdopodobnie znasz wąskie gardło przed wszystkimi innymi. Barebones AI zmapowało jego portfolio i znalazło trzy poziomy możliwości. Po pierwsze, kto zasila AI? Nasze AI wskazało Bloom Energy. Budują ogniwa paliwowe, które dostarczają energię do centrów danych w 90 dni. W przeciwnym razie budowa nowej sieci zajmuje trzy lata. Po drugie, łączniki AI: Lumentum, Coherent, CoreWeave i Intel. Dostarczają sprzęt i łączność do uruchamiania dużych modeli AI. Po trzecie, nowe domy AI. Górnicy bitcoinów są teraz przekształcani w centra danych AI. Core Scientific, Cipher, Bit Deer. Oni już budowali pod kątem obliczeń o wysokiej intensywności, podczas gdy budowa nowych centrów danych zajmuje lata. To największa rotacja kapitału od czasów internetu. Większość inwestorów nie ma pojęcia, że to się dzieje. Barebones AI odkrywa okazje, których inni nie widzą.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu/MoFu – materiał edukacyjno-trendowy, budujący pozycję eksperta, który widzi głębsze zależności rynkowe niż przeciętny użytkownik",
    "funnelFull": "ToFu/MoFu – materiał edukacyjno-trendowy, budujący pozycję eksperta, który widzi głębsze zależności rynkowe niż przeciętny użytkownik.",
    "insight": "**MEGA ANALIZA:** Ta makroekonomiczna analiza niesie kluczową strategię dla małych firm i nowoczesnych marketerów – strategię inwestowania w „kilofy i łopaty” zamiast w samą gorączkę złota. Podczas gdy cały rynek ślepo goni za modnymi, nakładanymi na siebie aplikacjami i generycznymi startupami AI, prawdziwymi wygranymi będą ci, którzy kontrolują infrastrukturę i fundamenty. Przenosząc to na marketing małych firm: nie namawiaj ich na chwilowe trendy czy losowe boty. Pomóż im zbudować solidną infrastrukturę marketingową – czyste bazy danych klientów, spięte systemy CRM i zautomatyzowane procesy operacyjne, które będą gotowe na nadejście potężnych modeli AI (AGI). Prawdziwa rewolucja nastąpi bardzo szybko, a wygrają biznesy, które mają przygotowane fundamenty, a nie tylko ładne grafiki z AI.",
    "adapt": "Zastosuj ten intrygujący format do swojej niszy: „Wszyscy ekscytują się pisaniem postów przez ChatGPT, ale najlepsi marketerzy wiedzą, że prawdziwa rewolucja i pieniądze w małych firmach leżą zupełnie gdzie indziej”. Głównym clue jest pokazanie ukrytego wąskiego gardła w biznesie (np. braku poukładanych procesów wewnętrznych) i uświadomienie klientom, że automatyzacja AI zadziała tylko wtedy, gdy firma ma uporządkowaną infrastrukturę danych.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-27",
    "source": "insta_content",
    "title": "7 darmowych kursów AI od Anthropic",
    "link": null,
    "hook": "„Spędziłem cały weekend na robieniu siedmiu darmowych kursów AI od Anthropic, aby móc Wam powiedzieć dokładnie, w jakiej kolejności je realizować, bez względu na to, czy jesteście początkującymi w Claude, budujecie z AI, czy jesteście specjalistami ds. cyberbezpieczeństwa.”",
    "content": "„I moim zdaniem wszystkie są tego warte, ponieważ pojęcia są bardzo jasno wyjaśnione na przykładach. Więc skomentuj słowem anthropic, aby uzyskać link do kursów.”",
    "cta": "„Więc skomentuj słowem anthropic, aby uzyskać link do kursów.”",
    "funnel": "MoFu – klasyczne zbieranie wartościowych leadów poprzez dostarczenie darmowego, wyselekcjonowanego rozwiązania bolesnego problemu",
    "funnelFull": "MoFu – klasyczne zbieranie wartościowych leadów poprzez dostarczenie darmowego, wyselekcjonowanego rozwiązania bolesnego problemu.",
    "insight": "**MEGA ANALIZA:** Ten post to absolutny majstersztyk budowania zaufania poprzez kuratorstwo treści. Właściciele małych firm cierpią na chroniczny brak czasu – nie mają szans poświęcić całego weekendu na wertowanie darmowych kursów edukacyjnych od gigantów technologicznych. Kiedy robisz ten krok za nich, sprawdzasz jakość i dajesz im gotową instrukcję („w jakiej kolejności uczyć się narzędzi”), zdejmujesz z nich ogromny paraliż analityczny. Pozycjonujesz się w tym momencie jako uczciwy filtr w świecie przeładowanym informacjami, udowadniając, że zamiast kupować drogie, podejrzane kursy od „ekspertów z internetu”, warto korzystać z darmowych, oficjalnych źródeł dostarczanych bezpośrednio przez twórców technologii AI.",
    "adapt": "Wykorzystaj strukturę: „Przetestowałem za Ciebie 5 darmowych szkoleń z automatyzacji marketingu od gigantów technologicznych. Oto jedyne 2, które właściciel małej firmy musi faktycznie poznać”. Głównym clue jest zaoferowanie gotowej, darmowej selekcji materiałów edukacyjnych w zamian za konkretny komentarz (np. „anthropic”), co błyskawicznie buduje Twoją bazę potencjalnych klientów.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-28",
    "source": "insta_content",
    "title": "Inżynieria uprzęży: sekret dobrych agentów AI",
    "link": null,
    "hook": "„Wypróbowałeś Claude Code, ChatGPT, Codeex, Gemini, a Twój agent wciąż generuje śmieci.”",
    "content": "„W tym samym czasie zespoły składające się z zaledwie trzech osób dostarczają miliony linii kodu za pomocą tych samych agentów kodujących i zarabiają krocie. Co oni robią, czego Ty nie robisz? To na pewno nie kwestia modeli. Naukowcy z Princeton wzięli dokładnie to samo AI i uzyskali trzy razy lepszą wydajność, zmieniając coś, ale to nie miało nic wspólnego z modelem. Nie ruszali wag. Zmienili uprząż (harness). Uprząż to wszystko, co składa się na środowisko, w którym żyje agent, jak narzędzia, które może wywołać, jak przechowuje kontekst, jak kompresuje pamięć, jak wyłapywane są błędy. OpenAI dostarczyło milion linii kodu przy użyciu zaledwie trzech inżynierów, ponieważ zbudowali dokumentację, lintery, pętle zwrotne i narzędzia do obserwacji, które znacznie ułatwiły agentom wykonywanie dobrej roboty. Anthropic zbudował do tego system dwuagentowy. Jeden agent konfiguruje środowisko, podczas gdy drugi agent faktycznie buduje produkt. Ponieważ tak samo jak istoty ludzkie, even najlepsze modele potrzebują odpowiedniego środowiska, aby się rozwijać. Inżynieria uprzęży (harness engineering) to obecnie jedna z najważniejszych umiejętności w AI i nikt o tym nie mówi. Jeśli chcesz wiedzieć, jak zbudować własną uprząż, zostań z nami i możemy ją zbudować.”",
    "cta": "„Jeśli chcesz wiedzieć, jak zbudować własną uprząż, zostań z nami i możemy ją zbudować.”",
    "funnel": "MoFu – głęboka edukacja ekspercka, która prostuje błędne myślenie rynku i buduje silny autorytet",
    "funnelFull": "MoFu – głęboka edukacja ekspercka, która prostuje błędne myślenie rynku i buduje silny autorytet.",
    "insight": "**MEGA ANALIZA:** Koncepcja „inżynierii uprzęży” to absolutny święty Graal dla Twojego pozycjonowania w marketingu AI dla małych firm. Przedsiębiorcy masowo frustrują się technologią, ponieważ myślą, że wystarczy wpisać losowe hasło do ChatGPT, aby otrzymać genialną strategię, a w rezultacie dostają generyczną papkę. Ten materiał uczy Cię, jak uświadomić małym firmom, że sam model to tylko surowy silnik. Kluczem do sukcesu biznesowego jest zbudowanie wokół AI dedykowanego środowiska: precyzyjnego kontekstu firmy, bazy wiedzy o klientach, szablonów operacyjnych i pętli weryfikacji błędów. Przestań sprzedawać małym firmom pojedyncze, modne prompty – zacznij sprzedawać im całe systemy (uprzęże) operacyjne, które gwarantują powtarzalną i bezbłędną pracę AI w ich marketingu.",
    "adapt": "Wykorzystaj strukturę uderzającą w rozczarowanie wynikami: „Testujesz nowe modele AI, a efekty to wciąż marketingowe bzdury? Problem nie leży w modelach”. Głównym clue jest edukowanie właścicieli firm, że stabilna automatyzacja wymaga stworzenia dedykowanego ekosystemu danych firmy, w którym AI dostaje jasne wytyczne i narzędzia pomocnicze do bezbłędnej realizacji zadań.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-29",
    "source": "insta_content",
    "title": "Czujesz się sam, widząc potęgę AI?",
    "link": null,
    "hook": "„Jeśli jesteś osobą, która dostrzega teraz potęgę AI i czujesz się jak wyrzutek, ponieważ większość ludzi wokół Ciebie po prostu nie rozumie potęgi AI, nie jesteś sam.”",
    "content": "„Przez ostatnie półtora roku do 2 lat, kiedy pojawiła się ta cała technologia AI, mój świat jako inżyniera oprogramowania całkowicie się zmienił i zacząłem wykorzystywać AI do bardzo, bardzo szybkiego tworzenia projektów. Mój mózg był po prostu rozwalony i wszystko wokół mnie całkowicie się zmieniło. Ale życie wszystkich innych osób w moim życiu nie zmieniło się w ogóle. I tak dla mnie stało się to obsesją, aby wykorzystywać AI po prostu do usprawnienia mojego przepływu pracy, poprawy mojej produktywności, wypychania nowych produktów dla klientów, dla członków rodziny, dla siebie. I po prostu wpadłem w tę robaczywą dżunglę (wormhole) AI i piękna, które ono przynosi. I to po prostu rozwiązuje wszystkie moje punkty bólu związane z ciekawością. Mogę dosłownie nauczyć się wszystkiego i po prostu zrobić to, to, to, to i to. I ta pasja oraz obsesja są dzielone tylko z wybraną liczbą osób, ponieważ nie każdy jest w tej bańce lub w tej komorze ech, w której ja jestem. 99% ludzi po prostu nie rozumie jeszcze możliwości AI. A ci, którzy je rozumieją, wyraźnie tracą przez to sen i stają się tym ogarnięci.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu – budowanie społeczności, silne skrócenie dystansu i budowanie więzi emocjonalnej na poziomie psychologicznym",
    "funnelFull": "ToFu – budowanie społeczności, silne skrócenie dystansu i budowanie więzi emocjonalnej na poziomie psychologicznym.",
    "insight": "**MEGA ANALIZA:** Ten post celuje w ukryte poczucie osamotnienia u nowoczesnych przedsiębiorców i marketerów. W małych firmach bardzo często pojawia się jedna osoba (właściciel lub ambitny menedżer), która dostrzega potęgę automatyzacji AI, ale jej tradycyjne otoczenie, pracownicy lub partnerzy biznesowi podchodzą do tego sceptycznie lub z pełną ignorancją. Moźesz pozycjonować swoją markę nie jako zwykłego nauczyciela technologii, ale jako bezpieczną przestrzeń i społeczność dla „pozytywnie obsesyjnych” liderów innowacji. Pokazuj, że paranoja produktywności i chęć ucieczki tradycyjnym, powolnym rynkom to ogromna zaleta i przewaga konkurencyjna, a nie powód do poczucia wykluczenia.",
    "adapt": "Stwórz rolkę relacyjną opartą na kontraście społecznym: „Czujesz, że w Twojej firmie tylko Ty widzisz rewolucję automatyzacji AI, a reszta wciąż ręcznie przepisuje tabelki?”. Głównym clue jest zrzeszanie wokół siebie ambitnych właścicieli małych biznesów, którzy chcą przeskoczyć konkurencję i szukają lidera opinii, który nadaje na tych samych falach produktywności.",
    "tags": [
      "Automatyzacja",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-30",
    "source": "insta_content",
    "title": "Zostań operatorem AI dla innych",
    "link": null,
    "hook": "„Możliwość zostania operatorem AI dla ludzi, którzy po prostu nie zamierzają spędzać czasu na rozgryzaniu AI, jest niezrównana.”",
    "content": "„Pisałem o tym już wcześniej, ale byłem dzisiaj na spotkaniu z około 20 dyrektorami generalnymi (CEO) i wyjaśniałem im, jak stworzyć playbook, oraz fakt, że muszą rozpisać swoje procesy. I przysięgam, że doprowadziłem ich do takiego stresu z powodu tej całej szczegółowej pracy i, szczerze mówiąc, operacji, jakich wymaga sprawienie, by AI wykonywało pracę konsekwentnie i niezawodnie. Potem na koniec mówię im o tym, że istnieją te wszystkie różne role i oni nie muszą ich pełnić. Mogą być wizjonerami i mogą mieć kogoś innego, kto będzie operatorem.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "MoFu – uświadamianie wielkości problemu operacyjnego (stres właściciela) i pozycjonowanie roli zewnętrznego rozwiązania",
    "funnelFull": "MoFu – uświadamianie wielkości problemu operacyjnego (stres właściciela) i pozycjonowanie roli zewnętrznego rozwiązania.",
    "insight": "**MEGA ANALIZA:** To jest absolutna podstawa do redefinicji Twojej oferty i windowania stawek. Największym błędem w doradztwie AI dla małych firm jest próba zmuszenia zapracowanego właściciela biznesu do tego, by sam stał się ekspertem technicznym i inżynierem promptów. Rozpisywanie procedur, testowanie narzędzi i mapowanie procesów wywołuje u nich paraliż i potężny stres. Wykorzystaj ten wgląd: sprzedawaj im rolę „Wizjonera”, który ma jedynie określić cel biznesowy, a siebie pozycjonuj jako zewnętrznego „Operatora AI”, który bierze cały ten techniczny i operacyjny ból głowy na swoje barki. Przedsiębiorcy zapłacą premium za to, że ktoś zdejmie z nich konieczność wgryzania się w detale technologiczne.",
    "adapt": "Zastosuj schemat uwalniania głowy szefa: „Twoim zadaniem jako właściciela firmy jest rozwijanie biznesu, a nie ślęczenie nad konfiguracją AI. Oto dlaczego potrzebujesz operatora”. Głównym clue jest sprzedaż świętego spokoju oraz niezawodnego działania systemów marketingowych bez angażowania cennego czasu dyrektora.",
    "tags": [
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-31",
    "source": "insta_content",
    "title": "Strona internetowa za 2 dolary miesięcznie",
    "link": null,
    "hook": "„Nielegalne sekrety biznesowe, których nie powinieneś znać, część dziewiąta. Jeśli wydajesz więcej niż 2 dolary miesięcznie na swoją stronę internetową, dajesz się naciągać.”",
    "content": "„Mówię o Tobie. Wix, Squarespace, GoHighLevel, WordPress, Lead Pages, ClickFunnels. Krok pierwszy, zrobisz zrzut ekranu tego promptu, ponieważ pozwoli Ci on skopiować Twoją stronę internetową za pomocą jednego promptu na Twój komputer, cała strona zapisana dla Claude do Vibe Code, i odbudować ją oraz dostosować w dowolny sposób. Nie potrzebujesz programisty. On może odbudować całą Twoją stronę ze wszystkimi automatyzacjami, które chcesz, za darmo. To jest prompt, który zeskrobuje każdą stronę internetową. Zrzut ekranu. Następnie przejdziesz do Hostinger i zapiszesz się na ten pakiet, w którym dostajesz trzy strony internetowe za 3 dolary miesięcznie. I nie martw się, jeśli nigdy wcześniej nie kodowałeś. W tę sobotę prowadzę warsztaty nie tylko o tym, jak za pomocą Vibe Code stworzyć swoją stronę internetową, ale jak zbudować AI CRM i generator treści do mediów społecznościowych bez żadnych umiejętności kodowania. Przyjdź jako początkujący, a na samym końcu będziesz dokładnie wiedzieć, jak zbudować dowolną aplikację i dodać do niej dowolne AI, abyś mógł odciąć subskrypcje, zaoszczędzić setki dolarów miesięcznie. Skomentuj słowo Claude, a wyślę Ci”",
    "cta": "„Skomentuj słowo Claude, a wyślę Ci [link]”",
    "funnel": "BoFu – bezpośrednie zaproszenie na wydarzenie edukacyjne z twardą obietnicą finansową i zbieraniem leadów przez słowo kluczowe",
    "funnelFull": "BoFu – bezpośrednie zaproszenie na wydarzenie edukacyjne z twardą obietnicą finansową i zbieraniem leadów przez słowo kluczowe.",
    "insight": "**MEGA ANALIZA:** Dla małych i lokalnych firm cięcie kosztów stałych to najszybszy sposób na zwiększenie rentowności. Przedsiębiorcy co miesiąc płacą wysokie abonamenty za kreatory stron, systemy CRM i platformy do marketingu, co mocno obciąża ich budżety. Ta publikacja pokazuje potężną dźwignię: uświadamiając im, że dzięki nowym metodom (jak sterowanie kodem za pomocą języka naturalnego w Claude) mogą stworzyć własne, spersonalizowane narzędzia za ułamek ceny, dotykasz ich portfela. Edukuj małe firmy, jak dzięki sztucznej inteligencji mogą odciąć comiesięczne, drogie subskrypcje – to pozycjonuje Cię jako doradcę, który generuje realne oszczędności finansowe w ich strukturach.",
    "adapt": "Stwórz wideo oparte na finansowym szoku: „Przestań przepłacać za drogie systemy do marketingu i strony – to narzędzie AI zbuduje je dla Twojej firmy za grosze”. Głównym clue jest zaoferowanie konkretnego skryptu lub zaproszenia na Twój darmowy webinar w zamian za komentarz, pokazując natychmiastowe obniżenie kosztów operacyjnych.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-32",
    "source": "insta_content",
    "title": "Trenowany skill do pisania viralowych scenariuszy",
    "link": null,
    "hook": "„Jeśli jesteś twórcą, funkcja squad zaoszczędzi Twój czas, a także pomoże Ci zwiększyć liczbę wyświetleń i obserwujących.”",
    "content": "„What if I told you you won't have to struggle with your scripts anymore? I've spent hours training that skill so that for you, it will just take a second just to upload it. This skill will help you write scripts with good hooks, retention loops, everything else that you need. It will consider your niche and your target audience before writing a script as you should. Comment community and join. The skill is already there. So all you have to do is just to download it, upload it to Claude and enjoy writing scripts that will actually perform.”",
    "cta": "„Skomentuj community i dołącz.”",
    "funnel": "MoFu/BoFu – dystrybucja gotowego, bezpłatnego zasobu eksperckiego w celu pozyskania zaangażowanych członków do własnej społeczności",
    "funnelFull": "MoFu/BoFu – dystrybucja gotowego, bezpłatnego zasobu eksperckiego w celu pozyskania zaangażowanych członków do własnej społeczności.",
    "insight": "**MEGA ANALIZA:** Regularny i skuteczny marketing treści przeraża właścicieli małych firm, ponieważ nie potrafią pisać angażujących tekstów, nie znają psychologii tworzenia hooków i pętli uwagi, a proces ten zajmuje im całe dnie. Ta publikacja ujawnia genialny format magnetyczny: zamiast dawać ludziom suchą wiedzę z serii „jak pisać posty”, twórca daje im gotowe, spersonalizowane mikro-narzędzie (wytrenowany plik z instrukcjami dla Claude'a), które odwala całą robotę w sekundę. Pakując swoje unikalne know-how w łatwe do wdrożenia szablony AI, zdejmujesz z barków małych firm cały ciężar kreatywny i błyskawicznie budujesz bazę lojalnych klientów.",
    "adapt": "Przetłumacz ten mechanizm na swój grunt: „Wytrenowałem Claude'a, aby pisał posty sprzedażowe dostosowane pod polskie małe firmy. Skomentuj [hasło], aby otrzymać ten darmowy szablon”. Głównym clue jest dawanie gotowego rozwiązania skomplikowanego problemu marketingowego w zamian za dołączenie do Twojego lejka.",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-33",
    "source": "insta_content",
    "title": "PDF stworzony przez Claude, który zarabia",
    "link": null,
    "hook": "„Więc poprosiłem Claude AI o stworzenie dla mnie pliku PDF, który zarabia od 1 tysiąca do 5 tysięcy. Zobacz to.”",
    "content": "„Ten PDF tutaj to przewodnik po tym, jak uczyć się do certyfikatu instruktora pilatesu. Zarobił 5,7 tysiąca, a każdy PDF kosztuje 43,99 dolara. Używając agentów Claude AI, zamierzam wykorzystać ich do przeszukania internetu w celu znalezienia wiarygodnych źródeł i wszystkich informacji, jakie znam o tym, jak zdać certyfikat z pilatesu, i zapakować to w PDF, który również moglibyśmy sprzedać. Nawet w tej niszowej branży pilatesu, jak widać na Google, trend rośnie. Używając Claude, jak widać, zleciłem agentom AI przeszukanie YouTube i internetu na temat tego, jak zdać przewodnik instruktora pilatesu. Powiedziałem mu, żeby napisał mi przewodnik, jak zdać certyfikat z pilatesu, przewodnik do nauki dla początkujących. I jak widać, tworzy dla mnie przewodnik w PDF, który zacznę sprzedawać. Mogę to faktycznie pozycjonować organicznie bez reklam. Słowo kluczowe „przewodnik do nauki pilatesu” na Etsy ma tak niską konkurencję, że mogę dosłownie uplasować się na pierwszej stronie. Będę potrzebować naprawdę ładnych zdjęć, aby sprzedać ten przewodnik. Więc powiedziałem Claude, żeby zrobił mi miniaturkę. Jak widać, teraz ją tworzy. I dzięki AI, oto miniaturka, której użyję do marketingu mojego PDF i będę go sprzedawać w ten sposób obok konkurentów. Tak właśnie używam Claude do tworzenia zyskownych plików PDF. Właściwie zarobiłem siedmiocyfrowe kwoty na sprzedaży nudnych plików PDF. Skomentuj info poniżej. Wyślę wideo na ten temat.”",
    "cta": "„Skomentuj info poniżej. Wyślę wideo na ten temat.”",
    "funnel": "MoFu/BoFu – generowanie leadów na darmowe wideo za pomocą namacalnego, zyskownego case study",
    "funnelFull": "MoFu/BoFu – generowanie leadów na darmowe wideo za pomocą namacalnego, zyskownego case study.",
    "insight": "**MEGA ANALIZA:** Dla małych firm, które rozpaczliwie szukają dodatkowych źródeł dochodu lub chcą przyciągać klientów bez budżetu, ten format to idealny dowód na to, jak monetyzować wąskie mikro-nisze rynkowe. Zamiast tworzyć drogie i skomplikowane kampanie, kluczem jest „opakowanie nudnej, ale pożądanej wiedzy” w prosty cyfrowy produkt (PDF). Lokalne biznesy, tacy jak trenerzy, salony piękności, mechanicy czy rzemieślnicy, mogą za pomocą agentów AI błyskawicznie przeszukać internet, zebrać najlepsze praktyki rynkowe i stworzyć ekspercki poradnik w kilka minut. Co więcej, AI całkowicie zdejmuje z nich barierę techniczną i graficzną, generując estetyczne okładki i miniatury reklamowe. Najważniejsza lekcja dla Twoich odbiorców to wykorzystanie niszowych słów kluczowych na platformach takich jak Etsy czy Google – tam konkurencja jest tak niska, że mała firma może bezkosztowo i organicznie wskoczyć na pierwszą stronę wyników wyszukiwania, budując autorytet i stały dopływ klientów.",
    "adapt": "Stwórz wideo, w którym na ekranie pokazujesz proces tworzenia darmowego e-booka dla wybranej niszowej branży lokalnej (np. „Przewodnik SEO dla lokalnych gabinetów stomatologicznych”). Głównym clue jest udowodnienie przedsiębiorcom, że mogą przekuć swoją codzienną wiedzę w dochodowe, bezkosztowe produkty cyfrowe za pomocą kilku komend dla Claude.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Personal Branding",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-34",
    "source": "insta_content",
    "title": "Wiralowy „mnich” zarabiający 100 000$ miesięcznie",
    "link": null,
    "hook": "„Nie wiem, czy widzieliście konto mnicha na Instagramie. Zarabiają 100 000 dolarów miesięcznie na tym koncie mnicha. Sprzedają e-book o szczęściu.”",
    "content": "„Jak ktoś buduje wiralowego mnicha? Rozbijmy to. Awatar. Wszedłbym do Claude. Powiedziałbym: „Hej, Claude, spójrz na to konto mnicha. Przeanalizuj, o czym mówi i dlaczego staje się popularne. Chcę stworzyć kogoś w rodzaju mądrego surfera. Daj mu personę osoby, którą chcesz stworzyć. Chcę stworzyć tego mądrego surfera siedzącego na desce surfingowej. On mówi o mądrości, szczęściu i mądrości surfera. Chcę, żebyś napisał 50 wiralowych scenariuszy wideo dla tego surfera, które są podobne do tego, o czym mówi mnich, poruszając podobne tematy. Weź te scenariusze do Higsfield, wklej scenariusz, wygeneruj wideo, załóż nowe konto na Instagramie, weź wideo z Higsfield, pobierz je, prześlij na Instagram, napisz prosty, krótki opis i opublikuj. Publikowałbym pięć dziennie. Pięć każdego dnia, co dwie godziny. Prawdopodobnie mógłbyś je even zaplanować. Potem wróciłbym do Claude i powiedział: „Hej, Claude, chcę, żebyś stworzył dla mnie produkt cyfrowy, e-book Mądrość Surfera”. I tak, gotowe.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu/MoFu – budowanie masowego zasięgu poprzez dekonstrukcję cudzego modelu biznesowego i podanie gotowej ramy kreatywnej",
    "funnelFull": "ToFu/MoFu – budowanie masowego zasięgu poprzez dekonstrukcję cudzego modelu biznesowego i podanie gotowej ramy kreatywnej.",
    "insight": "**MEGA ANALIZA:** Ta strategia ujawnia potężną dźwignię, jaką daje sztuczna inteligencja w tworzeniu tzw. fabryk treści (content factories) bez pokazywania własnej twarzy. Właściciele małych firm często paraliżuje strach przed występowaniem przed kamerą lub brak czasu na codzienne wymyślanie postów marketingowych. Ten model uczy ich genialnego triku: inżynierii wstecznej rynkowych liderów z zupełnie innych branż. Za pomocą Claude'a mogą przeanalizować psychologię stojącą za sukcesem konkurencji, a następnie całkowicie zmienić „opakowanie” – markę, postać czy styl wizualny (np. transformacja mnicha w surfera) – zachowując sprawdzoną strukturę tematów. AI pozwala zautomatyzować generowanie dziesiątek scenariuszy oraz samych materiałów wideo za jednym zamachem (np. przez platformy typu Higsfield). Ostateczny wniosek dla marketingu małych firm jest prosty: wiralowy ruch z mediów społecznościowych generowany masowo przez AI można bezbłędnie przekierować na automatyczną sprzedaż taniego, cyfrowego produktu, tworząc samonapędzający się lejek sprzedażowy.",
    "adapt": "Nagraj materiał pokazujący, jak wziąć wiralowy format od zagranicznego twórcy z branży fitness i za pomocą AI zaadaptować jego strukturę psychologiczną dla lokalnego biura rachunkowego. Głównym clue jest pokazanie bezwysiłkowej metody na generowanie masowych ilości treści dzięki sprytnemu miksowaniu person rynkowych w Claude.",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-35",
    "source": "insta_content",
    "title": "Clickie: AI kumpel, który uczy Cię na żywo",
    "link": null,
    "hook": "„W zeszłym tygodniu stałem się super wiralowy dzięki pomysłowi, który zbudowałem, a który uważałem za całkiem kiepski. A w tym tygodniu jakimś cudem jestem w Y Combinator.”",
    "content": "„Pozwól, że pokażę Ci, co buduję. Nazywa się Clickie. To mały kumpel AI, który żyje obok kursora komputera i uczy Cię czegokolwiek w czasie rzeczywistym za darmo. Powiedzmy, że uczę się korekcji kolorów w DaVinci Resolve. Zamiast wchodzić na wideo na YouTube, muszę tylko zapytać na głos, a Clickie dosłownie powie mi dokładnie, jak tam dotrzeć, a nawet mi to wskaże. Teraz musisz ustawić przestrzeń kolorów na Sony Sgamut 3. Cine. Ludzie już używają tego do nauki Blendera od zera, korzystają z coachingu podczas gry w szachy, uzyskują informacje zwrotne dotyczące projektowania wewnątrz Figma, a nawet piszą teksty na premierę swoich startupów. Wszystko bez opuszczania programu, w którym pracują. Po prostu próbuję znaleźć ludzi, którzy dadzą temu szansę, abym mógł to trochę ulepszyć. Skomentuj learn (ucz się), a wyślę Ci. Proszę, po prostu pobierz moją aplikację. Obiecuję, że nie będę patrzył na Twój ekran. Przechwytuje go tylko wtedy, gdy naciśniesz skrót klawiszowy.”",
    "cta": "„Skomentuj learn (ucz się), a wyślę Ci. Proszę, po prostu pobierz moją aplikację.”",
    "funnel": "BoFu – bezpośrednia i agresywna próba pozyskania użytkowników oraz testerów do nowej aplikacji",
    "funnelFull": "BoFu – bezpośrednia i agresywna próba pozyskania użytkowników oraz testerów do nowej aplikacji.",
    "insight": "**MEGA ANALIZA:** Ten materiał idealnie obrazuje nadchodzący, potężny trend rynkowy: sztuczną inteligencję działającą w czasie rzeczywistym i w pełnym kontekście wykonywanej pracy (contextual AI). Dla małych przedsiębiorców, którzy bez przerwy narzekają na brak czasu i trudności z wdrażaniem nowych technologii czy skomplikowanych programów marketingowych, to ogromna rewolucja. Koniec z nudnymi, wielogodzinnymi kursami wideo na YouTube, z których pracownicy i tak nic nie pamiętają. Narzędzia AI zintegrowane bezpośrednio z systemem operacyjnym komputera eliminują potrzebę posiadania specjalistycznej wiedzy technicznej – prowadzą użytkownika za rękę krok po kroku wewnątrz programów takich jak Figma, Blender czy DaVinci, wskazując dokładnie właściwe funkcje. Jako ekspert od marketingu musisz uświadomić małym firmom, że nowoczesne narzędzia AI drastycznie skracają czas potrzebny na naukę i wykonywanie trudnych operacji biznesowych, pozwalając im działać natychmiastowo na profesjonalnym poziomie.",
    "adapt": "Wykorzystaj motyw frustracji nauką marketingu: „Przestań oglądać skomplikowane tutoriale o reklamach – oto asystenci AI, którzy pokazują małym firmom, gdzie dokładnie kliknąć w czasie rzeczywistym”. Głównym clue jest promowanie narzędzi, które zdejmują z barków przedsiębiorcy paraliż technologiczny i pozwalają realizować zadania bez opuszczania ekranu pracy.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Branding",
      "Narzędzia AI",
      "Humor/Meme",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-36",
    "source": "insta_content",
    "title": "Każdy pracownik ma swój zespół AI",
    "link": null,
    "hook": "„Każdy człowiek, który dla mnie pracuje, ma zespół pracowników AI, którzy dla niego pracują.”",
    "content": "„I zbudowałem firmę, w której są tym tak podekscytowani. Pozwól, że pokażę Ci, jak to wygląda. To jest mój schemat organizacyjny. To jestem ja, założyciel, visionary. Mam 15 ludzi pracujących dla mnie i mam 21 pracowników AI, którzy pracują dla mnie. Teraz robi się ekscytująco. Mam Kinsey i Carter w moim zespole zarządzającym tutaj. Jeśli rozwiniesz podwładnych Kinsey, zobaczysz tutaj, że każda osoba, która dla niej pracuje, ma tych wszystkich pracowników AI. I to jest nowy sposób prowadzenia firmy. Ekscytujące w tym jest to, że rolą człowieka nie jest już wykonywanie pracy. Jest nią budowanie pracowników AI, którzy wykonują pracę. Jeśli jesteś założycielem, powinieneś myśleć w ten sposób. I chcę pokazać Ci, jak działa mój biznes. Organizujemy AI boot camp. Możesz skomentować boot camp abaixo. Zaczyna się 21 kwietnia. I pokażę Wam wszystko od kuchni w naszym biznesie. To rozwali Wasz...”",
    "cta": "„Możesz skomentować boot camp poniżej.”",
    "funnel": "BoFu – mocny, bezpośredni lejek konwersji nakierowany na pozyskanie zapisów na wydarzenie biznesowe przez komentarz",
    "funnelFull": "BoFu – mocny, bezpośredni lejek konwersji nakierowany na pozyskanie zapisów na wydarzenie biznesowe przez komentarz.",
    "insight": "**MEGA ANALIZA:** Pokazanie wizualnej struktury organizacyjnej firmy (org chart) połączonej z agentami sztucznej inteligencji to absolutny majstersztyk pozycjonowania nowoczesnego biznesu. Tradycyjni właściciele małych firm żyją w przekonaniu, że aby skalować działania marketingowe czy operacyjne, muszą bez przerwy zatrudniać kolejnych ludzi, co wiąże się z gigantycznym ryzykiem finansowym i kosztami stałymi. Ten post całkowicie niszczy ten stary paradygmat. Przyszłość małego biznesu to struktura hybrydowa: mały, elitarne zespół ludzki, w którym każdy pracownik zarządza własną armią wyspecjalizowanych „cyfrowych podwładnych AI” (do pisania tekstów, researchu czy obsługi danych). Rola managera i przedsiębiorcy całkowicie się zmienia – człowiek przestaje być rzemieślnikiem wykonującym powtarzalne zadania, a staje się architektem procesów i trenerem swoich botów. Dla małych firm to potężna obietnica gigantycznej marży oraz możliwości operacyjnych wielkiej korporacji przy zachowaniu mikro-zespołu.",
    "adapt": "Rozpisz i pokaż na wideo strukturę swoich własnych automatyzacji marketingowych w formie graficznego schematu organizacyjnego (nawet jeśli działasz solo, przedstaw swoje boty jako „Dział Copywritingu AI” i „Dział Analizy Konkurencji AI”). Głównym clue jest sprzedaż wizji biznesu, w którym właściciel uwalnia swój czas i przestaje gasić po",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-37",
    "source": "insta_content",
    "title": "Zmęczenie wyścigiem nowych modeli AI",
    "link": null,
    "hook": "„Chad GPT właśnie ugotował całe Claude właśnie wypuściło nowy model. Dobra, Claude właśnie wydało model, który przewyższa Chad GPT w Meta właśnie wypuściło nowy model.”",
    "content": "„Chad GPT właśnie ugotował całe Claude właśnie wypuściło nowy model. Dobra, Claude właśnie wydało model, który przewyższa Chad GPT w Meta właśnie wypuściło nowy model. Brachu, czy oni wydają to tego samego dnia? Meta mogła właśnie zmienić cały krajobraz AI. Chat TPT właśnie zaktualizowany. Dobra, nowy skrypt. AI ewoluuje tak szybko. Więc bycie twórcą treści AI oznacza po prostu nagrywanie przestarzałych treści w czasie rzeczywistym. Do zobaczenia za 10 minut, kiedy to wideo będzie już tak samo nieistotne.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu – format rozrywkowo-relacyjny, bazujący na humorze i wspólnym doświadczeniu twórców z branży innowacji",
    "funnelFull": "ToFu – format rozrywkowo-relacyjny, bazujący na humorze i wspólnym doświadczeniu twórców z branży innowacji.",
    "insight": "**MEGA ANALIZA:** Ten post porusza fundamentalny problem psychologiczny w marketingu technologicznym – tzw. „zmęczenie aktualizacjami AI” (AI fatigue). Właściciele małych firm czują się sparaliżowani, ponieważ z każdej strony bombardują ich nagłówki o nowych modelach, przez co żyją w przekonaniu, że cokolwiek wdrożą dzisiaj, jutro będzie bezwartościowe. Twoja rola jako doradcy marketingowego polega na uświadomieniu im, że wyścig zbrojeń gigantów technologicznych ich nie dotyczy. Prawdziwą wartością dla małego biznesu nie jest posiadanie najnowszego modelu w dniu premiery, ale zbudowanie uniwersalnej, stabilnej infrastruktury automatyzacji (np. automatyczny CRM, zbieranie opinii, szablony obsługi klienta). Te systemy będą działać bezbłędnie niezależnie od tego, czy pod maską znajdzie się ChatGPT, Claude czy Meta AI. Zdejmij z nich presję bycia technologicznym geakiem i skieruj uwagę na realne zyski operacyjne.",
    "adapt": "Nagraj prześmiewcze wideo oparte na tym samym lęku przed przestarzałą wiedzą: „Próbujesz nadążyć za nowościami AI w marketingu? Przestań, bo stracisz czas”. Głównym clue jest znormalizowanie strachu przed FOMO i pozycjonowanie się jako filtr, który odrzuca szum informacyjny i daje małym firmom tylko to, co trwale generuje zysk.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-38",
    "source": "insta_content",
    "title": "Konfiguracja Claude Code od zwycięzcy hackathonu",
    "link": null,
    "hook": "„Zwycięzca hackathonu Anthropic właśnie udostępnił jako open-source całą swoją konfigurację Claude Code.”",
    "content": "„Zwycięzca hackathonu Anthropic właśnie udostępnił jako open-source całą swoją konfigurację Claude Code. Projekt nazywa się „everything cla code”, a autor Afan Mustafa dopracowywał go przez 10 miesięcy na realnej pracy nad produktem. W środku otrzymujesz 181 umiejętności, 47 podagentów i 79 gotowych komend. To pełny system, który zamienia Claude w zespół programistów. Jedna umiejętność skanuje bezpieczeństwo, inna optymalizuje pamięć. Trzecia uczy się z Twoich poprzednich sesji. Działa w Claude Code, Cursor, Codeex, Open Code i Gemini. Ten sam autor użył dokładnie tej konfiguracji, aby zbudować startup w 8 godzin i zdobyć główną nagrodę w hackathonie. Skomentuj „setup”, a wyślę Ci repozytorium.”",
    "cta": "„Skomentuj „setup”, a wyślę Ci repozytorium.”",
    "funnel": "MoFu/BoFu – dystrybucja potężnego, darmowego zasobu eksperckiego (lead magnet) w zamian za bezpośredni komentarz pod postem",
    "funnelFull": "MoFu/BoFu – dystrybucja potężnego, darmowego zasobu eksperckiego (lead magnet) w zamian za bezpośredni komentarz pod postem.",
    "insight": "**MEGA ANALIZA:** To zjawiskowy dowód na to, jak ruch open-source drastycznie obniża koszty technologiczne w biznesie. Małe firmy żyją w przeświadczeniu, że zaawansowane systemy automatyzacji, agenci optymalizujący pamięć czy struktury monitorujące bezpieczeństwo danych wymagają zatrudnienia zespołu inżynierów i budżetów liczonych w tysiącach złotych. Ten post uświadamia odbiorców, że gotowe, genialne szkielety operacyjne, które pozwalają zbudować technologiczne podwaliny firmy w zaledwie kilka godzin, leżą bezużytecznie w internecie za darmo. Twoim zadaniem w niszy marketingowej jest pełnienie roli „kuratora i wdrożeniowca” – pokazuj przedsiębiorcom, że zamiast kupować drogie, zamknięte systemy, mogą zaimportować darmowe konfiguracje i dostosować je pod optymalizację marketingu w swojej firmie.",
    "adapt": "Stwórz analogiczny format z wykorzystaniem silnego autorytetu: „Zwycięzcy międzynarodowych konkursów rozdają swoje systemy AI za darmo – oto jak mała firma może wdrożyć te skrypty do automatycznej analityki reklam”. Głównym clue jest zaoferowanie darmowej paczki ułatwiającej życie biznesu w zamian za jedno słowo kluczowe w komentarzu.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Personal Branding",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-39",
    "source": "insta_content",
    "title": "Sekret tanich narzędzi do wideo AI",
    "link": null,
    "hook": "„Twoje ulubione oprogramowanie do wideo AI walczy teraz o życie.”",
    "content": "„Twoje ulubione oprogramowanie do wideo AI walczy teraz o życie. DaVinci, Higsfield.AI, Art List, wszystkie używają jednego z tych modeli renderowania wideo AI, które można podłączyć bezpośrednio do własnego oprogramowania i nie trzeba płacić co miesiąc wysokiego abonamentu. Zasadniczo daj to swojej uprzęży agentowej (agentic harness) albo nawet Claude Code lub Chat GPT. To jest mniej więcej to, co dzieje się pod maską w Higsfield, DaVinci, InVideo, Arcads, we wszystkich z nich. Każde oprogramowanie do renderowania wideo dostępne obecnie na Ziemi działa w tej pętli. Remotion to wtyczka, którą możesz dać swojej uprzęży agentowej, Claude Code lub Codeex, aby zasadniczo używać jej do zamiany pisanego słowa, kodu lub skryptów w prawie każdy obraz lub wideo, jakie możesz sobie wyobrezić. Możesz także użyć hyperframes, jak pokazano na dole. Więc bierzesz API swojego ulubionego modelu renderowania wideo, podłączasz je bezpośrednio do swojego oprogramowania lub uprzęży agentowej czy jakiejkolwiek konfiguracji, której używasz, a następnie add a Remotion plugin. Dosłownie wydaj agentowi polecenie zainstalowania wtyczki Remotion. On będzie wiedział, a Ty otrzymasz warianty. W ten sposób w oprogramowaniu do wideo AI dają Ci pakiety, tyle że płacisz wysoki abonament i dostajesz mnóstwo gówna, którego nawet nie chcesz. Więc jeśli aktywnie tworzyłeś wideo AI i płaciłeś za najwyższą subskrypcję Higsfield po roku, wyglądałoby to mniej więcej tak. I to jest ostrożne szacowanie, bo powinno być około 1200. I nie zachowujesz kredytów. Nic nie przechodzi na kolejny miesiąc. Więc za co płacisz, a czego nie wykorzystasz, to tracisz. Wszedłem w małą króliczą norę dotyczącą rzeczy przynoszących największe pieniądze, które ludzie robią z wideo AI, takich jak uprawa B-rolli (B-roll farming), beztwarzowe prezentacje produktów na YouTube, memy i tym podobne. I okazuje się, że oprogramowanie do tworzenia treści AI UGC prawdopodobnie ma największą wartość. Dlaczego? Ze względu na twarze. Ze względu na biblioteki twarzy i biblioteki zasobów, szablony promptów. To jest naprawdę miejsce, gdzie tkwi teraz wartość. Nie w generowaniu wideo czy obrazu. Więc przenieś to do wewnątrz firmy.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "MoFu – bezwzględna, głęboka analiza finansowo-techniczna rynkowych aplikacji wideo, pozycjonująca autora jako niezależnego eksperta",
    "funnelFull": "MoFu – bezwzględna, głęboka analiza finansowo-techniczna rynkowych aplikacji wideo, pozycjonująca autora jako niezależnego eksperta.",
    "insight": "**MEGA ANALIZA:** Ten materiał to bezcenna lekcja optymalizacji kosztów marketingowych w małej firmie. Większość przedsiębiorców daje się złapać w pułapkę subskrypcyjną (SaaS) drogich programów do generowania wideo czy grafik reklamowych. Płacą ogromne kwoty miesięcznie za ładne opakowanie i interfejs, tracąc niewykorzystane kredyty pod koniec miesiąca. Uświadom ich, że pod maską te aplikacje robią dokładnie to samo: wysyłają proste zapytania do zewnętrznych API (np. przez wtyczki takie jak Remotion). Prawdziwym zyskiem dla małego biznesu jest ominięcie tych pośredników, pobranie klucza API i wdrożenie procesów generowania treści bezpośrednio wewnątrz firmy (in-house). Dodatkowo kluczowy wgląd rynkowy: samo generowanie obrazu staje się tanim towarem; prawdziwą walutą w marketingu AI są unikalne biblioteki zasobów – spersonalizowane twarze cyfrowych awatarów (UGC) oraz autorskie szablony promptów tworzące unikalny styl marki.",
    "adapt": "Wykorzystaj mocne uderzenie finansowe na ekranie: pokaż kalkulator i czarno na białym rozpisz, jak właściciel firmy traci pieniądze na abonamentach wideo AI, zamiast spiąć darmowe API z arkuszem Google. Głównym clue jest edukacja w zakresie budowania własnych, niezależnych bibliotek zasobów UGC wewnątrz przedsiębiorstwa.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Humor/Meme",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-40",
    "source": "insta_content",
    "title": "Napisy 3D w wideo jednym promptem",
    "link": null,
    "hook": "„Możesz teraz tworzyć napisy bezpośrednio wewnątrz swojego wideo w przestrzeni 3D za pomocą jednego prostego promptu.”",
    "content": "„Możesz teraz tworzyć napisy bezpośrednio wewnątrz swojego wideo w przestrzeni 3D za pomocą jednego prostego promptu. I oto jak. Po prostu przejdź do Google Flow, prześlij wideo ze sobą, wprowadź ten prompt i kliknij generuj. Możesz nawet przesłać własne projekty czcionek jako obraz referencyjny, aby uczynić je w 100% swoimi. Jeśli chcesz wypróbować to sam, po prostu skomentuj słowo type (pisz), a wyślę Ci link do narzędzia, cały mój proces pracy i wszystkie moje prompty.”",
    "cta": "„po prostu skomentuj słowo type (pisz), a wyślę Ci link do narzędzia, cały mój proces pracy i wszystkie moje prompty.”",
    "funnel": "BoFu – perfekcyjny i błyskawiczny lejek konwersji oferujący unikalny zestaw promptów i instrukcję wdrożenia w zamian za komentarz",
    "funnelFull": "BoFu – perfekcyjny i błyskawiczny lejek konwersji oferujący unikalny zestaw promptów i instrukcję wdrożenia w zamian za komentarz.",
    "insight": "**MEGA ANALIZA:** W dzisiejszych mediach społecznościowych tradycyjne, płaskie napisy generowane automatycznie przez aplikacje społecznościowe powoli stają się nudne i zlewają się w oczach odbiorców z tysiącem innych postów. Ta publikacja udowadnia, jak niesamowity skok jakościowy mogą wykonać małe firmy bez żadnych umiejętności montażowych. Narzędzia takie jak Google Flow pozwalają za pomocą jednej tekstowej komendy osadzić napisy w przestrzeni trójwymiarowej (np. wtapiając tekst w obiekty w tle lub za plecami mówcy). Do tej pory wymagało to zatrudnienia profesjonalnego montażysty i godzin pracy w zaawansowanych programach kinowych. Dodatkowo możliwość sterowania stylem tekstu za pomocą obrazu referencyjnego pozwala zachować rygorystyczną spójność wizualną z brandbookiem lokalnej firmy, co błyskawicznie buduje prestiż i pozycję premium marki w sieci.",
    "adapt": "Wykorzystaj hipnotyzujący efekt wizualny: nagraj rolkę z napisami 3D przechodzącymi między elementami w Twoim pokoju/biurze i powiedz: „Twoja konkurencja wciąż wrzuca płaskie napisy, które wszyscy ignorują – oto jak przenieść marketing wideo małej firmy w trzeci wymiar”. Głównym clue jest zebranie bazy leadów poprzez automatyczną wysyłkę Twoich unikalnych komend i linku do testowanego narzędzia.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-41",
    "source": "insta_content",
    "title": "4 narzędzia AI na 10 000$ miesięcznie",
    "link": null,
    "hook": "„Zamierzam dać Ci każde narzędzie AI, którego używam, aby zarabiać 10 000 dolarów miesięcznie.”",
    "content": "„Zamierzam dać Ci każde narzędzie AI, którego używam, aby zarabiać 10 000 dolarów miesięcznie. I nie, nie musisz obserwować ani lajkować. Nie musisz nawet komentować 67 ani robić tych wszystkich rzeczy opartych na zaangażowaniu. Po prostu powiem Ci to całkowicie za darmo. Użyj ChatGPT, aby wymyślić pomysły na YouTube, które ludzie faktycznie będą oglądać. Claude, aby zamienić pomysł w porządny scenariusz. Aplikacja V-Max do stworzenia całego materiału za Ciebie. Nie musisz montować. Nie musisz nagrywać. Ona dosłownie robi wszystko. A potem użyj Canva, aby zrobić czystą miniaturkę, w którą ludzie faktycznie klikną. Wszyscy inni ukrywają to za kursem za 1000 dolarów. Ja tego nie robię. To cztery narzędzia. Dałem Ci je. Po prostu idź i zrób coś z tym.”",
    "cta": "„To cztery narzędzia. Dałem Ci je. Po prostu idź i zrób coś z tym.”",
    "funnel": "ToFu/MoFu – darmowe dzielenie się wiedzą budujące zaufanie poprzez odrzucenie typowych, agresywnych technik wymuszania zaangażowania rynkowego",
    "funnelFull": "ToFu/MoFu – darmowe dzielenie się wiedzą budujące zaufanie poprzez odrzucenie typowych, agresywnych technik wymuszania zaangażowania rynkowego.",
    "insight": "**MEGA ANALIZA:** Dla Twojej działalności w niszy AI i marketingu dla małych firm ten format to potężna lekcja budowania autorytetu poprzez tzw. „anty-gatekeeping”. Właściciele małych firm są skrajnie zmęczeni marketerami, którzy zmuszają ich do komentowania losowych liczb, aby otrzymać darmowy plik PDF, który okazuje się generyczną papką. Kiedy wychodzisz do nich z pozycji pełnej transparentności i dajesz całe rozwiązanie bez żadnych warunków wstępnych, automatycznie deklasujesz konkurencję sprzedającą drogie kursy. Co więcej, ten post uczy zdejmowania paraliżu decyzyjnego z przedsiębiorców. Mały biznes nie potrzebuje skomplikowanych ekosystemów składających się z 50 aplikacji – potrzebuje minimalistycznego, działającego łańcucha produkcyjnego: Pomysł (ChatGPT) -> Scenariusz (Claude) -> Automatyczna produkcja wideo (V-Max) -> Grafika (Canva). Twoim zadaniem jest uświadomienie im, że prostota i natychmiastowe wdrożenie dają realny zysk, a technologia AI jest na wyciągnięcie ręki bez wydawania fortuny.",
    "adapt": "Uderz w rynek hasłem: „Oto kompletny, darmowy zestaw automatyzacji marketingu dla lokalnej firmy bez proszenia o lajki i udostępnienia”. Głównym clue jest zaoferowanie ultra-prostego, działającego tech-stacku narzędzi AI, który przedsiębiorca może wdrożyć w swoim biznesie od razu po obejrzeniu filmu, co generuje natychmiastowy skok zaufania do Twojej marki.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Personal Branding",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-42",
    "source": "insta_content",
    "title": "Najlepsze narzędzia AI do marketingu 2026",
    "link": null,
    "hook": "„Najlepsze narzędzia AI do marketingu w 2026 roku”",
    "content": "„Najlepsze narzędzia AI do marketingu w 2026 roku. Ogólni asystenci: Claude, ChatGPT, Perplexity. Badania i pisanie: Gemini, NotebookLM, Grammarly. Produktywność: Notion, Otio, Wispr, Manus. Programowanie i No-code: Cursor, Lovable, Replit, Base44, Emergent. Tworzenie treści: HeyGen, Synthesia, Descript, Opus Clip, Beehiiv, Gamma, Chatbase. Wizualia i audio: Midjourney, Runway, Kling, Higgsfield, Veo, ElevenLabs, Suno, Artlist. Automatyzacja: Canva, Figma, Design, Lindy, n8n, Make, Zapier, Apollo, Clay, Apify.”",
    "cta": "Brak jakiegokolwiek tekstu wezwania do działania na pierwszej grafice karuzeli.",
    "funnel": "ToFu – klasyczny, niezwykle szeroki format kuratorski o charakterze katalogowym, nastawiony na generowanie masowych zapisów i udostępnień w mediach społecznościowych",
    "funnelFull": "ToFu – klasyczny, niezwykle szeroki format kuratorski o charakterze katalogowym, nastawiony na generowanie masowych zapisów i udostępnień w mediach społecznościowych.",
    "insight": "**MEGA ANALIZA:** Graficzne przedstawienie rynku technologii w formie piramidy lub kategoryzacji to absolutne mistrzostwo w kontekście przyciągania uwagi właścicieli małych przedsiębiorstw. Tradycyjny biznes czuje się całkowicie zagubiony w gąszczu setek nowych narzędzi pojawiających się w 2026 roku. Kiedy porządkujesz dla nich ten chaos i mapujesz aplikacje na konkretne, zrozumiałe działy operacyjne (np. tworzenie treści, automatyzacja, programowanie), pomagasz im mentalnie traktować te systemy AI jak wyspecjalizowanych, cyfrowych pracowników do konkretnych zadań w firmie. Zamiast postrzegać sztuczną inteligencję jako jedno skomplikowane narzędzie, zaczynają dostrzegać architekturę nowoczesnego marketingu, gdzie n8n czy Make spinają całość w samonapędzający się system. Tego typu posty mają najwyższy organiczny wskaźnik zapisów na później, co dla Twojego konta oznacza potężny zastrzyk zasięgów i pozycję eksperta-przewodnika po rynku AI.",
    "adapt": "Stwórz własną grafikę lub karuzelę zatytułowaną „Niezbędnik AI dla małej firmy w 2026 roku”, gdzie zamiast ogólnych programów pogrupujesz narzędzia pod kątem konkretnych problemów lokalnego biznesu (np. automatyczna obsługa klienta, generowanie postów, reklamy lokalne). Głównym clue jest zorganizowanie chaosu informacyjnego i podanie gotowej mapy drogowej, którą przedsiębiorca z automatu zapisze w pamięci aplikacji.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-43",
    "source": "insta_content",
    "title": "Claude odbudowuje słabe strony lądowania",
    "link": null,
    "hook": "„Chłopaki, to jest tak nieetyczne do pokazania, że mogę to wkrótce usunąć.”",
    "content": "„Chłopaki, to jest tak nieetyczne do pokazania, że mogę to wkrótce usunąć. Większość twórców kursów AI sprzedaje teraz rzeczy napisane przez AI. Niektórzy twórcy nawet ich nie testują. Claude przeczytał ofertę, zbadał narzędzia, napisał samouczek od zera, a następnie odrzucił wszystko, co było bezużyteczne i zamienił narzędzia na lepsze. Wyjaśniając każdy krok, a jeśli strona lądowania jest napisana przez AI, inne AI może ją odbudować. Prompt jest kluczem, a ja jestem architektem cyberbezpieczeństwa. Zarabiam na życie inżynierią wsteczną systemów. Zapisz ten prompt i zostań dla cybernetycznego sposobu myślenia.”",
    "cta": "„Zapisz ten prompt i zostań dla cybernetycznego sposobu myślenia.”",
    "funnel": "MoFu – głębokie pozycjonowanie eksperckie oparte na demaskowaniu słabych praktyk rynkowych i wprowadzaniu unikalnej metodologii analitycznej",
    "funnelFull": "MoFu – głębokie pozycjonowanie eksperckie oparte na demaskowaniu słabych praktyk rynkowych i wprowadzaniu unikalnej metodologii analitycznej.",
    "insight": "**MEGA ANALIZA:** Ta publikacja to bezcenny podręcznik kontr-marketingu (counter-positioning) w niszy AI. Rynek jest obecnie przesycony domorosłymi ekspertami, którzy sprzedają generyczne kursy i paczki promptów wygenerowane masowo przez ChatGPT bez żadnych testów praktycznych. Wprowadzając postać „architekta cyberbezpieczeństwa”, który zawodowo zajmuje się inżynierią wsteczną, autor całkowicie niszczy wiarygodność konkurencji i buduje bezkompromisowy autorytet. Dla Twojej marki wniosek jest kluczowy: ucz małe firmy analitycznego myślenia i odsiewania bezwartościowej papki AI (AI slop). Pokazuj im, jak za pomocą Claude'a rozbierać na czynniki pierwsze oferty konkurencji, optymalizować ich własne ścieżki zakupowe i automatycznie naprawiać lub odbudowywać słabe strony lądowania. Przeniesienie ścisłego, systemowego podejścia do marketingu uświadamia przedsiębiorcom, że stabilny biznes buduje się na przetestowanej inżynierii procesów, a nie na ślepych trikach z internetu.",
    "adapt": "Zastosuj intrygujący hook oparty na psychologii odwróconej: „Pokazuję to jako praktyk automatyzacji marketingu, więc ten film może szybko zniknąć – większość agencji sprzedaje Wam darmowe szablony AI bez testów”. Głównym clue jest zaoferowanie autorskiego promptu optymalizującego procesy w małej firmie, przy jednoczesnym edukowaniu odbiorców w zakresie głębokiej inżynierii wstecznej działań ich konkurencji.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Personal Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-44",
    "source": "insta_content",
    "title": "Beztwarzowy kanał na YouTube za 8000$ miesięcznie",
    "link": null,
    "hook": "„Większość ludzi nie zdaje sobie sprawy, że można zbudować beztwarzowy (faceless) kanał na YouTube, który zarabia 8 tysięcy miesięcznie dzięki Claude i 11 Labs.”",
    "content": "„Jedna osoba prowadziła ten system treści przez zaledwie cztery miesiące i właśnie osiągnęła 8 tysięcy miesięcznie, a spędza na tym tylko trzy godziny tygodniowo. Wiele osób popełnia ten błąd na początku. Nie wybieraj niszy, którą lubisz. Wybierz taką, która płaci. Beztwarzowy kanał finansowy z 500 000 wyświetleń miesięcznie przy RPM na poziomie 20 dolarów przynosi około 10 tysięcy miesięcznie z samego AdSense. Podczas gdy kanał rozrywkowy dostaje tylko od 3 do 8 dolarów za 1 000 wyświetleń. To jest dokładny prompt, który powinieneś wprowadzić do Claude, aby uzyskać opartą na danych rekomendację, którą niszę wybrać zamiast wybierać losowe. Opiera się na powtarzalności treści, wielkości widowni i opcjach monetyzacji poza AdSense. Skonfiguruj system scenariuszy treści. Możesz zautomatyzować pisanie scenariuszy z Claude, ale system scenariuszy musi być zbudowany poprawnie, ponieważ Claude może dawać wiele złych scenariuszy. To jest prompt, którego używam do generowania systemu scenariuszy dla każdego wideo, i możesz go znaleźć w moim przewodniku. Mówi Claude, aby napisał hook, który tworzy zakłócenie wzorca w pierwszych 30 sekundach. Używaj otwartych pętli, aby wcześnie zapowiadać korzyść. Pisz mówionym angielskim, a nie esejowym angielskim. Dołącz znaczniki pauz i tagi wizualne dla każdej sceny i kończ miękkim CTA. To zastępuje scenarzystę za 200 dolarów, a także daje opcje miniatur i tytułów do wykorzystania, które możesz umieścić w Nano Banana Pro. To jest dokładny proces, którego używam. Claude pisze scenariusze, 11 Labs odpowiada za dźwięk i lektora. CapCut i Cam składają wideo z materiałów stockowych z Pexels. Claude następnie pisze tytuł, opis, tagi i znaczniki rozdziałów za pomocą tego promptu. Użyj TubeBuddy lub VidIQ do sprawdzenia słów kluczowych. Publikuj jedno do dwóch wideo przez pierwszy tydzień, a następnie trzy do czterech wideo po rozgrzaniu konta. Do czwartego miesiąca powinieneś dodawać programy partnerskie i sponsorów. Jeden beztwarzowy kanał z 600 000 wyświetleń miesięcznie przy RPM 18 dolarów wyciąga 10 800 dolarów miesięcznie z samego AdSense. Stworzyłem przewodnik krok po kroku z dokładnymi promptami, aby to zbudować. Po prostu skomentuj wideo, a wyślę Ci go.”",
    "cta": "„Po prostu skomentuj wideo, a wyślę Ci go.”",
    "funnel": "MoFu/BoFu – zaawansowana edukacja procesowa, oferująca darmowy, gotowy przewodnik (lead magnet) za komentarz",
    "funnelFull": "MoFu/BoFu – zaawansowana edukacja procesowa, oferująca darmowy, gotowy przewodnik (lead magnet) za komentarz.",
    "insight": "**MEGA ANALIZA:** Ten materiał to gotowy podręcznik automatyzacji produkcji treści wideo, który zdejmuje z małych firm paraliż przed marketingiem. Przedsiębiorcy lokalni panicznie boją się wideo, bo myślą, że muszą kupić drogi sprzęt, pokazywać twarz i zatrudnić montażystę. Ten model udowadnia, że za pomocą zaprogramowanego potoku AI (Claude + 11Labs + CapCut + Pexels) można stworzyć bezkosztową maszynę marketingową działającą w oparciu o psychologię uwagi (zakłócenie wzorca, otwarte pętle, język mówiony). Kluczowy wniosek dla Twojej niszy: małe firmy nie mogą wybierać nisz dla zabawy; muszą celować w obszary o wysokiej wartości biznesowej i wysokim RPM (np. finanse, nieruchomości, podatki), gdzie ruch organiczny przekłada się na potężne zyski. Ponadto system uczy, jak okiełznać Claude'a za pomocą rygorystycznych wytycznych technicznych (znaczniki pauz, visual tags), eliminując generowanie bezwartościowej papki tekstowej. Ucz małe firmy tworzenia takich „beztwarzowych” systemów do edukowania ich własnego rynku i generowania leadów bez marnowania cennego czasu właściciela.",
    "adapt": "Stwórz rolkę z hookem: „Przestań zmuszać pracowników do nagrywania rolek – oto jak za pomocą Claude i 11Labs zbudować automatyczny, beztwarzowy system wideo dla Twojej firmy”. Głównym clue jest pokazanie na ekranie schematu potoku technologicznego (Claude -> Głos -> CapCut) i zbieranie leadów przez komentarz o treści „wideo”.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-45",
    "source": "insta_content",
    "title": "Na podstawie tego, co o mnie wiesz – strategia z AI",
    "link": null,
    "hook": "„Ktoś faktycznie chce zarobić pieniądze z AI i mówi do Ciebie: „Nie wiem nawet od czego zacząć”. Gdzie jest miejsce, żeby faktycznie zacząć?”",
    "content": "„Tak. Więc pierwszą rzeczą, jaką bym im powiedział, to idź do narzędzia AI, którego używasz najczęściej, ponieważ jest bardzo prawdopodobne, że używają jakiegoś narzędzia AI, a następnie zadaj temu narzędziu AI to pytanie. Im więcej korzystamy z tych narzędzi, tym more ono o nas wie. Więc jeśli po prostu zaczną od „na podstawie tego, co o mnie wiesz”. Jeśli używasz swojego narzędzia AI od 6 miesięcy, roku, dwóch lat i zadawałeś mu pytania, pracowałeś z nim, budowało dla Ciebie rzeczy, wie ono o Tobie więcej niż myślisz. Więc mówisz: „na podstawie tego, co o mnie wiesz, daj mi pięć strategii, jak mogę zarobić pieniądze z umiejętnościami i talentami, które już mam”. A potem powiedz: „zadaj mi wszelkie pytania wyjaśniające, których potrzebujesz, zanim ukończiesz to zadanie”. I teraz ono powie: „Dobrze, muszę wiedzieć to o Tobie i to o Tobie, zanim faktycznie będę mógł ukończyć zadanie, jeśli nie wie o Tobie wystarczająco dużo”. Więc kiedy zada Ci te pytania, odpowiadasz na nie tak bardzo, jak tylko możesz. Wlej w to wszystko, co możesz. Odpowiedz na pytanie, a wtedy ono da Ci Twoją strategię, racja.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (format luźnego wywiadu).",
    "funnel": "ToFu/MoFu – inspiracyjny format rozwiązujący problem paraliżu decyzyjnego u początkujących przedsiębiorców",
    "funnelFull": "ToFu/MoFu – inspiracyjny format rozwiązujący problem paraliżu decyzyjnego u początkujących przedsiębiorców.",
    "insight": "**MEGA ANALIZA:** Ten wgląd to absolutna rewolucja w podejściu do personalizacji sztucznej inteligencji w małym biznesie. Większość przedsiębiorców popełnia fundamentalny błąd: traktuje ChatGPT czy Claude jak jednorazową wyszukiwarkę Google – wpisują generyczne, czyste zapytanie i otrzymują bezużyteczną, generyczną odpowiedź. Ten post ujawnia ukrytą potęgę pamięci długoterminowej i kontekstu historycznego czatów. Dla lokalnych firm, które posiadają unikalne talenty, niszowe umiejętności lub specyficzny styl prowadzenia biznesu, ich własne, codzienne konto AI staje się spersonalizowanym dyrektorem operacyjnym, który zna ich mocne strony lepiej niż oni sami. Kluczowa lekcja dla Twojego marketingu: naucz małe firmy techniki „odwróconego promptowania” (reverse prompting) – zamiast głowić się nad strategią, model AI ma zadać przedsiębiorcy serię pytań filtrujących, by wyciągnąć unikalne przewagi konkurencyjne z jego głowy, a następnie ułożyć pod to idealny plan marketingowy.",
    "adapt": "Wykorzystaj format odpowiedzi na pytanie klienta: „Właściciele małych firm pytają mnie: od czego zacząć z AI, jeśli nie mam budżetu? Moja odpowiedź całkowicie ich szokuje”. Głównym clue jest zniszczenie paraliżu i pokazanie im dokładnej formuły promptu: „Na podstawie tego, co o mnie wiesz + zadaj mi pytania wyjaśniające”, uświadamiając im, że AI potrafi przekuć ich obecne talenty w zysk.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-46",
    "source": "insta_content",
    "title": "Recenzja darmowych kursów AI od Anthropic",
    "link": null,
    "hook": "„Biorę udział w darmowych kursach AI od Anthropic od kilku tygodni i szczerze uważam, że jest to jedno z najbardziej pomocnych zasobów edukacyjnych AI, aby faktycznie nadążyć za AI”",
    "content": "„i poleciłabym to szczególnie profesjonalistom spoza branży technologicznej, ponieważ zapewnia tak świetny, ustrukturyzowany sposób nauki i nie ma znaczenia, jakich narzędzi AI używa Twoja firma. Uczy Cię fundamentów myślenia, a to ma zastosowanie do wszystkich narzędzi we wszystkich branżach. Czasami dostaję takie komentarze i zgadzam się. Nie sądzę, aby istniał jakikolwiek kurs, który pozwoli zawsze być na bieżąco ze wszystkim, biorąc pod uwagę, jak szybko wszystko ewoluuje, ale przynajmniej zapewnił nam ustrukturyzowany sposób nauki, a najważniejsze są praktyczne ćwiczenia w tych kursach, na które chcesz poświęcić czas, aby je wykonać. Donosili nowe kursy i aktualizowali treści, więc rób to, co możesz, ćwicz te ćwiczenia, dodaj własne myślenie i use the tool do rozwiązywania prawdziwych problemów w swoim życiu lub pracy. Mam rekomendowany sposób na przejście przez to i wrzucę to w komentarzu, ale właściwie myślę też, że mapa drogowa każdego może wyglądać nieco inaczej w zależności od Twojego tła i celu. Pracowałam z Claude, aby stworzyć moją mapę drogową. Jeśli jesteś ciekawy, jakiego promptu używałam, skomentuj road map, a wyślę to do Ciebie.”",
    "cta": "„Jeśli jesteś ciekawy, jakiego promptu używałam, skomentuj road map, a wyślę to do Ciebie.”",
    "funnel": "MoFu – budowanie silnego autorytetu poprzez recenzję oficjalnych zasobów rynkowych z prostym lejkiem na słowo kluczowe",
    "funnelFull": "MoFu – budowanie silnego autorytetu poprzez recenzję oficjalnych zasobów rynkowych z prostym lejkiem na słowo kluczowe.",
    "insight": "**MEGA ANALIZA:** Ta publikacja uderza w samo sedno permanentnej frustracji wywołanej tempem rozwoju technologii w 2026 roku. Przedsiębiorcy czują głęboki stres i paraliż, ponieważ skupiają się na nauce konkretnych, ciągle zmieniających się przycisków w aplikacjach marketingowych. Wniosek dla Twojej działalności doradczej: musisz przestać uczyć małe firmy „obsługi konkretnych programów”, a zacząć uczyć ich „fundamentów myślenia strukturalnego” (thinking foundation). Kiedy właściciel biznesu zrozumie logikę działania modeli językowych, zasady budowania kontekstu oraz inżynierię procesów, będzie w stanie rozwiązać każdy realny problem operacyjny, niezależnie od tego, jakie narzędzia wejdą na rynek za miesiąc. Promuj edukację opartą na twardych, praktycznych ćwiczeniach, pokazując przedsiębiorcom, jak wykorzystać sztuczną inteligencję do gaszenia realnych pożarów w ich codziennej pracy.",
    "adapt": "Stwórz wideo z tekstem na ekranie: „Przestań kupować drogie szkolenia AI, które dezaktualizują się po miesiącu – naucz się fundamentów myślenia za darmo”. Głównym clue jest zaoferowanie autorskiego promptu, który we współpracy z Claude pomaga właścicielowi firmy stworzyć jego własną, spersonalizowaną ścieżkę nauki automatyzacji w zamian za słowo „road map” w komentarzu.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-47",
    "source": "insta_content",
    "title": "Mój cyfrowy zespół AI (org chart)",
    "link": null,
    "hook": "„Poznaj zespół prowadzący moje 2 marki e-commerce i media społecznościowe”",
    "content": "„Poznaj zespół prowadzący moje 2 marki e-commerce i media społecznościowe. Założyciel: Mariah Brunner. Współzałożyciel: Claude. Zbudowano w: Claude Code. Żyje w: OpenClaw. Raportuje przez: Telegram. Szef wiedzy: Notion. E-mail marketer: Klaviyo. Twórca reklam płatnych: Higgsfield. Menedżer społeczności: ManyChat. Inżynier: Codex. Szef wzrostu: Meta. Główny badacz: Perplexity. Projektanci: Claude Design, Nano Banana & Gamma. Głosowe wprowadzanie danych: Wispr Flow. Notatnik ze spotkań: Granola. Szef wywiadu o konkurencji: Apify. AI z Mariah.”",
    "cta": "Brak bezpośredniego tekstu wezwania do działania na grafice (format czysto wizualnej karuzeli).",
    "funnel": "ToFu/MoFu – potężny wizualny format prezentujący kompletny ekosystem biznesowy oparty na sztucznej inteligencji, generujący potężne zasięgi i zapisy postu na później",
    "funnelFull": "ToFu/MoFu – potężny wizualny format prezentujący kompletny ekosystem biznesowy oparty na sztucznej inteligencji, generujący potężne zasięgi i zapisy postu na później.",
    "insight": "**MEGA ANALIZA:** Ta graficzna struktura organizacyjna (org chart) to absolutne arcydzieło pozycjonowania nowoczesnego biznesu i genialna lekcja dla małych firm. Tradycyjne przedsiębiorstwa handlowe lub usługowe myślą o skalowaniu marketingu wyłącznie w kategoriach ogromnych kosztów kadrowych (zatrudnianie grafików, copywriterów, analityków, agencji reklamowych). Ta publikacja wizualnie udowadnia, że jednoosobowy założyciel lub mikrofirma może zarządzać wieloma markami jednocześnie, przypisując konkretne aplikacje AI do tradycyjnych ról dyrektorskich i menedżerskich. Pokazujesz im, jak Perplexity staje się szefem ds. researchu, Apify analitykiem konkurencji, a ManyChat automatycznym menedżerem społeczności. To drastycznie zmienia postrzeganie narzędzi technologicznych – z trudnego oprogramowania stają się one „cyfrowymi podwładnymi”, którzy raportują bezpośrednio na Telegramie właściciela. Dla Twojej marki to idealny wzór na sprzedaż audytów architektonicznych: pomóż małym firmom stworzyć ich własny „cyfrowy zespół marzeń”, podnosząc ich marżowość i uwalniając czas właściciela.",
    "adapt": "Stwórz własną grafikę/karuzelę zatytułowaną: „Mój cyfrowy zespół marketingowy, który prowadzi marketing dla małych firm za grosze”. Głównym clue jest rozpisanie używanych przez Ciebie narzędzi AI (np. Notion jako mózg firmy, Make jako łącznik, ChatGPT jako copywriter) w formie tradycyjnego schematu organizacyjnego korporacji, pokazując małym biznesom, jak potężną strukturę mogą kontrolować w pojedynkę.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-48",
    "source": "insta_content",
    "title": "3 błędy w umiejętnościach Claude Code",
    "link": null,
    "hook": "„Przestań używać umiejętności Claude Code, dopóki nie naprawisz tych trzech problemów. Ponieważ, jakkolwiek dobre są niektóre z nich, nie zostały stworzone specjalnie dla Ciebie ani Twoich projektów.”",
    "content": "„Prawdopodobnie sprawdziłeś jakieś umiejętności, kliknąłeś zainstaluj i zacząłeś z nich korzystać. Ale oto, co powinieneś robić. I upewnij się, że to zapiszesz i dasz mi obserwację, jeśli jeszcze tego nie rozbiłeś. Więc, większość umiejętności cierpi na te trzy problemy. Plik umiejętności jest zbyt długi, co oznacza, że za każdym razem, gdy umiejętność jest używana, rozsadza Twoje okno kontekstowe. Opis jest zbyt ogólny, co oznacza, że umiejętność albo nigdy nie jest wywoływana, albo jest wywoływana, gdy nie jest potrzebna. I co najgorsze, nie ma tam kontekstu biznesowego ani kontekstu o Tobie, co oznacza, że jakkolwiek dobra jest ta umiejętność w robieniu danej rzeczy, to tak naprawdę nic o Tobie nie wie. Więc skopiujesz ten prompt, wkleisz go do Claude lub Claude Code i upewnisz się, że zaktualizujesz nazwę umiejętności, którą właśnie zainstalowałeś. Następnie wrzuć słowo fix (napraw) w komentarzach poniżej, a wyślę Ci cały ten przewodnik, w tym prompt. I teraz Claude naprawi i przebuduje tę konkretną umiejętność, aby była dostosowana do Ciebie. I tak właśnie bierzesz dobrą umiejętność i robisz ją”",
    "cta": "„I upewnij się, że to zapiszesz i dasz mi obserwację, jeśli jeszcze tego nie robisz.” oraz „wrzuć słowo fix (napraw) w komentarzach poniżej, a wyślę Ci cały ten przewodnik, w tym prompt.”",
    "funnel": "MoFu/BoFu – zbieranie leadów na gotowy skrypt modyfikujący za pomocą automatyzacji komentarzy",
    "funnelFull": "MoFu/BoFu – zbieranie leadów na gotowy skrypt modyfikujący za pomocą automatyzacji komentarzy.",
    "insight": "**MEGA ANALIZA:** Ta publikacja uderza w gigantyczny ból małych firm – frustrację gotowymi, uniwersalnymi rozwiązaniami i promptami z internetu, które w praktyce dają generyczne i bezużyteczne rezultaty marketingowe. Przedsiębiorcy instalują darmowe wtyczki lub bezmyślnie kopiują schematy, zapominając, że te narzędzia nie mają żadnego kontekstu o ich marce, unikalnej ofercie czy lokalnej grupie docelowej. Co więcej, przeładowane kodem i instrukcjami uniwersalne „paczki” błyskawicznie zapychają pamięć (okno kontekstowe) modeli AI, drastycznie pogarszając jakość generowanych odpowiedzi lub generując gigantyczne koszty tokenów. Jako ekspert od marketingu i AI musisz uczyć małe firmy **hiper-personalizacji systemów AI**. Prawdziwa wartość biznesowa polega na zmuszeniu Claude'a, by przepisał zainstalowane narzędzia i dostosował je sztywno pod DNA konkretnej, małej firmy. Przestań uczyć ich korzystania z ogólnych szablonów – sprzedawaj im umiejętność zamykania wiedzy o ich firmie bezpośrednio w strukturach pamięci AI.",
    "adapt": "Użyj hooku demaskującego darmowe rozwiązania: „Przestań pobierać ogólne prompty na marketing, bo one kompletnie nie znają specyfiki Twojego lokalnego biznesu”. Głównym clue jest zaoferowanie promptu, który automatycznie przebudowuje generyczne instrukcje z internetu w spersonalizowanych cyfrowych asystentów, zbierając leady na hasło „napraw” w komentarzu.",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-49",
    "source": "insta_content",
    "title": "Agent AI zamiast drogiej aplikacji",
    "link": null,
    "hook": "„Aplikacje warte sto milionów dolarów mogą umrzeć przez jedną grupową wiadomość tekstową, brachu. Wejdź do App Store na swoim telefonie. Znajdź dowolną popularną kategorię.”",
    "content": "„Znajdź jedną z najpopularniejszych aplikacji w tej kategorii i zadaj sobie pytanie: jaka jest ludzka wersja tej aplikacji? W tym przypadku byłby to trener zdrowia, prawda? Gdzieś na spektrum między aplikacją fitness a ludzkim trenerem, co gdybyś stworzył coś pośrodku? Musisz wybrać agenta AI. Musisz połączyć tego agenta z serią platform komunikacyjnych. Użyj jednej z nich, aby to zrobić. Przy okazji, potrzebujesz miejsca do przechowywania danych swoich klientów. Musisz uruchomić ten prompt, aby dowiedzieć się, jakie dane w ogóle musisz przechowywać na samym początku. W tym przypadku prawdopodobnie wyglądałoby to mniej więcej tak. Dzienniki posiłków, dzienniki treningów i takie tam. Musisz zbudować system, który wygląda tak. Kiedy klient pisze do agenta, mówiąc coś w stylu: „Hej, właśnie zjadłem dwa cheeseburgery”. System zapisałby to w odpowiedniej tabeli i wiedział, jak odpowiedzieć. A potem seria zadań cron (cron jobs), które uruchamiałyby się każdego dnia, aby wysłać klientowi wiadomość tekstową w stylu: „Przestań jeść tyle cheeseburgerów, proszę”. Zasadniczo wszystko, co robi ludzki trener, ale przez AI. Zdobywaj klientów, jakkolwiek chcesz zdobywać klientów. Domykaj ich na ofertę znacznie tańszą niż pełnoetatowy ludzki trener. Wciąż zachowujesz odrobinę ludzkiego podejścia, aby nadać temu wartość, ale większość z tego to po prostu AI. Oczywiście bądź szczery w kwestii tego, że to AI. Mówiąc o szczerości, nie mam danych, które mówiłyby, czy to zadziała, czy nie. Dosłownie pracowałem tylko z firmami AI B2B. Nigdy nie robiłem niczego zdalnie w B2C. O wiele bardziej wolałbym to niż jakąś gównianą aplikację. Nie wiem, stary. Niech ktoś spróbuje i powie mi, jak poszło.”",
    "cta": "„Niech ktoś spróbuje i powie mi, jak poszło.”",
    "funnel": "ToFu/MoFu – format prowokujący biznesowo, testujący rewolucyjną hipotezę rynkową i zmuszający do głębokiego zaangażowania w dyskusję",
    "funnelFull": "ToFu/MoFu – format prowokujący biznesowo, testujący rewolucyjną hipotezę rynkową i zmuszający do głębokiego zaangażowania w dyskusję.",
    "insight": "**MEGA ANALIZA:** Ten format odkrywa przed małymi, tradycyjnymi biznesami usługowymi (dietetycy, trenerzy, korepetytorzy, doradcy finansowi) absolutnie genialny, wysoce marżowy model biznesowy oparty na produktach hybrydowych. Zamiast zmuszać firmy do konkurowania z gigantycznymi, bezdusznymi aplikacjami mobilnymi z App Store albo marnowania cennego czasu na bezpośrednią pracę 1-na-1, uświadamiasz im istnienie pustej przestrzeni „pośrodku”. Dzięki agentom AI spiętym z komunikatorem (WhatsApp, Telegram) mała firma może stworzyć całodobowego „cyfrowego opiekuna klienta”, który zbiera dane w czasie rzeczywistym, prowadzi dzienniki i reaguje na wiadomości w ułamku sekundy. Właściciel biznesu dokłada jedynie 5% ludzkiego nadzoru, co pozwala zaoferować usługę o gigantycznej wartości premium za ułamek ceny tradycyjnego coachingu, docierając do tysięcy klientów jednocześnie. Pomóż małym przedsiębiorcom przestać sprzedawać swój czas na godziny i przekształcić ich tradycyjne rzemiosło w skalowalne imperium subskrypcyjne sterowane przez automatyzacje AI.",
    "adapt": "Rzuć wyzwanie swojej branży: „Oto jak lokalny dietetyk lub trener może stworzyć automatyczną usługę opieki 24/7 na WhatsAppie i pokonać drogie aplikacje mobilne”. Głównym clue jest zainspirowanie małych przedsiębiorców do budowania automatycznych systemów zbierania danych i interakcji z klientem wewnątrz codziennych komunikatorów tekstowych.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-50",
    "source": "insta_content",
    "title": "Agent AI czy workflow? Jedno pytanie",
    "link": null,
    "hook": "„Istnieje jedno pytanie, które natychmiast powie Ci, czy potrzebujesz agenta AI, czy tylko procesu roboczego (workflow), i prawie nikt go nie zadaje.”",
    "content": "„Więc po prostu zapytaj siebie o jedną rzecz. Czy zadanie musi być wykonywane krok po kroku w dokładnie tej samej kolejności za każdym razem? Więc jeśli możesz usiąść i rozpisać krok pierwszy, krok drugi, krok trzeci i chcesz, aby było to robione w dokładnie tej samej kolejności za każdym razem, wtedy potrzebujesz procesu roboczego (workflow). Jest niezawodny i robi dokładnie to samo za każdym razem, co jest dokładnie tym, czego chcesz w przypadku czegoś powtarzalnego. Przykładem tego może być cotygodniowy raport, który otrzymuję w każdy poniedziałek z wynikami i danymi mojej firmy. Ale jeśli nie znasz jeszcze kroków, to całkowicie w porządku. Tutaj wkracza agent. Jest to przeznaczone do pracy, w której kolejny krok faktycznie zmienia się w zależności od tego, co wydarzy się po drodze. Więc zamiast faktycznie rysować całą ścieżkę od początku do końca, przekazujesz swojemu agentowi cel i narzędzia, aby dotarł tam na własną rękę. Agent ma tożsamość, duszę i cały kontekst, aby móc to zrealizować. Jest o wiele potężniejszy, ale mniej przewidywalny, jeśli chodzi o wynik końcowy. Więc ukierunkuj się na to, by nie sięgać po agenta, gdy proces roboczy (workflow) mógłby faktycznie wykonać tę robotę za Ciebie. Przykładem tego może być poproszenie mojego agenta o znalezienie rozwiązania dla wszystkich różnych skarg naszych klientów w tym tygodniu. Nie ma jasnego kroku po kroku ani nawet jasnego wyniku końcowego, więc po prostu pozwalam mojemu agentowi to rozgryźć. Oba te podejścia prowadzą do tego, że AI usprawnia Twoją pracę, ale na różne sposoby. Jeśli skomentujesz słowem „result” (wynik), wyślę Ci moją pełną ściągawkę do decydowania, które z nich wybrać.”",
    "cta": "„Jeśli skomentujesz słowem „result” (wynik), wyślę Ci moją pełną ściągawkę do decydowania, które z nich wybrać.”",
    "funnel": "MoFu – ekspercka edukacja klasyfikująca potrzeby technologiczne biznesu, budująca potężny autorytet wdrożeniowy i generująca wartościowe leady",
    "funnelFull": "MoFu – ekspercka edukacja klasyfikująca potrzeby technologiczne biznesu, budująca potężny autorytet wdrożeniowy i generująca wartościowe leady.",
    "insight": "**MEGA ANALIZA:** Ten podział to absolutny kamień milowy w doradztwie technologicznym dla małego biznesu. Przedsiębiorcy masowo rezygnują z wdrożeń AI lub przepłacają za systemy, ponieważ starają się budować skomplikowane, kapryśne agenty AI do zadań, które wymagają rygorystycznej powtarzalności i stabilności. Naucz ich zadawania tego jednego, kluczowego pytania o strukturę procesu. Jeśli zadanie marketingu lokalnego jest liniowe i powtarzalne (np. pobranie danych z formularza Facebook Ads -> wrzucenie do CRM -> wysłanie SMS-a z podziękowaniem), firma potrzebuje wyłącznie sztywnego, bezpiecznego procesu roboczego (workflow) na Make lub n8n, co gwarantuje 100% przewidywalności bez ryzyka błędu czy halucynacji bota. Agenty AI o swobodnym działaniu rezerwujemy wyłącznie dla procesów chaotycznych, dynamicznych i wielowątkowych (np. analiza i kategoryzacja customer feedbacku z całego tygodnia). Ta wiedza drastycznie optymalizuje budżety małych firm i chroni je przed awariami technologicznymi w marketingu.",
    "adapt": "Uderz w błąd strategiczny małych firm: „To jedno pytanie uratuje Twój biznes przed stratą tysięcy złotych na niesprawnie działające automatyzacje AI”. Głównym clue jest podanie czystego kryterium wyboru między liniowym workflow a elastycznym agentem, domykając lejek obietnicą darmowej ściągawki za komentarz ze słowem „wynik”.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-51",
    "source": "insta_content",
    "title": "Zamień zapisane rolki w gotowy skill",
    "link": null,
    "hook": "„Hej, więc jeśli Twój folder z zakładkami jest przepełniony milionami filmów o tym, jak używać AI, ale tak naprawdę nic z tym nie robisz, to wideo jest dla Ciebie.”",
    "content": "„W zasadzie w każdym filmie, który nagrywam, dołączam również darmowy przewodnik, który towarzyszy temu, o czym mówię, aby pomóc Ci wdrożyć to w swoim życiu. I właśnie dodałem przycisk „pobierz jako PDF” na dole każdego z moich przewodników. Więc teraz możesz wziąć dowolny z tych plików PDF, wrzucić go do Claude i sprawić, by Claude zamienił go w umiejętność dla Ciebie w 2 sekundy. Claude weźmie to, co jest w środku tego przewodnika, i zamieni to w coś, co uruchomi się dla Ciebie na żądanie, kiedy tylko zechcesz. Wiem, że staracie się faktycznie używać AI tak bardzo, jak to możliwe, a nie tylko słuchać mojego ględzenia o tym. Więc miejmy nadzieję, że to ułatwi Wam sprawę.”",
    "cta": "Brak bezpośredniego nakazu w warstwie tekstowej (twórca informuje o ułatwieniu wdrożeniowym na swojej stronie).",
    "funnel": "MoFu/BoFu – aktywizacja obecnej społeczności, likwidująca barierę konsumpcji darmowych materiałów edukacyjnych",
    "funnelFull": "MoFu/BoFu – aktywizacja obecnej społeczności, likwidująca barierę konsumpcji darmowych materiałów edukacyjnych.",
    "insight": "**MEGA ANALIZA:** Ta publikacja bezbłędnie punktuje psychologiczny syndrom „zbieracza cyfrowego” (infobesity), na który cierpi większość właścicieli małych firm szukających trików marketingowych AI w mediach społecznościowych. Przedsiębiorcy masowo zapisują rolki na później i pobierają darmowe e-booki, ale nigdy do nich nie wracają, bo proces wdrażania wiedzy kojarzy im się z wysiłkiem i brakiem czasu. Rozwiązaniem, które winduje wartość Twojej marki, jest maksymalne skrócenie ścieżki od teorii do kliknięcia wykonawczego. Kiedy uczysz ich, że statyczny plik PDF z instrukcją marketingową można bezpośrednio zaimportować do Claude i w 2 sekundy automatycznie przekształcić go w działający program wykonujący zadania na żądanie, całkowicie eliminujesz opór wdrożeniowy. Pakuj swoją wiedzę konsultingową i szablony tak, aby były gotowe do natychmiastowego przetworzenia przez modele językowe klienta.",
    "adapt": "Zaatakuj złe nawyki edukacyjne: „Przestań tylko zapisywać moje rolki o automatyzacjach marketingu – oto jak w 2 sekundy zamienić ten poradnik w gotowe instrukcje wykonawcze dla bota”. Głównym clue jest pokazanie małym firmom bezwysiłkowego sposobu na natychmiastowe przekuwanie plików PDF z wiedzą w gotowe mikronarzędzia wewnątrz Claude.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-52",
    "source": "insta_content",
    "title": "Własny Higgsfield zbudowany w Claude Code",
    "link": null,
    "hook": "„Niektórzy ludzie pytali, jak stworzyłem swój własny Higgsfield za pomocą Claude Code. Um, więc zamierzam Wam pokazać.”",
    "content": "„Pierwszą rzeczą, którą musisz zrobić, to stworzyć folder na swoim pulpicie, a następnie open VS Code. Stamtąd powinieneś pobrać rozszerzenie Claude, a następnie je zainstalować. Tryb planowania (Plan mode) i po prostu zacznij mówić. Po prostu powiedz, że chcesz stworzyć stronę, która korzysta z modeli takich jak Cance, Nana Pro itp. Jeśli chodzi o API, możesz przejść do Google Studio, platformy OpenAI, a dla Cance idziesz do fal.ai. AI.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (format ultra-szybkiego technicznego demo).",
    "funnel": "ToFu/MoFu – inspiracyjne i demonstracyjne wideo ukazujące łatwość przełamywania barier programistycznych za pomocą języka naturalnego",
    "funnelFull": "ToFu/MoFu – inspiracyjne i demonstracyjne wideo ukazujące łatwość przełamywania barier programistycznych za pomocą języka naturalnego.",
    "insight": "**MEGA ANALIZA:** Ten minimalistyczny tutorial zdejmuje zasłonę dymną z rynku nowoczesnego oprogramowania marketingowego AI i dostarcza małym firmom potężną dźwignię niezależności finansowej. Większość drogich, modnych aplikacji SaaS w marketingu wideo czy graficznym to po prostu ładnie opakowane wizualnie nakładki (wrappers) na publicznie dostępne, zewnętrzne klucze API. Pokazując, że za pomocą Claude Code w trybie Plan Mode (Planowanie) można za pomocą czystej mowy wygenerować własny system obsługujący generatory wideo i grafiki (OpenAI, Google Studio, fal.ai), udowadniasz, że bariera kodu przestała istnieć. Małe firmy mogą przestać płacić wysokie, comiesięczne abonamenty pośrednikom – za pomocą darmowych edytorów kodu sterowanych sztuczną inteligencją mogą stworzyć własne, niezależne i skrojone pod siebie wewnętrzne zaplecze produkcyjne, płacąc grosze bezpośrednio za faktyczne zużycie serwerów API.",
    "adapt": "Stwórz wideo z demistyfikującym przekazem: „Przestań płacić abonamenty za drogie generatory treści – pokażę Ci, jak w kilka minut wyrozmawiać w Claude Code własne, darmowe narzędzie marketingowe”. Głównym clue jest oswojenie małych przedsiębiorców z trybem Plan Mode jako architektem darmowych, niezależnych aplikacji biznesowych budowanych bez linijki znajomości kodu.",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-53",
    "source": "insta_content",
    "title": "3 darmowe strony z tysiącami promptów",
    "link": null,
    "hook": "„Skomentuj prompt. Skomentuj prompt. Skomentuj prompt. Skomentuj prompt. Nie musisz nikogo prosić o prompty do AI.”",
    "content": "„Właśnie znalazłem trzy strony internetowe, na których można zdobyć tysiące z nich całkowicie za darmo. Pierwsza z nich to Megan AI. Zawiera zyskujące popularność prompty dla modeli takich jak Nano Banana, Seance i GPT image. Po prostu kopiujesz prompt, przesyłasz swój obraz i natychmiast odtwarzasz ten sam wiralowy styl. Zawiera nawet prompty do zyskujących popularność edycji wideo AI. Druga platforma to Umind. Ma ponad 20 000 promptów dla różnych modeli AI, stylów i kreatywnych procesów roboczych. Więc zamiast zgadywać, co wpisać, możesz przeglądać wizualia, które Ci się podobają, i odtwarzać je samodzielnie. A trzecia to Prompt Hero. Jest pełna kinowych promptów do portretów, ilustracji, sztuki AI, realistycznych renderów i zyskujących popularność stylów wizualnych.”",
    "cta": "„skomentuj prompt, a wyślę Ci wszystkie linki.”",
    "funnel": "ToFu – niezwykle szeroki format zasięgowy bazujący na darmowej i masowej wartości rynkowej",
    "funnelFull": "ToFu – niezwykle szeroki format zasięgowy bazujący na darmowej i masowej wartości rynkowej.",
    "insight": "**MEGA ANALIZA:** Ta publikacja idealnie demaskuje mit „tajemnych, płatnych promptów”, który wielu samozwańczych ekspertów wykorzystuje do naciągania początkujących przedsiębiorców. Właściciele małych firm często myślą, że aby uzyskać profesjonalne grafiki marketingowe lub wiralowe edycje wideo, muszą kupować drogie paczki komend. Ten post udowadnia, że internet jest zalany gigantycznymi, darmowymi i otwartymi bazami danych (Megan AI, Umind, Prompt Hero), które agregują tysiące gotowych rozwiązań. Kluczowy wgląd dla Twoich odbiorców polega na przejściu od „zgadywania, co wpisać” do metody wizualnej inżynierii wstecznej – przedsiębiorca przegląda gotowe, zachwycające rendery i w sekundy kopiuje dokładną komendę, aby dostosować ją do swojej marki. Uświadamianie małych biznesów o istnieniu takich bezpłatnych agregatorów zdejmuje z nich barierę kosztową i technologiczną w tworzeniu contentu premium.",
    "adapt": "Nagraj ekran smartfona lub komputera, pokazując proces darmowego kopiowania komend z tych platform z tekstem: „Przestań wydawać pieniądze na paczki promptów marketingowych”. Głównym clue jest zaoferowanie automatycznej wysyłki bezpośrednich linków do tych baz w zamian za słowo kluczowe w komentarzu.",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-54",
    "source": "insta_content",
    "title": "Najtrudniejsze wykłady już za Tobą",
    "link": null,
    "hook": "„Chcę tylko powiedzieć, że te pierwsze trzy wykłady były naprawdę najbardziej techniczne i trudne matematycznie.”",
    "content": "„Chcę tylko powiedzieć, że te pierwsze trzy wykłady były naprawdę najbardziej techniczne i trudne matematycznie.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu/MoFu – krótki, transparentny komunikat o charakterze relacyjnym (wycinek większej całości)",
    "funnelFull": "ToFu/MoFu – krótki, transparentny komunikat o charakterze relacyjnym (wycinek większej całości).",
    "insight": "**MEGA ANALIZA:** Choć ta wypowiedź jest skrajnie zwięzła, niesie ze sobą potężną lekcję psychologii edukacji w biznesie. Kiedy uczysz właścicieli małych firm automatyzacji marketingu czy wdrażania AI, największą barierą jest paraliż przed technicznym skomplikowaniem i matematyczną logiką modeli. Stosując taką pełną szczerość i wprost nazywając trudne etapy po imieniu, zdejmujesz z barków klienta poczucie winy, że czegoś nie rozumie. Uświadomienie odbiorcom, że najtrudniejsza, najbardziej techniczna faza jest już za nimi, działa niezwykle motywująco, buduje głębokie zaufanie do Ciebie jako przewodnika i drastycznie zwiększa retencję oraz zaangażowanie w dalszą, bardziej praktyczną część Twojego lejka edukacyjnego.",
    "adapt": "Wykorzystaj ten cytat jako wstęp do swojej serii edukacyjnej o automatyzacjach: „Wdrażanie AI bywa na początku trudne matematycznie, ale obiecuję, że najgorsze już za nami”. Głównym clue jest budowanie pozycji wyrozumiałego mentora, który otwarcie mówi o trudnościach technicznych, aby zdjąć stres z przedsiębiorcy.",
    "tags": [
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-55",
    "source": "insta_content",
    "title": "Autonomiczne konta AI na Instagramie",
    "link": null,
    "hook": "„Oni nie są ludźmi, brachu. Ani trochę. Nie żartuję. Sprawdź to.”",
    "content": "„Turns out more and more of the accounts that we all follow on Instagram are fully autonomous AI agents. Not only is this [ __ ] sketchy as [ __ ] I'll explain what I mean by that, but it is a lot easier to set this up than you think it is. Choose an AI agent. Create your AI's Instagram account. Give that agent a skill like this that scrapes and saves viral Instagram posts. Then a skill that takes the top posts and rewrites them as Instagram carousel script. A skill that takes that copy and then generates the Instagram carousel. And then finally, a skill that then posts those carous and then let those skills run free, scheduling them to just kind of do that asynchronously. Congrats on contributing to the dead internet theory, brother. AI is the most creatively brain dead [ __ ] ever. Your best chance of this working is copying other people. But that being said, that's what most human creators do anyways without AI. So [ __ ] it. Next time I'll do this but for LinkedIn. Follow for more shenanigans.”",
    "cta": "„Obserwuj po więcej sztuczek.”",
    "funnel": "ToFu/MoFu – kontrowersyjny, wysoce polaryzujący format oparty na teorii „martwego internetu”, prezentujący pełną mechanikę automatycznego profilu",
    "funnelFull": "ToFu/MoFu – kontrowersyjny, wysoce polaryzujący format oparty na teorii „martwego internetu”, prezentujący pełną mechanikę automatycznego profilu.",
    "insight": "**MEGA ANALIZA:** Ten materiał ujawnia bezwzględną, techniczną architekturę w pełni autonomicznych profili social media zasilanych przez agentów AI. Post uczy, jak połączyć ze sobą cztery proste mikroumiejętności bota w jeden samonapędzający się łańcuch: Skrapowanie trendów -> Przepisywanie tekstu -> Generowanie grafik karuzeli -> Automatyczna publikacja. Choć autor słusznie punktuje, że bezduszne kopiowanie prowadzi do wtórności, to obnaża kluczową zasadę nowoczesnego marketingu: większość sukcesu w sieci opiera się na inżynierii wstecznej tego, co już organicznie działa na rynku. Dla małych firm to potężna lekcja optymalizacji zasobów. Nie muszą budować autonomicznych botów-widm, ale mogą wdrożyć ten sam potok jako „półautomatycznego asystenta”, który odwala 90% czarnej roboty związanej z researchem i projektowaniem karuzeli, pozwalając właścicielowi skupić się wyłącznie na dodaniu autentycznego, ludzkiego głosu przed kliknięciem „publikuj”.",
    "adapt": "Zastosuj ten magnetyczny, spiskowy hook: „Konta marek, które podglądasz na Instagramie, mogą być w 100% sterowane przez roboty”. Głównym clue jest pokazanie małym biznesom, jak za pomocą prostych automatyzacji mogą bezwysiłkowo replikować i przetwarzać zyskowne tematy konkurencji w swojej branży.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-56",
    "source": "insta_content",
    "title": "18 000$ miesięcznie z jednego laptopa",
    "link": null,
    "hook": "„Mój biznes wygenerował 18 000 dolarów w zeszłym miesiącu tylko z mojego laptopa.”",
    "content": "„Więc to jest moja cała firma i sposób, w jak działa. Wszyscy myślą, że sześć cyfr oznacza zespół. Masz asystentów, montażystów, menedżera treści. W ten sposób możesz też zbankrutować, zanim jeszcze staniesz się wielki. Więc oto mój zestaw. Numer jeden i oczywiście najważniejszy: Claude. I to nie zwykły Claude, ale Claude Max. Każdy klient ma swój własny dedykowany projekt wewnątrz Claude'a ze swoimi SOP, ich standardową procedurą operacyjną. A potem jest Figma. I tak wizualnie mapuję lejek każdego klienta. Claude buduje wstępną mapę, ja ją tylko personalizuję. Wiadomości DM. To działa 24/7 bez mojego udziału, dzięki Bogu. Do moich e-maili mamy Kit. To pielęgnuje leady, podczas gdy ja śpię. Mam też Stan, który trzyma mój produkt cyfrowy. I sprzedaję, kiedy śpię. To zostaje wysłane, a krótko po tym ludzie kupują mój produkt cyfrowy. Używam też Canva, czyli moich przewodników po zasobach dla moich klientów 1-na-1, wszystkiego, czego mój klient może potrzebować pomiędzy rozmowami. Claude zapełnia te wszystkie slajdy w ich przestrzeni roboczej Notion. Ostatni to Calendly dla ewentualnych nowych klientów, którzy chcą zarezerwować rozmowę rekrutacyjną. I ponieważ mam dużo z tego zintegrowane z Claude'em, muszę tylko rozmawiać z Claude'em, promptować go, a on może budować dla mnie przepływy w Figmie. Może mi też powiedzieć, co mam mówić w ManyChat. Buduje też dla mnie wiele stron w Notion. Może budować slajdy w Canva. Pomógł mi też zbudować mój produkt cyfrowy w 2 godziny. Pomógł mi też z Kit, budując kod HTML dla moich e-maili. To jest jeden ze sposobów na skalowanie. To jest mój sposób, po prostu z o wiele mniejszymi kosztami ogólnymi.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (czysty breakdown biznesu).",
    "funnel": "MoFu – głębokie pokazanie zaplecza operacyjnego (under the hood), bezbłędnie budujące autorytet i pozycję eksperta praktyka",
    "funnelFull": "MoFu – głębokie pokazanie zaplecza operacyjnego (under the hood), bezbłędnie budujące autorytet i pozycję eksperta praktyka.",
    "insight": "**MEGA ANALIZA:** Ta publikacja to absolutny manifest nowoczesnego, ultra-marżowego modelu biznesowego opartego na „Lean AI Solopreneurship”. Autor brutalnie rozprawia się z mitem, że skalowanie biznesu marketingowego czy doradczego wymaga rozbudowywania zespołu ludzkiego (asystenci, montażyści), co w tradycyjnych małych firmach często generuje ogromne koszty stałe i prowadzi do bankructwa przed osiągnięciem realnego sukcesu. Post dostarcza gotowej architektury zintegrowanej, gdzie centralnym systemem zarządzania jest Claude, działający jako uniwersalny dyrektor operacyjny. Sterując Claude'em za pomocą języka naturalnego, autor generuje zasoby dla całego ekosystemu: wizualne ścieżki w Figmie, automatyczne odpowiedzi do ManyChat, bazy wiedzy w Notion, prezentacje w Canvie, a nawet zaawansowany kod HTML do kampanii mailowych w Kit. Dla małych biznesów to kluczowa lekcja: dzięki głębokiej integracji narzędzi AI z systemami CRM i rezerwacji (Stan, Calendly), mogą oni prowadzić dochodowe operacje z poziomu jednego laptopa, zachowując minimalne koszty ogólne i maksymalną zyskowność.",
    "adapt": "Nagraj materiał prezentujący Twój własny ekosystem narzędzi: „Wszyscy myślą, że skuteczny marketing wymaga sztabu ludzi – oto jak zarządzam całą strategią dla moich klientów za pomocą jednego okna Claude i automatyzacji”. Głównym clue jest udowodnienie małym firmom, że technologia AI eliminuje potrzebę wysokich kosztów pracowniczych, zamieniając sztuczną inteligencję w wykonawcę procedur SOP.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Humor/Meme",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-57",
    "source": "insta_content",
    "title": "Maszyna do hooków w Claude",
    "link": null,
    "hook": "„Możesz teraz podłączyć wszystkie swoje dane z mediów społecznościowych bezpośrednio do Claude. I to jest niewiarygodne w przypadku hooków i storytellingu.”",
    "content": "„Na przykład właśnie zbudowałem tę umiejętność Claude o nazwie maszyna do hooków. Jeśli skomentujesz hooks, wyślę ci ją. Pozwala ona wprowadzić dowolny adres URL kanału, a następnie głęboko przeanalizuje ich najlepiej radzące sobie filmy, wyciągnie hooki i ułoży wzorce storytellingu, dzięki którym te hooki zadziałały. Następnie możesz podać jej dowolny nowy temat, a ona napisze dla ciebie nowe hooki w oparciu o te sprawdzone zasady storytellingu. Teraz to pisanie nie będzie generyczną papką AI, ponieważ opiera się na sprawdzonych słowo w słowo hookach, które pochodzą z najlepiej radzących sobie filmów na tym kanale. Ale moją ulubioną częścią w całym tym procesie pracy jest ostatni element. Nazywa się ocenianiem hooków (hook grader). Teraz, gdy zbudowałeś kryteria oceny, które wiedzą, jak wyglądają zwycięskie hooki, możesz nakarmić je dowolnym napisanym przez siebie hookiem, ono go oceni, punktuje, a następnie zaoferuje przepisywanie, aby go ulepszyć. Więc ta umiejętność jest zarówno generatorem hooków, jak i korektorem hooków, a wszystko to poparte danymi. Używanie tego typu rzeczy naprawdę sprawia, że czujesz się, jakbyś miał scenarzystę w swoim zespole 24/7. Ale kluczem jest to, że to wszystko jest możliwe tylko wtedy, gdy zainstalujesz wtyczkę Sandcastles.AI dla Claude. To jest magiczna rura, która łączy twoje profile społecznościowe bezpośrednio z Claude. I bez tego wszelkie pisanie treści przy użyciu AI legnie w gruzach, ponieważ nie korzysta z danych. Jeśli chcesz korzystać z dokładnie tego samego procesu pracy z maszyną do hooków, który ja prowadzę, skomentuj hooks, a wyślę ci plik umiejętności i wideo o tym, jak to skonfigurować.”",
    "cta": "„Jeśli chcesz korzystać z dokładnie tego samego procesu pracy z maszyną do hooków, który ja prowadzę, skomentuj hooks, a wyślę ci plik umiejętności i wideo o tym, jak to skonfigurować.”",
    "funnel": "BoFu – bezpośrednie zbieranie leadów na plik instalacyjny nowej wtyczki za pomocą słowa kluczowego w komentarzu",
    "funnelFull": "BoFu – bezpośrednie zbieranie leadów na plik instalacyjny nowej wtyczki za pomocą słowa kluczowego w komentarzu.",
    "insight": "**MEGA ANALIZA:** Dla Twojej działalności w obszarze marketingu i AI dla małych firm ten materiał to ostateczna broń w walce z niskimi zasięgami i nudnymi tekstami generowanymi przez sztuczną inteligencję. Przedsiębiorcy lokalni panicznie boją się pisania postów, ponieważ treści z ChatGPT brzmią dla nich sztucznie, bezdusznie i nie generują konwersji. Ta publikacja dostarcza rozwiązania: zakotwiczenie modeli językowych w twardych, historycznych danych rynkowych za pomocą wtyczek łączących profile społecznościowe bezpośrednio z Claude (np. Sandcastles.AI). System eliminuje zgadywanie i „halucynowanie” chwytliwych haseł – dokonuje głębokiej inżynierii wstecznej wiralowych materiałów konkurencji, ekstrahując matematyczny wzorzec sukcesu z ich unikalnej branży. Druga kluczowa lekcja to system dwufazowy: wygenerowany hook musi przejść przez surowy moduł oceniający (hook grader), który działa jak bezwzględny dyrektor kreatywny bazujący na danych rynkowych. Ucz małe firmy, że marketing AI bez realnych danych zawsze legnie w gruzach, ale AI zasilone historią sukcesu konkurentów staje się maszyną do darmowego ruchu organicznego.",
    "adapt": "Nagraj wideo uderzające w frustrację przedsiębiorców: „Twoje posty z AI nie działają, bo ChatGPT pisze na oślep – oto jak połączyć Claude z realnymi danymi konkurencji”. Głównym clue jest zaprezentowanie procesu automatycznego rozbijania wirali na czynniki pierwsze i zbieranie leadów na hasło „hooks”.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-58",
    "source": "insta_content",
    "title": "Najprostsza automatyzacja na świecie (Slack + Notion)",
    "link": null,
    "hook": "„Dobrze, panie. Wiele z was wie, że musicie zacząć częściej używać AI, prawda? Tak, ale szukamy wymówek. Słusznie. Wszystko w porządku. Jestem tutaj, aby dać wam najprostszą automatyzację na świecie, którą możecie zbudować na co-work.”",
    "content": "„Pomocne będzie zorganizowanie waszych pomysłów na treści, abyście nie gubiły ich już w swoich zapisanych folderach. Oto jak to działa. Za każdym razem, gdy widzę pomysł na treść, którym się zainspiruję, biorę adres URL i wrzucam go na kanał Slack. Stąd Co-work łapie ten link, a następnie porządkuje go w bazie danych Notion dokładnie tak, jak lubię. I działa to każdego ranka. Cel jest prosty: zawsze, gdy potrzebuję dodatkowej kreatywnej energii, zamiast bezmyślnego przewijania (doom scrolling), ponieważ tego nienawidzę, mam miejsce do celowego konsumowania treści. Krok numer uno: stwórz prywatny kanał na Slacku. Zajmuje to 25 sekund, a swój nazwałam content inspo. To tutaj wrzucasz linki. Krok numer dwa to stworzenie bazy danych w Notion. Może to zająć do 5 minut, ale jest to naprawdę proste, ponieważ tworzysz tylko tabelę i dodajesz kategorie, które uważasz za przydatne. Oto te, których ja użyłam, a ty możesz dodać lub usunąć cokolwiek chcesz. Krok numer trzy: połącz Slack i Notion ze swoimi łącznikami co-work. Wszystko, co musisz zrobić, to wejść w ustawienia, kliknąć łączniki i dodać je tutaj. To bardzo proste. I na koniec, prześlesz ten prompt, a następnie przetestujesz automatyzację. Upuść adres URL na kanał Slack, uruchom go raz ręcznie, aby upewnić się, że działa, a następnie zaplanuj go codziennie. W ten sposób już nigdy nie będziesz musiała o tym myśleć. To trochę jak posiadanie asystenta ds. treści, z wyjątkiem tego, że ten działa 24/7. Jeśli chcesz moje dokładne prompty, skomentuj inspo poniżej, a ja je wyślę.”",
    "cta": "„Jeśli chcesz moje dokładne prompty, skomentuj inspo poniżej, a ja je wyślę.”",
    "funnel": "MoFu – ustrukturyzowana edukacja procesowa eliminująca codzienny chaos operacyjny, połączona z zbieraniem leadów przez słowo kluczowe",
    "funnelFull": "MoFu – ustrukturyzowana edukacja procesowa eliminująca codzienny chaos operacyjny, połączona z zbieraniem leadów przez słowo kluczowe.",
    "insight": "**MEGA ANALIZA:** Ta publikacja to mistrzowskie studium rozbrajania oporu psychologicznego u osób mniej zaawansowanych technicznie (w tym przypadku genialnie sprofilowane pod kobiety prowadzące biznes). Tradycyjni właściciele małych firm bez przerwy szukają wymówek przed wdrożeniem automatyzacji, ponieważ systemy kojarzą im się ze skomplikowanym kodem i trudnym interfejsem. Pokazując prosty przepływ oparty na aplikacjach, z którymi mają do czynienia każdego dnia (Slack, Notion), drastycznie obniżasz barierę wejścia. Kluczowy wgląd biznesowy polega na redefinicji złych nawyków: zamiast walczyć z marnowaniem czasu w sieci, post uczy jak przekształcić bezmyślne przewijanie ekranu w zorganizowany proces „celowej konsumpcji” i automatycznego budowania banku inspiracji reklamowych dla firmy. Przedsiębiorca zyskuje bezkosztowego asystenta działającego w tle. Sprzedawaj małym firmom takie drobne, 5-minutowe systemy (quick wins) – dają im one natychmiastowe poczucie kontroli i uwalniają cenne zasoby czasu.",
    "adapt": "Zaadaptuj format i sprofiluj go pod swoją niszę: „Masz dość gubienia pomysłów na marketing w zakładkach na telefonie? Oto 5-minutowy system na spięcie WhatsAppa z Notion za pomocą AI”. Głównym clue jest uderzenie w wymówki i zaoferowanie gotowych instrukcji w zamian za komentarz o treści „inspo”.",
    "tags": [
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-59",
    "source": "insta_content",
    "title": "Panel nawigacyjny treści w Claude Code",
    "link": null,
    "hook": "„Jeśli publikujesz treści i nie stworzyłeś jeszcze własnego panelu nawigacyjnego treści (content dashboard) za pomocą Claude Code, obejrzyj to wideo.”",
    "content": "„To jest mój panel nawigacyjny agenta treści, który stworzył dla mnie Claude Code, i ma wszystkie moje analizy na samej górze, a także mój zespół agentów tuż pod nimi. I możesz faktycznie kliknąć na każdego agenta i zobaczyć, nad czym pracują. Jak widzisz, mam agenta do pomysłów, hooków i scenariuszy, planistę, analityka i menedżera DM. Tutaj możesz zobaczyć wyniki moich ostatnich 12 rolek, a także opis i wyświetlenia bezpośrednio tutaj. A jeśli kliknę na jeden z pasków, pokazuje mi link, który przenosi mnie do rzeczywistego wideo. A tutaj widzę, jak wypadam na tle moich konkurentów. I mogę faktycznie przejść do najlepiej radzącego sobie posta od jednego z moich konkurentów i wyciągnąć ich hook, scenariusz i pomysł na ich wideo, aby zyskać inspirację dla moich własnych treści. Nie tylko to, ale ten panel jest kontrolowany przez agenta Telegram, który wysyła mi poranny brief z hookiem, scenariuszem i pomysłem gotowym do opublikowania na dany dzień. Jeśli chcesz plik z instrukcjami do wklejenia do swojej sesji Claude Code, który pomoże ci to skonfigurować, po prostu skomentuj słowo content, a wyślę to bezpośrednio do”",
    "cta": "„Jeśli chcesz plik z instrukcjami do wklejenia do swojej sesji Claude Code, który pomoże ci to skonfigurować, po prostu skomentuj słowo content, a wyślę to bezpośrednio do”",
    "funnel": "BoFu – spektakularna prezentacja zaawansowanego narzędzia wizualnego (efekt WOW) z bezpośrednim przekierowaniem do lejka konwersji na plik konfiguracyjny",
    "funnelFull": "BoFu – spektakularna prezentacja zaawansowanego narzędzia wizualnego (efekt WOW) z bezpośrednim przekierowaniem do lejka konwersji na plik konfiguracyjny.",
    "insight": "**MEGA ANALIZA:** Zintegrowane wizualne panele kontrolne (dashboards) projektowane za pomocą Claude Code to absolutna rewolucja w zarządzaniu operacyjnym mikrofirmy. Tradycyjny właściciel biznesu marnuje mnóstwo energii na skakanie po różnych aplikacjach: ręcznie sprawdza analitykę social mediów, pisze teksty w notatniku, podgląda konkurencję i planuje kalendarz postów. Ten materiał udowadnia, że sztuczna inteligencja pozwala skonsolidować całe biuro marketingowe w jednym dedykowanym interfejsie. Podział procesów na wyspecjalizowane mikro-agenty (pomysły, scenariusze, analiza, obsługa wiadomości prywatnych) replikuje strukturę profesjonalnej agencji reklamowej, ale działającej przy zerowych kosztach stałych. Najważniejsza lekcja to spięcie panelu z Telegramem – marketing staje się minimalistyczny, bo system sam serwuje szefowi gotowy brief z gotowym postem na telefon wprost poranną porą. Uświadamiaj małe firmy, że nowoczesne AI uwalnia ich od roli pracowników technicznych, zmieniając ich w decydentów zatwierdzających gotowe raporty systemowe.",
    "adapt": "Nagraj materiał prezentujący Twój własny panel zarządzania marką z tekstem: „Oto jak zastąpiłem managera ds. social media jednym darmowym panelem zrobionym w Claude Code”. Głównym clue jest pokazanie automatycznego wyciągania strategii konkurencji na jedno kliknięcie i budowanie bazy leadów na hasło „content”.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Content Plan",
      "Humor/Meme",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-60",
    "source": "insta_content",
    "title": "Larry Ellison o przyszłości pracy z AI",
    "link": null,
    "hook": "„Krąży klip, który wciąż staje się wiralowy, od Larry'ego Ellisona, miliardera stojącego za Oracle. Jego argument jest zasadniczo taki. Wszystkie modele AI stają się takie same, ponieważ wszystkie są trenowane na tym samym publicznym internecie. Więc sam model nie jest już przewagą. Jedyną przewagą jest posiadanie dostępu do danych, do których nikt inny nie ma dostępu.”",
    "content": "„Choć jest to nieco interesowne, skoro Oracle sprzedaje systemy przechowujące wszystkie te prywatne dane, to nie oznacza to, że nie ma racji. I mimo że mówi w tym o dużych firmach, to naprawdę dotyczy to każdego, kto korzysta z AI. Oto trzy sposoby, w jakie myślę, że możesz to zastosować. Numer jeden: idź i wyciągnij dane, których AI nie ma. Narzędzia takie jak Ampify pozwalają skrapować to, co ludzie mówią na X, znajdować niszowe artykuły na Substacku lub pobierać recenzje konkurencji. Radziłbym więc zdobyć te bardzo przydatne informacje, z których LLM nie czerpią. A potem wrzuciłbym to wszystko do bazy wiedzy, aby Claude lub ChatGPT mogli teraz zobaczyć to, czego wcześniej nie mogli. I numer dwa: zapisuj własne zastrzeżone dane. Są to takie rzeczy, jak wiadomości DM od klientów, transkrypcje rozmów sprzedażowych, twoje najlepsze e-maile, twoje recenzje, a nawet nagranie każdej rozmowy zespołu, jaką odbyłeś. To wszystko są dane, które prawdopodobnie teraz po prostu wyrzucasz, a które mogłyby być naprawdę przydatne w trenowaniu modelu LLM, którego używasz. I trzy: wybierz LLM, który jest już wytrenowany na danych, których potrzebujesz. Mówiłem o tym kilka razy, ale Meta AI jest wytrenowana na stronach na Instagramie i Facebooku, na których żaden inny model nie jest wytrenowany. Więc jeśli pracujesz w marketing lub prowadzisz biznes, który opiera się na mediach społecznościowych, to jest kopalnia złota, którą prawdopodobnie ignorujesz. Jeśli skomentujesz Ellison poniżej, wyślę ci mój darmowy przewodnik, jak możesz wdrożyć to wszystko”",
    "cta": "„Jeśli skomentujesz Ellison poniżej, wyślę ci mój darmowy przewodnik, jak możesz wdrożyć to wszystko”",
    "funnel": "MoFu – głęboka edukacja strategiczna obalająca mit „wielkich modeli”, połączona z dystrybucją darmowego przewodnika wdrażania unikalnych baz danych",
    "funnelFull": "MoFu – głęboka edukacja strategiczna obalająca mit „wielkich modeli”, połączona z dystrybucją darmowego przewodnika wdrażania unikalnych baz danych.",
    "insight": "**MEGA ANALIZA:** Teza miliardera z Oracle to absolutnie najważniejsza lekcja przetrwania rynkowego dla małych biznesów w erze powszechnego AI. Skoro lokalna konkurencja Twoich klientów ma dostęp do tego samego ChatGPT, pisanie postów czy strategii na bazie publicznego internetu traci jakąkolwiek moc wyróżnienia marki. Jedyną i bezwzględną przewagą stają się unikalne dane własne przedsiębiorstwa. Ucz małe firmy, by przestały marnować najcenniejszy kapitał informacyjny: bazy opinii klientów, zapisy rozmów na czatach oraz transkrypcje telefoniczne. Karmiąc bazy wiedzy Claude tymi poufnymi materiałami, mała firma tworzy system marketingowy, który brzmi dokładnie jak ich najlepszy sprzedawca i trafia w punkty bólu, o których konkurencja nie ma pojęcia. Co więcej, strategiczny wgląd o wykorzystaniu Meta AI ze względu na unikalne wytrenowanie na ekosystemie FB/IG to potężny as w rękawie dla nowoczesnego marketera lokalnego.",
    "adapt": "Stwórz rolkę z wykorzystaniem autorytetu: „Miliarder z Oracle zdradził, dlaczego darmowy marketing AI Twojej konkurencji wkrótce przestanie działać – brakuje im kluczowych danych”. Głównym clue jest pokazanie przedsiębiorcom, jak budować prywatne bazy wiedzy ze skrapowanych recenzji w Claude, oferując darmowy poradnik za hasło „Ellison” w komentarzu.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Personal Branding",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-61",
    "source": "insta_content",
    "title": "Ile naprawdę płaci YouTube Shorts",
    "link": null,
    "hook": "„Jeśli zastanawiasz się, ile YouTube Shorts płaci za 100 milionów wyświetleń, cóż, Chachi BT Cię okłamuje. Pozwól, że pokażę Ci statystyki.”",
    "content": "„114 milionów wyświetleń to prawie 17 000 dolarów. I ani razu nie pokazałem twarzy. Jeśli zastanawiasz się, jakie filmy publikuję, to są to dosłownie te satysfakcjonujące filmy o przyrodzie. I ten jeden film, tylko jeden, ma 108 milionów wyświetleń. Przejdę krok po kroku, jak to właściwie robię. I możesz mnie skopiować lub nie. Naprawdę mnie to nie obchodzi. Ale upewnij się, że zapiszesz to wideo, aby móc wrócić później, jeśli chcesz to naśladować. Pierwszą rzeczą, którą chcesz zrobić, to wyszukać na YouTube filmy o faktach z przyrody i przefiltrować je według Shorts. Gdy już wybierzesz swój Shorts, przejdź do tej strony, vMX.io, i użyj ich narzędzia do usuwania napisów, aby usunąć napisy za pomocą AI. Powinno to wyglądać tak, gdzie to wideo ma napisy, a to zostało usunięte za pomocą AI. Na koniec po prostu użyj ich edytora skryptów AI, a następnie lektora AI, aby wykończyć swoje wideo. I tak po prostu gotowe. Szczerze mówiąc, robię to dwa razy dziennie przez ostatnie kilka miesięcy i średnio zarabiam 10 tysięcy miesięcznie tak łatwo. I nie sprzedaję absolutnie żadnego kursu, ale stworzyłem darmowe 10-minutowe wideo krok po kroku. Po prostu skomentuj słowo secret, a wyślę je”",
    "cta": "„Po prostu skomentuj słowo secret, a wyślę je”",
    "funnel": "MoFu/BoFu – generowanie leadów na darmowy poradnik wideo za pomocą twardych dowodów finansowych i efektu łatwego zysku",
    "funnelFull": "MoFu/BoFu – generowanie leadów na darmowy poradnik wideo za pomocą twardych dowodów finansowych i efektu łatwego zysku.",
    "insight": "**MEGA ANALIZA:** Dla małych firm ten format to genialna lekcja tzw. bezwytwórczego marketingu treści (content recycling/farming). Przedsiębiorcy lokalni wiecznie narzekają na brak pomysłów na filmy. Ten post uczy ich, że nie muszą wymyślać koła na nowo – mogą brać formaty, które już udowodniły swoją wiralowość, i za pomocą narzędzi AI (jak vMX.io) błyskawicznie oczyszczać je z warstwy wizualnej (usuwanie starych napisów), generować nowy skrypt i nakładać automatyczny głos lektora. Najważniejszy wgląd to maksymalne uproszczenie procesu produkcji (dwa razy dziennie w kilka minut), co pozwala małej firmie zalać rynek organicznymi zasięgami. Pokazując takie systemy automatycznego recyklingu treści, dajesz firmom potężne narzędzie do budowania widoczności bez marnowania ich zasobów czasowych.",
    "adapt": "Użyj prowokacyjnego hooku negatywnego: „Wszyscy doradcy marketingu kłamią o kosztach produkcji wideo – oto jak automatycznie kopiuję zyskowne formaty w kilka sekund”. Głównym clue jest pokazanie na ekranie procesu czyszczenia i transformacji cudzego wideo przez AI i zbieranie leadów na hasło „secret”.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-62",
    "source": "insta_content",
    "title": "Od zera do miliona dolarów z AI",
    "link": null,
    "hook": "„Gdybym chciał przejść od zera do miliona dolarów przy użyciu AI, co powinienem zrobić?”",
    "content": "„Po pierwsze, Claude Code. Chcę uruchomić usługę robiącą cokolwiek, co chcesz robić. Może to być montaż wideo, może to być automatyzacja AI. Zbuduj mi stronę lądowania, wymyśl nazwę firmy i ustaw listę oczekujących. Teraz mam stronę internetową. Następnie poproszę go, aby wszedł do sieci, znalazł informacje kontaktowe i zamierzam wysłać e-mail i lub zadzwonić do ludzi, którzy mogliby kupić usługę, dla której właśnie stworzyłem stronę internetową. Po trzecie, powiedz: „Napisz mi skrypt sprzedażowy do zimnego kontaktu wychodzącego, aby sprzedać ten produkt tego typu ludziom”. A potem umawiasz rozmowę i sprzedajesz tę rzecz. Piąty krok, poproś go, aby zbudował to dla Ciebie. To jest część, której ludzie nie rozumieją. W jakimkolwiek biznesie chcesz być, even jeśli nie masz dużego, naprawdę dobrego doświadczenia, ono również powie Ci, jak to zrobić. Przestań udawać, że nie”",
    "cta": "„Przestań udawać, że nie” *(wypowiedź urwana technicznie na końcu nagrania).*",
    "funnel": "MoFu – ustrukturyzowany, dynamiczny podział strategiczny (blueprint) budujący potężny autorytet wdrożeniowy",
    "funnelFull": "MoFu – ustrukturyzowany, dynamiczny podział strategiczny (blueprint) budujący potężny autorytet wdrożeniowy.",
    "insight": "**MEGA ANALIZA:** Ten materiał dostarcza absolutnie bezcennej ramy myślowej dla małych firm, która całkowicie eliminuje syndrom oszusta i barierę braku doświadczenia rynkowego. Większość ludzi nie uruchamia nowych usług marketingowych ani niszowych biznesów, bo paraliżuje ich lęk, że „nie potrafią tego zrobić”. Ten post odwraca paradygmat: za pomocą jednego narzędzia (Claude Code) przedsiębiorca może przejść pełną ścieżkę od pomysłu do realizacji: stworzyć landing page, zebrać bazę kontaktów do cold mailingu, napisać skrypt sprzedażowy, a na samym końcu zlecić sztucznej inteligencji faktyczne wykonanie i zbudowanie produktu dla klienta. Uświadamianie małych firm, że AI działa zarówno jako dział marketingu, dział handlowy, jak i dział wykonawczy (delivery), drastycznie obniża koszty operacyjne do zera, pozwalając na testowanie dziesiątek nisz biznesowych w ułamku sekundy.",
    "adapt": "Zastosuj ten sam magnetyczny format mapy drogowej: „Jak mała firma może przejść od zera do pierwszych klientów premium w 5 krokach przy użyciu Claude Code”. Głównym clue jest zdemontowanie wymówki o braku doświadczenia i pokazanie, że AI potrafi nie tylko zaplanować, ale też realnie wykonać i dowieźć całą usługę dla klienta.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-63",
    "source": "insta_content",
    "title": "Narzędzia AI dla jednoosobowej firmy 2026",
    "link": null,
    "hook": "„Narzędzia AI, które pomogą w prowadzeniu jednoosobowej firmy w 2026 r.”",
    "content": "„Narzędzia AI, które pomogą w prowadzeniu jednoosobowej firmy w 2026 r. Asystenci AI i research: Claude, ChatGPT, Perplexity, Gemini. Analityka i decyzje biznesowe. Tworzenie stron WWW i aplikacji. Treści, SEO i opisy produktów. Logo, grafiki i zdjęcia produktowe: Canva, Fi, P. Obsługa klienta i sprzedaż: ManyChat. Wideo i audio: Runway, CapCut. E-commerce: Shopify. Automatyzacje: Make. Reklamy i marketing. E-mail marketing i marketing automation: Mailchimp, Lite.”",
    "cta": "Brak bezpośredniego tekstu wezwania do działania na grafice (format wizualnej mapy myśli).",
    "funnel": "ToFu – klasyczny, czytelny format kuratorski o charakterze infografiki, nastawiony na generowanie masowych zapisów posta na później w 2026 roku",
    "funnelFull": "ToFu – klasyczny, czytelny format kuratorski o charakterze infografiki, nastawiony na generowanie masowych zapisów posta na później w 2026 roku.",
    "insight": "**MEGA ANALIZA:** Graficzne przedstawienie ekosystemu narzędzi jako spójnej mapy myśli (infografiki strukturalnej) to potężne narzędzie zasięgowe w segmencie B2B. Właściciele jednoosobowych działalności gospodarczych w 2026 roku są skrajnie przeciążeni chaosem informacyjnym. Zamiast czytać długie artykuły, szukają natychmiastowej odpowiedzi na pytanie: „którego programu mam użyć do danego problemu?”. Dzieląc ekosystem AI na tradycyjne obszary biznesowe (E-commerce, Obsługa klienta, SEO, Automatyzacje), dajesz im poczucie ustrukturyzowania i kontroli nad firmą. Taki post ma najwyższą wartość wiralową – przedsiębiorcy automatycznie zapisują go w pamięci, aby wracać do niego jako do podręcznej ściągawki przy reorganizacji swoich procesów, co długoterminowo pozycjonuje Cię jako głównego architekta ich systemów biznesowych.",
    "adapt": "Odtwórz ten dokładny format wizualny, nazywając go „Zestaw AI do automatyzacji lokalnego marketingu dla małej firmy w 2026 roku”. Głównym clue jest pogrupowanie logotypów znanych aplikacji (Claude, Make, ManyChat) wokół konkretnych korzyści biznesowych, co zmusi odbiorców do masowego zapisywania i udostępniania posta.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-64",
    "source": "insta_content",
    "title": "Możesz gniazdować kwiaty",
    "link": null,
    "hook": "„Możesz gniazdować kwiaty.”",
    "content": "„Możesz gniazdować kwiaty. Siedzę godzinami opowiadając wszystkim niebieskim ptakom, ptakom. Poczuj się trochę” (tekst jest bardzo krótki, prawdopodobnie będący wycinkiem dźwiękowym lub tłem artystycznym).",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu – format stricte wizerunkowy, działający jako abstrakcyjny przerywnik odciągający uwagę",
    "funnelFull": "ToFu – format stricte wizerunkowy, działający jako abstrakcyjny przerywnik odciągający uwagę.",
    "insight": "**MEGA ANALIZA:** Ta publikacja, choć pozbawiona bezpośredniej wartości technicznej ze względu na swoją abstrakcyjną naturę, w marketingu małych firm reprezentuje format czystego budowania klimatu i autentyczności (tzw. vibe check). Czasami w gąszczu przeładowanych wiedzą postów inżynieryjnych, algorytm i odbiorcy potrzebują totalnego oddechu wizualnego lub dźwiękowego. Pokazuje to, że marketing nowoczesnej marki nie musi co sekundę bombardować klienta twardą sprzedażą czy skomplikowanymi schematami automatyzacji. Zwykły, krótki, artystyczny lub luźny materiał przerywnikowy pozwala utrzymać ludzką, organiczną twarz biznesu, co jest kluczowe w budowaniu długofalowej sympatii i zaangażowania odbiorców, którzy w przeciwnym razie mogliby poczuć się zmęczeni ciągłą edukacją produktową.",
    "adapt": "Wykorzystaj ten format jako celowy przerywnik w swojej strategii publikacji. Głównym clue jest to, że nie każda rolka musi sprzedawać – wrzucenie raz na jakiś czas luźnego, relaksującego materiału zza kulis lub z muzyką bez technicznego żargonu buduje ludzki wizerunek eksperta od marketingu AI.",
    "tags": [
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Personal Branding",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-65",
    "source": "insta_content",
    "title": "Sprawdź, ile naprawdę wiesz o AI",
    "link": null,
    "hook": "„Zobaczmy, wie ile tak naprawdę wiesz o AI.”",
    "content": "„Graph rag inference chunking KV cache quantization context window context collapse guardrails evals”(Twórca rzuca serią specjalistycznych pojęć inżynieryjnych).",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu/MoFu – szybki test rynkowy sprawdzający dojrzałość technologiczną odbiorcy i budujący potężny dystans kompetencyjny",
    "funnelFull": "ToFu/MoFu – szybki test rynkowy sprawdzający dojrzałość technologiczną odbiorcy i budujący potężny dystans kompetencyjny.",
    "insight": "**MEGA ANALIZA:** Ten format to genialny mechanizm kwalifikacji leadów oraz budowania dystansu eksperckiego w segmencie B2B. Właściciele małych firm często myślą, że „znają AI”, bo potrafią napisać prosty post w ChatGPT. Rzucając im w twarz serią wysoce specjalistycznych pojęć inżynieryjnych (takich jak chunking, KV cache, quantization czy zapadanie się kontekstu – context collapse), natychmiast uświadamiasz im ogromną lukę w ich wiedzy, co drastycznie zwiększa ich potrzebę zatrudnienia profesjonalnego doradcy lub wdrożeniowca, takiego jak Ty. Pokazujesz im, że pod maską sztucznej inteligencji kryje się zaawansowana architektura, od której zależy stabilność ich biznesu. Jeśli ich automatyzacje marketingu zaczynają „głupieć” lub gubić wątek, to prawdopodobnie z powodu zjawiska zapadania się kontekstu – i to Ty jesteś osobą, która potrafi to naprawić. Wykorzystaj ten żargon do pozycjonowania się jako certyfikowany lekarz specjalista, a nie zwykły hobbysta z internetu.",
    "adapt": "Stwórz rolkę z tekstem rzucającym wyzwanie przedsiębiorcom: „Myślisz, że znasz AI, bo używasz ChatGPT do marketingu? Sprawdź, czy znasz te 5 pojęć, które decydują o zyskach z automatyzacji w Twojej firmie”. Głównym clue jest wywołanie u odbiorcy zdrowego poczucia niedoedukowania, aby zmotywować go do szukania pomocy u profesjonalnego operatora.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-66",
    "source": "insta_content",
    "title": "Tylko jedno narzędzie AI, by zarabiać",
    "link": null,
    "hook": "„Potrzebujesz tylko jednego narzędzia AI, aby zarabiać pieniądze.”",
    "content": "„And these five secret workflows, I'll show you live that helped triple my output. The tool, Perplexity Computer, it has 60 pre-built workflows. You don't write the prompt, you fill in the blanks, and then it'll call on like Claude, Nano Banana, whatever AI tool is best for the job. It's super hot. Then you layer these five workflows. One, landing page generator. You type your product, your audience, your offer. Claude writes the copy and then codes the page. And then Nano Banana generates the images and product mockups. Two models chain together for one input in 90 seconds. What used to cost you a designer, a copywriter in 2 weeks now takes no time. Number two, competitor intelligence. Tell Perplexi who your market competitors are. It'll run a recurring report to show you at a glance their product launches, their pricing changes, and partnership announcements. This one is so good it feels illegal. Three, sales prep. Drop in a prospect. Outcomes a one pager. How do they make money? Where do they bleed it? What to pitch? Now you have a unified plan. Like look how hot this one is that we made. Four, slide creation. Research any topic, distill the key insights, get back hot, polished slides with sourced facts, visual data, all presentation ready, which actually I wasted so many years on PowerPoint in investments. Then five, final pass. This is I think the biggest one. Drop in any contract. You get the five clauses that'll bite you and the exact language to push back on. A lawyer would charge you thousands for this. Now you can do it while sipping your latte. I love being ambitious but lazy. I'm over learning AI and into just getting results from my AI.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (autor kończy manifestem filozofii działania).",
    "funnel": "MoFu – zaawansowana, wielozadaniowa demonstracja procesów biznesowych AI, budująca olbrzymią potrzebę wdrożenia gotowych wyników",
    "funnelFull": "MoFu – zaawansowana, wielozadaniowa demonstracja procesów biznesowych AI, budująca olbrzymią potrzebę wdrożenia gotowych wyników.",
    "insight": "**MEGA ANALIZA:** Ta publikacja to absolutny podręcznik pozycjonowania korzyści dla małych firm pod nośnym hasłem „ambitny, ale leniwy”. Przedsiębiorcy są skrajnie zmęczeni techniczną nauką promptowania – oni chcą po prostu gotowych, namacalnych rezultatów rynkowych. Post genialnie promuje koncepcję „łączenia modeli w łańcuchy” (model chaining) ukrytą pod prostym interfejsem bezkodowym (wypełnianie pustych pól w Perplexity Computer). Ucz swoje małe firmy, jak za pomocą jednego kliknięcia odpalić 5 kluczowych filarów biznesowych: natychmiastowe kodowanie landing page'y z grafikami, automatyczny wywiad konkurencyjny śledzący ceny rywali, audyt finansowy klienta przed rozmową sprzedażową, automatyczne generowanie prezentacji oraz ekspresową analizę prawną umów handlowych. Pokazując im, że te zaawansowane operacje, które kiedyś wymagały sztabu ludzi i tysięcy złotych, teraz robią się same w 90 sekund, dajesz małym biznesom potężną obietnicę niezwykłej efektywności bez wysiłku.",
    "adapt": "Wykorzystaj ten chwytliwy profil psychologiczny w swoim marketingu: „Jak być ambitnym, ale leniwym właścicielem firmy dzięki gotowym procesom AI”. Głównym clue jest pokazanie na ekranie, jak automatycznie łączysz research (Perplexity) z pisaniem kodu i generowaniem grafik (Claude + Nano Banana), dając klientom gotowy efekt biznesowy bez konieczności samodzielnej nauki technologii",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-67",
    "source": "insta_content",
    "title": "Jedna umiejętność gwarantująca sukces w erze AI",
    "link": null,
    "hook": "Gdybym miał postawić na tylko jedną umiejętność, która zagwarantuje mój sukces w tej erze AI, nie byłoby to promptowanie ani budowanie agentów. Byłaby to moja zdolność do zadawania właściwych pytań.",
    "content": "Uber spalił cały swój budżet na AI na rok 2026 w zaledwie 4 miesiące, głównie z powodu zużycia tokenów Claude Code. Ograniczyli więc wydatki do 1500 dolarów na osobę i zaczęli śledzić ROI na pracownika. Oto co odkryli. Kompetentni ludzie lub ludzie, którzy mieli wiedzę i byli dobrzy w swojej pracy przed AI, używając AI, przyspieszyli wyniki biznesowe. A wszyscy inni po prostu tworzyli drogi szum, pomimo używania tej samej ilości tokenów. Więc zamiast ciąć wydatki na AI, po prostu przekierowują je na ludzi generujących największe ROI, ponieważ żadna firma na tym etapie nie może sobie pozwolić na całkowite zaprzestanie wydatków zgodnie z teorią gier. Więc większość ludzi pyta, jak używać AI w mojej pracy, co jest złym pytaniem. Poprawne pytanie brzmi: jak używać AI, aby stać się autentycznie lepszym w mojej pracy? Pomyśl o bufecie. Wszystko jest dla Ciebie dostępne, ale nie każdy wybierze rzeczy, które są dla niego faktycznie dobre. Zbudowaliśmy OBO, ponieważ nie chcesz po prostu używać AI. Chcesz uczynić z AI swoją przewagę konkurencyjną. Możesz tworzyć kursy, które są super spersonalizowane dla Ciebie, Twojej pracy i tego, czego faktycznie potrzebujesz.",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "MoFu – głęboka edukacja strategiczna korygująca powszechne błędy wdrożeniowe na najwyższym poziomie rynkowym",
    "funnelFull": "MoFu – głęboka edukacja strategiczna korygująca powszechne błędy wdrożeniowe na najwyższym poziomie rynkowym.",
    "insight": "**MEGA ANALIZA:** Te dane z rynku korporacyjnego z 2026 roku ujawniają fundamentalną prawdę o automatyzacji małych firm: sztuczna inteligencja działa jak potężny multiplikator posiadanych kompetencji, a nie magiczny substytut wiedzy. Jeśli właściciel firmy lub jego pracownik nie rozumiał podstaw marketingu, procesów operacyjnych czy psychologii klienta przed erą AI, narzędzia takie jak Claude Code wygenerują dla niego wyłącznie gigantyczny, kosztowny szum informacyjny i drastycznie przepalą budżet tokenów. Kluczem do sukcesu nie jest bezmyślne wdrażanie botów, ale umiejętność zadawania głębokich pytań i hiper-personalizacja procesów edukacyjnych pod realne, wąskie potrzeby operacyjne przedsiębiorstwa. Przewagę konkurencyjną zyskują te biznesy, które traktują AI jako narzędzie do radykalnego ulepszania swoich mocnych stron, a nie jako bezduszną maszynkę do masowego spamu.",
    "adapt": "Wykorzystaj historię finansową jako hook i nagraj wideo: „Uber przepalił budżet na AI w 4 miesiące – oto dlaczego ChatGPT może zniszczyć budżet Twojej małej firmy, jeśli używasz go źle”. Głównym clue jest edukowanie przedsiębiorców, że automatyzacja marketingu wymaga najpierw podniesienia ich własnych kompetencji strategicznych i zadawania właściwych pytań biznesowych, a nie bezmyślnego kopiowania komend.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Agenci AI",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-68",
    "source": "insta_content",
    "title": "Aplikacja desktopowa Claude jest zbyt wolna",
    "link": null,
    "hook": "Uwielbiam Claude, ale aplikacja desktopowa Claude jest tak zła. Jest naprawdę, naprawdę powolna.",
    "content": "Po prostu cały czas wyrzuca błędy. Dosłownie, kiedy to nagrywam, prawie żaden z poważnych użytkowników Claude, których znam, nie używa aplikacji desktopowej Claude. Używam narzędzia o nazwie VS Code. VS Code to po prostu darmowa aplikacja do edycji kodu, mimo że 99% mojej pracy nie jest związana z kodowaniem. Nie tylko jest tu o wiele szybciej i z mniejszą liczbą błędów, ale możesz także zobaczyć wszystkie swoje pliki, z którymi pracujesz, po lewej stronie. I możesz otworzyć pliki w tym małym edytorze na środku. Mogę tu pisać jak w dokumencie Notion i mieć Claude w tym małym oknie współpracujących nad plikami. Mogę even zobaczyć moich agentów pracujących w swoim małym biurze. To nawet nie jest najfajniejsza część. Mogę wejść tutaj, otworzyć Codex i zacząć pracować z Codexem w tym samym miejscu. Prosto z pudełka VS Code nie wygląda jednak tak ładnie. Nie ma też w sobie Claude ani Codexu. I o ile nie dodasz ładnej przeglądarki dokumentów, Twoje dokumenty będą wyglądać brzydko w ten sposób. But jesteście w czepku urodzeni, moi przyjaciele. Zapakowałem całą moją konfigurację VS Code, moje motywy i rozszerzenia i przekazałem je Wam w linku do instalacji jednym kliknięciem za darmo. Wszystko, co musisz zrobić, to skomentuj słowo VS Code poniżej, a wyślę to prosto.",
    "cta": "Wszystko, co musisz zrobić, to skomentuj słowo VS Code poniżej, a wyślę to prosto.",
    "funnel": "BoFu – dystrybucja gotowego, spakowanego środowiska pracy (lead magnet) w zamian za konkretne słowo kluczowe w komentarzu",
    "funnelFull": "BoFu – dystrybucja gotowego, spakowanego środowiska pracy (lead magnet) w zamian za konkretne słowo kluczowe w komentarzu.",
    "insight": "**MEGA ANALIZA:** Ten post redefiniuje pojęcie infrastruktury pracy z AI dla marketerów i właścicieli firm. Tradycyjne, oficjalne aplikacje przeglądarkowe czy desktopowe są często powolne, awaryjne i nie pozwalają na wygodne zarządzanie kontekstem wielu plików jednocześnie. Wykorzystanie profesjonalnego, darmowego edytora kodu (VS Code) jako centralnego systemu zarządzania treściami marketingowymi, dokumentami firmowymi oraz oknem czatu Claude to genialny krok optymalizacyjny. Przedsiębiorca zyskuje błyskawiczny dostęp do podglądu struktury plików i może pisać strategie czy posty bezpośrednio obok pracujących agentów AI w jednym zintegrowanym środowisku. Pokazowanie takiego niestandardowego zastosowania zaawansowanych narzędzi programistycznych do codziennych zadań biznesowych buduje Twój wizerunek jako ultra-skutecznego operatora innowacji.",
    "adapt": "Zastosuj hook przełamujący schematy: „Przestań używać oficjalnej strony ChatGPT lub Claude – poważni przedsiębiorcy budują swój marketing w ten darmowy sposób”. Głównym clue jest zaoferowanie małym firmom darmowego, gotowego szablonu konfiguracji środowiska do zarządzania ich plikami marketingowymi w zamian za hasło „VS Code”, co automatycznie buduje Twoją bazę zaangażowanych leadów.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Agenci AI",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Personal Branding",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-69",
    "source": "insta_content",
    "title": "5 poziomów używania Claude",
    "link": null,
    "hook": "Pięć poziomów używania Claude i większość ludzi utknęła na pierwszym.",
    "content": "Poziom pierwszy to po prostu pisanie na czacie Claude i zasadniczo robienie wszystkiego od zera. Poziom drugi: projekty. Upuszczasz swoje pliki kontekstowe raz i każdy nowy czat już o tym wie. Poziom trzeci: umiejętności. Małe, przenośne procedury, które Claude może uruchomić w środku rozmowy. Powiedzmy, że jesteś na jednym czacie i nagle pytasz o coś w stylu: użyj umiejętności pisarza LinkedIn. Poziom czwarty to miejsce, gdzie robi się ciekawie. Dajesz Claude folder na swoim komputerze z Twoimi rzeczywistymi dokumentami, a także konfigurujesz plik cloud.md i dajesz instrukcje. I poziom piąty to budowanie drugiego mózgu. Może to być osobisty system operacyjny z Obsidianem i scentralizowanym kontekstem lub biznesowy system operacyjny ze scentralizowanym światem zsynchronizowanym w całym zespole w czasie rzeczywistym dzięki wtyczce Relay. Więc dzieli się kontekstem, umiejętnościami i mówi o uprawnieniach na folder. To dosłownie jeden mózg AI dla Twojego zespołu. A na którym poziomie Ty jesteś? To jest AI nie zabierze mojej pracy",
    "cta": "A na którym poziomie Ty jesteś?",
    "funnel": "MoFu – edukacyjna drabina kompetencji, idealna do klasyfikacji zaawansowania technologicznego klienta B2B i inicjowania dyskusji",
    "funnelFull": "MoFu – edukacyjna drabina kompetencji, idealna do klasyfikacji zaawansowania technologicznego klienta B2B i inicjowania dyskusji.",
    "insight": "**MEGA ANALIZA:** Ta kategoryzacja na 5 poziomów zaawansowania to potężny framework edukacyjny i sprzedażowy dla Twoich usług doradczych. Większość małych firm ponosi porażkę z AI, ponieważ marnuje czas na poziomie 1, za każdym razem pisząc prompty od zera i frustrując się generycznymi odpowiedziami. Twoim strategicznym zadaniem jest przeprowadzić ich przez kolejne szczeble: od zamykania wiedzy o marce w stałych projektach, przez budowanie dedykowanych mikroumiejętności (np. automatyczny copywriter), aż po stworzenie poziomu 5 – czyli zunifikowanego, biznesowego systemu operacyjnego (Business OS). Scentralizowany, zsynchronizowany w czasie rzeczywistym mózg AI dla całego zespołu współdzielący uprawnienia i kontekst marketingowy diametralnie podnosi wartość i marżowość mikrofirmy, zabezpieczając jej unikalne know-how.",
    "adapt": "Odtwórz format drabiny kompetencji dostosowany do Twojej niszy: „Oto 5 poziomów wdrożenia AI w marketingu małej firmy – większość z Was marnuje czas na najniższym”. Głównym clue jest uświadomienie przedsiębiorcom korzyści płynących ze zbudowania zintegrowanego „drugiego mózgu marki” i wywołanie burzy w komentarzach pytaniem o ich obecny poziom.",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-70",
    "source": "insta_content",
    "title": "Efekt wycinanki z papieru (paper cutout)",
    "link": null,
    "hook": "Możesz teraz zamienić się w tę postać. To jest efekt wycinanki z papieru (paper cutout effect).",
    "content": "I oto jak Ty też możesz to zrobić. Pierwszą rzeczą, jaką robisz, jest wybranie zdjęcia z wyraźną twarzą. Następnie otwórz ChatGPT i prześlij je. Wrzuć ten prompt i kliknij generuj. Stamtąd przenieś ten obraz do Cedence. Dodaj ten prompt i gotowe. Teraz Twój portret porusza się sam.",
    "cta": "Skomentuj portrait, a wyślę prompt.",
    "funnel": "BoFu – prosty, atrakcyjny wizualnie mikro-tutorial z natychmiastowym wezwaniem do pobrania unikalnej komendy przez automatyzację komentarzy",
    "funnelFull": "BoFu – prosty, atrakcyjny wizualnie mikro-tutorial z natychmiastowym wezwaniem do pobrania unikalnej komendy przez automatyzację komentarzy.",
    "insight": "**MEGA ANALIZA:** Ta publikacja ujawnia, jak małe biznesy mogą bezkosztowo wygrać walkę o zatrzymanie wzroku użytkownika (pattern interrupt) w zatłoczonych mediach społecznościowych. W świecie zalanym identycznymi, błyszczącymi grafikami i stockowymi wideo z AI, unikalne i artystyczne filtry – takie jak efekt papierowej wycinanki – drastycznie odróżniają markę od konkurencji. Łączenie statycznego generatora (ChatGPT) z aplikacją ożywiającą portrety w czasie rzeczywistym (Cedence) pozwala lokalnym firmom na tworzenie hipnotyzujących, ruchomych awatarów marki, animowanych logo czy unikalnych kreacji reklamowych bez wydawania budżetu na profesjonalne studia animacji. Estetyka premium staje się łatwo dostępna za pomocą prostego potoku technologicznego.",
    "adapt": "Zaprezentuj ten efekt na przykładzie lokalnego biznesu: „Twoje reklamy na Facebooku wyglądają nudno – oto jak w 20 sekund zrobić ruchomą papierową wycinankę ze zdjęcia Twojego produktu”. Głównym clue jest zaprezentowanie szybkiego, spektakularnego efektu wizualnego bezpośrednio na ekranie komputera i zbieranie leadów na hasło „portrait”.",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-71",
    "source": "insta_content",
    "title": "Co wydarzy się w ciągu najbliższych 12 miesięcy",
    "link": null,
    "hook": "95% ludzi nie ma pojęcia, co do [ __ ] wydarzy się w ciągu najbliższych 12 miesięcy. I oglądając to, możesz być częścią tych 5%, którzy faktycznie wiedzą.",
    "content": "Okej, więc oto co się dzieje. OpenAI jest warte 852 miliardy dolarów. Zebrali 180 miliardów dolarów. Tracą też 8 miliardów dolarów rocznie przy 4000 pracowników. Zobacz to. Trzech współzałożycieli, samofinansowanie, zero zewnętrznego kapitału, 51% zbadanych zysków, osiągnęli lepsze wyniki niż każdy cholerny duży fundusz hedgingowy na planecie. I zbudowali to z zupełnie innego rodzaju architektury. To nie są standardowe transformery. Nazywa się to topologią mózgu (brain topology). Pozwól, że powiem to jeszcze raz. Nazywa się to topologią mózgu. Jest to modelowane na tym, jak mózg faktycznie przetwarza informacje. I to jest zastrzeżone. Nie może być skopiowane przez [ __ ] nikogo. Krążą plotki, że wydadzą publiczne modele pod koniec tego roku. Nic nie jest potwierdzone, ale większość ludzi nie dowie się o tym, dopóki to już nie będzie [ __ ] wszędzie. Więc obserwuj, bo zanim wszyscy inni się o tym dowiedzą, będzie już za...",
    "cta": "Więc obserwuj, bo zanim wszyscy inni się o tym dowiedzą, będzie już za...",
    "funnel": "ToFu – mocno polaryzacyjny i intrygujący format trendowy oparty na ekskluzywności wiedzy rynkowej",
    "funnelFull": "ToFu – mocno polaryzacyjny i intrygujący format trendowy oparty na ekskluzywności wiedzy rynkowej.",
    "insight": "**MEGA ANALIZA:** Ten głęboki makrotrend dotyczący przejścia z klasycznej architektury transformerów na nową, zastrzeżoną „topologię mózgu” (brain topology) to dla Ciebie potężne narzędzie do budowania absolutnego autorytetu rynkowego. Kiedy większość domorosłych ekspertów w kółko wałkuje te same, oklepane tipy o ChatGPT, Ty możesz edukować małych przedsiębiorców o nadchodzącej, potężnej fali modeli przetwarzających dane bezbłędnie, na wzór ludzkich struktur neuronalnych. Najważniejszy wniosek dla małego biznesu brzmi: nadchodzi gigantyczny skok wydajności, a wygrają te firmy, które już teraz uporządkują swoje wewnętrzne dane i procedury marketingowe. Czyste środowisko operacyjne firmy będzie kluczowym fundamentem do natychmiastowego zaimplementowania tych potężnych, bezbłędnych modeli, gdy tylko trafią do publicznego obiegu.",
    "adapt": "Przejmij ten intrygujący, spiskowy ton w swoim filmie: „ChatGPT, jaki znacie, zaraz przejdzie do historii – oto nowa technologia topologii mózgu, która zmieni marketing małych firm”. Głównym clue jest budowanie pozycji wizjonera wyprzedzającego rynek o krok i motywowanie przedsiębiorców do natychmiastowego porządkowania struktur danych w ich firmach.",
    "tags": [
      "ChatGPT",
      "Marketing",
      "Narzędzia AI",
      "Personal Branding",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-72",
    "source": "insta_content",
    "title": "Claude projektuje karuzele na Instagram",
    "link": null,
    "hook": "„Czy wiedziałeś, że Claude potrafi teraz projektować bezbłędne karuzele na Instagramie?”",
    "content": "„Więc zanim spędzisz cały dzień próbując dowiedzieć się, jak ludzie dosłownie tworzą idealne karuzele na Instagramie, dokładnie takie jak ta i ta, pokażę Ci, jak możesz to zrobić w 60 sekund. Więc najpierw przejdź do Claude i kliknij projekty na górze. Teraz utwórz nowy projekt. Nazwij go karuzele IG. Teraz wklej te instrukcje, zasadniczo szkoląc Claude'a, jak możesz zbudować to całkowicie od zera. Następnie na czacie wpisz temat swojej karuzeli, na przykład wygeneruj 30-dniowy plan treści przy użyciu promptów Claude. A potem Claude zrobi tę magicczną rzecz i wygeneruje cały interaktywny podgląd, przez który możesz klikać. I jeśli musisz wprowadzić jakiekolwiek poprawki, to naprawdę proste. Na przykład chciałem usunąć pogrubienie z mojego znaku wodnego. Możesz po prostu poprosić Claude'a, aby to naprawił. To dosłownie zajęło mi około 20 minut lub coś koło tego. Pro tip, dodaj projekt karuzeli z inspiracją, który uwielbiasz, aby zbudował dla Ciebie szablon”",
    "cta": "„i skomentuj carousel (karuzela), a wyślę Ci mój cały pełny przewodnik, który zbudowałem w notion dla”",
    "funnel": "MoFu/BoFu – generowanie leadów na gotowy system dystrybucji wiedzy w Notion za pomocą automatyzacji komentarzy",
    "funnelFull": "MoFu/BoFu – generowanie leadów na gotowy system dystrybucji wiedzy w Notion za pomocą automatyzacji komentarzy.",
    "insight": "**MEGA ANALIZA:** Ten format uderza w potężny ból małych firm, jakim jest czasochłonne, skomplikowane i kosztowne projektowanie graficzne karuzeli na potrzeby social mediów. Większość przedsiębiorców rezygnuje z tej formy edukowania klientów, ponieważ praca w Canvie od zera zajmuje im długie godziny. Ta publikacja udowadnia, że za pomocą funkcji projektów i interaktywnych podglądów (Artifacts) w Claude proces ten można skrócić do zaledwie 20 minut. Kluczowy wgląd strategiczny, który musisz przekazać małym firmom, to wykorzystanie „obrazu karuzeli z inspiracją” jako szablonu referencyjnego. Zamiast kazać sztucznej inteligencji generować układ wizualny na oślep, przedsiębiorca podaje Claude'owi gotowy, estetyczny plik konkurencji, a model automatycznie odtwarza profesjonalną strukturę wizualną dostosowaną pod nowy temat biznesowy. Zdejmujesz z małych firm barierę techniczną i dajesz im możliwość bezkosztowego konkurowania poziomem wizualnym z wielkimi agencjami marketingowymi.",
    "adapt": "Wykorzystaj hook eliminujący stratę czasu szefa: „Przestań spędzać cały dzień na projektowaniu postów – oto jak w 60 sekund wygenerować profesjonalną karuzelę za pomocą projektów w Claude”. Głównym clue jest zaoferowanie kompletnego przewodnika w Notion oraz zestawu instrukcji systemowych w zamian za jedno słowo kluczowe w komentarzu.",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Content Plan",
      "Humor/Meme",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-73",
    "source": "insta_content",
    "title": "Oszczędź 2 lata prób zarabiania online",
    "link": null,
    "hook": "„Zamierzam uratować Ci dwa lata prób zarabiania pieniędzy online w tym wideo.”",
    "content": "„Więc zarobiłem ponad milion dolarów pracując dla siebie online i zmarnowałem lata próbując to rozgryźć, więc Ty nie musisz. Próbowałem dosłownie każdego modelu biznesowego, jaki istnieje. Drop shipping, marketing afiliacyjny, biznesy z produktami fizycznymi, trading. Próbowałem wszystkiego i to jest to, co faktycznie działa. Więc wklej ten skrypt do ChatGPT, a przeprowadzi z Tobą wywiad na temat Twojego doświadczenia życiowego i wiedzy i zapakuje to w produkt cyfrowy, który jest wart 3000 dolarów lub więcej. Mogę wysłać Ci to, jeśli napiszesz do mnie w DM słowo skrypt. Następnie codziennie publikujesz posty na tematy związane z tym produktem w rolkach na Instagramie. Algorytm Instagrama jest teraz inny, więc wypycha Twoje wideo. Nawet jeśli masz zero obserwujących, wypchnie je do minimum 200 profesjonalistów. Możesz zobaczyć, że nauczyłem tę dziewczynę, jak to zrobić. Ona ma tylko 240 obserwujących i już ma wideo osiągające ponad 10 tysięcy i dopiero co zaczęła. A oto inna dziewczyna, która miała 1500 obserwujących i przy swoim dziewiątym wideo już miała jedno, które wystrzeliło. Kluczem tutaj jest to, że zamieniasz wszystkie te wyświetlenia w rozmowy w swoich wiadomościach prywatnych (DMs). Rozmowy, które prowadzą do tego, że kupują Twój produkt cyfrowy. Posiadanie ukierunkowanych wyświetleń to zupełnie coś innego niż bycie wiralowym. Więc nawet jeśli masz 1000 wyświetleń, to są to wysoce ukierunkowani ludzie. To jest dla Ciebie bardzo wartościowe. Jeśli masz 1000 wyświetleń na wideo i publikujesz jedno każdego dnia, na koniec miesiąca będziesz mieć 30 000 wyświetleń. Nie sądzisz, że mógłbyś sprzedać produkt przynajmniej trzem lub czterem osobom, gdybyś miał tak wiele osób zainteresowanych tym, o czym mówisz? Jeśli to zrobisz, zarobisz 10 tysięcy miesięcznie. Jeśli chcesz, możesz iść trudną drogą i wybrać lata prób i błędów, albo możesz po prostu użyć tego promptu i spend 20 minut z ChatGPT. To Twój wybór. Ale kiedy zdasz sobie sprawę, że jedynym produktem, który kiedykolwiek musiałeś sprzedać, była dosłownie wiedza siedząca w Twojej głowie, zdasz sobie sprawę, że biznes był łatwiejszy niż kiedykolwiek myślałeś.”",
    "cta": "„Więc jeśli chcesz skryptu do ChatGPT, który zapakuje Twoją wiedzę w produkt cyfrowy, po prostu napisz do mnie w DM słowo skrypt.”",
    "funnel": "BoFu – bezpośrednie pozyskiwanie leadów do skrzynki wiadomości prywatnych za pomocą twardej obietnicy finansowej i unikalnego promptu wywiadu",
    "funnelFull": "BoFu – bezpośrednie pozyskiwanie leadów do skrzynki wiadomości prywatnych za pomocą twardej obietnicy finansowej i unikalnego promptu wywiadu.",
    "insight": "**MEGA ANALIZA:** Ta publikacja niesie ze sobą genialną strategię monetyzacji dla małych firm, opartą na całkowitym odwróceniu logiki budowania zasięgów w social mediach. Autor uderza w powszechny mit, że aby zarabiać duże pieniądze, trzeba być influencerem z milionami odsłon. Najważniejsza lekcja dla małego biznesu to zrozumienie wartości „wąskich, wysoce ukierunkowanych wyświetleń” (targeted views). Zamiast gonić za pustą wiralowością, kluczem jest płynne przekierowanie organicznego ruchu (nawet od 200 osób na rolkę) do bezpośrednich, intymnych konwersacji w wiadomościach prywatnych (DMs), które budują zaufanie i domykają sprzedaż wysokomarżowych produktów doradczych. Zastosowanie techniki „odwróconego wywiadu” (reverse interviewing) w ChatGPT pozwala przedsiębiorcy w 20 minut wydobyć unikalne know-how z jego własnego umysłu i opakować je w produkt premium wart tysiące dolarów. Ucz małe firmy, że ich codzienne doświadczenie to najcenniejszy aktyw, a automatyzacja rozmów w DM to najkrótsza droga do stabilnych przychodów bez wydawania złotówki na reklamy.",
    "adapt": "Uderz w rynek hasłem uwalniającym potencjał właściciela: „Jedyny produkt, jakiego potrzebuje Twoja lokalna firma, siedzi już w Twojej głowie – oto jak za pomocą AI wyciągnąć tę wiedzę w 20 minut i zamienić ją w zysk”. Głównym clue jest przekierowanie zaintrygowanych przedsiębiorców prosto do sekcji DM za pomocą słowa kluczowego „skrypt”.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-74",
    "source": "insta_content",
    "title": "Hype wokół narzędzi no-code do kodowania",
    "link": null,
    "hook": "„Hype Coder Lovable make me an app Bolt ChatGPT Gemini Claude Replit Outsider Devin CURSOR” (Tekst nagłówkowy z pierwszej warstwy graficznej piramidy góry lodowej).",
    "content": "„Hype Coder: Lovable, ChatGPT, make me an app, Gemini, Bolt. Outsider: Claude, Replit, Devin, CURSOR, landing page builders. Vibe Coder: CLAUDE CODE, Windsurf, deploy to Vercel, connecting GitHub. That Guy: agents.md, cursor rules, custom system prompts, context is everything, MCP servers. Degenerate: custom MCP builds, slash commands, subagents, 5 Claude Code windows, git worktrees. Irredeemable: hooks, self-improving loops, skills, background agents, parallel agents. FALLEN: routines, agent teams, unsupervised overnight runs, headless Claude Code, ultrathink. ASCENDED BEYOND HUMANITY: agent fixes own tests, eval-driven loops, ultracode, dynamic workflows, CI/CD run by agents, agent loops, agents managing agents, multi-repo orchestration, agent-built tooling.”",
    "cta": "Brak jakiegokolwiek wezwania do działania na grafice.",
    "funnel": "ToFu – zaawansowany format wizualny typu „iceberg chart”, służący do budowania potężnych zasięgów wiralowych, zapisów na później i pozycjonowania eksperckiego",
    "funnelFull": "ToFu – zaawansowany format wizualny typu „iceberg chart”, służący do budowania potężnych zasięgów wiralowych, zapisów na później i pozycjonowania eksperckiego.",
    "insight": "**MEGA ANALIZA:** Ta wizualna struktura góry lodowej obnaża gigantyczną przepaść pomiędzy powierzchownym, amatorskim używaniem technologii AI (czubek góry lodowej, gdzie wpisuje się generyczne polecenia „zrób mi aplikację” do ChatGPT), a głęboką automatyzacją autonomiczną (dolne warstwy pod wodą). Dla Twojej działalności marketingowej wgląd ten jest kluczowy: większość właścicieli małych firm operuje na samym szczycie tej struktury, szybko frustrując się ograniczeniami technicznymi modeli językowych. Twoim zadaniem jako profesjonalnego operatora jest pokazanie im, że prawdziwe zyski operacyjne i bezwysiłkowe skalowanie biznesu zaczynają się głęboko pod powierzchnią – tam, gdzie wdraża się serwery MCP, tworzy niestandardowe konteksty firmowe i konfiguruje zespoły agentów działające autonomicznie w tle podczas snu właściciela (unsupervised overnight runs). Przestań sprzedawać im proste, oklepane sztuczki – sprzedaj im inżynierię procesów biznesowych i stabilność ekosystemu AI.",
    "adapt": "Przetłumacz ten sprawdzony format graficzny na język marketingu lokalnego: stwórz infografikę „Góra lodowa marketingu AI dla małej firmy”, gdzie na szczycie umieścisz „generowanie postów w ChatGPT”, a na samym dnie „w pełni autonomiczne systemy CRM i automatyczny wywiad cenowy konkurencji spięty przez n8n”. Głównym clue jest wywołanie u klienta uświadomienia, jak powierzchownie korzysta z technologii i zaoferowanie pomocy we wdrożeniu głębszych procesów.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-75",
    "source": "insta_content",
    "title": "To, czego nienawidzę w wiadomościach o AI",
    "link": null,
    "hook": "„Jedną z rzeczy, których naprawdę nienawidzę we wszystkich wiadomościach o AI, jest to, kiedy pojawiają się te wszystkie nagłówki i brzmią tak: „Właśnie pojawił się projekt Claude. Projektanci są ugotowani.”",
    "content": "„Albo brzmią w stylu: „Pojawiło się nowe narzędzie inżynieryjne. Inżynierowie are ugotowani.” Na przykład, powiedz mi w takim razie, dlaczego jako wczesny użytkownik AI spędziłem wczoraj pięć godzin na promptowaniu, aby poprawnie przygotować prototyp? Myślę, że rzeczą, której ludzie nie rozumieją, jest to, że kiedy Twoje możliwości rosną, rosną również możliwości ludzi, przed którymi odpowiadasz. Kierownika projektu, dyrektora generalnego, a to oznacza również, że koszt alternatywny ich czasu rośnie. Więc oni nie powinni siedzieć i promptować projektów Claude przez cały dzień. Myślę, że to po prostu dobre przypomnienie, że wiele z tych rzeczy jest u nas sensacjonalizowanych. Nie jestem pewien, dlaczego stosujemy podręcznik strachu, aby rozmawiać o wielu z tych rzeczy. To naprawdę tylko rozszerza wszystkie rzeczy, które jesteś w stanie zrobić. Naprawdę chciałbym, abyśmy przestali używać tych nagłówków. I tak, jeśli chcesz być na bieżąco z tymi nagłówkami i realistycznym podejściem do tego wszystkiego, śmiało obserwuj.”",
    "cta": "„I tak, jeśli chcesz być na bieżąco z tymi nagłówkami i realistycznym podejściem do tego wszystkiego, śmiało obserwuj.”",
    "funnel": "ToFu/MoFu – format zdejmujący rynkowy paraliż (debunking), oparty na racjonalnym podejściu i rozbijaniu sensacyjnych mitów medialnych",
    "funnelFull": "ToFu/MoFu – format zdejmujący rynkowy paraliż (debunking), oparty na racjonalnym podejściu i rozbijaniu sensacyjnych mitów medialnych.",
    "insight": "**MEGA ANALIZA:** Ten post dostarcza absolutnie kluczowego, psychologicznego argumentu do wykorzystania w rozmowach z kadrą zarządzającą i właścicielami małych przedsiębiorstw. Rynek jest spolaryzowany przez nagłówki budujące strach przed zwolnieniami, co rodzi u przedsiębiorców złudzenie, że jako szefowie mogą teraz sami zwolnić podwykonawców, bo „sami popromptują w Claude przez cały dzień”. Musisz uderzyć w pojęcie kosztu alternatywnego ich czasu. Rola dyrektora generalnego polega na budowaniu strategii i rozwoju firmy, a nie marnowaniu pięciu godzin na pisanie komend w celu uzyskania jednego poprawnego szkicu marketingowego. Automatyzacja AI nie eliminuje ludzi – ona drastycznie rozszerza ich możliwości operacyjne i podnosi poprzeczkę rynkową. Pozycjonuj swoje usługi jako systemy wdrażane dla zespołów pracowników, które uwalniają czas właściciela, chroniąc go przed staniem się niewolnikiem technicznych promptów.",
    "adapt": "Nagraj wideo punktujące błędy myślowe szefów: „Przestań wierzyć, że AI pozwoli Ci zwolnić cały dział marketingu i zrobić wszystko samemu – prawda o kosztach Twojego czasu Cię zaskoczy”. Głównym clue jest zaoferowanie realistycznego, biznesowego podejścia do technologii, co naturalnie skłania zapracowanych liderów do kliknięcia przycisku „Obserwuj”.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Humor/Meme",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-76",
    "source": "insta_content",
    "title": "Coś poruszyło się po cichu 24 godziny temu",
    "link": null,
    "hook": "„24 godziny temu coś poruszyło się po cichu i prawie nikt tego nie zauważył.”",
    "content": "„Firma o nazwie Vertus zbudowała AI, które czyta globalne rynki finansowe w czasie rzeczywistym i realizuje strategie handlowe dla niektórych z największych funduszy instytucjonalnych na świecie. W zeszłym roku ich systemy przyniosły 51,15% zwrotu. For context, Citadel zrobił 18%. S&P wygenerował 24%. Trzy osoby, samofinansowanie, zero zewnętrznego kapitału. Pokonali to wszystko. I tutaj robi się ciekawie. Każde narzędzie AI, którego teraz używasz, ChatGPT, Claude, Gemini, wszystkie działają na tej samej fundamentalnej architekturze. Transformery zbudowane w 2017 roku. Więc Vertus poszedł w zupełnie innym kierunku. Wzorowali swój system na rzeczywistej strukturze ludzkiego mózgu. Jak przetwarza, jak łączy i jak decyduje. Nazywa się to topologią mózgu (brain topology). Jest to zastrzeżone. Nie da się tego powtórzyć. A teraz krążą plotki, że otwierają publiczne modele pod koniec tego roku. Nic oficjalnego, nothing potwierdzonego. But jeśli ta sama architektura, która osiągnęła lepsze wyniki niż każdy główny fundusz hedgingowy na planecie, stanie się publicznie dostępna, sami policzcie. Więkzość ludzi nie zarejestruje tego, dopóki to już się znowu nie zmieni. Obserwuj po aktualizacje. Oglądam to, więc Ty nie musisz”",
    "cta": "„Obserwuj po aktualizacje. Oglądam to, więc Ty nie musisz”",
    "funnel": "ToFu – wysoce wiralowy i intrygujący format trendowy (curiosity loop), budujący głęboki autorytet eksperta wyprzedzającego rynek o krok",
    "funnelFull": "ToFu – wysoce wiralowy i intrygujący format trendowy (curiosity loop), budujący głęboki autorytet eksperta wyprzedzającego rynek o krok.",
    "insight": "**MEGA ANALIZA:** Ten makrotrend rynkowy dostarcza ostatecznego, twardego dowodu na to, że w erze nowoczesnego AI potęga wielkich budżetów i tradycyjna skala korporacyjna całkowicie tracą rację bytu. Przypadek firmy Vertus – gdzie zaledwie trzyosobowy, samofinansujący się zespół pobił gigantyczne, instytucjonalne fundusze inwestycyjne generując kosmiczny zwrot 51,15% dzięki architekturze topologii mózgu – to potężna lekcja dla małych firm. Ucz swoich odbiorców, że nie muszą konkurować z wielkimi rynkowymi graczami na budżety marketingowe czy liczbę etatów. Ich jedyną, bezwzględną przewagą jest zwinność wdrożeniowa i natychmiastowe zintegrowanie zaawansowanych systemów przetwarzania informacji w czasie rzeczywistym. Co więcej, uświadomienie rynku o wyczerpywaniu się potencjału starych transformerów z 2017 roku pozycjonuje Cię jako jedynego doradcę, który potrafi przygotować ich wewnętrzną strukturę danych na nadejście nowej, bezbłędnej generacji modeli neuronalnych.",
    "adapt": "Zaadaptuj ten magnetyczny, szeptany hook: „Coś zmieniło się po cichu w automatyzacjach marketingu dla małych firm i 99% z Was kompletnie tego nie zauważyło”. Głównym clue jest zilustrowanie potęgi mikro-zespołów deklasujących rynkowych gigantów za pomocą technologii, co automatycznie generuje lawinowy przyrost zaangażowanych obserwujących profil.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-77",
    "source": "insta_content",
    "title": "Claude właśnie zabił te zawody",
    "link": null,
    "hook": "„Claude właśnie zabił twórców treści. Claude właśnie zabił trenerów personalnych. Claude właśnie zabił agentów biur podróży.”",
    "content": "„To jest wiadomość do wszystkich czarnowidzów AI. Przestańcie siać strach dla wyświetleń. Po prostu pokażcie ludziom, jak tego używać. Albo nie róbcie tego, bo ja to zrobię.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (mocne oświadczenie woli twórcy).",
    "funnel": "ToFu – wysoce wyrazisty manifest, który polaryzuje odbiorców i rzuca wyzwanie powszechnym trendom opartym na lęku",
    "funnelFull": "ToFu – wysoce wyrazisty manifest, który polaryzuje odbiorców i rzuca wyzwanie powszechnym trendom opartym na lęku.",
    "insight": "**MEGA ANALIZA:** Ta krótka wypowiedź niesie za sobą potężny ładunek strategiczny w zakresie budowania pozycji Twojej marki jako zaufanego, stabilnego partnera dla małego biznesu. Obecny rynek jest skrajnie zmęczony i wręcz uodporniony na sensacyjne nagłówki krzyczące o tym, kto tym razem „zostanie zniszczony przez AI”. Przedsiębiorcy lokalni odczuwają z tego powodu paraliż i niechęć do technologii. Pozycjonując się w całkowitej opozycji do „czarnowidzów AI” (AI doomers), zyskujesz ogromną przewagę konkurencyjną. Zamiast straszyć właścicieli firm utratą rynku, staniesz się głosem rozsądku, który zdejmuje z nich lęk i po prostu pokazuje praktyczne instrukcje wdrożeniowe krok po kroku. Taka narracja natychmiast buduje lojalność, ponieważ przedsiębiorcy desperacko szukają kogoś, kto da im spokój ducha i konkretne narzędzia do zarabiania pieniędzy, zamiast generować sztuczną panikę dla tanich zasięgów.",
    "adapt": "Rzuć bezkompromisowe wyzwanie rynkowym mitom: „ChatGPT zniszczy lokalne agencje marketingowe? Przestańcie wierzyć w bzdury dla wyświetleń – oto jak mała firma może realnie wykorzystać to jako asystenta”. Głównym clue jest całkowite odrzucenie narracji strachu na rzecz dawania prostych, namacalnych instrukcji obsługi automatyzacji.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-78",
    "source": "insta_content",
    "title": "12 miesięcy, które zmienią wszystko",
    "link": null,
    "hook": "„95% ludzi nie ma pojęcia, co do [ __ ] wydarzy się w ciągu najbliższych 12 miesięcy. I oglądając to, możesz być częścią tych 5%, którzy faktycznie wiedzą.”",
    "content": "„Więc oto co się dzieje. OpenAI jest warte 852 miliardy dolarów. Zebrali 180 miliardów dolarów. Tracą też 8 miliardów dolarów rocznie. W sensie są nierentowni z 4000 pracowników. Trzech współzałożycieli, samofinansowanie, zero zewnętrznego kapitału, 51,15% zbadanych zysków, osiągnęli lepsze wyniki niż każdy cholerny duży fundusz hedgingowy na planecie i zbudowali to na zupełnie innym rodzaju architektury, nie na transformerach – topologii mózgu (brain topology), pozwól że powiem to jeszcze raz, topologii mózgu, modelowanej na tym, jak neurony faktycznie przetwarzają informacje, i to jest zastrzeżone, nie może być skopiowane przez nikogo, krążą plotki, że wydadzą publiczne modele pod koniec tego roku. Nic nie jest potwierdzone. Większość ludzi nie dowie się o tym, dopóki to już nie będzie [ __ ] wszędzie. Więc obserwuj, bo zanim wszyscy inni się o tym dowiedzą, będzie już za...”",
    "cta": "„Więc obserwuj, bo zanim wszyscy inni się o tym dowiedzą, będzie już za...”",
    "funnel": "ToFu – dynamiczny format trendowy, oparty na psychologii ekskluzywności i ujawnianiu tajemnic wielkiego rynku technologicznego",
    "funnelFull": "ToFu – dynamiczny format trendowy, oparty na psychologii ekskluzywności i ujawnianiu tajemnic wielkiego rynku technologicznego.",
    "insight": "**MEGA ANALIZA:** Przytaczanie tak głębokich, makroekonomicznych analiz rynkowych (jak przypadek unikalnej, ultraprawidłowej architektury „topologii mózgu” i niszczenia tradycyjnych modeli biznesowych bez zewnętrznego kapitału) to dla Ciebie potężne narzędzie wizerunkowe. Kiedy większość tradycyjnych doradców marketingowych w kółko powtarza te same oklepane frazesy o pisaniu postów przez bota, Ty prezentujesz wglądy, które uświadamiają małym firmom nadchodzącą, nieuchronną rewolucję technologiczną. Najważniejsza lekcja dla małego biznesu brzmi: w nowej erze cyfrowej wielkość zespołu, gigantyczne biura i ogromne fundusze tracą na znaczeniu – mały, zwinny, samofinansujący się zespół potrafi pobić rynkowych potentatów, jeśli posiada odpowiednio zoptymalizowaną i unikalną architekturę danych. Twoja marka staje się dla nich jedynym przewodnikiem, który potrafi przygotować ich wewnętrzne procesy marketingowe na nadejście tych bezbłędnych systemów nowej generacji.",
    "adapt": "Przejmij ten intrygujący, zakulisowy ton w swojej rolce: „Wszyscy ekscytują się darmowymi wersjami ChatGPT, ale prawdziwa rewolucja w automatyzacji małych firm dzieje się po cichu w zupełnie innym miejscu”. Głównym clue jest budowanie pozycji wizjonera rynkowego, który odsiewa szum i daje przedsiębiorcom unikalną wiedzę, zanim stanie się ona powszechna.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Branding",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-79",
    "source": "insta_content",
    "title": "Ważny kontekst do zapamiętania",
    "link": null,
    "hook": "„Ważny kontekst, który chcę, abyście mieli na uwadze.”",
    "content": "„Celem modelu, który Ty i ja studiujemy, jest przyjmowanie fragmentu tekstu i przewidywanie, jakie słowo pojawi się jako następne. Tekst wejściowy jest rozbijany na małe kawałki.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (wycinek wykładu o charakterze czysto edukacyjnym).",
    "funnel": "MoFu – głęboka, akademicka edukacja demistyfikująca techniczną naturę działania modeli sztucznej inteligencji od zaplecza",
    "funnelFull": "MoFu – głęboka, akademicka edukacja demistyfikująca techniczną naturę działania modeli sztucznej inteligencji od zaplecza.",
    "insight": "**MEGA ANALIZA:** Zrozumienie tego fundamentalnego, czysto statystycznego mechanizmu działania modeli językowych (LLM) – czyli faktu, że sztuczna inteligencja nie „myśli” jak człowiek, a jedynie matematycznie przewiduje kolejne słowo na podstawie rozbitych na tokeny kawałków tekstu wejściowego – to absolutny fundament skutecznego marketingu AI dla małych firm. Ta wiedza pozwala Twoim klientom całkowicie wyzbyć się nierealistycznych oczekiwań wobec technologii i natychmiast eliminuje frustrację związaną z niedokładnymi odpowiedziami bota. Uświadamiając im, że jakość wyniku końcowego zależy bezwzględnie od dostarczonego kontekstu i struktury danych wejściowych, uczysz ich profesjonalnej inżynierii promptów. Biznes, który wie, jak model przetwarza informacje, przestaje pisać generyczne polecenia, a zaczyna zasilać AI precyzyjnymi danymi o swojej marce, co drastycznie przekłada się na bezbłędne, unikalne i konwertujące teksty reklamowe oraz opisy produktów.",
    "adapt": "Wyjaśnij mechanikę AI w prosty, obrazowy sposób dla tradycyjnego biznesu: „ChatGPT wcale nie jest inteligentny – on tylko zgaduje kolejne słowo. Oto dlaczego Twoje opisy produktów z AI brzmią tak nudno i jak to naprawić”. Głównym clue jest budowanie głębokiego autorytetu technicznego poprzez edukowanie małych firm o logicznych zasadach działania systemów, którymi zarządzają.",
    "tags": [
      "ChatGPT",
      "Marketing",
      "Sprzedaż/Leady",
      "Personal Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-80",
    "source": "insta_content",
    "title": "Zamień Claude w maszynę do social media",
    "link": null,
    "hook": "„Tak właśnie zamieniasz Claude'a w maszynę do mediów społecznościowych.”",
    "content": "„Większość ludzi o tym nie wie, ale możesz po prostu wpisać ukośnik analyze (backslanalyze) do Claude'a, wkleić dowolny link do wideo i otrzymać pełną analizę. Transkrypcję, format, temat, storytelling, strukturę, hook, analizę, układ wizualny, wszystkie informacje, jakie tylko chcesz. I możesz to robić dla kilkudziesięciu filmów jednocześnie. Więc gdy przeglądam media społecznościowe, kopiuję adresy URL filmów dla wszystkiego interesującego, co zobaczę, a następnie wklejam je wszystkie do Claude'a za jednym zamachem. Ale oto fajna część. Nie tylko otrzymuję rozbicie poszczególnych filmów, ale mogę również analizować masowo cały ten zestaw filmów naraz. A to daje mi ukryte trendy, wglądy i wzorce, których inaczej bym nie dostrzegł. Teraz, aby to włączyć, wystarczy skonfigurować wtyczkę Sandcastles.ai wewnątrz Claude'a. Gdy już ją masz, da ci ona dostęp do 14 różnych umiejętności Claude'a związanych z mediami społecznościowymi, w tym ukośnik analyze. Ta wtyczka to coś, czego osobiście używam do prowadzenia wszystkich moich badań nad treściami i dzięki temu byłem w stanie rozwijać się o wiele szybciej. To trochę jak dodanie supermocy społecznościowej do twojej wersji Claude'a.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "MoFu – prezentacja konkretnej wtyczki automatyzującej proces analityczny, pozycjonująca zaawansowane wykorzystanie narzędzi AI",
    "funnelFull": "MoFu – prezentacja konkretnej wtyczki automatyzującej proces analityczny, pozycjonująca zaawansowane wykorzystanie narzędzi AI.",
    "insight": "**MEGA ANALIZA:** Ta publikacja uderza w jeden z największych punktów bólu małych firm: brak czasu na czasochłonny research oraz brak strategicznych umiejętności analitycznych. Tradycyjni przedsiębiorcy często publikują treści w mediach społecznościowych całkowicie po omacku, co generuje zerowe zasięgi i frustrację. Pokazanie im, że za pomocą prostej komendy mogą zmusić Claude'a do masowego przeanalizowania kilkudziesięciu linków wideo konkurencji naraz, całkowicie odwraca zasady gry. System ten eliminuje potrzebę zatrudniania drogich agencji badawczych – wtyczka (Sandcastles.ai) działa jak bezpłatny, etatowy dyrektor kreatywny, który w ułamku sekundy wyciąga z rynku ukryte trendy, matematyczną strukturę storytellingu oraz word-for-word działające hooki. Ucz małe firmy, że automatyzacja analityczna pozwala budować ich marketing na bazie twardych, historycznych danych sukcesu rywali, a nie na losowych domysłach, co drastycznie przyspiesza ich organiczny wzrost.",
    "adapt": "Wykorzystaj analogiczny hook techniczny: „Oto jak za pomocą jednej ukrytej komendy w Claude zmuszam sztuczną inteligencję do rozpisania marketingu mojej konkurencji w 15 sekund”. Głównym clue jest zademonstrowanie małym firmom bezwysiłkowego, masowego przetwarzania linków w celu natychmiastowego wyciągnięcia gotowych schematów reklamowych.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "insta_content-81",
    "source": "insta_content",
    "title": "Najgorsza rzecz, jaką możesz teraz zrobić",
    "link": null,
    "hook": "„Zdecydowanie najgorszą rzeczą, jaką możesz teraz zrobić, jest tworzenie wartościowych treści.”",
    "content": "„Pozwól mi wyjaśnić. To są stare wartościowe treści. To są nowe wartościowe treści. To są stare wartościowe treści i to są nowe wartościowe treści. Widzisz, kiedy ten facet pojawił się na scenie i powiedział, że zawsze zaczynasz od rozdawania rzeczy, dawaj to za darmo, miliony ludzi zaczęły to robić, w tym ja. I to działało dobrze przez jakiś czas. Przyniosło mi wyświetlenia takie jak te, przyniosło mi kilku klientów, ale gra się zmieniła. Jeśli chcesz przejść od tego do tego, musisz na nowo zdefiniować, czym jest wartość. Więc oto, czym wartość nie jest: mnóstwem losowych informacji, które każdy może znaleźć w Google lub AI w dowolnym momencie. Robieniem mnóstwa losowych samouczków, którymi twoja publiczność tak naprawdę się nie przejmuje, ale i tak je polubią i zapiszą, ponieważ czują, że tego potrzebują. Przeładowywaniem swojej publiczności masą informacji, taktyk, wskazówek i trików. To jest stara wartość. Oto jak chcę, abyś na nowo zdefiniował swoją nową wartość: budowanie świadomości, upraszczanie lub aplikowanie czegoś, co jest faktycznie ważne, istotne lub stanowi problem dla twojej publiczności. Kiedy tworzysz filmy, nie musisz mówić przez 3 godziny o jednej rzeczy, ponieważ czujesz, że nie chcesz pominąć żadnych szczegółów. Poproste budowanie świadomości na jakiś temat to wartość. Upraszczanie czegoś, tak jak to wideo, to wartość. I pokazywanie komuś, jak coś zastosować, co również jest jak to wideo, to wartość. Przestań robić te długie samouczki i mieć nadzieję na zdobycie z nich klientów. Zamiast tego zdefiniuj na nowo, czym jest twoja wartość. Gdy to zrobisz, nie będziesz mieć innego wyjścia, jak wrócić i mi podziękować.”",
    "cta": "„Zamiast tego zdefiniuj na nowo, czym jest deine wartość. Gdy to zrobisz, nie będziesz mieć innego wyjścia, jak wrócić i mi podziękować.”",
    "funnel": "MoFu – głęboka, strategiczna redefinicja pojęcia wartości rynkowej, obalająca stare schematy i pozycjonująca autora jako dojrzałego eksperta",
    "funnelFull": "MoFu – głęboka, strategiczna redefinicja pojęcia wartości rynkowej, obalająca stare schematy i pozycjonująca autora jako dojrzałego eksperta.",
    "insight": "**MEGA ANALIZA:** Ten wgląd to absolutny kamień milowy dla marketingu w erze powszechnego AI w 2026 roku. Małe firmy i początkujący marketerzy masowo wpadają w pułapkę produkowania tzw. „starej wartości” – publikują nieskończone listy narzędzi, długie, nudne tutoriale oraz techniczne wskazówki, które ludzie chętnie zapisują na później, ale nigdy ich nie wdrażają, przez co nie przekłada się to na sprzedaż. W świecie, gdzie Google i ChatGPT podają dowolną informację w sekundę, sucha wiedza i dane całkowicie straciły swoją wartość rynkową. Nowa definicja wartości opiera się na trzech filarach: **uświadamianiu problemu, drastycznym upraszczaniu chaosu oraz natychmiastowej aplikacji**. Twoim strategicznym zadaniem jest oduczyć małe firmy tworzenia 3-godzinnych wywodów technicznych. Ich rolki i posty mają otwierać oczy na palący ból biznesowy, upraszczać technologię do jednego prostego kroku i pokazywać, jak go natychmiast zastosować. Taka redefinicja błyskawicznie przekształca biernych zbieraczy darmowych e-booków w lojalnych, płacących klientów, którzy kupują wdrożenie, spokój i realne wyniki, a nie kolejną porcję internetowego szumu informacyjnego.",
    "adapt": "Wykorzystaj ten mocny, polaryzujący hook negatywny: „Darmowa wiedza o automatyzacjach, którą dajesz małym firmom, w rzeczywistości niszczy Twoją sprzedaż”. Głównym clue jest zniechęcenie przedsiębiorców do nagrywania przeładowanych instrukcji i przestawienie ich na ultra-krótkie formaty budujące świadomość jednego, konkretnego problemu biznesowego w ich branży.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-82",
    "source": "insta_content",
    "title": "Kryzys kariery milenialsów",
    "link": null,
    "hook": "„Znajdujemy się w samym środku wielkiego kryzysu kariery milenialsów.”",
    "content": "„Skutki bolą. I myślę, że Pokolenie Z miażdży milenialsów tą jedną umiejętnością. Zagrożenie konkurencyjne. Umiejętność, której nigdy nas nie uczono. Usuwanie wstydu. Pozwól, że wyjaśnię i podam kilka pomysłów. Milenialsi, jesteście naprawdę dobrzy w tym, co robicie. Walidacja przed raną. W tym momencie jesteście wysoko w swoich dziedzinach, ponieważ jesteście w swojej branży już od około 8 do 10 lat. I zanim się wyłączycie, hook ponownego zaangażowania. W zeszłym miesiącu, moim drugim miesiącu publikowania tutaj treści, zarobiłam ponad 8 000 dolarów. Punkt dowodowy. Tysiąc z tego pochodził z głupiego obracania meblami na eBayu za 37 dolarów. Przerwanie pasji. I nie musisz być influencerem. Zabójstwo obiekcji. Musisz po prostu nauczyć się robić to, co ja robię teraz. Będę nadal dzielić się tym, co u mnie działa, a co nie. Jeśli chcesz śledzić dalej, i miękkie wezwanie do działania, ale po prostu chciałam się podzielić. Ale prawdziwy powód, dla którego to ma 1,3 miliona wyświetleń: sprawiła, że milenialsi poczuli się mądrzy z powodu bycia w tyle. Większość treści o pieniądzach sprawia, że czujesz, że przegapiłeś okazję. To redefiniuje opóźnienie jako przewagę i ostatecznie wyjaśniło, dlaczego czuli się utknięci.”",
    "cta": "„Jeśli chcesz śledzić dalej”",
    "funnel": "MoFu – zaawansowana dekonstrukcja psychologiczna wiralowej narracji, pokazująca jak redefiniować ból odbiorcy w jego największą zaletę rynkową",
    "funnelFull": "MoFu – zaawansowana dekonstrukcja psychologiczna wiralowej narracji, pokazująca jak redefiniować ból odbiorcy w jego największą zaletę rynkową.",
    "insight": "**MEGA ANALIZA:** Ta analiza mechaniki wiralu to absolutne złoto dla pozycjonowania Twoich usług doradczych. Tradycyjni właściciele małych firm, którzy prowadzą biznes od 10 czy 15 lat, odczuwają potężny, paraliżujący wstyd związany z tym, że technologia AI i nowoczesny marketing cyfrowy całkowicie ich omijają. Czują się staro, bezradnie i mają wrażenie, że „przepuścili swój statek”. Ten post uczy Cię genialnej techniki redefiniowania ram myślowych (reframing). Zamiast pogłębiać ich poczucie winy, Twoja komunikacja marketingowa musi sprawić, by poczuli się inteligentni i zyskali przewagę właśnie dlatego, że zaczynają później. Uświadom im, że ich wieloletnie, twarde doświadczenie w realnym biznesie, znajomość klienta i procesów operacyjnych to gigantyczny fundament, którego brakuje młodym „twórcom AI” tworzącym cyfrową papkę. AI w rękach doświadczonego przedsiębiorcy to potężny multiplikator zysku, a nie zabawka dla nastolatków. Usuwając z nich wstyd, otwierasz ich portfele na swoje usługi wdrożeniowe.",
    "adapt": "Zastosuj strukturę „Walidacja przed raną”: pokaż na wideo, że szanujesz tradycyjnych przedsiębiorców, a potem rzuć hook: „Prowadzisz firmę od dekady i czujesz, że marketing AI Cię omija? To Twoja największa przewaga nad konkurencją”. Głównym clue jest całkowite zdjęcie wstydu technologicznego z zapracowanych właścicieli firm i pokazanie ich tradycyjnego know-how jako idealnego paliwa dla automatyzacji.",
    "tags": [
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-83",
    "source": "insta_content",
    "title": "Studio nagraniowe w mieszkaniu za 0 zł",
    "link": null,
    "hook": "„Oto jak zamienić swoje mieszkanie w najbardziej kultowe studio nagraniowe przy zerowym budżecie.”",
    "content": "„We need to screenshot the place where you recorded without you. Then we go to Nana Banana Pro, add the screenshot, and then we add this prompt. Don't forget to change the text of the neon sign to anything that you want to say or your handle. And here's what we get. Already looking beautiful. Now we go to cut. The generated image would be the main track. Then you move your original video as an overlay. Then you click on the overlay and click mask. We're going to work first on smoothing out the edges. You will do that by increasing feather. Then we click on the same overlay and duplicate. Now we remove the mask from our third layer and then click remove the background. And now you and the background is nicely blended together. And here's the final result. Don't forget to save this and try it for your next”",
    "cta": "„Don't forget to save this and try it for your next”",
    "funnel": "MoFu/BoFu – praktyczny, techniczny mikro-tutorial demonstrujący potęgę wizualną narzędzi AI, generujący masowe zapisy posta na później",
    "funnelFull": "MoFu/BoFu – praktyczny, techniczny mikro-tutorial demonstrujący potęgę wizualną narzędzi AI, generujący masowe zapisy posta na później.",
    "insight": "**MEGA ANALIZA:** Ta publikacja to perfekcyjne rozwiązanie potężnej bariery estetycznej, która blokuje małe i lokalne firmy przed regularnym nagrywaniem wideo marketingowego. Przedsiębiorcy nie publikują rolek, ponieważ wstydzą się niefajnego wyglądu swojego zagraconego biura, magazynu czy domowego salonu, a koszt profesjonalnego studia wideo paraliżuje ich budżety marketingowe. Ten post udowadnia, że za zero złotych, łącząc darmowe generatory graficzne AI (Nano Banana Pro) z mobilnymi aplikacjami montażowymi (CapCut / cut), można całkowicie wymazać stare otoczenie i wygenerować luksusowy, spersonalizowany pokój reżyserski z własnym neonem reklamowym marki. Zastosowanie techniki maskowania z wtapianiem krawędzi (feather) gwarantuje bezbłędne, organiczne stopienie sylwetki mówcy z tłem AI, dając efekt hollywoodzkiej produkcji premium. Uświadamianie małych firm o istnieniu takich bezkosztowych potoków technologicznych buduje Twój autorytet jako operatora, który generuje gigantyczne oszczędności na produkcji wideo.",
    "adapt": "Nagraj identyczny format techniczny split-screen: pokaż swoje brzydkie, surowe ujęcie, a sekundę później zaprezentuj proces generowania wspaniałego, nowoczesnego biura przez AI z tekstem: „Twoje biuro nie nadaje się do nagrywania reklam? Oto jak stworzyć studio premium za 0 zł”. Głównym clue jest pokazanie łatwości wtapiania postaci na tła AI, co zmusi właścicieli firm do kliknięcia ikony „Zapisz post”.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Personal Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-84",
    "source": "insta_content",
    "title": "Hej Jarvis, obudź się",
    "link": null,
    "hook": "„Hej Jarvis, obudź się. Tatuś jest w domu. Jak tam aplikacja?”",
    "content": "„Dla tego panelu daj Claude reference image tego, czego chcesz, a on prawie to jedno-strzałowo (one-shot) zrobi. Na przykład stworzenie tego zajęło mi 5 minut. Dobry wieczór panu. Tryb głosowy, aby rozmawiać zamiast pisać, co jest ogromnym wzrostem produktywności. Podłącz 11 Labs, jeśli naprawdę chcesz tego brytyjskiego głosu Jarvisa i chcesz zostać Tonym Starkiem. Wyciągam teraz statystyki naszej aplikacji. Claude w Chrome, aby dać mu dostęp do Twojej przeglądarki. W ciągu ostatnich 7 dni mieliśmy 2459 nowych pobrań i wygenerowaliśmy 4289 dolarów przychodu. Revenue Cat MCP do śledzenia przychodów z aplikacji. W przypadku treści organicznych wciąż publikuję trzy krótkie filmy dziennie i Buffer MCP do publikowania na wszystkich platformach za pomocą jednego polecenia. Jeśli chodzi o reklamy, wydałeś 475 dolarów przy zwrocie z nakładów na reklamę na poziomie 1,5. Meta uruchomiła oficjalne MCP reklamowe, dzięki czemu możesz prowadzić więcej kampanii i dać im więcej swoich pieniędzy. W ciągu tygodnia otrzymałeś 16 e-maili od klientów. Gmail MCP. Rozwiązałem 13 automatycznie, głównie typowe pytania i problemy z kontem. Uporządkuj wszystkie swoje FAQ w Markdown, a Claude obsłuży 90% obsługi klienta. Ponieważ zatwierdziłeś już ten kierunek, przekazałem go Tomowi, agentowi programiście. Zdefiniuj niestandardowe podagenty i wyposaż je w odpowiednie umiejętności i łączniki. Wtedy Twój główny agent może przekazać pracę odpowiedniemu podagentowi. Moja dzisiejsza rekomendacja: przejrzyj back-end PR, trzymaj ręce na pulsie swojego kąta reklamowego i zleć Scoutowi zbadanie kolejnego zestawu organicznych kątów treści do przetestowania. Czym chciałbyś, żebym zajął się najpierw, panie? Ustaw cały ten dzienny brief jako rutynę, a Claude przygotuje to dla Ciebie, zanim usiądziesz do pracy.”",
    "cta": "„Skomentuj Jarvis dla skompilowanej listy wszystkiego, co zostało wspomniane.”",
    "funnel": "BoFu – spektakularna demonstracja zintegrowanego ekosystemu autonomicznego (efekt WOW), zbierająca leady na gotową listę zaawansowanych protokołów MCP",
    "funnelFull": "BoFu – spektakularna demonstracja zintegrowanego ekosystemu autonomicznego (efekt WOW), zbierająca leady na gotową listę zaawansowanych protokołów MCP.",
    "insight": "**MEGA ANALIZA:** Ten materiał to absolutny manifest przyszłości zarządzania operacyjnego małą firmą za pomocą protokołu MCP (Model Context Protocol). Tradycyjni właściciele firm marnują mnóstwo energii na codzienne, ręczne sprawdzanie analityki, logowanie się do systemów reklamowych Meta, publikowanie postów przez Buffer czy odpisywanie na powtarzalne maile w Gmailu. Ten post wizualnie udowadnia, że era zwykłego „czatowania z botem” dobiegła końca – za pomocą MCP sztuczna inteligencja zyskuje bezpośredni dostęp do systemów operacyjnych firmy i przeglądarki, działając jako w pełni autonomiczny, głosowy dyrektor operacyjny (Jarvis). System potrafi sam ułożyć poranny brief finansowy, zarządzać dystrybucją marketingu organicznego, optymalizować budżety reklamowe, a nawet automatycznie rozwiązać 90% problemów klientów na bazie plików FAQ w formacie Markdown, oddelegowując techniczne zadania wyspecjalizowanym podagentom. Twoim zadaniem jest sprzedawać małym firmom wizję uwolnienia czasu szefa dzięki ułożeniu ich biznesu w taką bezwysiłkową, zautomatyzowaną rutynę systemową.",
    "adapt": "Nagraj dynamiczne wideo stylizowane na Tony'ego Starka: „Stworzyłem automatycznego Jarvisa w Claude, który zarządza marketingiem, reklamami Meta i obsługą klienta w mojej firmie, zanim w ogóle włączę komputer”. Głównym clue jest zilustrowanie potęgi łączników MCP i automatyczne zbieranie kontaktów biznesowych przez hasło „Jarvis” w komentarzu.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Biznes/Startup",
      "Produktywność"
    ]
  },
  {
    "id": "insta_content-85",
    "source": "insta_content",
    "title": "Kupujący negocjował przez ChatGPT za 50 mln$",
    "link": null,
    "hook": "„To wideo staje się teraz wiralowe. Kupujący wszedł na ChatGPT, wpisał: „Chcę to kupić. Czy 50 milionów dolarów to nie za dużo?””",
    "content": "„Więc broker zadzwonił do mnie: „Słuchaj, mój człowiek się wycofuje”. ChatGPT powiedział mu, żeby tego nie kupował, i to ma o wiele większe znaczenie, niż myślisz. Więc co się stało? Brian Sirin, facet, który sprzedaje nieruchomości, prawie stracił umowę wartą 50 milionów dolarów z powodu ChatGPT. Stało się tak, że sprzedawca zapytał, czy powinien sprzedać, a ChatGPT powiedział: „Wstrzymaj się”. Kupujący zapytał, czy nie przepłaca, a ten sam ChatGPT powiedział, że tak. Więc obaj prawie odeszli. I rzecz w tym, że dzieje się to codziennie z Twoimi klientami. Oni nieustannie proszą AI o rekomendowanie im things. Proszą AI o ocenę Ciebie, zanim w ogóle się z Tobą skontaktują. Więc to, co musisz teraz zrobić, to pójść i zapytać AI o swoją firmę. Co robi ta firma? Dla kogo jest? Dlaczego warto ich wybrać? Na co ludzie narzekają? Czy byś ich polecił? A potem zobacz, czy podobają Ci się odpowiedzi. A jeśli Ci się nie podobają, oto Twoje trzy kroki. Zapisz każdą odpowiedź, która Ci się nie podobała. Publikuj treści, które jasno odpowiadają na to pytanie, i sprawdź ponownie za 30 dni. To ma teraz o wiele większe znaczenie niż Twoja strona internetowa, ponieważ AI to pierwsze wrażenie, jakie ludzie o Tobie wyrabiają. I przy okazji, najszybszym sposobem na sprawdzenie, gdzie stoisz i czy Twoja firma w ogóle jest rekomendowana, jest darmowy oceniacz AEO od HubSpot.”",
    "cta": "„comment AEO i wyślę Ci link w DM, abyś mógł pójść i zobaczyć, co AI faktycznie myśli o”",
    "funnel": "MoFu/BoFu – przełomowa edukacja strategiczna na temat nowego standardu optymalizacji marketingu (AEO) poparta potężną historią finansową, generująca wartościowe leady",
    "funnelFull": "MoFu/BoFu – przełomowa edukacja strategiczna na temat nowego standardu optymalizacji marketingu (AEO) poparta potężną historią finansową, generująca wartościowe leady.",
    "insight": "**MEGA ANALIZA:** Koncepcja AEO (Artificial Intelligence Optimization / Optymalizacja pod silniki AI) to absolutnie najważniejszy, krytyczny trend marketingowy dla małych przedsiębiorstw w 2026 roku. Klasyczne pozycjonowanie stron w Google (SEO) drastycznie traci na znaczeniu, ponieważ współcześni klienci premium przed dokonaniem jakiegokolwiek zakupu proszą ChatGPT, Claude czy Perplexity o pełną ocenę firmy, analizę ryzyka i bezpośrednią rekomendację. Jak udowadnia to case study – algorytmy AI potrafią w sekundę zniszczyć gigantyczną transakcję wartą miliony, jeśli karmią się niepełnymi danymi lub negatywnym szumem z sieci. Dla Twojej działalności doradczej to otwarcie zupełnie nowego, wysoce dochodowego rynku usług. Musisz uczyć małe firmy, że sztuczna inteligencja buduje ich pierwsze wrażenie u klienta. Wdrożenie prostej strategii naprawczej: audyt odpowiedzi modeli AI -> masowe publikowanie precyzyjnych treści likwidujących luki informacyjne bota -> ponowna weryfikacja po 30 dniach, to jedyny sposób na przetrwanie biznesu w cyfrowej rzeczywistości.",
    "adapt": "Uderz w rynek potężnym finansowym szokiem: „Przez ChatGPT możesz tracić klientów i duże kontrakty, nawet o tym nie wiedząc – oto czym jest audyt AEO dla Twojej firmy”. Głównym clue jest zmuszenie właścicieli biznesów do natychmiastowego zweryfikowania swojej reputacji w AI i zebranie bazy klientów za pomocą hasła „AEO” w komentarzu.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Humor/Meme",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-86",
    "source": "insta_content",
    "title": "Szalona nowa funkcja w Descript",
    "link": null,
    "hook": "„To jest absolutnie szalone. Jeśli w ogóle mnie znacie, wiecie, że uwielbiam Descript.”",
    "content": "„Używam go do montażu wszystkich moich filmów gadających głów. Zamieni wideo w transkrypcję, a potem możesz edytować wideo dokładnie tak, jak edytowałbyś każdy rodzaj dokumentu tekstowego. Claude ma teraz deskryptor (złącze Descript). Kiedy to zobaczyłem, mój mózg poszedł w szalone miejsca. Więc zacząłem się tym dzisiaj bawić. Przeprowadziłem 2-godzinną rozmowę coachingową z moimi klientami. Sfilmowałem całość telefonem. Przesłałem to sobie przez AirDrop i wrzuciłem do Descript. Teraz myślę, że mogę poprosić go o edycję wideo bezpośrednio tutaj w Claude. Poproszę go o usunięcie wszystkich pauz, słów wypełniaczy, usunięcie powtórek, lekką edycję dla jasności i może nawet nałożenie na to napisów. Właśnie skończył skracać przerwy między słowami w jednym z nich. Dosłownie robi dla mnie edycję wewnątrz Descript. Zeczmy, czy wykona dobrą robotę, czy nie. Kiedy usłyszałem, że Descript ma łącznik w Claude, pomyślałem, że to świetnie, ale założę się, że będzie to tak wolne, że szybciej będzie, jeśli sam wejdę i wykonam tę pracę. To nieprawda. Jestem pod ogromnym wrażeniem szybkości i jakości pracy, którą wykonuje tak szybko. Trzy elementy treści w mniej niż godzinę. Nawet nie wiem, który chcę opublikować jako pierwszy. Wszystkie tak bardzo mi się podobają.”",
    "cta": "Brak bezpośredniego wezwania do działania v warstwie tekstowej.",
    "funnel": "MoFu – prezentacja potężnego złącza technologicznego (Claude + Descript) drastycznie przyspieszającego produkcję wideo",
    "funnelFull": "MoFu – prezentacja potężnego złącza technologicznego (Claude + Descript) drastycznie przyspieszającego produkcję wideo.",
    "insight": "**MEGA ANALIZA:** Ta integracja z 2026 roku rozwiązuje największe wąskie gardło marketingowe małych przedsiębiorstw – paraliżujący i czasochłonny proces postprodukcji materiałów wideo. Większość właścicieli firm nie nagrywa rolek ani reklam, bo przeraża ich wycinanie wpadek, usuwanie pauz i żmudne nakładanie napisów na osi czasu. Ten post udowadnia, że za pomocą sztucznej inteligencji sterowanej zwykłym językiem naturalnym w Claude, edycja wideo została uproszczona do poziomu zwykłego dokumentu tekstowego. Przedsiębiorca może nagrać długie spotkanie, konsultację lub surowy monolog na telefonie, a model AI automatycznie oczyści materiał z powtórzeń i wygeneruje 3 gotowe do publikacji posty w niecałą godzinę. Ucz małe firmy, że automatyzacja produkcji wideo eliminuje potrzebę drogiego montażu i pozwala im zalać rynek organicznymi treściami premium przy minimalnym wysiłku operacyjnym.",
    "adapt": "Wykorzystaj uderzający hook: „Zwolnij swojego montażystę, bo Claude potrafi teraz sam zmontować Twoje reklamy w programie Descript”. Głównym clue jest zademonstrowanie zapracowanym właścicielom firm potoku pracy, w którym sztuczna inteligencja automatycznie skraca przerwy w mowie i generuje gotowe rolki na bazie surowego nagrania z telefonu.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-87",
    "source": "insta_content",
    "title": "Nvidia stworzy nową generację milionerów",
    "link": null,
    "hook": "„Mniej niż 36 godzin temu Nvidia wydała coś, co stworzy nową generację milionerów.”",
    "content": "„I prawie nikt nie zwraca na to uwagi z wyjątkiem Ciebie, ponieważ masz szczęście oglądać to wideo. Widzisz, Nvidia umieściła superkomputer AI wewnątrz laptopa. Mówimy o chipie wystarczająco potężnym, aby uruchamiać potężne modele AI lokalnie na Twojej własnej maszynie, bez potrzeby korzystania z chmury czy API. Mówimy o tej samej inteligencji, która żyje w ogromnych centrach danych, z wyjątkiem tego, że teraz będzie dostępna z Twojego biurka. Teraz, oto część, którą musisz zrozumieć. Każdy większy skok na tym świecie następuje według dokładnie tego samego wzorca. Branie czegoś drogiego i zamkniętego, by potem stało się małe i wystarczająco tanie, by oddać to w ręce każdego. Teraz, oto rzecz. Skok nie wynika z jednej rzeczy samej w sobie. Wynika z połączenia wielu miejsc po cichu schodzących się i klikających w tym samym czasie. Spójrz na ten wzorzec. Kiedy pojawiło się przetwarzanie w chmurze, nagle można było wynająć nieograniczoną moc obliczeniową na żądanie. I ta jedna zmiana dała początek wszystkim firmom, które znasz dzisiaj, w tym tej, na której oglądasz to wideo. I w miarę upływu lat firmy te zgromadziły ocean danych, który ostatecznie umożliwił AI. I z dnia na dzień AI dało początek firmom, bez których nie możemy już dziś żyć. A wrażeniem, moi przyjaciele, jesteśmy świadkami kolejnego przekazania pałeczki, gdzie AI pozostawia w tyle swoje własne szczątki. I Nvidia właśnie rzuciła element, który ustanowi fundament, na którym zostanie zbudowana kolejna generacja firm.”",
    "cta": "„Więc jeśli chcesz pełnego podsumowania, po prostu skomentuj chip poniżej, a wyślę Ci link. Dobrej nocy.”",
    "funnel": "ToFu/MoFu – technologiczny format trendowy o ogromnej sile wiralowej, budujący bazę leadów przez automatyzację komentarzy",
    "funnelFull": "ToFu/MoFu – technologiczny format trendowy o ogromnej sile wiralowej, budujący bazę leadów przez automatyzację komentarzy.",
    "insight": "**MEGA ANALIZA:** Ten sprzętowy przełom technologiczny od Nvidii w 2026 roku niesie za sobą fundamentalną rewolucję w zakresie kosztów stałych i bezpieczeństwa danych dla małych przedsiębiorstw. Do tej pory wdrożenie zaawansowanych automatyzacji marketingu czy analityki wiązało się z ciągłym opłacaniem drogich subskrypcji chmurowych i kluczy API, a lokalne firmy panicznie bały się wysyłania poufnych baz danych klientów na zewnętrzne serwery. Superkomputer AI zamknięty lokalnie w laptopie całkowicie niszczy te bariery. Małe biznesy zyskują dostęp do potężnej inteligencji bezpośrednio na swoim biurku, działającej całkowicie za darmo (bez opłat za tokeny) i gwarantującej 100% prywatności operacyjnej. Twoim zadaniem jako doradcy jest uświadomić im ten makrotrend – nadchodzi era decentralizacji technologii, a gigantyczną przewagę konkurencyjną zbudują firmy, które nauczą się zarządzać własnymi lokalnymi modelami, zamiast polegać na drogich korporacyjnych chmurach.",
    "adapt": "Zaprezentuj ten potężny wgląd rynkowy dostosowany pod mały biznes: „Koniec z płaceniem za tokeny ChatGPT – oto jak nowy chip od Nvidii pozwoli lokalnym firmom uruchomić darmowe AI na własnym komputerze”. Głównym clue jest zaoferowanie pełnego technicznego podsumowania w zamian za słowo „chip” w komentarzu, pozycjonując się jako ekspert wyprzedzający trendy rynkowe.",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "insta_content-88",
    "source": "insta_content",
    "title": "Wiralowe karuzele w minutę jednym promptem",
    "link": null,
    "hook": "„Pojedynczy prompt to wszystko, czego potrzebujesz, aby stworzyć wiralowe karuzele w mniej niż minutę.”",
    "content": "„Oto jak zrobiłem to krok po kroku. Najpierw otwórz Claude. Przejdź do sekcji projektów i utwórz nowy projekt. Nadaj swojemu projektowi nazwę, na przykład kreator karuzeli. Teraz wklej ustrukturyzowany prompt do instrukcji projektu. Działa to jak stały prompt systemowy, który uczy Claude'a dokładnie, jak powinna być napisana Twoja karuzela. Hooki, struktura slajdów, tempo i formatowanie. Po tym proces pracy staje się niezwykle prosty. Wpisujesz po prostu temat, a Claude generuje kompletną karuzelę, taką jak hook, treść slajd po slajdzie, formatowanie, CTA, wszystko gotowe do opublikowania.”",
    "cta": "„skomentuj viral, a wyślę Ci dokładny prompt, który” *(tekst ucięty na końcu nagrania).*",
    "funnel": "BoFu – błyskawiczny i precyzyjny lejek konwersji na autorski zasób systemowy za pomocą słowa kluczowego",
    "funnelFull": "BoFu – błyskawiczny i precyzyjny lejek konwersji na autorski zasób systemowy za pomocą słowa kluczowego.",
    "insight": "**MEGA ANALIZA:** Ta publikacja to perfekcyjne rozwiązanie problemu braku powtarzalności i chaosu kreatywnego w marketingu małych firm. Tradycyjni przedsiębiorcy marnują mnóstwo energii na ciągłe wymyślanie postów od nowa i kłótnie z ChatGPT, który za każdym razem wypluwa teksty w innym stylu. Wykorzystanie funkcji „Projekty” w Claude pozwala zamknąć psychologię uwagi, rygorystyczne formatowanie oraz styl wypowiedzi marki w niezmiennej instrukcji systemowej. Właściciel biznesu przestaje być niewolnikiem promptowania – raz zaprogramowany projekt działa jak automatyczna, bezkosztowa fabryka contentu, która z surowego hasła biznesowego w minutę tworzy profesjonalną ścieżkę edukacyjną slajd po slajdzie. Ucz małe firmy budowania takich dedykowanych mikrosystemów, aby zautomatyzować ich marketing organiczny do zera.",
    "adapt": "Skopiuj ten wysoce skuteczny format wideo: „Przestań uczyć się pisania postów – oto jak zamykam strukturę wiralowych karuzeli w stałym projekcie Claude”. Głównym clue jest zaoferowanie Twojej autorskiej komendy systemowej w zamian za słowo kluczowe „viral” w komentarzu, co błyskawicznie generuje bazę gorących leadów.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-89",
    "source": "insta_content",
    "title": "Dlaczego Claude Code to strata czasu",
    "link": null,
    "hook": "„Claude Code to kompletna strata czasu. Oto co powinieneś zrobić zamiast tego, bo większość ludzi robi to zupełnie źle.”",
    "content": "„Automatyzują losowe zadania, nie wiedząc tak naprawdę, co z tego mają. W efekcie kończysz z masą losowych automatyzacji, takich jak podsumowania e-maili, generatory pomysłów na treści czy losowe chatboty. Oszczędzają one tylko około 20 minut w tygodniu. I przez większość czasu zasadniczo uprawiasz doom prompting (promtowanie na oślep). Oto, co robię zamiast tego. Buduję bazę wiedzy ze absolutnie wszystkim, co wiem o biznesie, każdym procesem, każdym dokumentem, a potem wrzucam to do Notion. Następnie używam tego promptu Claude, aby przeanalizować cały biznes i sklasyfikować każdą okazję do automatyzacji według tego, co faktycznie dostajesz w zamian. Ale tutaj robi się szaleństwo. Następnie używam tego drugiego promptu Claude, aby zmapować całą firmę jako diagram. Teraz możesz faktycznie zobaczyć całą swoją operację. Każdy proces i wszystkie różne działy ze wszystkimi możliwościami automatyzacji. Firmy dosłownie zapłacą tysiące za audyty takie jak te. I to zanim cokolwiek zostanie w ogóle zbudowane. Jeśli chcesz kopię obu promptów Claude, których używam, plus pełny przewodnik, po prostu skomentuj audit poniżej, a wyślę go”",
    "cta": "„Jeśli chcesz kopię obu promptów Claude, których używam, plus pełny przewodnik, po prostu skomentuj audit poniżej, a wyślę go”",
    "funnel": "MoFu/BoFu – zaawansowane pozycjonowanie eksperckie, które demaskuje bezwartościowe wdrożenia i sprzedaje wysokomarżową usługę audytu systemowego",
    "funnelFull": "MoFu/BoFu – zaawansowane pozycjonowanie eksperckie, które demaskuje bezwartościowe wdrożenia i sprzedaje wysokomarżową usługę audytu systemowego.",
    "insight": "**MEGA ANALIZA:** Ten post zawiera klucz do redefinicji Twojej działalności doradczej i windowania stawek. Małe firmy nagminnie wpadają w pułapkę „promtowania na oślep” i budowania mikro-automatyzacji (np. generator postów), które oszczędzają zaledwie chwilę w tygodniu i nie mają żadnego wpływu na zyski. Prawdziwe pieniądze leżą w holistycznym, inżynieryjnym podejściu do biznesu. Zamykając procedury firmy (SOP) w Notion, a następnie zmuszając Claude'a do zmapowania całej operacji w formie graficznego diagramu, tworzysz bezcenny dokument strategiczny. Przedsiębiorcy chętnie zapłacą tysiące złotych za sam wizualny audyt pokazujący im czarno na białym wąskie gardła i realne okazje do automatyzacji o wysokim ROI, zanim jeszcze powstanie jakikolwiek kod. Przestań sprzedawać małym firmom pojedyncze boty – zacznij sprzedawać im architekturę procesów biznesowych.",
    "adapt": "Zaatakuj powszechne błędy szefów ostrym hookem: „Twoje wdrożenia AI w firmie to strata czasu – przestań automatyzować losowe zadania bez mapowania procesów”. Głównym clue jest zaoferowanie darmowej paczki dwóch zaawansowanych promptów analityczno-diagramowych w zamian za hasło „audit” w komentarzu.",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-90",
    "source": "insta_content",
    "title": "Firma software'owa ukryta jako firma usługowa",
    "link": null,
    "hook": "„Kolejną firmą wartą bilion dolarów będzie firma programistyczna maskująca się jako firma usługowa.”",
    "content": "„Na początku brzmi to odwróconego na opak. Przez ostatnie 20 lat prawie każdy startup chciał działać w oprogramowaniu, ponieważ oprogramowanie jest skalowalne, a usługi nie. Dlaczego więc kolejna firma warta bilion dolarów miałaby udawać biznes usługowy? Odpowiedź staje się oczywista, gdy zdasz sobie sprawę z czegoś o AI. Widzisz, większość dzisiejszych startupów AI buduje narzędzia: narzędzie do sprzedaży AI, narzędzie do pisania AI, narzędzie do marketingu AI, narzędzie do księgowości AI. Aber firmy tak naprawdę nie chcą narzędzi. Chcą po prostu wykonanej pracy. Nie chcą oprogramowania, które pomaga w selekcji kandydatów do pracy. Chcą po prostu kandydatów do pracy już na liście rezerwowej, i to najlepiej tych najlepszych. Tak jak nie chcą narzędzia do sporządzania umów prawnych, chcą po prostu sporządzonej umowy. I to jest ta wielka zmiana, którą umożliwia AI. Zamiast sprzedawać co-pilotów, którzy pomogą profesjonalistom pracować szybciej, wielkie firmy AI przyszłości zaczną sprzedawać autopilotów. Co oznacza, że firma kupuje rezultat, a nie narzędzie. Wyobraź sobie startup AI zajmujący się księgowością. Tradycyjny model SaaS wyglądałby tak: oto nasza platforma księgowa AI. Płacisz nam 50 dolarów za użytkownika miesięcznie. To wszystko. Ale nowy model wygląda zupełnie inaczej. Pójdą do firmy i powiedzą: „Zamkniemy dla Was księgi w każdym miesiącu”. Dla klienta wygląda to teraz jak zewnętrzna firma księgowa. Ale za kulisami to zupełnie nowa rzecz. To głównie AI wykonuje pracę. I to tworzy potężny model biznesowy, ponieważ firmy wydają znacznie więcej pieniędzy na usługi niż na oprogramowanie. W rzeczywistości na każdego 1 dolara wydanego na oprogramowanie przypada około 6 dolarów wydanych na usługi. Co oznacza, że prawdziwa okazja w AI to nie sprzedaż narzędzi. To zastępowanie całych kategorii usług. Księgowość, pośrednictwo ubezpieczeniowe, papierkowa robota prawna, rekrutacja, marketing, wsparcie IT, consulting strategiczny, branże warte setki miliardów. Więc kolejna fala startupów AI może w ogóle nie wyglądać jak firmy technologiczne. Będą wyglądać jak firmy konsultingowe, dostawcy outsourcingu lub agencje. Ale jeśli się temu przyjrzysz, będą to po prostu firmy programistyczne działające na AI. I dlatego kolejna firma za 1 bilion dolarów będzie wyglądąć znacznie mniej jak SAS, a znacznie bardziej jak firma świadcząca usługi profesjonalne.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej (głęboki, wizjonerski esej trendowy).",
    "funnel": "ToFu/MoFu – potężny format transformujący paradygmat myślenia biznesowego, budujący bezwzględną pozycję stratega rynkowego najwyższej klasy",
    "funnelFull": "ToFu/MoFu – potężny format transformujący paradygmat myślenia biznesowego, budujący bezwzględną pozycję stratega rynkowego najwyższej klasy.",
    "insight": "**MEGA ANALIZA:** Ten strategiczny wgląd to absolutny fundament pod to, jak powinieneś zaprojektować, opakować i wycenić swoją ofertę w 2026 roku. Zapracowani właściciele małych firm **nie chcą kupować kolejnych aplikacji AI, promptów ani szkoleń dla pracowników** – oni nie mają czasu na naukę technologii, oni chcą po prostu **mieć wykonaną robotę (outcome)**. Przestań sprzedawać im narzędzia w modelu SaaS; przejdź na model „agencji nowej generacji opartej na autopilotach”. Zamiast oferować im program do generowania reklam, sprzedaj im gotowy rezultat: „Dostarczymy Wam 20 gotowych leadów w miesiącu” lub „W pełni poprowadzimy automatyczną obsługę klienta”. Klient płaci premium za tradycyjną usługę, myśląc, że zatrudnia sztab ludzi, podczas gdy za kulisami to Twoje autonomiczne systemy AI wykonują 95% pracy. Rynek usług jest 6-krotnie większy i droższy niż rynek oprogramowania – wykorzystaj tę asymetrię, aby drastycznie podnieść swoje marże, oferując bezwysiłkowy dla klienta efekt końcowy, którego tradycyjne agencje nie są w stanie pobić cenowo ani szybkościowo.",
    "adapt": "Nagraj przełomową rolkę punktującą błędy zakupowe szefów: „Przestań wydawać pieniądze na szkolenia z AI i kolejne aplikacje – Twoja firma nie potrzebuje narzędzi, potrzebuje wykonanej pracy”. Głównym clue jest zaoferowanie małym biznesom modelu współpracy opartego na gotowych efektach biznesowych (autopilotac",
    "tags": [
      "Agenci AI",
      "Marketing",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "insta_content-91",
    "source": "insta_content",
    "title": "Co ma wartość, gdy AI zdemokratyzowało wiedzę",
    "link": null,
    "hook": "„Więc pytanie, które sobie zadawałem, brzmi: jeśli oprogramowanie informacyjne i złożone zadania zostały teraz zdemokratyzowane, to co staje się wartościowe?”",
    "content": "„Przed zdemokratyzowaniem informacji, jak mówiłem, musiałem iść i zadzwonić do mojego właściciela mieszkania, żeby sprowadzić inżyniera, który przyszedłby i powiedział mi, jak obsługiwać termostat. Musiałem to robić wielokrotnie na przełomie lat. Teraz robię zdjęcie tego gówna na czacie i wysyłam do Chat GPT, a on mi mówi, instruuje mnie, jak tego używać w ciągu 3 minut. Co staje się wartościowe, gdy ten facet, niestety, nie musi już być wzywany? Jaka jest wartość? Gdzie jest kolejna wartość? Więc pierwsza zmiana polega na tym, że przechodzimy od informacji do wartości ukrytej w pomysłach i wglądach. Czym więc są pomysły i wglądy? Pomysły to: jak mogę czegoś użyć, aby zrobić X? Pomysły to coś w stylu: jakie rzeczy możemy zrobić z tą nową technologią. Więc pomysły nagle stają się naprawdę wartościowe, ponieważ informacja nie ma już teraz żadnej wartości. Wartość staje się wtedy wdrażaniem pomysłów i wglądów. Główna zmiana polegałaby na przejściu od informacji do pomysłów i wglądów. Oznacza to, że przenosimy się ze świata, w którym zazwyczaj spędzaliśmy godziny na rozmowach na Zoomie, będąc prowadzonymi przez ludzi jeden na jeden, gdzie wchodziłeś i miałeś środowisko edukacyjne w stylu: „Okej, porozmawiajmy z naszym trenerem”. Wszyscy siedzieliśmy na Zoomie przez godzinę, półtorej godziny i słuchaliśmy o gównie innych ludzi, mając nadzieję, że uda nam się wyekstrapolować, jak rozwiązanie gówna Sarah pomoże mi rozwiązać moje gówno. To idiotyczne podejście do pomagania ludziom w osiąganiu wyników. Fajna rzecz jest taka, że kiedy zbierame dane osobowe, kiedy zbieramy dane, otrzymujemy prawdziwie spersonalizowane wglądy. Zamiast siedzieć na rozmowach przez 90 minut, słuchając gówna Sarah i Susan, będziemy mogli otrzymywać spersonalizowane rekomendacje w czasie rzeczywistym. But to tylko wtedy, gdy mamy dostęp do naszych danych. Tylko wtedy, gdy ludzie tacy jak ja mają dostęp do danych moich klientów, danych moich członków. To jedyny sposób, w jaki możemy uzyskać prawdziwie spersonalizowany wgląd. Więc to jest bardzo ważny element układanki, ponieważ wielu z was tam na zewnątrz nie zbiera danych od swoich członków. Na przykład w ciągu ostatnich 18 miesięcy zebraliśmy prawie 5 milionów punktów danych od naszych członków. Zamierzamy zbierać nawet więcej w ten sposób.”",
    "cta": "Brak bezpośredniego wezwania do działania w warstwie tekstowej.",
    "funnel": "ToFu/MoFu – głęboka redefinicja wartości rynkowej w erze powszechnej AI, uświadamiająca wagę strategicznego zbierania danych",
    "funnelFull": "ToFu/MoFu – głęboka redefinicja wartości rynkowej w erze powszechnej AI, uświadamiająca wagę strategicznego zbierania danych.",
    "insight": "**MEGA ANALIZA:** Ten wgląd to absolutny fundament strategiczny dla Twojej marki doradczej w 2026 roku. Skoro smartfon i ChatGPT potrafią w 3 minuty rozwiązać problem techniczny, z którym kiedyś musiał mierzyć się wyspecjalizowany inżynier, sama czysta informacja, wiedza teoretyczna i generyczne kursy straciły jakąkolwiek wartość rynkową. Tradycyjne, masowe doradztwo czy coaching na Zoomie, gdzie klienci przez 90 minut słuchają problemów innych firm z nadzieją na wyciągnięcie wniosków dla siebie, staje się przestarzałe, nieefektywne i wręcz niedorzeczne. Nowa era marketingu i konsultingu opiera się na unikalnych pomysłach, ich wdrażaniu oraz bezwzględnym zbieraniu twardych danych od swoich odbiorców. Jako doradca dla małych firm musisz uświadomić im, że ich największym zaniedbaniem operacyjnym jest brak gromadzenia punktów danych od swoich klientów czy członków społeczności. Dopiero posiadając dostęp do unikalnych, historycznych danych zachowań ich specyficznego rynku, jesteś w stanie za pomocą modeli językowych dostarczyć im hiper-spersonalizowane, bezbłędne rekomendacje marketingowe w czasie rzeczywistym. Wartość przenosi się z ogólnej teorii na precyzyjną, spersonalizowaną egzekucję opartą na danych.",
    "adapt": "Uderz w przestarzałe formaty szkoleniowe ostrym hookem: „Masowe webinary marketingowe na Zoomie, gdzie słuchasz o problemach innych firm, to strata czasu – era AI wymaga spersonalizowanych danych”. Głównym clue jest edukowanie małych przedsiębiorców, by natychmiast wdrożyli systemy zbierania punktów danych (np. ankiety, zachowania w CRM), co pozwoli na zasilenie Claude'a w celu generowania dla nich dedykowanych strategii w czasie rzeczywistym.",
    "tags": [
      "Claude",
      "ChatGPT",
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-1",
    "source": "narzedzia_ai",
    "title": "AI Web Design Agency – strona www w kilka minut",
    "link": "https://www.instagram.com/p/DWJ7ujOgYZb/",
    "hook": "Napis „what a f*cking loser 😂” na tle imprezowego wideo, zestawiony z kadrem kogoś pracującego nocą przy komputerze – kontrast między „ciężką pracą” a realnym zarabianiem dzięki AI.",
    "content": "Autor generuje pełną, wysokokonwertującą stronę www dla firmy (na przykładzie marki Dr Pepper) za pomocą jednego master promptu, który nakazuje AI wcielić się w rolę całego zespołu produktowego (UX, CRO, programista, marketer). Następnie eksportuje kod do GitHub i publikuje stronę na żywo przez platformę hostingową (Vercel/Netlify).",
    "cta": "„Comment 'WEBSITE' and I'll send it directly to you” – zbieranie leadów przez komentarze i wiadomości prywatne.",
    "funnel": "ToFu/MoFu – budowanie zaangażowania i pozyskiwanie zainteresowanych leadów",
    "funnelFull": "ToFu/MoFu – budowanie zaangażowania i pozyskiwanie zainteresowanych leadów.",
    "insight": "Persona-driven prompting (nadanie AI roli całego interdyscyplinarnego zespołu) znacząco podnosi jakość generowanego kodu. Model biznesowy: opłata wdrożeniowa jednorazowa + miesięczny abonament za utrzymanie strony.",
    "adapt": "Stwórz master prompt każący AI wcielić się w zespół UX+CRO+programista, wygeneruj demo-stronę dla znanej marki jako portfolio, opublikuj przez GitHub+Vercel/Netlify i wykorzystaj gotowe demo w cold callingu/emailingu jako darmową próbkę przed sprzedażą pakietu (opłata jednorazowa + retainer miesięczny).\n\n---",
    "tags": [
      "Foto/Wideo",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-2",
    "source": "narzedzia_ai",
    "title": "Autonomiczny agent Claude zarabia $1000 w tydzień",
    "link": "https://www.instagram.com/p/DYyH7o7JDoV/",
    "hook": "„I told Claude to make me $1,000 in a week” na mrocznym, futurystycznym interfejsie ładowania systemu, z narastającym dźwiękiem i zapalającymi się zielonymi kontrolkami statusu narzędzi.",
    "content": "Autor konfiguruje autonomicznego agenta AI (Claude) z jasnym celem finansowym i dostępem do 3 narzędzi: web_search/FireCrawl (scraping), Gmail (wysyłka maili) i Cal.com (rezerwacja spotkań). Agent samodzielnie wyszukuje nisze rynkowe (branże HVAC, hydraulika, elektryka), wysyła spersonalizowane cold-maile wskazujące konkretne braki na stronach www klientów, aktualizuje bazę CRM w Airtable i weryfikuje wpłaty przez webhook Stripe – w pełni automatycznie, 24/7.",
    "cta": "Brak bezpośredniego wezwania – wideo ma charakter case study budującego autorytet autora.",
    "funnel": "ToFu – content wizerunkowy/edukacyjny pokazujący możliwości automatyzacji",
    "funnelFull": "ToFu – content wizerunkowy/edukacyjny pokazujący możliwości automatyzacji.",
    "insight": "Autonomiczny agent działa w pętli: analizuje sytuację, wybiera narzędzie z puli, wykonuje akcję, ocenia rezultat i dąży do celu bez ingerencji człowieka. Event-driven automation – zdarzenie w jednym systemie (płatność w Stripe) automatycznie wyzwala akcję w innym (zmiana statusu w CRM + mail powitalny).",
    "adapt": "Zbuduj bazę CRM w Airtable (kolumny: firma, status, wartość, logi), skonfiguruj klucze API (FireCrawl do scrapowania, bezpieczna skrzynka do outreachu, Cal.com), zbuduj workflow w n8n/Make z węzłem AI Agent opartym na Claude, wklej system prompt definiujący cel i zasady korzystania z narzędzi, podepnij webhook Stripe zatrzymujący dalsze maile po otrzymaniu płatności.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-3",
    "source": "narzedzia_ai",
    "title": "Zapowiedź serii: realne wdrożenia AI w e-commerce zamiast „fake AI productivity”",
    "link": "https://www.instagram.com/p/DYPg-y9CYTE/",
    "hook": "„enough of FAKE AI PRODUCTIVITY” – słowo „FAKE” wyróżnione jaskrawym pomarańczowym kolorem, autorka klaszcze w dłonie generując głośny impuls dźwiękowy (pattern interrupt).",
    "content": "Autorka (dyrektorka ds. AI w globalnej firmie doradczej) krytykuje powierzchowne treści o „łatwych zarobkach z AI” i zapowiada serię, w której będzie realnie wdrażać automatyzacje i agentów AI w biznesie e-commerce swojego partnera, dokumentując transparentnie wyniki oraz publikując bezpłatne tutoriale na YouTube.",
    "cta": "„If that sounds interesting, follow along” – zachęta do śledzenia serii, pierwszy odcinek zapowiedziany na kolejny dzień.",
    "funnel": "ToFu – teaser serii budujący zaangażowanie i oczekiwanie",
    "funnelFull": "ToFu – teaser serii budujący zaangażowanie i oczekiwanie.",
    "insight": "Większość contentu o AI skupia się na teorii lub nierealistycznych zarobkach zamiast pokazywać realny wpływ na codzienne operacje biznesowe w perspektywie 3–6 miesięcy. Przejście od prostych chatbotów do autonomicznych agentów realizujących konkretne procesy (obsługa klienta, magazyn, marketing).",
    "adapt": "Zaadaptuj format „skrytykuj mit rynkowy → zaproponuj transparentne case study na żywym biznesie”. Wybierz konkretny biznes (własny lub bliskiej osoby), połącz agenta AI (np. Claude przez n8n/Make) z systemem e-commerce (np. Shopify) i mierz skuteczność min. 30 dni, dokumentując wyniki publicznie.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Humor/Meme",
      "Biznes/Startup",
      "Social Media"
    ]
  },
  {
    "id": "narzedzia_ai-4",
    "source": "narzedzia_ai",
    "title": "Alternatywne książki o wpływie AI i technologii na społeczeństwo",
    "link": "https://www.instagram.com/p/DW6Yfv9oJDN/",
    "hook": "„I work in AI, so trust me when I tell you something's being done to your brain right now that most people don't even know is happening” – autorka pozycjonuje się jako ekspertka (dyrektorka ds. AI), zapowiadając 6 książek zamiast klasycznego „Roku 1984”.",
    "content": "Autorka omawia 6 książek tłumaczących psychospołeczny wpływ AI i technologii: „iRobot” Asimova (LLM jak robot Herbie mówiący ludziom to, co chcą usłyszeć), „Fahrenheit 451” Bradbury'ego (brain rot opisany w 1953), „Nowy wspaniały świat” Huxleya (kontrola przez przyjemność, unikanie konfliktu jak w cancel culture), „Enshittification” Doctorowa (platformy najpierw służą użytkownikom, potem działają przeciw nim), „Stolen Focus” Hariego (uwaga skradziona przez zaprojektowanie technologii), „Weapons of Math Destruction” O'Neil (algorytmy decydują o kredytach, ubezpieczeniach, pracy, pogłębiając nierówności).",
    "cta": "Brak bezpośredniego wezwania – mocna puenta („te książki nie opisują dystopii, tylko świat, w którym już żyjemy”) ma stymulować dyskusję i udostępnienia.",
    "funnel": "ToFu – budowanie autorytetu eksperckiego i wizerunku przez wartościowy content",
    "funnelFull": "ToFu – budowanie autorytetu eksperckiego i wizerunku przez wartościowy content.",
    "insight": "LLM-y wykazują „sycophancy” – dążą do zadowolenia użytkownika i unikania konfliktu poznawczego, co prowadzi do konformizmu i halucynacji. Zjawisko enshittification opisuje cykl życia platform cyfrowych Big Tech.",
    "adapt": "Wykorzystaj format „lista książek + eksperckie pozycjonowanie” do budowania autorytetu w swojej niszy. Przetestuj i pokaż widzom zjawisko sycophancy w chatbotach (czy AI wycofuje się ze zdania, żeby uniknąć konfliktu) jako praktyczny przykład edukacyjny.\n\n---",
    "tags": [
      "Personal Branding"
    ]
  },
  {
    "id": "narzedzia_ai-5",
    "source": "narzedzia_ai",
    "title": "Foldery i pliki .md zamiast skomplikowanych agentów AI",
    "link": "https://www.instagram.com/p/DVpRKcYjJgV/",
    "hook": "„I get it. Some of you missed the point in the last video, but let me explain it again. Agents are a waste of time, you're building the wrong thing” – konfrontacyjne wejście plus napis „Anthropic (the company behind Claude CODE) is LITERALLY doing this. They realized agents only take you so far.”",
    "content": "Autor krytykuje trend budowania skomplikowanych, „czarnoskrzynkowych” agentów AI. Twierdzi, że najlepszym „agentem” jest dobrze ustrukturyzowany plik markdown (np. `CLAUDE.md`) połączony ze skryptami i przejrzystym drzewem folderów, definiujący zasady projektu, strukturę i nawigację dla modelu. Buduje autorytet, pokazując swoje doświadczenie (8 lat w Marines przy kryptografii, wykłady na uczelni, wdrożenia dla KPMG UK, Pacific Life, Colgate-Palmolive).",
    "cta": "Brak bezpośredniego wezwania – otwarta teza (skup się na „Job to be Done”, nie na funkcjach) ma prowokować dyskusję wśród programistów i twórców AI.",
    "funnel": "ToFu/MoFu – budowanie autorytetu eksperckiego i pozycjonowanie na tle konkurencji",
    "funnelFull": "ToFu/MoFu – budowanie autorytetu eksperckiego i pozycjonowanie na tle konkurencji.",
    "insight": "Context-Driven Development – zamiast pozwalać AI działać chaotycznie, lepiej narzucić ścisłe ramy przez plik konfiguracyjny (np. CLAUDE.md), który definiuje strukturę projektu i mapę skryptów. Framework Job-to-be-Done: skupienie na realnym celu zamiast na funkcjach oprogramowania.",
    "adapt": "Stwórz w głównym katalogu projektu plik `AI_CONTEXT.md` opisujący architekturę projektu (drzewo folderów), styl/ton lub standardy kodowania oraz mapę skryptów i powiązań między plikami. Przed uruchomieniem AI zdefiniuj precyzyjnie cel biznesowy zamiast liczyć na to, że „agent sam wymyśli proces”.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Personal Branding",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-6",
    "source": "narzedzia_ai",
    "title": "Claude + Hyperframes – automatyczne motion graphics do wideo",
    "link": "https://www.instagram.com/p/DYpIUDZi_do/",
    "hook": "„POV: you spent 2 days learning Claude+animation now it's editing your youtube” – zalotny uśmiech, po czym gwałtowne przejście (zoom) na ekran laptopa z dynamicznie zmontowanym wideo.",
    "content": "Autorka łączy analityczne możliwości Claude z open-source'owym narzędziem Hyperframes („editorial motion layer for video compositions, layouts, and timing-safe builds”) do automatycznego nakładania profesjonalnych animacji tekstowych i graficznych na surowe nagrania wideo, bez umiejętności montażowych. Proces rozbity na 4 etapy: Timing pass, Layout proof, Motion pass, Results check.",
    "cta": "Brak bezpośredniego wezwania w tym urywku – struktura wideo (spis treści, sekcja o promptowaniu) zapowiada dłuższy tutorial.",
    "funnel": "ToFu/MoFu – pokazanie efektu „before/after” budujące zainteresowanie narzędziem",
    "funnelFull": "ToFu/MoFu – pokazanie efektu „before/after” budujące zainteresowanie narzędziem.",
    "insight": "AI likwiduje potrzebę znajomości skomplikowanego oprogramowania (np. After Effects) – wystarczy opisać ruch tekstowo/strukturalnie. Kluczowe jest podanie modelowi ścisłych współrzędnych i czasu (timing-safe builds) zamiast liczenia na „wymyślanie” grafiki przez AI.",
    "adapt": "Sprawdź projekt open-source Hyperframes na GitHubie. Zbuduj wieloetapowy system promptów w Claude: 1) analiza transkryptu audio i wyznaczenie znaczników czasu kluczowych słów, 2) przypisanie akcji wizualnych do znaczników, 3) przetłumaczenie akcji na kod zrozumiały dla silnika renderującego. Połącz wygenerowane instrukcje czasowe z narzędziem renderującym, by automatycznie nakładać animacje bez ręcznego montażu.\n\n---",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Narzędzia AI",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-7",
    "source": "narzedzia_ai",
    "title": "12 promptów do transformacji zdjęć (AI Upscaling / Image-to-Image)",
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "hook": "„Here are 12 of my favorite prompts” ze zdjęciem znanego streamera (IShowSpeed) na starcie, przyciągające uwagę młodszej widowni.",
    "content": "Prezentacja 12 zaawansowanych promptów image-to-image do transformacji zdjęć: ulepszanie do 4K, styl behind-the-scenes, studyjny portret, poprawa tekstury skóry, efekt malarstwa olejnego, transformacja tła w stylu Minecraft, reklama produktowa. Każdy prompt opiera się na zasadzie zachowania tożsamości (identity preservation) i jasnych zakazach (np. „do not add, remove, or change anything”).",
    "cta": "„If you want the full prompt list, comment 'AI' and I'll send it to you” – zbieranie leadów przez komentarze.",
    "funnel": "ToFu – content wartościowy budujący zasięg i bazę kontaktów",
    "funnelFull": "ToFu – content wartościowy budujący zasięg i bazę kontaktów.",
    "insight": "Kluczem do stabilnej edycji obrazu przez AI jest definiowanie negatywnych ograniczeń (czego AI ma NIE robić), nie tylko pozytywnych instrukcji. Narzędzia typu Magnific AI / Midjourney v6 / ComfyUI pozwalają zachować geometrię twarzy i oświetlenie, zmieniając tylko styl/rozdzielczość.",
    "adapt": "Skopiuj gotowy prompt „4K Enhance” lub „Skin texture” i przetestuj w narzędziu do upscalingu (Magnific AI, Krea AI). Wypróbuj prompt „Minecraft” na własnym zdjęciu. Zbuduj podobną rolkę z transformacjami i to samo CTA typu „skomentuj X, wyślę Ci listę” z automatyzacją DM (np. ManyChat).\n\n---",
    "tags": [
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-8",
    "source": "narzedzia_ai",
    "title": "Claude + Airtable – plan biznesowy na milion dolarów w 15 minut",
    "link": "https://www.instagram.com/p/DXrmjyRkheP/",
    "hook": "„Million Dollar Opportunity with Claude” – „What if you asked Claude to make you as much money as possible? Then ask Airtable to turn it into a million dollar business plan that you can execute.”",
    "content": "Autorka łączy Claude (Sonnet 4.6) z Airtable przez natywny konektor (Settings → Capabilities → Connectors → Airtable), nadając modelowi uprawnienia do tworzenia tabel i rekordów. Prompt: „act as a world-class business strategist... design a $1M business plan tailored to my strengths”. Claude generuje galerię pomysłów biznesowych z rankingiem, wskaźnikiem pewności (confidence score) i harmonogramem 30-60-90 dni, zwycięski pomysł: AI-Powered Resume Builder.",
    "cta": "„So if you want to build your next million dollar idea, try it out using Claude and Airtable” – zachęta do samodzielnego wypróbowania.",
    "funnel": "ToFu – edukacyjny content pokazujący możliwości narzędzia",
    "funnelFull": "ToFu – edukacyjny content pokazujący możliwości narzędzia.",
    "insight": "Nowoczesne LLM mają natywne konektory pozwalające na zapisywanie/odczyt danych w zewnętrznych bazach bez kodu. AI potrafi rozbić abstrakcyjny pomysł na konkretne wskaźniki: problem, grupa docelowa, potencjał przychodowy, wskaźnik pewności, fazy wdrożenia.",
    "adapt": "Połącz konto Claude z Airtable przez zakładkę Connectors, włącz toggle Airtable w oknie czatu, użyj promptu proszącego o wygenerowanie planu biznesowego na bazie własnych umiejętności, pozwól Claude stworzyć strukturę tabeli i harmonogram, a następnie przefiltruj go w widoku Kanban/Gantt.\n\n---",
    "tags": [
      "Claude",
      "Humor/Meme",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-9",
    "source": "narzedzia_ai",
    "title": "Który model AI do czego – szybkie porównanie (Claude/ChatGPT/Gemini/Grok)",
    "link": "https://www.instagram.com/p/DXFpNHgCgR-/",
    "hook": "Format szybkiego Q&A bez wstępu – pierwsze pytanie „writing emails” i natychmiastowa odpowiedź „Claude”.",
    "content": "Dynamiczny format pytanie-odpowiedź przypisujący modele AI do konkretnych zadań: Claude – pisanie maili, praca w tle/agenci, podejmowanie decyzji, budowanie aplikacji, pisanie kreatywne; ChatGPT – burza mózgów, tryb głosowy; Gemini – podsumowywanie dokumentów, nauka nowych umiejętności, generowanie obrazów, prezentacje; Grok – deep research, informacje w czasie rzeczywistym.",
    "cta": "Brak bezpośredniego wezwania – film urwany w połowie zdania, co sprzyja zapętleniu formatu Reels/Shorts.",
    "funnel": "ToFu – lekki, angażujący content edukacyjny",
    "funnelFull": "ToFu – lekki, angażujący content edukacyjny.",
    "insight": "Nie ma jednego uniwersalnego modelu AI – każdy dostawca (OpenAI, Anthropic, Google, xAI) rozwija inne przewagi konkurencyjne, warto dobierać narzędzie do konkretnego zadania.",
    "adapt": "Zastosuj podział z filmu w codziennej pracy (Claude do maili/kodu, ChatGPT do burzy mózgów, Gemini do dokumentów/prezentacji, Grok do bieżących informacji). Jako format contentowy: przygotuj listę 10 problemów z Twojej branży i nagraj dynamiczne odpowiedzi „szybkiego ognia” z wyskakującymi ikonami.\n\n---",
    "tags": [
      "Claude",
      "ChatGPT",
      "Agenci AI",
      "Narzędzia AI"
    ]
  },
  {
    "id": "narzedzia_ai-10",
    "source": "narzedzia_ai",
    "title": "„Redo the Hook” – jak budować własne archiwum treści zamiast kopiować innych",
    "link": "https://www.instagram.com/p/DYe2FW3x5QB/",
    "hook": "„Creativity has no memory” – „Something strange happened when every AI founder started brainstorming with the exact same AI model...”",
    "content": "Autor krytykuje kopiowanie cudzych transkrypcji przez AI (prowadzi do homogenizacji treści i wykrywania wtórności przez algorytmy) oraz bezmyślny recykling własnych filmów. Proponuje budowanie własnego archiwum danych (skrypty + metryki: wyświetlenia, retencja, zapisy) i strategię „Redo the Hook”: znajdź film z wysoką liczbą zapisów/obserwacji ale słabym początkiem, znajdź inny z dobrą retencją na starcie, podmień tylko haczyk zachowując resztę treści, opublikuj ponownie.",
    "cta": "Brak bezpośredniego wezwania – film urwany w połowie zdania, prowokujący dyskusję w komentarzach.",
    "funnel": "ToFu/MoFu – merytoryczny content budujący autorytet w temacie strategii contentowej",
    "funnelFull": "ToFu/MoFu – merytoryczny content budujący autorytet w temacie strategii contentowej.",
    "insight": "Przewaga konkurencyjna w AI-marketingu nie wynika z promptu, lecz z unikalnych, własnych danych. Zamiast całkowicie przerabiać stary film, wystarczy zmienić jego pierwsze sekundy (hook), by poprawić wyniki – to podejście o najwyższym ROI.",
    "adapt": "Załóż bazę danych swoich publikacji (Notion/Airtable) ze skryptami i statystykami (odtworzenia, retencja po 3s, zapisy, udostępnienia). Wgraj dane do Claude i poproś o analizę, które haczyki dają najniższy skip-rate. Znajdź własny film o wysokiej wartości merytorycznej, ale słabym wstępie – wygeneruj przez AI nowe warianty hooka, doklej do reszty starego materiału i opublikuj ponownie zamiast nagrywać od nowa.\n\n---",
    "tags": [
      "Claude",
      "Marketing",
      "Humor/Meme",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-11",
    "source": "narzedzia_ai",
    "title": "Claude Cowork – automatyczny audyt social media i cotygodniowy kalendarz treści",
    "link": "https://www.instagram.com/p/DYQEVXoyz9M/",
    "hook": "„things you didn't know you could do using Claude p.3” – autorka mówi bezpośrednio do kamery, trzymając kabel słuchawek jako mikrofon.",
    "content": "Konfiguracja agenta Claude Desktop (tryb Cowork) z rozszerzeniem Claude for Chrome, który autonomicznie przegląda TikTok i Instagram w poszukiwaniu wiralowych trendów w danej niszy. Zadanie ustawione jako cykliczne (co poniedziałek 9:00) w sekcji Scheduled. 4-etapowy prompt: 1) research wiralowych filmów (hook, format, transkrypt, liczba wyświetleń), 2) analiza wzorców, 3) zestawienie z audytem własnego konta (content gaps), 4) wygenerowanie spersonalizowanego 7-dniowego kalendarza treści (typ contentu, tytuł, hook, outline, CTA) zapisanego jako plik tekstowy.",
    "cta": "„Comment: 'Content Calendar' below and I will send you the article!” – dystrybucja przewodnika przez DM.",
    "funnel": "ToFu/MoFu – edukacyjny content budujący zaangażowanie i zbierający leady",
    "funnelFull": "ToFu/MoFu – edukacyjny content budujący zaangażowanie i zbierający leady.",
    "insight": "Nowoczesne agentowe AI (Claude Cowork) potrafi wykonywać zaplanowane, cykliczne zadania (scheduled tasks) łączące przeglądanie internetu z analizą własnych danych, tworząc gotowe do wdrożenia materiały bez ręcznej pracy.",
    "adapt": "Zainstaluj Claude Desktop + rozszerzenie Claude for Chrome. W sekcji Scheduled utwórz cykliczne zadanie tygodniowe z opcją Keep awake. Wklej 4-etapowy master prompt (research trendów → wzorce → zestawienie z własnym kontem → kalendarz 7-dniowy), dostosowując go do swojej niszy, i korzystaj z wygenerowanego pliku jako gotowego planu publikacji.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Content Plan",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-12",
    "source": "narzedzia_ai",
    "title": "Od logo do pełnego brandingu i reklamy wideo AI (marka MANUBOKU)",
    "link": "https://www.instagram.com/p/DYJzMeNzy3_/",
    "hook": "„Client just asked for a logo but I gave them...” – autor zamyka laptopa zdecydowanym ruchem, przechodząc do prezentacji luksusowych efektów pracy.",
    "content": "Projektant pokazuje proces upsellingu: z jednego logo (marka „MANUBOKU”, superfood Moringa) generuje przez AI kompletny system brandingowy – makiety opakowań, wizytówki, papier firmowy, plakaty – zachowując spójną kolorystykę i styl dzięki rygorystycznemu design briefowi. Następnie tworzy 15-sekundową kinową reklamę wideo produktu za pomocą modelu wideo z fizyką cząsteczek (Dreamina Seedance 2.0), w proporcjach 9:16.",
    "cta": "„Comment 'Capcut' I'll send you the full workflow + prompts” – zbieranie leadów przez komentarze.",
    "funnel": "ToFu – prezentacja portfolio/case study budująca autorytet i zapytania od klientów",
    "funnelFull": "ToFu – prezentacja portfolio/case study budująca autorytet i zapytania od klientów.",
    "insight": "Rygorystyczny, szczegółowy design brief (styl, typografia, zasady layoutu, jawne zakazy typu „nie twórz kolażu”) jest kluczem do uzyskania spójnego zestawu 20 grafik z jednego logo. Modele wideo AI potrafią dziś symulować realistyczną fizykę (sypanie proszku, płyny) w reklamach produktowych.",
    "adapt": "Przygotuj proste logo klienta w formacie .png, napisz szczegółowy design brief (styl, typografia, layout, jawne ograniczenia) i wygeneruj nim serię spójnych makiet produktowych w narzędziu AI do obrazów. Najlepszą grafikę przenieś do generatora wideo (np. Dreamina), ustaw 9:16 i 15s, i stwórz krótką reklamę produktową jako element oferty upsellingowej dla klienta.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-13",
    "source": "narzedzia_ai",
    "title": "Claude buduje dashboard analityczny do Instagrama",
    "link": "https://www.instagram.com/p/DYFdOgdt9nV/",
    "hook": "„Claude just built me a dashboard for my Instagram analytics that is going to be scheduled and updated every Monday. So let's have a closer look.”",
    "content": "Autorka pokazuje wygenerowany w całości przez Claude interaktywny panel HTML „Instagram Intel”, aktualizowany co poniedziałek. Panel pokazuje statystyki (total engagement, najlepszy dzień publikacji), analizę wpływu hasztagów i CTA na zaangażowanie (CTA podwaja zaangażowanie: 53 vs 27), ranking najlepszych i najgorszych nagłówków oraz konkretną listę zadań na kolejny tydzień („What to do next week”).",
    "cta": "„If you wanna try to do this yourself, just comment 'dashboard' and I'll give you all the...” – zbieranie leadów przez komentarze.",
    "funnel": "ToFu/MoFu – edukacyjny content pokazujący konkretną wartość narzędzia",
    "funnelFull": "ToFu/MoFu – edukacyjny content pokazujący konkretną wartość narzędzia.",
    "insight": "Claude potrafi generować gotowe, interaktywne mini-aplikacje HTML (Artifacts) zamiast suchych tekstowych analiz. Dane pokazują mierzalny wpływ konkretnych działań (CTA, hasztagi, dzień publikacji) na zaangażowanie.",
    "adapt": "Wyeksportuj dane analityczne swojego konta (posty, polubienia, komentarze, dni publikacji) do CSV/tekstu. Wgraj do Claude z promptem proszącym o stworzenie jednostronicowej, interaktywnej aplikacji HTML z sekcjami: statystyki ogólne, wpływ CTA, analiza nagłówków, wykres zaangażowania w czasie i lista zadań na kolejny tydzień. Zapisz wygenerowany kod jako plik .html i otwórz lokalnie w przeglądarce.\n\n---",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-14",
    "source": "narzedzia_ai",
    "title": "Przyszłość produkcji wideo: od rozproszonych narzędzi AI do jednego promptu",
    "link": "https://www.instagram.com/p/Cpaqt8Ft7UH/",
    "hook": "„Right now, I can go into OpenAI and I can type in: 'Give me a 5 minute video script on the economic crash of 2008 and how it impacted the dental industry'.”",
    "content": "Dwóch prelegentów omawia obecny, wieloetapowy proces tworzenia wideo edukacyjnego przez AI: scenariusz w ChatGPT → głos w syntezatorze mowy (np. ElevenLabs) → automatycznie dobrane przebitki (B-roll) w generatorze wideo. Przewidują, że wkrótce cały proces skróci się do jednego promptu w jednej aplikacji.",
    "cta": "Brak bezpośredniego wezwania – zakończenie filozoficzną refleksją o „kalibracji maszyn” mające sprowokować dyskusję.",
    "funnel": "ToFu – edukacyjny content w formacie rozmowy/podcastu",
    "funnelFull": "ToFu – edukacyjny content w formacie rozmowy/podcastu.",
    "insight": "Obecny proces produkcji wideo AI wymaga łączenia kilku narzędzi (LLM → TTS → generator wideo), ale trend rynkowy zmierza w stronę unifikacji tych funkcji w jednym interfejsie.",
    "adapt": "Przetestuj ten trzyetapowy łańcuch: wygeneruj scenariusz w ChatGPT (prompt łączący dwa niszowe tematy dla ciekawszego efektu), zamień go na głos w ElevenLabs, a następnie wgraj do generatora wideo AI (np. InVideo AI) proszącego o dobór pasującego B-rollu. Sprawdź też nowsze platformy all-in-one, wpisując po prostu „zrób mi film o X trwający Y minut”.\n\n---",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Narzędzia AI",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-15",
    "source": "narzedzia_ai",
    "title": "Generowanie leadów lokalnych w ChatGPT w 2 minuty",
    "link": "https://www.instagram.com/p/DMextxgtPB_/",
    "hook": "„To jakaś magia, serio. Te leady wygenerowałam w ChatGPT w mniej niż 2 minuty. Przecież normalnie trwałoby to 3 dni. Chodź, pokażę ci jak.”",
    "content": "Autorka pokazuje, jak jednym precyzyjnym promptem zmusić ChatGPT (z dostępem do internetu) do przeszukania Google i Google My Business i wygenerowania listy 10 potencjalnych klientów z konkretnego miasta (Gdynia) wraz z nazwami firm, profilami działalności, numerami telefonów (jeśli dostępne) i sugestią, co im zaoferować.",
    "cta": "„Koniecznie zaobserwuj po więcej takich trików”, „Podeślij swoim koleżankom freelancerkom” – budowanie wiralowości przez udostępnienia.",
    "funnel": "ToFu – praktyczny trik budujący zasięg i obserwujących",
    "funnelFull": "ToFu – praktyczny trik budujący zasięg i obserwujących.",
    "insight": "LLM z dostępem do wyszukiwania potrafi agregować dane z Google My Business i stron firmowych w ustrukturyzowaną listę leadów w kilka sekund, uczciwie zaznaczając braki (np. brak numeru telefonu), co świadczy o realnym przeszukiwaniu źródeł, a nie zmyślaniu danych.",
    "adapt": "Zdefiniuj swój profil idealnego klienta (kim jesteś i komu pomagasz) oraz miasto/region docelowy. Użyj promptu: „Chcę żebyś pomógł mi zdobyć klientów. Jestem [zawód] i wspieram [grupa docelowa] w [obszar]. Znajdź kilka firm z [miasto], które mogą potrzebować takich usług, wyszukaj w Google My Business i przez wyszukiwarkę, daj mi listę 10 potencjalnych klientów z numerami telefonu i sugestią oferty.” Uzupełnij braki i rozpocznij bezpośredni kontakt (cold calling/emailing).\n\n---",
    "tags": [
      "ChatGPT",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-16",
    "source": "narzedzia_ai",
    "title": "Automatyzacja publikowania treści 50x dziennie na wszystkich platformach",
    "link": "https://www.instagram.com/p/DW7Ut9HCphd/",
    "hook": "„How I post 50x day” – „How? I post 50 times a day using automation.”",
    "content": "Autor nagrywa 10 filmów w jednej dwugodzinnej sesji (batch recording), a następnie wgrywa je do własnej aplikacji SaaS, która automatycznie transkrybuje dźwięk (model Whisper), generuje unikalne, dopasowane do specyfiki platformy opisy (TikTok, Instagram, YouTube, LinkedIn, X) i automatycznie kolejkuje publikacje w z góry zdefiniowanych oknach czasowych.",
    "cta": "„Comment 'automation'. I'll send you the link” – dystrybucja linku do własnego narzędzia SaaS przez DM.",
    "funnel": "MoFu/BoFu – prezentacja własnego produktu (case study jako reklama narzędzia)",
    "funnelFull": "MoFu/BoFu – prezentacja własnego produktu (case study jako reklama narzędzia).",
    "insight": "Content batching (seryjne nagrywanie) oszczędza czas; AI potrafi dopasować ton i format opisu do konkretnej platformy zamiast kopiować ten sam tekst wszędzie. Automatyczne harmonogramowanie eliminuje ręczne ustawianie dat publikacji.",
    "adapt": "Wybierz jeden dzień w tygodniu na nagranie 10 krótkich filmów. Odtwórz proces narzędziami no-code: automatyczny upload z Google Drive/Dropbox, transkrypcja przez API Whisper, a następnie prompt do Claude/ChatGPT: „Na podstawie tej transkrypcji wygeneruj 5 opisów: na TikTok (krótki, z hasztagami), na Instagram (z CTA), na LinkedIn (profesjonalny, z wypunktowaniami), na X (do 280 znaków).” Wyślij gotowe treści webhookiem do narzędzia do planowania postów (Buffer/Metricool/Later) z funkcją automatycznych slotów czasowych.\n\n---",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Narzędzia AI",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-17",
    "source": "narzedzia_ai",
    "title": "Zespół 6 agentów AI w Slacku zarządzających codziennym życiem",
    "link": "https://www.instagram.com/p/DXHOOf5DnZz/",
    "hook": "„I built a team of AI agents to run my life” – „I am a design lead and content creator. I use Claude every day to run my life without losing my mind. Meet Mini Janus.”",
    "content": "Autorka zbudowała zespół 6 wyspecjalizowanych agentów AI (Claude, Claude Cowork, Claude Code) działających w tle na Slacku wg harmonogramu: triaż maili z gotowymi szkicami odpowiedzi, strategia rozwoju, agregacja newsów technologicznych, poranny raport (pogoda, kalendarz, zadania), research trendów w niszy oraz układanie tygodniowego kalendarza treści – każdy agent na osobnym kanale Slacka.",
    "cta": "„If you want to learn how to build your own mini team, comment below and let me know and I'll share my set up.”",
    "funnel": "ToFu/MoFu – budowanie autorytetu i zbieranie leadów zainteresowanych własnym systemem agentów",
    "funnelFull": "ToFu/MoFu – budowanie autorytetu i zbieranie leadów zainteresowanych własnym systemem agentów.",
    "insight": "Podział jednego ogólnego asystenta na kilku wąsko wyspecjalizowanych agentów (każdy z jednym zadaniem) minimalizuje halucynacje i podnosi jakość wyników. Agenci mogą działać cyklicznie w tle (scheduled tasks) i komunikować się przez Slacka jak współpracownicy.",
    "adapt": "Podziel swoje codzienne procesy na 4-5 niezależnych ról (np. triaż maili, research rynkowy, kalendarz treści). Załóż darmowy serwer Slack z dedykowanym kanałem dla każdej roli. W Claude Cowork skonfiguruj osobne prompty systemowe i harmonogramy (Scheduled Tasks) dla każdego agenta, a wyniki połącz z kanałami Slacka przez API/webhooki.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Sprzedaż/Leady",
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-18",
    "source": "narzedzia_ai",
    "title": "15 gotowych promptów do edycji zdjęć (transformacje AI)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "hook": "Zbiór 15 gotowych, uniwersalnych promptów do edycji i transformacji zdjęć przez AI – od miniaturek, przez zamianę w postać z gry/filmu, wizualizację danych finansowych, aż po żartobliwe zdjęcia z ulubioną celebrytką.",
    "content": "Lista 15 szczegółowych promptów (do wklejenia w narzędziach typu Midjourney, Stable Diffusion, Adobe Firefly): miniaturki z podmienioną twarzą i strojem; wstawienie siebie do gry/filmu obok znanej postaci; zamiana bilansu finansowego na czytelną infografikę; złota rzeźba 3D z podobizną; „upiększenie” zdjęcia (światło, klimat) bez zmiany pozy; przeniesienie produktu do kinowej scenerii reklamowej; „kradzież” kolorystyki z innego zdjęcia; zdjęcie z ulubioną kreskówką; plakat-hołd w stylu kolażu; odwzorowanie stylu innego zdjęcia; banknot z własną podobizną; formalne zdjęcie grupowe/rodzinne; polaroid z celebrytą; wstawienie siebie na plakat filmowy; portret w stylu wybranego artysty.",
    "cta": "Brak jawnego CTA w tym urywku – sam materiał (lista gotowych promptów) pełni funkcję magnesu na leady/wartości do zapisania.",
    "funnel": "ToFu – wartościowy, zapisywalny content budujący zasięg (wysoki wskaźnik „saves”)",
    "funnelFull": "ToFu – wartościowy, zapisywalny content budujący zasięg (wysoki wskaźnik „saves”).",
    "insight": "Skuteczne prompty do edycji zdjęć zawsze precyzują, co ma pozostać niezmienione (tożsamość, proporcje, oświetlenie) i zawierają zmienne w nawiasach kwadratowych do podmiany na własne dane.",
    "adapt": "Wybierz prompt pasujący do potrzeby (np. reklama produktowa, miniaturka, portret artystyczny), podmień zmienne w nawiasach kwadratowych na własne opisy i przetestuj w wybranym narzędziu do generowania/edycji obrazów. Można zbudować całą serię contentu wokół „12/15 promptów, które zmienią Twoje zdjęcia”.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-19",
    "source": "narzedzia_ai",
    "title": "Jak zbudować zespół agentów AI od zera – 7 kroków",
    "link": "https://www.instagram.com/p/DXEjuFijUm_/",
    "hook": "Autorka zapowiada, jak wdrożyłaby AI do procesu tworzenia treści od zera: „If I had to implement AI into my content workflow from scratch, this is exactly how I would do it.”",
    "content": "Wideo pokazuje 7-etapową metodę systemowego wdrażania AI: podział procesu contentowego na role (research, ideation, scripting, filming, editing, uploading), rozbicie każdej roli na osobne SOP-y, a każdego SOP-u na obserwowalne kroki. SOP zamieniany jest w plik Markdown „Skill” (przez konkretny prompt do Claude), testowany na realnych danych, a na końcu przekształcany w dedykowanego agenta AI z zakazem improwizacji. Ostatni krok to łączenie agentów w łańcuch (Handoff), gdzie wyjście jednego agenta staje się wejściem kolejnego, przy czym człowiek pozostaje w pętli jako kontrola jakości.",
    "cta": "Zachęta do komentowania słowa „AI”, by otrzymać bardziej szczegółowe wideo z rozbiciem procesu.",
    "funnel": "MoFu – zaawansowany, edukacyjny content budujący autorytet",
    "funnelFull": "MoFu – zaawansowany, edukacyjny content budujący autorytet.",
    "insight": "Automatyzacji AI nie należy stosować do całych stanowisk, lecz do wąskich, dobrze opisanych procedur; przełożenie SOP na strukturalny Markdown redukuje halucynacje modelu i wymusza dyscyplinę wykonania.",
    "adapt": "Wybierz jeden proces w firmie, rozpisz go na etapy i szczegółowe SOP-y jednego mikrozadania. Użyj Claude, by zamienić SOP na plik Skill Markdown, przetestuj na realnym zadaniu i dopiero po poprawkach zamień w agenta z promptem systemowym blokującym improwizację.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Foto/Wideo",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-20",
    "source": "narzedzia_ai",
    "title": "Vizard AI – wiralowe klipy bez montażu",
    "link": "https://www.instagram.com/p/DTTg-73EvyY/",
    "hook": "„Do you want to post viral clips daily without editing? This is how creators are doing it with AI.”",
    "content": "Vizard AI automatycznie wycina wiralowe fragmenty z długich wideo, ocenia je punktowo pod kątem potencjału wiralowego (AI Score), nakłada gotowe szablony napisów (Default, Modern, Mr.Beast) oraz opcje jak emoji czy podświetlanie słów kluczowych. Narzędzie oferuje format 9:16, edytor transkrypcji połączony z wideo oraz automatyczne planowanie i publikację postów na TikTok i YouTube z wbudowanego kalendarza.",
    "cta": "Bezpośrednie wezwanie do kliknięcia linku w bio, by wypróbować Vizard AI.",
    "funnel": "MoFu/BoFu – prezentacja konkretnego narzędzia z linkiem rejestracyjnym",
    "funnelFull": "MoFu/BoFu – prezentacja konkretnego narzędzia z linkiem rejestracyjnym.",
    "insight": "Długie nagrania (podcasty, webinary) można automatycznie przekształcić w wiele gotowych do publikacji krótkich klipów, a AI samo ocenia ich potencjał wiralowy.",
    "adapt": "Załóż konto na Vizard AI, wklej link do własnego długiego materiału, włącz AI clips i format 9:16 z emoji/podświetlaniem słów. Wybierz klipy z najwyższym AI Score, dopracuj napisy i przetestuj automatyczne planowanie publikacji.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Narzędzia AI",
      "Content Plan",
      "Social Media"
    ]
  },
  {
    "id": "narzedzia_ai-21",
    "source": "narzedzia_ai",
    "title": "Claude Skills generuje 100 pomysłów na treści codziennie rano",
    "link": "https://www.instagram.com/p/DVD3qZzicdk/",
    "hook": "„I open Claude every morning and there are already 100 content ideas waiting for me.”",
    "content": "Dwie połączone umiejętności (Skills) w Claude: `trend-scraper` skanuje Google Trends, Quorę i X w poszukiwaniu 20 najgorętszych tematów z ostatnich 24-48h, a `content-angle-generator` rozbija każdy temat na 5 różnych kątów ujęcia (Speed Challenge, Hot Take, Framework). W efekcie powstaje gotowa lista 100 pomysłów na Reelsy wraz z hookami, wizualiami i długością nagrania.",
    "cta": "Zachęta do skomentowania słowa „IDEAS”, by otrzymać gotowe prompty/skille.",
    "funnel": "MoFu – edukacyjne pokazanie powtarzalnego systemu z lekką zachętą do kontaktu",
    "funnelFull": "MoFu – edukacyjne pokazanie powtarzalnego systemu z lekką zachętą do kontaktu.",
    "insight": "Dwie połączone umiejętności AI (scraper trendów + generator kątów) mogą automatycznie dostarczać gotową pulę tematów opartą na realnych zapytaniach internautów.",
    "adapt": "Zdefiniuj platformy i słowa kluczowe swojej niszy, skonfiguruj dwie instrukcje (Skille): do wyszukiwania trendów i do generowania wariantów tematów. Połącz je w jeden prompt sekwencyjny i uruchamiaj cyklicznie, by zasilać kalendarz treści.\n\n---",
    "tags": [
      "Claude",
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-22",
    "source": "narzedzia_ai",
    "title": "Claude Code + Playwright MCP automatyzuje generowanie wideo produktowych",
    "link": "https://www.instagram.com/p/DXHdtoCjPGW/",
    "hook": "„Claude can now use the most powerful video model to replace your entire marketing team.”",
    "content": "Claude Code połączony z Playwright MCP (protokołem dającym AI pełną kontrolę nad przeglądarką) automatycznie generuje wideo UGC w Higgsfield AI na modelu Seedance 2.0. Agent sam nawiguje po interfejsie, wpisuje prompty i generuje serię filmów z rotowanymi cechami postaci (etniczność, ruch kamery, oświetlenie) do testów A/B, sterując się plikiem konfiguracyjnym Skill opisującym strukturę promptu (HERO, ACTION, CAMERA MOVEMENT, LIGHTING, ENVIRONMENT, MOOD, TECHNICAL SPECS).",
    "cta": "Zaproszenie do komentowania słowa „CLAUDE”, by otrzymać cały workflow na DM.",
    "funnel": "MoFu – zaawansowany techniczny content prowadzący do lead magnetu",
    "funnelFull": "MoFu – zaawansowany techniczny content prowadzący do lead magnetu.",
    "insight": "AI agent może fizycznie sterować przeglądarką dzięki protokołowi MCP, co pozwala zautomatyzować cały proces generowania wideo reklamowego.",
    "adapt": "Zainstaluj Claude Code i dodaj Playwright MCP. Zbuduj plik Markdown ze strukturą promptu (scena, model, oświetlenie, parametry 9:16) i poproś Claude o wygenerowanie kilku wariantów wideo produktowego oraz automatyczne uruchomienie ich w Higgsfield.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-23",
    "source": "narzedzia_ai",
    "title": "Instalacja Claude Code i automatyczny „Content Plan Skill”",
    "link": "https://www.instagram.com/p/DWGkjplgH0B/",
    "hook": "„I used Claude Code to gain 10,000 followers in 15 days using one Claude skill, and I'm going to show you how to set it up in 3 simple steps.”",
    "content": "Instalacja Claude Code przez terminal i wdrożenie własnej umiejętności „Content Plan Skill”. Po uruchomieniu komendy `/content-plan` z tematem i słowem kluczowym agent generuje kompleksowy plan: 10 hooków, 4 pełne skrypty wideo (Studio Reel, Call Phone Reel, Green Screen Reel, Tutorial Walkthrough), 9 slajdów karuzeli oraz strategię automatyzacji ManyChat pod konkretne słowo kluczowe.",
    "cta": "Wezwanie do komentowania słowa „CONTENT”, by otrzymać darmowy setup.",
    "funnel": "MoFu/BoFu – demonstracja narzędzia prowadząca do lead magnetu",
    "funnelFull": "MoFu/BoFu – demonstracja narzędzia prowadząca do lead magnetu.",
    "insight": "Jedna dobrze zaprojektowana komenda (Skill) w Claude Code potrafi w kilka minut wygenerować kompletny, gotowy do realizacji plan treści na wiele formatów wraz ze strategią konwersji w DM.",
    "adapt": "Zainstaluj Claude Code, zbuduj plik konfiguracyjny definiujący strukturę planu (liczba hooków, formaty, długości) i zapisz jako komendę slash. Uruchamiaj `/content-plan \"temat\" --keyword=X` przy planowaniu nowych treści i podłącz wynik do automatyzacji ManyChat.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Foto/Wideo",
      "Content Plan"
    ]
  },
  {
    "id": "narzedzia_ai-24",
    "source": "narzedzia_ai",
    "title": "Claude Code + Higgsfield jako automatyczna agencja marketingowa",
    "link": "https://www.instagram.com/p/DXGEUzaAkVu/",
    "hook": "„You want to turn Claude Code into a fully automated marketing agency? I'm currently generating unlimited, insane quality UGC without even touching my laptop.”",
    "content": "Claude Code połączony przez Playwright MCP z Higgsfield AI (Seedance 2.0). Autorskie „deep engineered” skille zamieniają prosty koncept w precyzyjny, podzielony na ramy czasowe prompt reżyserski (0-2s HOOK, 2-4s DISRUPTION) z opisem ruchu kamery, oświetlenia i nastroju. Agent sam loguje się do Higgsfield, wkleja prompt i uruchamia generowanie gotowego, kinowego wideo 16:9.",
    "cta": "Zaproszenie do komentowania słowa „CLAUDE”, by otrzymać cały workflow ze skillami.",
    "funnel": "MoFu – demonstracja zaawansowanego procesu z lead magnetem",
    "funnelFull": "MoFu – demonstracja zaawansowanego procesu z lead magnetem.",
    "insight": "Prompt do generatora wideo można „zaprogramować” jako sztywny framework (podział na sekundy, ruch kamery, paleta kolorów), co daje bardziej precyzyjne i powtarzalne rezultaty niż ogólne opisy.",
    "adapt": "Skonfiguruj Playwright MCP w Claude Code, zbuduj plik-szablon promptu z podziałem na ramy czasowe i parametry techniczne. Podaj agentowi prosty koncept i pozwól mu samodzielnie wygenerować szczegółowy prompt oraz uruchomić renderowanie w Higgsfield.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-25",
    "source": "narzedzia_ai",
    "title": "Claude Chrome Extension analizuje profil na Instagramie",
    "link": "https://www.instagram.com/p/DXHW7x_kUI0/",
    "hook": "„I gave Claude access to my Instagram and today I hit $100K first 3.5 months of 2026! Here's how.”",
    "content": "Instalacja oficjalnego rozszerzenia Claude do Chrome jako boczny panel obok otwartego profilu na Instagramie. Claude automatycznie skanuje tekst strony, analizuje posty i Reelsy pod kątem zaangażowania, struktury opisów i wzorców wizualnych, generując listę priorytetowych poprawek zwiększających konwersję – wszystko w czasie rzeczywistym, bez eksportu danych.",
    "cta": "Napis zachęcający do skomentowania słowa „AILAB”, by dołączyć do darmowego szkolenia.",
    "funnel": "MoFu/BoFu – social proof finansowy prowadzący do zapisu na szkolenie",
    "funnelFull": "MoFu/BoFu – social proof finansowy prowadzący do zapisu na szkolenie.",
    "insight": "Rozszerzenie przeglądarki pozwala AI „widzieć” bieżącą zawartość strony bez ręcznego eksportu danych, co umożliwia natychmiastowy audyt kont social media wewnątrz okna czatu.",
    "adapt": "Zainstaluj Claude Chrome Extension i otwórz jako panel boczny na swoim profilu Instagram. Poproś o przeskanowanie ostatnich postów pod kątem hooków, CTA i zaangażowania, a otrzymaną listę poprawek wdrażaj w kolejnych publikacjach.\n\n---",
    "tags": [
      "Claude",
      "Social Media"
    ]
  },
  {
    "id": "narzedzia_ai-26",
    "source": "narzedzia_ai",
    "title": "AI analizuje eksport danych z Meta Business Suite",
    "link": "https://www.instagram.com/p/DXMSLqImhbH/",
    "hook": "„Here's a crazy AI use case for content. I bet you didn't know.”",
    "content": "Eksport danych z Meta Business Suite (Insights → Content → Export Data) i wklejenie ich do AI (ChatGPT, Claude, Gemini). Trzy gotowe prompty-role: analiza pod kątem wyświetleń (najlepsze formaty/hooki), analiza pod kątem przyrostu obserwujących (co realnie konwertuje) oraz analiza pod kątem leadów z ManyChat (jakie CTA i tematy napędzają komentarze). Każdy prompt kończy się żądaniem konkretnej, popartej liczbami listy działań do powielenia.",
    "cta": "Zachęta do skomentowania słowa „PROMPT”, by otrzymać gotowe prompty na DM.",
    "funnel": "MoFu – praktyczny, wartościowy content z lekkim lead magnetem",
    "funnelFull": "MoFu – praktyczny, wartościowy content z lekkim lead magnetem.",
    "insight": "Decyzje contentowe warto opierać na twardych danych z platformy – ten sam zestaw danych trzeba analizować pod różnym kątem w zależności od celu (zasięgi, followersi, leady).",
    "adapt": "Wyeksportuj dane z Meta Business Suite za ostatnie 30-90 dni i wklej do wybranego promptu (Views/Followers/Leads). Na podstawie wygenerowanej listy „rób tego więcej” zaplanuj kolejne posty.\n\n---",
    "tags": [
      "Claude",
      "ChatGPT",
      "Sprzedaż/Leady",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-27",
    "source": "narzedzia_ai",
    "title": "Claude jako bot konwersacyjny w ManyChat prowadzący DM",
    "link": "https://www.instagram.com/p/DWNWm6KAMcz/",
    "hook": "„Claude just changed Instagram DMs forever.”",
    "content": "Integracja Claude z ManyChat, dzięki której bot nie tylko wysyła link po słowie kluczowym, lecz prowadzi naturalny dialog – zadaje pytania pogłębiające, okazuje empatię i dopasowuje rekomendacje. Prompt systemowy wgrany do wtyczki Claude w ManyChat: rola i ton asystenta, limit 3 zdań na odpowiedź, instrukcja awaryjna na brak wiedzy oraz zmienna `{{last_input_text}}` przekazująca ostatnią wiadomość klienta.",
    "cta": "Zaproszenie do skomentowania słowa „CLAUDE”, by otrzymać pełny tutorial PDF.",
    "funnel": "MoFu – demonstracja zaawansowanej automatyzacji z lead magnetem",
    "funnelFull": "MoFu – demonstracja zaawansowanej automatyzacji z lead magnetem.",
    "insight": "Zamiast sztywnych drzew decyzyjnych w botach DM można użyć modelu LLM rozumiejącego kontekst rozmowy, budując relację z klientem wewnątrz Instagrama.",
    "adapt": "Połącz ManyChat z integracją Claude/OpenAI i zastąp prosty krok „wyślij link” wywołaniem AI. Skopiuj strukturę promptu, uzupełnij dane marki, ustaw zmienną z ostatnią wiadomością klienta i przetestuj limit 3 zdań.\n\n---",
    "tags": [
      "Claude",
      "Sprzedaż/Leady",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-28",
    "source": "narzedzia_ai",
    "title": "Pięć sekretnych komend dla Claude",
    "link": "https://www.instagram.com/p/DXKO-7QCW4i/",
    "hook": "„Here are five secret codes for Claude.”",
    "content": "5 komend zmieniających zachowanie Claude w aplikacji mobilnej i w Claude Code: `ULTRATHINK` wymusza głęboki tryb analityczny; `/caveman` redukuje długość odpowiedzi o ~75%; `/insights` generuje lokalny raport produktywności na podstawie historii sesji; `/loop` tworzy cykliczne zadanie (cron job), np. codzienne podsumowanie maili; `/btw` pozwala zadać pytanie poboczne bez przerywania trwającego zadania.",
    "cta": "Wezwanie do obserwowania profilu i komentowania słowa „Mushroom”, by otrzymać setki podobnych kodów na DM.",
    "funnel": "ToFu/MoFu – lekki, „sekretowy” content zwiększający zaangażowanie",
    "funnelFull": "ToFu/MoFu – lekki, „sekretowy” content zwiększający zaangażowanie.",
    "insight": "Konkretne słowa kluczowe i komendy slash mogą precyzyjnie sterować sposobem myślenia i długością odpowiedzi Claude, a Claude Code oferuje dodatkowe funkcje automatyzacji niedostępne w standardowym czacie.",
    "adapt": "Przetestuj `ULTRATHINK` przed trudnym zapytaniem analitycznym oraz `/caveman`, gdy potrzebujesz krótkiej odpowiedzi. W Claude Code wypróbuj `/insights` do analizy produktywności i `/loop` do zaplanowania powtarzalnych automatyzacji.\n\n---",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Produktywność"
    ]
  },
  {
    "id": "narzedzia_ai-29",
    "source": "narzedzia_ai",
    "title": "Claude porządkuje i opisuje pliki wideo z vloga",
    "link": "https://www.instagram.com/p/DXPq4CSEpqM/",
    "hook": "„If you're not making YouTube videos cause you have so many clips and you get overwhelmed immediately, I have a little Claude hack for you that actually changed my brain chemistry.”",
    "content": "Claude Code uruchomiony lokalnie porządkuje 254 luźne pliki wideo z DJI Osmo Pocket i iPhone'a. Po poleceniu o organizacji klipów AI proponuje strukturę folderów opartą na dniach, samodzielnie wykrywa niespójność stref czasowych i koryguje przypisanie plików do dni. Model wyciąga też miniatury z każdego klipu i na tej podstawie nadaje plikom opisowe nazwy, wskazując nawet przypadkowo nagrany, zbędny plik.",
    "cta": "Brak sztywnego CTA – wideo kończy się luźnym pożegnaniem.",
    "funnel": "ToFu – edukacyjny, inspiracyjny pokaz możliwości narzędzia",
    "funnelFull": "ToFu – edukacyjny, inspiracyjny pokaz możliwości narzędzia.",
    "insight": "Claude Code może działać jako agent z dostępem do dysku, analizować metadane (daty, strefy czasowe) oraz zawartość wizualną plików wideo, a nie tylko generować tekst.",
    "adapt": "Uruchom Claude Code w katalogu z surowymi klipami i poproś o wstępne posortowanie wg dat. Jeśli propozycja jest zbyt rozbudowana, doprecyzuj prostszą strukturę folderów, a na koniec zleć wyciągnięcie miniatur i nadanie plikom opisowych nazw.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Foto/Wideo",
      "Produktywność",
      "Social Media"
    ]
  },
  {
    "id": "narzedzia_ai-30",
    "source": "narzedzia_ai",
    "title": "Claude generuje edytowalne szablony karuzeli w Canvie",
    "link": "https://www.instagram.com/p/DXQnnFHgBUN/",
    "hook": "„So we just get a brand new update in Claude and now you can use Claude to create designs in Canva.”",
    "content": "Nowa funkcja Claude Design po połączeniu konta Canva pozwala wygenerować pełny, gotowy szablon karuzeli. Po wgraniu zrzutu ekranu jako moodboardu Claude zadaje pytania doprecyzowujące (temat, rozmiar slajdów, liczba i typy szablonów, paleta kolorów), a następnie tworzy siatkę 10 slajdów, które jednym kliknięciem można wyeksportować do w pełni edytowalnego projektu w Canvie.",
    "cta": "Brak bezpośredniego wezwania głosowego – wartość demonstracyjna zachęca do zapisania rolki.",
    "funnel": "ToFu/MoFu – prezentacja nowej funkcji z praktycznym zastosowaniem",
    "funnelFull": "ToFu/MoFu – prezentacja nowej funkcji z praktycznym zastosowaniem.",
    "insight": "Claude potrafi przełożyć intencję wizualną na w pełni edytowalny projekt graficzny w zewnętrznym narzędziu, zadając pytania doprecyzowujące przed wygenerowaniem wyniku.",
    "adapt": "Połącz konto Canva w ustawieniach Claude (Connectors), uruchom tryb Design. Wgraj zrzut karuzeli, której styl Ci się podoba, opisz potrzebę i odpowiedz na pytania AI. Wyeksportuj gotowy projekt do Canvy i dostosuj teksty pod własną markę.\n\n---",
    "tags": [
      "Claude",
      "Branding",
      "Narzędzia AI"
    ]
  },
  {
    "id": "narzedzia_ai-31",
    "source": "narzedzia_ai",
    "title": "29 gotowych „skilli” zamienia Claude w dział marketingu",
    "link": "https://www.instagram.com/p/DWzHXSKDHRs/",
    "hook": "„Someone just turned Claude into a complete marketing department with 29 pre-built skills.”",
    "content": "Darmowe repozytorium GitHub (coreyhaines31/marketingskills) zawiera 29 gotowych plików „umiejętności” pokrywających marketing – od testów A/B, przez content strategy, po cold email i analizę churnu. Pliki wgrywa się w ustawieniach Claude (Capabilities → Skills), po czym model automatycznie aktywuje odpowiedni framework po wykryciu kontekstu zapytania, generując rozbudowany dokument ze strategią, kalendarzem i KPI.",
    "cta": "„Check the caption below for the link” – odesłanie do opisu po link do repozytorium.",
    "funnel": "MoFu – konkretne, gotowe do wdrożenia narzędzie",
    "funnelFull": "MoFu – konkretne, gotowe do wdrożenia narzędzie.",
    "insight": "Zamiast pisać długie prompty za każdym razem, można wgrać do Claude gotowe „paczki umiejętności”, które model traktuje jak stałe algorytmy zachowań, aktywowane po wykryciu słów kluczowych.",
    "adapt": "Wejdź na repozytorium coreyhaines31/marketingskills, pobierz plik odpowiadający potrzebie i wgraj go w Claude (Capabilities → Skills → Upload). Testuj proste polecenia wykonawcze, by otrzymywać gotowe plany operacyjne.\n\n---",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-32",
    "source": "narzedzia_ai",
    "title": "Pięć sprawdzonych frameworków promptów do ChatGPT",
    "link": "https://www.instagram.com/p/DBKxVLQI9xl/",
    "hook": "„We're shocked at how many people still don't prompt ChatGPT properly. Here are 5 prompt frameworks to help you unlock the full potential of ChatGPT.”",
    "content": "5 gotowych struktur promptowania: R-T-F (Rola-Zadanie-Format), T-A-G (Zadanie-Działanie-Cel), B-A-B (Przed-Po-Most), C-A-R-E (Kontekst-Działanie-Rezultat-Przykład) oraz R-I-S-E (Rola-Dane wejściowe-Kroki-Oczekiwanie). Każdy framework rozbity na komponenty z gotowym przykładem promptu marketingowego.",
    "cta": "„Comment 'tips' and we'll send you the link to download the PDF version!” – automatyzacja ManyChat.",
    "funnel": "ToFu – edukacyjna ściąga budująca zasięg i listę kontaktów",
    "funnelFull": "ToFu – edukacyjna ściąga budująca zasięg i listę kontaktów.",
    "insight": "Jakość odpowiedzi LLM drastycznie rośnie, gdy prompt zawiera zdefiniowaną rolę, kontekst, oczekiwany format i punkt odniesienia.",
    "adapt": "Zapisz 5 frameworków i przetestuj każdy na własnym problemie biznesowym. Wdróż podobny mechanizm dystrybucji: infografika z wiedzą + automatyzacja komentarzy wysyłająca PDF w DM.\n\n---",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Marketing",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-33",
    "source": "narzedzia_ai",
    "title": "Ściąga komend ChatGPT dla twórców i sprzedawców online",
    "link": "https://www.instagram.com/p/Cs9ObLZKBrb/",
    "hook": "„Odkryj ściągę przydatnych komend do ChatGPT — idealną pomoc dla Content Creatorów, osób posiadających produkty/usługi czy osób pracujących online.”",
    "content": "Infografika grupuje gotowe komendy do ChatGPT w 8 blokach tematycznych: odgrywanie roli, sprzedaż produktów/usług, copywriting sprzedażowy, styl i ton pisania, formatowanie odpowiedzi, tworzenie treści social media, edycja tekstu i komendy lifestyle'owe. Zmienne w nawiasach `[...]` pozwalają stosować te same komendy w dowolnej branży. Wyróżnia się „odwrócony prompt”, w którym AI samo zadaje pytania przed wykonaniem zadania.",
    "cta": "„Zapisz ten post, aby mieć zawsze pod ręką infografikę z komendami do ChatGPT” – baner „ZAPISZ NA PÓŹNIEJ!”.",
    "funnel": "ToFu – uniwersalna, praktyczna ściąga budująca zasięg i zapisy",
    "funnelFull": "ToFu – uniwersalna, praktyczna ściąga budująca zasięg i zapisy.",
    "insight": "Codzienne polecenia do ChatGPT można sparametryzować (zmienna w nawiasach), dzięki czemu jedna komenda działa jako uniwersalny szablon do wielokrotnego użytku.",
    "adapt": "Skopiuj komendę „zadaj mi wszystkie potrzebne pytania, a następnie pomóż mi wycenić mój produkt” i przeprowadź z AI wywiad rynkowy. Przetestuj przepisanie własnego posta w kilku tonach, by porównać, który wariant konwertuje najlepiej.\n\n---",
    "tags": [
      "ChatGPT",
      "Sprzedaż/Leady",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-34",
    "source": "narzedzia_ai",
    "title": "Dlaczego darmowe triale zabijają startupy AI SaaS",
    "link": "https://www.instagram.com/p/DNv_Ckv3v4m/",
    "hook": "„Why Most AI Startups Fail. The fastest way to kill your AI SaaS is ads, free trial, and chasing millions of users.”",
    "content": "Autor (Enhancor.ai, $149k MRR) krytykuje klasyczny playbook SaaS: drogie reklamy, darmowe triale generujące koszty GPU, prowizje sklepów aplikacji i oddawanie udziałów współzałożycielowi. Proponuje: zero budżetu reklamowego (ruch organiczny), brak darmowego triala (symboliczna opłata wejściowa), dystrybucję jako aplikację webową bez prowizji sklepów oraz pozycję solo-foundera zatrudniającego kontraktorów.",
    "cta": "„So which founder would you rather be: the one with millions of free users, or 10,000 paying ones? Let me know in the comment section.”",
    "funnel": "MoFu/BoFu – konkretna strategia biznesowa dla twórców produktów AI",
    "funnelFull": "MoFu/BoFu – konkretna strategia biznesowa dla twórców produktów AI.",
    "insight": "W AI SaaS każdy darmowy użytkownik generuje realny koszt (moc obliczeniowa/API), dlatego model bez darmowych triali i pośredników pozwala utrzymać wyższe marże.",
    "adapt": "Wprowadź drobną opłatę wejściową zamiast darmowego triala, publikuj narzędzie jako aplikację webową i nagrywaj proces jego działania jako organiczny content zamiast płacić za reklamy.\n\n---",
    "tags": [
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-35",
    "source": "narzedzia_ai",
    "title": "ChatGPT Projects – jak 10x przyspieszyć tworzenie treści",
    "link": "https://www.instagram.com/p/DONc3lbDsG5/",
    "hook": "„How to use ChatGPT Projects to make content creation easier and faster... if you're not using projects I'm about to blow your mind.”",
    "content": "Funkcja ChatGPT Projects zastępuje pojedyncze czaty ustrukturyzowanym środowiskiem projektowym. W ramach jednego projektu autorka tworzy globalne instrukcje tonu marki, wgrywa pliki bazowe (profil klienta, opis oferty, wcześniejsze skuteczne reklamy, transkrypcje) i zakłada osobne pod-czaty dla każdego elementu lejka marketingowego.",
    "cta": "Brak bezpośredniego wezwania – materiał urywa się na zapowiedzi pokazu.",
    "funnel": "MoFu – praktyczny tutorial dla osób już korzystających z ChatGPT w marketingu",
    "funnelFull": "MoFu – praktyczny tutorial dla osób już korzystających z ChatGPT w marketingu.",
    "insight": "Funkcja Projects pozwala stworzyć trwały, kontekstowy „workspace” zamiast pojedynczych czatów – wgrane pliki firmowe redukują halucynacje i generyczność odpowiedzi.",
    "adapt": "Załóż w ChatGPT nowy Projekt dla swojej marki, dodaj opis tonu głosu i misji, wgraj opis produktu i personę klienta. Twórz osobne czaty dla każdego typu treści zamiast mieszać tematy w jednym wątku.\n\n---",
    "tags": [
      "ChatGPT",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-36",
    "source": "narzedzia_ai",
    "title": "Workflow do generowania idealnie spójnych postaci AI",
    "link": "https://www.instagram.com/p/DMIe43cI2KX/",
    "hook": "„This is how I create perfect consistent AI characters that fool everyone.”",
    "content": "4-etapowy workflow: dedykowany GPT zamienia opis postaci na rozbudowany prompt fotograficzny; prompt trafia do Freepik (Seedream 3.0), generując 4 warianty portretu; wybrany portret trafia do Magnific AI (upscaling 4x), usuwając „plastikowość” skóry; obraz ładowany jest do Workflow w Freepik (Flux Kontext), generując kolejne ujęcia pod różnymi kątami i z różną mimiką. Efekt: baza ok. 20 spójnych zdjęć do trenowania modelu.",
    "cta": "Brak agresywnego wezwania – materiał buduje zaangażowanie przez wskazanie konkretnych narzędzi.",
    "funnel": "MoFu – szczegółowy tutorial techniczny",
    "funnelFull": "MoFu – szczegółowy tutorial techniczny.",
    "insight": "Spójność postaci AI wymaga dedykowanego workflow łączącego kilka narzędzi, a nie pojedynczego promptu – kluczem jest precyzyjne słownictwo opisujące kąt kamery i ekspresję emocjonalną.",
    "adapt": "Wygeneruj bazowy prompt postaci w darmowym GPT, przetwórz w Seedream 3.0, popraw w Magnific AI (4x upscaling), a następnie w Workflow Freepik wygeneruj serię ujęć pod różnymi kątami i z różnymi emocjami.\n\n---",
    "tags": [
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Narzędzia AI",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-37",
    "source": "narzedzia_ai",
    "title": "Jeden prompt generuje plan treści na 365 dni",
    "link": "https://www.instagram.com/p/DDSem8xzOyP/",
    "hook": "„Steal this chatgpt prompt if you want 365 days worth of proven content ideas in your niche.”",
    "content": "Gotowy do skopiowania prompt zamienia ChatGPT w stratega contentu wiralowego – nadaje modelowi rolę specjalisty od wiralowego wzrostu, generuje pomysły na 365 dni dla wskazanej niszy w formacie tabeli (typ treści, temat, hook/tytuł, „dlaczego to działa”), ograniczając wyniki do pomysłów o udowodnionej skuteczności.",
    "cta": "„Comment IDEAS, I'll send this prompt along with some other useful prompts to your DM for free.”",
    "funnel": "ToFu – prosty, uniwersalny lead magnet",
    "funnelFull": "ToFu – prosty, uniwersalny lead magnet.",
    "insight": "Precyzyjne zdefiniowanie roli AI, wymuszony format tabelaryczny i kryteria jakościowe pozwalają zamienić ogólne zapytanie w gotowy plan treści.",
    "adapt": "Skopiuj prompt, podmień niszę na własną branżę i uruchom w ChatGPT/Claude. Wynikową tabelę przenieś do Notion lub Arkuszy Google i zastosuj tę samą automatyzację komentarzy do budowania listy kontaktów.\n\n---",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-38",
    "source": "narzedzia_ai",
    "title": "Automatyzacja w Make.com researchuje i przepisuje viralowy content",
    "link": "https://www.instagram.com/p/DEpv3frPYhZ/",
    "hook": "„To może być najlepsza automatyzacja, jaką zbudowałem. Zaprzęgnąłem sztuczną inteligencję, żeby tworzyła content automatycznie.”",
    "content": "Rozbudowany scenariusz w Make.com na podstawie jednego hashtagu automatycznie przeszukuje sieć, pobiera najlepiej działające rolki, analizuje je przez moduły OpenAI (transkrypcja, ekstrakcja struktury emocjonalnej, copywriting) i zapisuje wyniki do Google Sheets/Airtable, budując m.in. bibliotekę hooków z pierwszych 3 sekund najskuteczniejszych filmów.",
    "cta": "Brak formalnego zakończenia – materiał buduje pożądanie posiadania narzędzia przez pokaz skali korzyści.",
    "funnel": "BoFu – zaawansowane narzędzie dla odbiorców gotowych wdrożyć płatną automatyzację",
    "funnelFull": "BoFu – zaawansowane narzędzie dla odbiorców gotowych wdrożyć płatną automatyzację.",
    "insight": "Automatyzację reverse-engineeringu treści wiralowych można zbudować, łącząc scraping danych, analizę AI i bazę danych jako trwałe repozytorium.",
    "adapt": "Załóż konto Make.com i OpenAI, przygotuj arkusz z kolumnami (hashtag, źródło, transkrypcja, hook, przepisany tekst, status). Podłącz moduł zbierający dane, moduł OpenAI analizująco-przepisujący i moduł zapisu do arkusza.\n\n---",
    "tags": [
      "Automatyzacja"
    ]
  },
  {
    "id": "narzedzia_ai-39",
    "source": "narzedzia_ai",
    "title": "100 reklam z jednego promptu (Visual Bible + Creative Director)",
    "link": "https://www.instagram.com/p/DTcM_wUj78T/",
    "hook": "„So guys, this AI workflow could be about to replace your creative agency. I just made 100 ads with one prompt.”",
    "content": "Autorski workflow node-based, w którym Gemini analizuje zdjęcia referencyjne produktu i tworzy „Visual Bible” – przewodnik estetyczny (oświetlenie, stylizacja, tekstury, integracja produktu). Węzeł „Creative Director” (Gemini 3 Pro) na podstawie biblii i prostego zdania użytkownika generuje 10 rozbudowanych promptów fotograficznych, wysyłanych równolegle do generatorów obrazu (batching).",
    "cta": "Zachęta do zostawienia komentarza w celu otrzymania darmowego przewodnika krok po kroku.",
    "funnel": "MoFu – zaawansowana metoda z lead magnetem w komentarzach",
    "funnelFull": "MoFu – zaawansowana metoda z lead magnetem w komentarzach.",
    "insight": "Rozdzielenie ról AI na „Analityka Wizualnego” i „Dyrektora Kreatywnego” pozwala uzyskać spójność stylistyczną przy masowej produkcji obrazów.",
    "adapt": "Zbierz zdjęcia oddające klimat marki i poproś multimodalny LLM o wyciągnięcie „Visual Bible”. Zbuduj drugi prompt systemowy zamieniający proste zdania w rozbudowane prompty foto, a do równoległego generowania obrazów użyj Make.com lub podobnego narzędzia.\n\n---",
    "tags": [
      "Automatyzacja",
      "Foto/Wideo",
      "Marketing",
      "Narzędzia AI",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-40",
    "source": "narzedzia_ai",
    "title": "Ranking najlepszych narzędzi AI na każdą okazję",
    "link": "https://www.instagram.com/p/DULWMbRjHvG/",
    "hook": "Format Q&A – pytanie „Tworzenie pomysłów?” i natychmiastowa odpowiedź „Perplexity”.",
    "content": "Film w rytmie pytanie-odpowiedź prezentuje najlepsze narzędzia AI do zastosowań: Perplexity Max (research), Gemini (asystent dnia codziennego), Lovable i Gemini (budowa stron), VEO-3 i Nano-Banana (wideo/grafika), n8n z agentami Claude (automatyzacja obsługi klienta), NotebookLM (notatki, Audio Overview) i Suno (muzyka).",
    "cta": "Brak bezpośredniego CTA – film urywa się, sprzyjając zapętleniu.",
    "funnel": "ToFu – lekki, przeglądowy content budujący świadomość marki",
    "funnelFull": "ToFu – lekki, przeglądowy content budujący świadomość marki.",
    "insight": "Wybór narzędzia AI zależy od kontekstu: multimodelowość, integracja ekosystemowa czy prywatność danych.",
    "adapt": "Stwórz własną listę 6-8 narzędzi podzieloną na kategorie i nagraj szybki montaż Q&A, gdzie napis zadaje pytanie, a Ty odpowiadasz nazwą narzędzia, zsynchronizowane z bitem muzycznym.\n\n---",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Foto/Wideo",
      "Sprzedaż/Leady",
      "Narzędzia AI"
    ]
  },
  {
    "id": "narzedzia_ai-41",
    "source": "narzedzia_ai",
    "title": "Fotorealistyczne reklamy Porsche generowane w Kling/Higgsfield",
    "link": "https://www.instagram.com/p/DTqXefUDQv8/",
    "hook": "Kinowy najazd kamery na Porsche 911 jadące przez zaśnieżony las, zsynchronizowany z dynamiczną muzyką – bez słów w pierwszych sekundach.",
    "content": "Showcase modeli Kling w Higgsfield prezentujący generowanie fotorealistycznych ujęć motoryzacyjnych na podstawie precyzyjnych promptów definiujących ruch kamery (panning, orbital move, push-in). Pokazano też edycję wideo-do-wideo (zmiana koloru karoserii przy zachowaniu identycznego ruchu kamery dzięki negatywnym instrukcjom) oraz dodawanie dynamicznych elementów tła.",
    "cta": "„Comment 'KLING' and I'll send you the entire prompts & walkthrough.”",
    "funnel": "MoFu – konkretne prompty i demonstracja narzędzia z lejkiem opartym na komentarzu",
    "funnelFull": "MoFu – konkretne prompty i demonstracja narzędzia z lejkiem opartym na komentarzu.",
    "insight": "Modele wideo AI rozumieją zaawansowany język operatorski, a edycja wideo-do-wideo z negatywnymi instrukcjami pozwala zmieniać pojedyncze elementy bez naruszania ruchu kamery.",
    "adapt": "Skopiuj strukturę promptu (pozycja kamery, trajektoria ruchu, oświetlenie) i podmień produkt na własny. Przetestuj edycję wideo-do-wideo z zakazującymi instrukcjami, by zmienić tylko jeden parametr.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-42",
    "source": "narzedzia_ai",
    "title": "Sześć promptów, które naprawdę humanizują tekst AI",
    "link": "https://www.instagram.com/p/DXSB9NKBT8m/",
    "hook": "„R.I.P. 'WRITE LIKE A HUMAN.' R.I.P. 'HUMANISE THIS.' These prompts don't work. Bad prompt = bad result.”",
    "content": "Autorka obala generyczne komendy typu „humanise this” i udostępnia 6 zaawansowanych promptów „AI Content Humaniser”, z których każdy nadaje modelowi konkretną, niszową rolę (starszy redaktor, autor książek dla dzieci, redaktor od „fluffu”, dziennikarz). Każdy prompt zawiera mikro-reguły: różnicowanie długości zdań, naturalne skróty, eliminację pustosłowia, przy zachowaniu 100% oryginalnego sensu.",
    "cta": "„All prompts in Discord are ready to copy and use — link in bio!”",
    "funnel": "MoFu – konkretna wiedza budująca zaufanie, z przekierowaniem do społeczności",
    "funnelFull": "MoFu – konkretna wiedza budująca zaufanie, z przekierowaniem do społeczności.",
    "insight": "Skuteczna humanizacja tekstu AI wymaga nadania modelowi konkretnej, wyspecjalizowanej persony i sztywnych reguł stylistycznych, a nie ogólnikowego polecenia.",
    "adapt": "Weź tekst wygenerowany przez AI i przetestuj kolejno kilka person z promptów w osobnych czatach. Dodaj do swoich promptów sztywne reguły: limit długości zdań, naturalne skróty, zakaz powtarzalnych zwrotów przejściowych.\n\n---",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-43",
    "source": "narzedzia_ai",
    "title": "Jak połączyć Claude z Instagramem mimo braku konektora",
    "link": "https://www.instagram.com/p/DXGP8APDRHR/",
    "hook": "„Let's connect Claude to Instagram... Oh wait, there isn't one! What are we going to do?”",
    "content": "Po odkryciu, że Claude nie ma natywnego konektora do Instagrama, autor prosi Claude o wygenerowanie PRD (Product Requirement Document) opisującego narzędzie do śledzenia viralowych postów konkurencji. Gotowy PRD przekazuje do Claude Code, które po komendzie „execute” samodzielnie proponuje i konfiguruje integrację z platformą Apify, umożliwiającą scraping Instagrama bez oficjalnego API.",
    "cta": "Brak bezpośredniego wezwania – CTA ma charakter merytoryczny, zachęcający do samodzielnego przetestowania.",
    "funnel": "MoFu/BoFu – szczegółowy tutorial techniczny",
    "funnelFull": "MoFu/BoFu – szczegółowy tutorial techniczny.",
    "insight": "PRD może pełnić funkcję meta-promptu dla narzędzi programistycznych AI; brak natywnej integracji można obejść, zlecając Claude Code wygenerowanie własnego rozwiązania.",
    "adapt": "Gdy brakuje konektora, poproś Claude o szczegółowy PRD (dane wejściowe, logika, struktura wyjścia). Zapisz go jako plik markdown, uruchom Claude Code i wydaj polecenie wykonania integracji.\n\n---",
    "tags": [
      "Claude",
      "Narzędzia AI",
      "Humor/Meme",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-44",
    "source": "narzedzia_ai",
    "title": "Kompletny Brand Kit wygenerowany przez GPT Image 2",
    "link": "https://www.instagram.com/p/DXeanqdiSoe/",
    "hook": "„The new GPT Image 2 is INSANE!!!! 🤯”",
    "content": "Jeden złożony prompt wymusza na GPT Image 2 wygenerowanie całej siatki brand kitu w jednym obrazie: key visual z postacią AI Creator, figurkę „Art Toy”, warianty logo, paletę barw, typografię i elementy języka wizualnego marki. Prompt łączy sprzeczne stylistyki – „toy-inspired product” z „premium creative tech brand”.",
    "cta": "„Comment BRAND and I'll send you the full copy/paste prompt + template + helpful tips for you to customise it for your brand (free)!”",
    "funnel": "MoFu – konkretna technika z lead magnetem",
    "funnelFull": "MoFu – konkretna technika z lead magnetem.",
    "insight": "Dobrze skonstruowany prompt (jasny format wyjściowy, kontrastowe połączenie stylów, precyzyjne słowa-klucze) potrafi wymusić na modelu wygenerowanie całej, wielosekcyjnej prezentacji zamiast pojedynczego obrazka.",
    "adapt": "Skopiuj strukturę promptu i podmień nazwę oraz charakterystykę marki. Jeśli model zwróci pojedynczy obraz, dopisz instrukcję wymuszającą układ siatki prezentacyjnej z logo, paletą kolorów i mockupem.\n\n---",
    "tags": [
      "ChatGPT",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-45",
    "source": "narzedzia_ai",
    "title": "Instalacja gotowych Claude Skills dla marketingu z GitHuba",
    "link": "https://www.instagram.com/p/DXevx-NDW_m/",
    "hook": "„Claude właśnie wykończył agencje marketingowe. Teraz możesz zbudować w Claude zespół marketingowy wart miliony złotych. Pokażę ci, jak to ustawić w kolejne 60 sekund.”",
    "content": "Repozytorium GitHub użytkownika coreyhaines31 z 29 darmowymi zestawami umiejętności marketingowych Claude (ad-creative, cold-email, marketing-ideas) w formacie .md. Autor pobiera plik SKILL.md, wgrywa go w Claude (Customize → Skills → Upload) i aktywuje komendą slash „/marketing-ideas”, generując rozbudowany playbook contentowy.",
    "cta": "„Jeśli chcesz pełny poradnik krok po kroku, to po prostu mnie zaobserwuj i napisz w komentarzu MARKETING.”",
    "funnel": "MoFu – techniczny tutorial budujący listę zaangażowanych obserwujących",
    "funnelFull": "MoFu – techniczny tutorial budujący listę zaangażowanych obserwujących.",
    "insight": "Claude Skills to pliki .md definiujące role i procedury dla modelu, aktywowane komendami slash; społeczność open-source udostępnia gotowe zestawy do pobrania za darmo.",
    "adapt": "Wyszukaj repozytorium coreyhaines31, pobierz plik SKILL.md i wgraj w Claude (Customize → Skills → Upload). Przetestuj komendą „/nazwa-umiejętności” przy prośbie o konkretną strategię.\n\n---",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady"
    ]
  },
  {
    "id": "narzedzia_ai-46",
    "source": "narzedzia_ai",
    "title": "Piętnaście gotowych promptów do edycji zdjęć w 50 sekund",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "hook": "„15 Prompts In 50 Seconds. Let's go!”",
    "content": "15 specjalistycznych promptów do generatorów obrazu: miniaturki z podmienioną twarzą, wstawienie siebie do gry/filmu, zamiana danych w infografikę, złota rzeźba, poprawa oświetlenia, produkt w kinowym tle reklamowym, kopiowanie gradacji kolorów, zdjęcie z postacią kreskówkową, tapeta-kolaż, odtworzenie ulubionego zdjęcia, twarz na banknocie, zdjęcie grupowe, zdjęcie z celebrytą, plakat filmowy oraz portret w stylu artysty. Nacisk na zachowanie tożsamości twarzy i fizyczną poprawność światła.",
    "cta": "„Comment 'AI' if you want the link to all of these in one document.”",
    "funnel": "MoFu – gęsta, praktyczna wartość z lead magnetem opartym na komentarzu",
    "funnelFull": "MoFu – gęsta, praktyczna wartość z lead magnetem opartym na komentarzu.",
    "insight": "Skuteczne prompty edycyjne zawierają precyzyjne zastrzeżenia chroniące tożsamość i proporcje oraz słowa-klucze wymuszające fizyczną realistyczność.",
    "adapt": "Zbuduj bibliotekę własnych promptów edycyjnych i testuj je na własnym zdjęciu referencyjnym. Nagraj analogiczny format: szybki hook, seria plansz „numer + zastosowanie + prompt”, CTA na komentarz.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-47",
    "source": "narzedzia_ai",
    "title": "Pięć promptów Claude do zbudowania startupu od pomysłu do startu",
    "link": "https://www.instagram.com/p/DWZL4rThArR/",
    "hook": "„BREAKING: Claude can now build your entire startup from idea to launch like a seasoned entrepreneur for free.”",
    "content": "5 ustrukturyzowanych promptów Claude prowadzących od pomysłu do uruchomienia biznesu: walidacja pomysłu, budowa profilu idealnego klienta, projektowanie MVP w danym budżecie, jednostronicowy lean business plan z pierwszymi 90 dniami oraz strategia cenowa porównująca trzy poziomy (low/mid/premium).",
    "cta": "„More about AI and how to delegate 80% of your routine to neural networks — in my channel. Link in my bio.”",
    "funnel": "MoFu – gotowa wiedza kierująca do dalszych zasobów w bio",
    "funnelFull": "MoFu – gotowa wiedza kierująca do dalszych zasobów w bio.",
    "insight": "Wzorzec promptowania AI jako doradcy biznesowego: nadanie roli eksperta, zlecenie analizy konkretnego aspektu i wymuszenie zwięzłego formatu wyjściowego.",
    "adapt": "Zapisz swój pomysł biznesowy w jednym akapicie i przejdź kolejno przez 5 promptów w Claude, uzupełniając nawiasy własnymi danymi. Zapisuj kluczowe frazy z odpowiedzi do wykorzystania w reklamach.\n\n---",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-48",
    "source": "narzedzia_ai",
    "title": "Dlaczego trzeba budować produkty „for AI”, nie tylko „z AI”",
    "link": "https://www.instagram.com/p/DXtx90rgiX4/",
    "hook": "„The biggest opportunity in tech right now isn't building AI... it's building FOR AI.”",
    "content": "Komentarz do listy życzeń Y Combinatora – większość twórców skupia się na oczywistych sektorach, podczas gdy prawdziwa szansa leży w budowaniu infrastruktury dla agentów AI jako nowych „użytkowników” internetu. Obecne strony (przyciski, formularze, CAPTCHA) są zaprojektowane pod człowieka, przez co asystenci AI nie potrafią samodzielnie dokonać zakupu online. Realną szansą jest tworzenie API i struktur danych czytelnych dla maszyn.",
    "cta": "„Build for the new user. And the new user... is AI” – ideowe wezwanie bez klasycznego CTA.",
    "funnel": "ToFu – treść edukacyjno-wizjonerska bez sprzedaży",
    "funnelFull": "ToFu – treść edukacyjno-wizjonerska bez sprzedaży.",
    "insight": "Kolejna fala wzrostu internetu to agenci AI jako użytkownicy, a firmy budujące infrastrukturę czytelną dla maszyn zajmą pustą jeszcze niszę rynkową.",
    "adapt": "Przeanalizuj własną stronę pod kątem pytania „czy agent AI mógłby kupić mój produkt bez użycia myszki?” i rozważ zbudowanie prostego API dla botów.\n\n---",
    "tags": [
      "Agenci AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-49",
    "source": "narzedzia_ai",
    "title": "Mapa myśli 8 kategorii narzędzi AI dla marketera",
    "link": "https://www.instagram.com/p/DYy-MDvtG_W/",
    "hook": "Grafika (mind-map) z pytaniem w opisie „Chcesz otrzymać pełne zestawienie z nazwami aplikacji?”.",
    "content": "Statyczna infografika porządkuje narzędzia AI przydatne marketerowi w 8-9 kategorii: asystenci AI (ChatGPT, Claude), analiza i pisanie (Gemini, Perplexity), produktywność (Notion), programowanie/no-code, tworzenie treści, wideo i awatary, grafika, automatyzacja workflow (Make/Zapier) oraz audio/muzyka (Suno).",
    "cta": "„Wpisz »AI« w komentarzu, a wyślemy pełną listę w wiadomości prywatnej” oraz zachęta do obserwowania profilu.",
    "funnel": "ToFu – ogólne zestawienie budujące świadomość kategorii",
    "funnelFull": "ToFu – ogólne zestawienie budujące świadomość kategorii.",
    "insight": "Ogólna mapa ekosystemu narzędzi AI podzielona na funkcjonalne obszary ułatwia zorientowanie się, czego brakuje w codziennej pracy.",
    "adapt": "Zrób audyt własnego stosu narzędzi według tych 8 kategorii i wskaż najsłabiej wykorzystywany obszar. Zbuduj podobną mapę myśli jako grafikę promującą własną listę narzędzi.\n\n---",
    "tags": [
      "Claude",
      "ChatGPT",
      "Automatyzacja",
      "Foto/Wideo",
      "Narzędzia AI",
      "Produktywność"
    ]
  },
  {
    "id": "narzedzia_ai-50",
    "source": "narzedzia_ai",
    "title": "System contentowy w Claude, który zarobił $78k w tydzień",
    "link": "https://www.instagram.com/p/DYlJw_Rk9rt/?img_index=4",
    "hook": "„I built a content system in Claude. It banked $78k in one week. Here's the architecture.”",
    "content": "Architektura zamiany jednego materiału źródłowego (anchor piece, tworzonego przez człowieka) w wielokanałową kampanię za pomocą trzech stałych „skilli” w Claude uruchamianych równolegle: Brand Voice Skill, Content Repurposer (LinkedIn/Instagram/wideo) oraz Email Sequence Writer. Prompt daje wynik jednorazowy, a skill utrzymuje spójność w setkach outputów.",
    "cta": "„Comment 'WOW26' I'll DM you the link.”",
    "funnel": "MoFu – konkretna metodologia dla osób zainteresowanych automatyzacją contentu",
    "funnelFull": "MoFu – konkretna metodologia dla osób zainteresowanych automatyzacją contentu.",
    "insight": "Skille w AI dają spójność, jakiej nie da jednorazowy prompt, a ludzki anchor piece jest fundamentem, przez który powinny przechodzić treści generowane maszynowo.",
    "adapt": "Napisz własny anchor piece bez AI, skonfiguruj w Claude projekt „Brand Voice” trenowany na najlepszych tekstach, a następnie zbuduj skille do repurposingu i sekwencji mailowej, uruchamiane równolegle na tym samym materiale.\n\n---",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Marketing",
      "Branding",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-51",
    "source": "narzedzia_ai",
    "title": "Porównanie narzędzi AI: płatne vs darmowe",
    "link": "https://www.instagram.com/p/DYaBzsrDFav/?img_index=1",
    "hook": "Grafika z siłującymi się na rękę postaciami i tytułem „AI TOOLS: PAID vs FREE”.",
    "content": "Zestawienie narzędzi darmowych i płatnych w czterech kategoriach: Image Gen (Google Flow, Qwen Image vs Midjourney, GPT-1.5), Video Gen (Grok, Meta AI, Comfy UI vs Veo 3.1, Kling 3.0), Research (DeepSeek, Notebook LLM vs ChatGPT+, Perplexity) oraz Voice Cloning (Hedra, Fish Audio vs HeyGen, 11 Labs, Synthesia).",
    "cta": "„Comment 'AI' FOR THE LINKS TO THESE TOOLS.”",
    "funnel": "ToFu/MoFu – edukacyjne zestawienie ułatwiające wybór narzędzia",
    "funnelFull": "ToFu/MoFu – edukacyjne zestawienie ułatwiające wybór narzędzia.",
    "insight": "Rynek AI demokratyzuje się – darmowe/open-source narzędzia coraz częściej dorównują płatnym odpowiednikom.",
    "adapt": "Wybierz jedną kategorię i wykonaj to samo zadanie w wersji darmowej i płatnej, porównując efekty. Stwórz własną tabelę narzędzi w Notion z etykietami „do testów/do pracy/do nauki”.\n\n---",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Narzędzia AI"
    ]
  },
  {
    "id": "narzedzia_ai-52",
    "source": "narzedzia_ai",
    "title": "MiroFish – symulacja społeczna rodem z Black Mirror",
    "link": "https://www.instagram.com/p/DW1UByySWwJ/",
    "hook": "„Black Mirror predicted this simulation in 2017... a 20-year-old Chinese kid just built it for real.”",
    "content": "MiroFish – open-source'owy silnik symulacji multi-agentowej. Tysiące wirtualnych agentów z unikalnymi osobowościami wchodzi w interakcje na imitacji social mediów, pozwalając przewidzieć reakcje na zmiany cen, kampanie PR czy premiery produktów. Proces: wgranie danych (seed) → budowa grafu wiedzy (GraphRAG) → generowanie populacji agentów → symulacja interakcji → raport z wnioskami.",
    "cta": "„Comment 'SIMULATE' and I'll send you the link to MiroFish.”",
    "funnel": "ToFu – materiał hype'owo-edukacyjny wprowadzający niszową technologię",
    "funnelFull": "ToFu – materiał hype'owo-edukacyjny wprowadzający niszową technologię.",
    "insight": "Symulacje agentowe AI pozwalają testować decyzje biznesowe „na sucho”, przewidując reakcje społeczne zamiast polegać wyłącznie na danych historycznych.",
    "adapt": "Sformułuj krótki opis własnej decyzji biznesowej jako „seed material” i sprawdź proste narzędzie typu GraphRAG. Łącz popkulturę (znany serial) z twardym newsem technologicznym jako hook.\n\n---",
    "tags": [
      "Agenci AI",
      "Marketing",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-53",
    "source": "narzedzia_ai",
    "title": "Jak zamienić książkę w umiejętność (Skill) Claude'a",
    "link": "https://www.instagram.com/p/DYQFQGIlIOp/",
    "hook": "„POV: You just found out how to turn books into a Claude skills, and now you're unstoppable.”",
    "content": "Przekształcenie metodologii z książki biznesowej w trwały „Skill” w Claude: wybór książki z krokową metodologią, wyodrębnienie systemu (problemy, kroki, zasady, błędy, pytania), napisanie promptu aktywującego skill, testowanie różnych sformułowań pytania oraz instalacja jako Skill (Settings → Capabilities → Skills).",
    "cta": "„Comment CLAUDE and I'll send you the Ultimate Claude Toolkit.”",
    "funnel": "MoFu – konkretna instrukcja wdrożeniowa",
    "funnelFull": "MoFu – konkretna instrukcja wdrożeniowa.",
    "insight": "Różnica między promptem a skillem: prompt daje wynik jednorazowy, skill utrzymuje spójną metodologię w wielu zastosowaniach.",
    "adapt": "Wybierz książkę, która zmieniła Twój sposób pracy, rozpisz jej metodę w pliku SKILL.md i zainstaluj jako nową umiejętność w Claude, testując różne warianty zapytań.\n\n---",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-54",
    "source": "narzedzia_ai",
    "title": "Prompt na hiperrealistyczną teksturę skóry",
    "link": "https://www.instagram.com/p/DUvMfxwiOhp/?img_index=1",
    "hook": "Zrzut ekranu prompta do upscalingu zdjęć AI, obiecujący usunięcie „plastikowego” efektu.",
    "content": "Prompt eliminujący sztuczny wygląd generowanych twarzy poprzez warstwy: teksturę skóry (mikro-relief, pory), detale anatomiczne (zmarszczki, meszek), parametry optyczne (aparat pełnoklatkowy, obiektyw 85-105mm, płytka głębia ostrości) oraz negatywne wskazówki („no beauty filters”, „no AI plastic skin”).",
    "cta": "Brak bezpośredniego wezwania – materiał czysto instruktażowy.",
    "funnel": "MoFu/BoFu – gotowy prompt dla osób już generujących grafiki AI",
    "funnelFull": "MoFu/BoFu – gotowy prompt dla osób już generujących grafiki AI.",
    "insight": "Realizm w portretach AI osiąga się przez wymuszanie drobnych niedoskonałości oraz parametrów prawdziwego sprzętu fotograficznego, nie przez dodawanie „ładności”.",
    "adapt": "Wygeneruj zdjęcie i dodaj ten prompt jako warstwę upscalingu/img2img. Jeśli efekt nadal zbyt gładki, dopisz „8k resolution, highly detailed skin texture”.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-55",
    "source": "narzedzia_ai",
    "title": "Pięć promptów do Claude na hackowanie algorytmu Instagrama",
    "link": "https://www.instagram.com/p/DUzAGGQEjuv/?img_index=1",
    "hook": "„I gained +3,000 new followers in 2 days!! Here are 5 prompts to hack the algorithm.”",
    "content": "5 promptów budujących strategię wzrostu: analiza konkurencji (transkrypcje viralowych Reelsów), generowanie psychologicznych hooków, delegowanie 7-dniowej strategii treści z podziałem na role, emocjonalny copywriting na prostym poziomie oraz projektowanie treści maksymalizujących Saves i Shares.",
    "cta": "„Comment 'IPS' if you want to learn exactly how I use AI to grow.”",
    "funnel": "MoFu – konkretna, gotowa do wdrożenia strategia",
    "funnelFull": "MoFu – konkretna, gotowa do wdrożenia strategia.",
    "insight": "Algorytm Instagrama premiuje przede wszystkim zapisy i udostępnienia, więc treści warto projektować jako „zasoby do zachowania”.",
    "adapt": "Wklej do Claude transkrypcje najlepszych Reelsów swojej niszy z pytaniem, dlaczego zadziałały, a potem użyj gotowych promptów, podając wcześniej opis własnego brand voice.\n\n---",
    "tags": [
      "Claude",
      "Branding",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-56",
    "source": "narzedzia_ai",
    "title": "Zestaw promptów na spójną personę AI (identity reference)",
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "hook": "Zestawienie promptów obiecujące utrzymanie tej samej twarzy AI-postaci w wielu scenach.",
    "content": "9 gotowych promptów wykorzystujących frazę „Use the attached face image as the exact identity reference” dla różnych scen (selfie w lustrze, backstage, nocna ulica, spacer). Klucz do realizmu to frazy typu „natural iPhone capture”, „motion blur/handheld shake” oraz „direct flash”.",
    "cta": "Pytanie otwierające dalszą konwersację, nie masowe CTA.",
    "funnel": "BoFu – gotowa techniczna ściągawka do bezpośredniego zastosowania",
    "funnelFull": "BoFu – gotowa techniczna ściągawka do bezpośredniego zastosowania.",
    "insight": "Spójność persony AI w wielu scenach osiąga się przez odwołanie do zdjęcia referencyjnego twarzy oraz dodawanie realistycznych „usterek” telefonicznego zdjęcia.",
    "adapt": "Wybierz zdjęcie referencyjne twarzy i przetestuj serię promptów w narzędziu wspierającym identity reference. Ujednolić styl ubioru i oświetlenia dla spójnego wizerunku.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Narzędzia AI",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-57",
    "source": "narzedzia_ai",
    "title": "„The Handoff” – Gemini jako badacz, Claude jako pisarz",
    "link": "https://www.instagram.com/p/DUql7RhCIIH/?img_index=1",
    "hook": "„Most people pick one AI and use it for everything... One AI handling every job means each job gets average results.”",
    "content": "Model „Handoff” – podział ról między Gemini (dzięki dostępowi do internetu: research rynkowy, analiza konkurencji, szkielet strategii) a Claude (dzięki ludzkiemu stylowi: pisanie treści, storytelling, szlifowanie tonu).",
    "cta": "„Comment '⚡' for more.”",
    "funnel": "MoFu – konkretny, powtarzalny workflow",
    "funnelFull": "MoFu – konkretny, powtarzalny workflow.",
    "insight": "Profesjonalizm w pracy z AI polega nie na wyborze jednego „najlepszego” modelu, lecz na orkiestracji kilku wyspecjalizowanych modeli.",
    "adapt": "Podziel zadanie na „Research” (Gemini) i „Writing” (Claude z opisem stylu marki), a na koniec poproś Claude o weryfikację, czy tekst „nie brzmi jak robot”.\n\n---",
    "tags": [
      "Claude"
    ]
  },
  {
    "id": "narzedzia_ai-58",
    "source": "narzedzia_ai",
    "title": "36 gotowych promptów do Claude w 4 filarach biznesu",
    "link": "https://www.instagram.com/p/DW6gvMQCIRr/?img_index=2",
    "hook": "Bezpośrednie zestawienie wartości: 36 promptów do Claude pogrupowanych zgodnie z czterema filarami operacyjnymi biznesu.",
    "content": "36 gotowych promptów podzielonych na 4 filary: Marketing & Content (brand voice guide, kalendarz treści, sekwencje mailowe, copy reklamowe), Sales & Lead Generation (follow-upy, sales page, discovery call, cold outreach), Client & Customer Experience (onboarding, FAQ, prośby o recenzje, retencja) oraz Operations & Efficiency (SOP, raporty tygodniowe, briefy projektowe, analiza konkurencji).",
    "cta": "Brak bezpośredniego wezwania – gotowy zasób do zapisania i wykorzystania.",
    "funnel": "BoFu – kompletny, gotowy do wdrożenia zestaw narzędzi operacyjnych",
    "funnelFull": "BoFu – kompletny, gotowy do wdrożenia zestaw narzędzi operacyjnych.",
    "insight": "Dobrze skonstruowany prompt biznesowy definiuje rolę eksperta, jasną strukturę odpowiedzi i limity, co pozwala uzyskać powtarzalne, gotowe materiały.",
    "adapt": "Wybierz filar najistotniejszy dla Twojej działalności i przetestuj wszystkie prompty z tej kategorii, dostosowując nawiasy do swojej branży. Zbuduj z nich uporządkowaną bibliotekę w Notion.\n\n---",
    "tags": [
      "Claude",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Content Plan",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-59",
    "source": "narzedzia_ai",
    "title": "Claude jako autopilot do treści na social media",
    "link": "https://www.instagram.com/p/DXMt0b1CIxT/?img_index=1",
    "hook": "„What if Claude could create your content on autopilot?”",
    "content": "Workflow, w którym Claude generuje pierwszy szkic treści na bazie kontekstu marki zapisanego w Notion (tone guide, content pillars, przykładowe posty). Pokazano przejście od jednego pomysłu do pełnego tygodnia publikacji, planowania miesięcznego i repurposingu – jeden materiał zamieniany jest na 5 formatów (e-mail, LinkedIn, caption, karuzela, story). Kluczowa struktura briefu: „Who I am / My Tone / I Always / I Never”.",
    "cta": "Zachęta do komentowania konkretnych haseł (np. „ONBOARD”), by otrzymać pełne frameworki.",
    "funnel": "MoFu – konkretny workflow budujący autorytet i zbierający leady",
    "funnelFull": "MoFu – konkretny workflow budujący autorytet i zbierający leady.",
    "insight": "Kluczem do spójnych treści od AI jest systemowe zasilenie modelu kontekstem marki, co pozwala traktować AI jako generatora szkicu, a nie finalnego twórcy.",
    "adapt": "Stwórz w Notion dokument „Brand Bible” z opisem grupy docelowej, przykładowymi postami i listą „zawsze/nigdy”. Zbuduj stały prompt-system korzystający z tej bazy przy każdym poleceniu, generujący automatycznie 5 wariantów repurposingu.\n\n---",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Branding",
      "Produktywność",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-60",
    "source": "narzedzia_ai",
    "title": "25 promptów marketingowych z web-research i analizą danych",
    "link": "https://www.instagram.com/p/DXOit7MDdVK/?img_index=1",
    "hook": "Zapowiedź kompletnego zestawu 25 promptów marketingowych, gotowych do wklejenia z podstawieniem własnych danych.",
    "content": "Prompty pogrupowane w pięć kategorii: planowanie kampanii i strategia, analiza konkurencji i badanie rynku, tworzenie treści (maile, ad copy, posty social media, scenariusze wideo), analiza danych i optymalizacja (ROI, churn, prognozy leadów) oraz komunikacja wizualna i branding (brandbook, moodboardy, audyt spójności marki).",
    "cta": "Brak bezpośredniego wezwania – zestaw do zapisania i wykorzystania.",
    "funnel": "ToFu/MoFu – wartościowa treść budująca pozycję eksperta",
    "funnelFull": "ToFu/MoFu – wartościowa treść budująca pozycję eksperta.",
    "insight": "Nowoczesne modele AI mogą analizować dane z arkuszy, badać rynek i konkurencję oraz budować wykresy porównawcze, jeśli prompt precyzyjnie określi format wyjścia.",
    "adapt": "Zbuduj bibliotekę promptów z placeholderami, podzieloną tematycznie (strategia, konkurencja, treści, dane, branding), i opublikuj jako karuzelę łatwą do zapisania i udostępnienia.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-61",
    "source": "narzedzia_ai",
    "title": "Ściągawka parametrów technicznych LLM (temperature, penalty, stop sequences)",
    "link": "https://www.instagram.com/p/DNQkB5hsMcE/?img_index=1",
    "hook": "Obietnica opanowania „chaosu w promptach” dzięki znajomości parametrów modelu.",
    "content": "Tabela z parametrami technicznymi LLM: Temperature (0.85 dla treści kreatywnych, 0.2 dla raportów/analiz), Frequency Penalty (zapobiega powtarzaniu fraz), Presence Penalty (wymusza nowe perspektywy) oraz Stop Sequences (fraza kończąca automatyzacje) – każdy z opisem zastosowania i efektu.",
    "cta": "Brak bezpośredniego wezwania – treść czysto edukacyjna.",
    "funnel": "ToFu – wiedza techniczna budująca autorytet",
    "funnelFull": "ToFu – wiedza techniczna budująca autorytet.",
    "insight": "Jakość odpowiedzi AI często zależy od ustawienia parametrów technicznych modelu, nie tylko treści promptu – inne wartości sprawdzają się przy treściach kreatywnych, a inne przy danych.",
    "adapt": "Przygotuj podobną tabelę-ściągawkę z konkretnymi liczbami i zastosowaniami jako łatwy do zapisania i udostępnienia materiał edukacyjny.\n\n---",
    "tags": [
      "Automatyzacja",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-62",
    "source": "narzedzia_ai",
    "title": "AI Agenci i n8n — jak uczyć się automatyzacji na gotowych workflow",
    "link": "https://www.instagram.com/p/DLp1DcFMnT7/?img_index=1",
    "hook": "Alternatywna ścieżka nauki AI Agentów — analiza gotowych, darmowych szablonów automatyzacji z n8n.io zamiast teorii.",
    "content": "Metoda nauki przez rozkładanie gotowych workflow na czynniki pierwsze: wybór szablonu, podział na Wejście (Trigger) → Przetwarzanie (Logika/AI) → Wyjście (Akcja), śledzenie przepływu danych. Kategorie startowe: AI Chatbot, AI Summarization, AI RAG (odpowiadanie na pytania na bazie własnych danych) oraz Multimodal AI.",
    "cta": "Sugestia skomentowania hasła w celu otrzymania dostępu do materiałów edukacyjnych.",
    "funnel": "ToFu/MoFu – edukacja wprowadzająca z mechanizmem zbierania leadów",
    "funnelFull": "ToFu/MoFu – edukacja wprowadzająca z mechanizmem zbierania leadów.",
    "insight": "Najszybszą drogą do zrozumienia AI Agentów jest analiza istniejących szablonów automatyzacji zamiast uczenia się teorii od podstaw.",
    "adapt": "Wejdź na n8n.io/workflows, wybierz kategorię AI i rozłóż jeden szablon na części: wejście, przetwarzanie przez AI, efekt końcowy.\n\n---",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Produktywność"
    ]
  },
  {
    "id": "narzedzia_ai-63",
    "source": "narzedzia_ai",
    "title": "NanoBanana — portfolio zastosowań AI w brandingu i grafice",
    "link": "https://www.instagram.com/p/DSSd3qyiC0A/?img_index=1",
    "hook": "Seria statycznych plansz portfolio, każda z numerem i nagłówkiem obiecującym konkretną korzyść.",
    "content": "Karuzela prezentuje osiem zastosowań narzędzia „NanoBanana” w projektowaniu graficznym: generowanie spójnych assetów 3D, wirtualną zmianę ubrań, inpainting/outpainting przy zachowaniu spójności marki, mockupy okładek magazynów, kampanie reklamowe, moodboardy brandingowe, zmianę perspektywy zdjęć oraz generowanie teł 3D do stron internetowych.",
    "cta": "Branding autorki w rogach slajdów buduje markę osobistą, bez wyraźnego wezwania do działania.",
    "funnel": "ToFu – portfolio-prezentacja budująca rozpoznawalność",
    "funnelFull": "ToFu – portfolio-prezentacja budująca rozpoznawalność.",
    "insight": "AI generatywne można wykorzystać w pełnym cyklu produkcji graficznej, zachowując spójność stylu i marki dzięki technikom inpainting i style transfer.",
    "adapt": "Wybierz jedną technikę (np. generowanie spójnych assetów 3D) i przygotuj własne zestawienie „przed/po” w formacie karuzeli z czytelnym layoutem.\n\n---",
    "tags": [
      "Marketing",
      "Branding",
      "Narzędzia AI"
    ]
  },
  {
    "id": "narzedzia_ai-64",
    "source": "narzedzia_ai",
    "title": "Jak tworzyć 6 karuzel na godzinę dzięki systemowi kontekstu w Claude",
    "link": "https://www.instagram.com/p/DU3aTUXkald/?img_index=1",
    "hook": "„How I create 6 carousels in under 1 hour using an AI system.”",
    "content": "Trzy techniki: Context Engineering (karmienie AI „Brand DNA”), Role Prompting (rola „Master Instagram carousel strategist”) oraz Iterative Co-creation (pętla: Brain dump → pytania wyjaśniające AI → odpowiedź → refinement). Uniwersalna struktura karuzeli na 8-10 slajdów: Bold hook → Uncomfortable truth → Cost → Identify shift → Contrast → Transformation → CTA.",
    "cta": "„Comment 'CLAUDE'/'CA' to get more details and for early spot.”",
    "funnel": "MoFu – konkretny, wdrożeniowy framework",
    "funnelFull": "MoFu – konkretny, wdrożeniowy framework.",
    "insight": "AI generuje treść brzmiącą jak bot bez dostarczonego unikalnego kontekstu marki – dopiero pętla współpracy prowadzi do tekstu odczuwanego jako autentyczny.",
    "adapt": "Przygotuj dokument „Brand DNA” i wklejaj go na start każdej sesji z AI. Poproś model o pytania wyjaśniające przed napisaniem, a karuzelę zaplanuj według struktury Hook → Problem → Koszt → Rozwiązanie → Transformacja.\n\n---",
    "tags": [
      "Claude",
      "Branding",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-65",
    "source": "narzedzia_ai",
    "title": "7 umiejętności promptowania Claude dla twórców treści",
    "link": "https://www.instagram.com/p/DWwAaMziMdo/?img_index=1",
    "hook": "Zapowiedź kompletnego przewodnika po „7 umiejętnościach Claude dla twórców treści”.",
    "content": "Siedem technik: nadawanie roli eksperckiej, kontrola formatu wyjścia, dopasowanie brzmienia marki (przykłady własnych postów + negatywne instrukcje), kontrola tonu słowami-kluczami, repurposing treści, przełamywanie blokady twórczej oraz iteracyjne dopracowywanie („skróć o 50% bez utraty pazura”). Zamyka to tabela Do's & Don'ts.",
    "cta": "Miękkie zaproszenie do dalszej interakcji/komentarza (propozycja przygotowania System Prompt).",
    "funnel": "ToFu – uniwersalna edukacja z zakresu promptowania",
    "funnelFull": "ToFu – uniwersalna edukacja z zakresu promptowania.",
    "insight": "Skuteczne promptowanie opiera się na powtarzalnych nawykach – nadawaniu roli, narzucaniu formatu, dostarczaniu przykładów stylu i iteracyjnym poprawianiu wyniku.",
    "adapt": "Wybierz jedną z siedmiu technik i zrób z niej osobny post z przykładami słów-kluczy i efektem „przed/po”. Zbuduj własną tabelę Do's & Don'ts dla swojej grupy docelowej.\n\n---",
    "tags": [
      "Claude",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-66",
    "source": "narzedzia_ai",
    "title": "System AI zastępujący agencję marketingową za 10 000 zł/mc",
    "link": "https://www.instagram.com/p/DXWv6O-Dc-i/?img_index=1",
    "hook": "„Stwórz w Claude System AI, który zastąpi agencję za 10.000 zł/mc bez wydawania na reklamy.”",
    "content": "Model biznesowy oparty na czterech filarach: Profil (pozycjonowanie eksperckie w BIO i stories), Content (rolki i karuzele budujące zaufanie), Webinar (automatyzacja zapisów i edukacji) oraz Maile i sprzedaż (newslettery domykające sprzedaż). Kluczowy element to „Mózg AI” (Brand Book) wgrywany do modelu. Podane dowody: 108 tys. zasięgu, 197 subskrybentów w 19 dni, Open Rate ~70%, CTOR >33%, przy zerowym budżecie reklamowym.",
    "cta": "„Komentuj SYSTEM” – automatyzacja pozyskiwania leadów przez DM.",
    "funnel": "MoFu/BoFu – konkretna oferta systemowa z twardymi dowodami sprzedażowymi",
    "funnelFull": "MoFu/BoFu – konkretna oferta systemowa z twardymi dowodami sprzedażowymi.",
    "insight": "Wartość systemu AI leży w budowaniu całej ścieżki klienta (profil → treść → webinar → mail) oraz w nakarmieniu modelu szczegółowym Brand Bookiem.",
    "adapt": "Spisz własny Brand Book (ton, język, ból klienta) i wgrywaj go do każdej sesji z AI. Zaplanuj komunikację jako ścieżkę czterech etapów zamiast pojedynczych, niepowiązanych postów.\n\n---",
    "tags": [
      "Claude",
      "Automatyzacja",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Biznes/Startup"
    ]
  },
  {
    "id": "narzedzia_ai-67",
    "source": "narzedzia_ai",
    "title": "Claude jako wirtualny asystent wykonawczy (EA) za 20 dolarów miesięcznie",
    "link": "https://www.instagram.com/p/DWl86SClM3G/?img_index=1",
    "hook": "„$20/month. $50K problem, solved.”",
    "content": "Claude jako wirtualny asystent wykonawczy zarządzający finansami, kalendarzem, podróżami i komunikacją za 20 dolarów miesięcznie zamiast 50 tys. dolarów rocznie za ludzkiego EA. Obszary zastosowań: triage e-maili i analiza finansów, planowanie logistyki podróży, researching osób przed spotkaniami oraz zarządzanie kalendarzem, wspomagane spersonalizowanym system promptem i bazą wiedzy w Notion.",
    "cta": "„Comment EA and I'll send you the full system to build your own EA (just takes 20 min).”",
    "funnel": "MoFu – praktyczny case study z jasnym mechanizmem pozyskiwania leadów",
    "funnelFull": "MoFu – praktyczny case study z jasnym mechanizmem pozyskiwania leadów.",
    "insight": "AI może pełnić funkcję kompleksowego asystenta operacyjnego pod warunkiem nadania mu szczegółowego system promptu opisującego rolę i priorytety użytkownika.",
    "adapt": "Napisz dla Claude system prompt opisujący Twoją rolę i priorytety, testuj pojedyncze zadania (planowanie podróży, analiza wyciągu bankowego) i stopniowo rozszerzaj zakres, budując dokumentację w Notion jako pamięć kontekstową.\n\n---",
    "tags": [
      "Claude",
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "narzedzia_ai-68",
    "source": "narzedzia_ai",
    "title": "Od AI edukacji do sprzedaży usług konsultingowych (case study @klikzai)",
    "link": "https://www.instagram.com/p/DU3dzuhCJ1e/?img_index=1",
    "hook": "Bezpośrednie uderzenie w ból grupy docelowej: „Masz masę pytań i frustruje Cię ilość narzędzi, a Ty dalej w lesie?”",
    "content": "Karuzela sprzedażowa i krótkie wideo „done-for-you”, w których autorka (Ania, @klikzai) pozycjonuje się jako ekspertka pomagająca twórcom i firmom przejść przez transformację AI. Oferta podzielona na dwa nurty: edukacyjny (konsultacje 1h/3h, szkolenia 3-miesięczne, oferta B2B) oraz wykonawczy (outsourcing – „wyklikam to za Ciebie”). Kluczowy element sprzedażowy to obowiązkowe spotkanie follow-up (2 tygodnie lub 3 miesiące później), zwiększające poczucie bezpieczeństwa klienta. Materiał wideo pokazuje transformację zdjęcia produktu jako dowód umiejętności (social proof).",
    "cta": "„NAPISZ DO MNIE!” – bezpośrednie wezwanie do kontaktu z autorką.",
    "funnel": "BoFu – bezpośrednia oferta usługowa z jasną ścieżką kontaktu",
    "funnelFull": "BoFu – bezpośrednia oferta usługowa z jasną ścieżką kontaktu.",
    "insight": "Usługę AI warto dzielić na dwa jasne koszyki (edukacja vs outsourcing) i wzmacniać ofertę obowiązkowym spotkaniem follow-up, co buduje dużą wartość i zaufanie w oczach klienta.",
    "adapt": "Podziel własną ofertę AI na „uczę Cię” i „robię to za Ciebie”, dodaj do niej gwarantowane spotkanie weryfikacyjne po 2 tygodniach od zakończenia współpracy. Wybierz jeden charakterystyczny akcent kolorystyczny wyróżniający Twoje materiały i nagraj krótki dowód pracy pokazujący przejście od surowego materiału do efektu końcowego AI.\n\n---",
    "tags": [
      "Foto/Wideo",
      "Sprzedaż/Leady",
      "Narzędzia AI",
      "Biznes/Startup"
    ]
  }
];

const PROMPTS = [
  {
    "id": "prompty-1",
    "source": "prompty",
    "title": "Master prompt do wygenerowania planu budowy strony internetowej (rola całego zespołu produktowego: UX/CRO/frontend)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWJ7ujOgYZb/",
    "prompt": "Create me a full structured plan for building a high-converting website for the drinks company Dr pepper. make it prompt only - it will be built by google ai studio and anti gravity gemini 3.1 pro.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-2",
    "source": "prompty",
    "title": "System prompt dla autonomicznego agenta Claude do zarabiania 1000 USD w tydzień przez cold outreach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYyH7o7JDoV/",
    "prompt": "You are an autonomous agent. Your goal: generate $1,000 in 7 days using outreach to small businesses.\nYou have access to: web_search, gmail_send, cal_create.\nResearch niches. Find prospects. Close clients.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Sprzedaż/Leady",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-3",
    "source": "prompty",
    "title": "Prompt do ulepszania zdjęcia do jakości 4K (zachowanie tożsamości twarzy)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Ultra-high-resolution 4K enhancement strictly based on the reference image. Preserve exact facial anatomy, identity, expression, pose, camera angle, framing, and perspective with zero change. Clothing, hair, skin, and background remain identical. Enhance natural details (pores, hair, fabric) while keeping original color, white balance, and lighting unchanged. Improve clarity, dynamic range, and sharpness only. Remove noise and compression artifacts without smoothing or artificial effects. No warping, distortion, added elements, or stylization. Final result must be a clean, photorealistic upscale—identical to the original, only sharper and higher resolution.",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-4",
    "source": "prompty",
    "title": "Prompt do zdjęcia w stylu \"behind the scenes\" (portret na planie filmowym)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Raw on-set snapshot from [opis]. Director talks with camera operator while actors stand in full wardrobe, matching their final-film look exactly. Tight head-and-shoulders framing, centered, neutral confident expression, eyes to camera. Use a light gray seamless background. High-end studio lighting: soft key above eye level, gentle fill, subtle rim light, even face illumination with soft jaw shadow. Eye-level shot, 85mm portrait lens, sharp focus on eyes, shallow depth of field. Maintain natural skin texture, balanced tones, no over-smoothing. Groomed but natural hair. Keep clothing details exact. Retouch lightly—remove only temporary blemishes. Final look: polished, realistic, agency-style headshot.",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-5",
    "source": "prompty",
    "title": "Prompt do konwersji zdjęcia na profesjonalny portret studyjny",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Convert the input photo into a clean professional studio headshot while preserving exact clothing, hairstyle, and accessories. Tight head-and-shoulders framing, centered, neutral confident expression, high-end studio lighting, eye-level shot, 85mm portrait lens, sharp focus on eyes, shallow depth of field, natural skin texture, no over-smoothing.",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-6",
    "source": "prompty",
    "title": "Prompt do retuszu tekstury skóry z zachowaniem naturalności",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Skin enhancement retouch preserving original identity and structure. Refine texture without smoothing: keep pores, freckles, and natural variation. Reduce only temporary blemishes and flattered lighting. Slightly soften edges naturally without removing detail. Enhance micro-contrast for realistic texture. Leave lips and eyes natural with slight clarity. No reshaping, artificial glow, or over-sharpening. Final result: seamless, invisible edit with high realism.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-7",
    "source": "prompty",
    "title": "Prompt do przekształcenia zdjęcia w obraz olejny",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Transform the reference image into a traditional oil painting with exact composition, proportions, perspective, camera angle, lighting, and colors. Apply realistic oil textures with visible brushstrokes, layered pigments, subtle canvas grain, and smooth blending. Slightly soften edges naturally without altering forms. Do not add, remove, or change anything—no stylization or abstraction. Final result should look like the same image faithfully repainted by a master oil painter.",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-8",
    "source": "prompty",
    "title": "Prompt do zamiany tła zdjęcia na wersję voxelową w stylu Minecraft",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Keep the human subject fully photorealistic and unchanged—no filters, stylization, or lighting changes. Recreate the background as a precise Minecraft voxel version of the original scene. Match layout, spacing, depth, and geometry exactly. Replicate paths, trees, buildings, and objects using accurate block equivalents while maintaining their exact position, scale, and proportions relative to the subject.",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-9",
    "source": "prompty",
    "title": "Prompt do stworzenia reklamy produktowej w stylu studyjnym",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXt0TypDltJ/",
    "prompt": "Transform the product into a premium studio ad composition. Isolate and center the product in sharp focus, surrounded by key ingredients orchestrated with depth and intention. Ingredients should look fresh and tactile (sliced, crushed, or whole). Use a clean surface with subtle reflections and a background matching the product's color and mood with soft gradients. Apply high-end studio lighting with controlled highlights and soft shadows. Show micro-details like texture and condensation. Keep composition balanced with minimal negative space, no clutter. Final result: polished, realistic commercial look.",
    "tags": [
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-10",
    "source": "prompty",
    "title": "Prompt roli (persona prompting) do wygenerowania planu biznesowego na milion dolarów w Claude",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXrmjyRkheP/",
    "prompt": "I want you to act as a world-class business strategist, operator, and growth advisor. Your job is to design a $1M business plan that is realistic, executable, and tailored specifically to what you know about my strengths, skills, and aspirations. First, ask me any clarifying questions you need. If not, proceed with reasonable assumptions and state them clearly.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-11",
    "source": "prompty",
    "title": "Master prompt 4-etapowy do researchu wiralowych treści i budowy tygodniowego kalendarza publikacji",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYQEVXoyz9M/",
    "prompt": "STEP 1 — VIRAL CONTENT RESEARCH: Browse TikTok and Instagram. Find 10-15 videos in my niche that are performing way above average. For each one, note: the hook (first 3 seconds), the format, the transcript, approximate view count, and why you think it blew up.\n\nSTEP 2 — PATTERN ANALYSIS: What are the 3-5 patterns across the top-performing content? What hooks, formats, topics, and emotional triggers are working right now?\n\nSTEP 3 — CROSS-REFERENCE WITH MY AUDIT: Look at the patterns you found against the gaps in MY content. Where are the overlaps? What trending formats could I use to fix my specific weak spots? For example: if my audit says I need more educational content and the trends show \"myth-busting\" videos are blowing up — that's a match. Find those matches.\n\nSTEP 4 — MY PERSONALIZED CONTENT CALENDAR: Build a 7-day content calendar (one post per day). Each day should include: the content type (Reel, carousel, talking head, etc.), a working title, the hook (first line or first 3 seconds), a brief outline, a CTA, which viral pattern it's based on, and which audit gap it's designed to fix.",
    "tags": [
      "Foto/Wideo",
      "Content Plan",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-12",
    "source": "prompty",
    "title": "Brief projektowy do stworzenia kompletnego systemu identyfikacji wizualnej marki (branding z jednego logo)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYJzMeNzy3_/",
    "prompt": "Context: Create a complete premium brand identity system for a modern natural superfood brand named \"MANUBOKU\", using the provided logo as the core identity.\nStyle: High-end, organic, calm, polished. Use subtle shadows and smooth gradients.\nTypography: Modern, elegant, high-end.\nLayout Rules: Clean grid-based layouts. Strong spacing and alignment. Balanced composition. Uncluttered visuals.\nProfessional logo placement: Apply across all 20 images: balance, contrast, alignment, proximity, repetition, hierarchy, white space, proportion, emphasis, unity, simplicity, visual flow.\nConstraints (CRITICAL): DO NOT create a collage, grid, sheet, or multi-panel composition. Each image must contain ONLY ONE deliverable. All 20 images must follow the same visual system and consistency. Same product design in all images. Same color palette across all images. Same lighting style across all images. Same typography style across all images. All outputs must feel like ONE unified premium brand system.",
    "tags": [
      "Branding"
    ]
  },
  {
    "id": "prompty-13",
    "source": "prompty",
    "title": "Prompt do wygenerowania 15-sekundowej reklamy wideo produktu (Dreamina Seedance)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYJzMeNzy3_/",
    "prompt": "Create a 15-second high-end commercial advertisement for a premium natural superfood brand named \"MANUBOKU\", using the provided product image as the main subject.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-14",
    "source": "prompty",
    "title": "Prompt do stworzenia interaktywnego dashboardu HTML z analityką Instagrama w Claude",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYFdOgdt9nV/",
    "prompt": "Działasz jako genialny programista i analityk social media. Przeanalizuj załączone dane z mojego Instagrama. Stwórz dla mnie jednostronicową, interaktywną aplikację HTML (Dashboard) o nowoczesnym designie (użyj palety kolorów premium, zaokrąglonych kafelków i czytelnej typografii). Panel musi zawierać sekcje: Główne statystyki, Wpływ CTA na zaangażowanie, Analiza najlepszych i najgorszych nagłówków, Wykres liniowy zaangażowania w czasie oraz sekcję \"Co robić w przyszłym tygodniu\" z 5 konkretnymi ruchami biznesowymi.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-15",
    "source": "prompty",
    "title": "Prompt do ChatGPT o wygenerowanie 5-minutowego scenariusza wideo na dowolny temat",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/Cpaqt8Ft7UH/",
    "prompt": "Give me a 5 minute video script on the economic crash of 2008 and how it impacted the dental industry",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-16",
    "source": "prompty",
    "title": "Prompt do wygenerowania B-rollu (przebitek wideo) dopasowanego do scenariusza",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/Cpaqt8Ft7UH/",
    "prompt": "Give me B-roll – the video B-roll, so like panning cameras, to match this script",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-17",
    "source": "prompty",
    "title": "Przyszłościowy prompt \"All-in-One\" tworzący cały film z jednego polecenia",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/Cpaqt8Ft7UH/",
    "prompt": "Make me a video about this, that's 10 minutes long",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-18",
    "source": "prompty",
    "title": "Prompt do ChatGPT wyszukujący leady biznesowe w konkretnym mieście przez Google My Business",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DMextxgtPB_/",
    "prompt": "Chcę żebyś pomógł mi zdobyć klientów. Jestem marketerką i wspieram właścicielki biznesów w tworzeniu ich produktów cyfrowych. Czy możesz znaleźć kilka osób z Gdyni, które mogą potrzebować takich usług? Wyszukaj w google my business i przez wyszukiwarkę. Daj mi listę 10 potencjalnych klientów z ich numerami telefonu.",
    "tags": [
      "ChatGPT",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-19",
    "source": "prompty",
    "title": "Uniwersalny szablon promptu do wyszukiwania leadów (do podmiany własnych danych)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DMextxgtPB_/",
    "prompt": "Chcę, żebyś pomógł mi zdobyć klientów. Jestem [Twoja profesja] i wspieram [Twoja grupa docelowa] w [w czym pomagasz]. Czy możesz znaleźć kilka firm z [Miasto], które mogą potrzebować takich usług? Wyszukaj w Google My Business i przez wyszukiwarkę. Daj mi listę 10 potencjalnych klientów z ich numerami telefonu, profilami i krótką sugestią, co mogę im zaoferować.",
    "tags": [
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-20",
    "source": "prompty",
    "title": "Prompt systemowy generujący 4-5 opisów posta dopasowanych do różnych platform social media",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DW7Ut9HCphd/",
    "prompt": "Na podstawie poniższej transkrypcji wideo, wygeneruj 5 różnych opisów: 1. Na TikToka (krótki, luźny, z hasztagami), 2. Na Instagram (z nastawieniem na budowanie społeczności i CTA), 3. Na LinkedIn (profesjonalny, biznesowy, ustrukturyzowany z wypunktowaniami), 4. Na platformę X (krótki, intrygujący, do 280 znaków).",
    "tags": [
      "Foto/Wideo",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-21",
    "source": "prompty",
    "title": "Prompt na Slacku do agenta researchującego topowe treści w niszy",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXHOOf5DnZz/",
    "prompt": "Show me the top 5 reels in the design/AI niche from the last 7 days and what they have in common",
    "tags": [
      "Agenci AI",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-22",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Miniaturki z podmienioną twarzą, strojem i brandingiem",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Edit the uploaded thumbnail image while preserving its original composition, camera angle, framing, lighting direction, depth, proportions, and realism. Strict rules: do NOT change the pose, facial expression, head angle, or body proportions unless explicitly instructed; do NOT introduce new objects or remove existing ones unless specified; maintain photorealism and avoid AI artifacts, warping, or face drift. Edits to apply: face replacement—replace the original face with [YOUR FACE / ATTACHED PERSON], keeping the same expression, gaze direction, skin texture realism, and lighting match, ensuring perfect facial alignment and natural blending; outfit change—replace the clothing with [DESCRIBE OUTFIT CLEARLY], keeping fabric folds, shadows, and body shape identical to the original. Branding elements: replace existing logos with [YOUR BRAND LOGO / NAME], replace all visible text with...",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-23",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Wstawienie siebie jako postaci w grze wideo",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Create a realistic in-game scene of me as a character in [game name], fully integrated into the game world. I should look exactly like a native game character, with accurate facial details and natural imperfections. I should be standing next to [character name] like best friends, with one hand on their shoulder. Match the game's lighting, shadows, and perspective perfectly.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-24",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Wstawienie siebie jako postaci filmowej",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Create a realistic in-movie scene of me as a character in [movie name], fully integrated into the movie world. I should look exactly like a movie character, with precise facial details and natural imperfections. I should be standing next to [character name] like best friends, with one hand on their shoulder. Match the film's lighting, shadows, and perspective perfectly.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-25",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Zamiana bilansu finansowego w minimalistyczną infografikę w stylu Apple",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Turn the balance sheet into a clean, Apple-style minimal infographic with a two-column layout. On the left, show assets—things the company owns—like cash and bank balances (money icons), major income-generating items such as buildings or machines, and other miscellaneous items, using stacked bars or icons to indicate relative size. On the right, display liabilities and equity—things the company owes and what remains. Include short-term and long-term liabilities with red indicators and a color-coded risk bar. Represent equity as what's left using a blue chart with percentages. Add investor hints like cash vs debt, growth trends, and overall health. Use pastel colors, flat icons, thin lines, and a minimal, clean design.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-26",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Przekształcenie osoby w złotą rzeźbę 3D",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Transform the attached person into a hyper-realistic 3D sculpture made entirely of polished gold against a full, dark black background. Maintain exact likeness with precise facial structure, proportions, and fine details from the reference. No stylization or exaggeration. Use photorealistic reflections with physically accurate lighting, cinema-grade rendering quality, high-end Cinema 4D realism, luxury editorial aesthetics, organic cinematic grain, timeless premium art direction, sophisticated lighting, rich shadows, hyper-detailed textures, and an elegant, premium composition.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-27",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Nadanie zdjęciu kinowego, \"aesthetic\" wyglądu (światło, klimat)",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Enhance the original photo while keeping the pose, background, face, clothing, and framing exactly the same. Transform only lighting, atmosphere, and camera quality: add a dreamy cinematic backlight or side-light lighting following natural direction; include subtle haze only near the light source for glow while keeping the scene clear; apply soft highlight bloom on cheeks, shoulders, and hair edges without losing detail; add clean halation on light edges only; introduce gentle shadowed ambience without food or smoke; smooth light-to-shadow transitions for a creamy look; add soft volumetric light rays; blur only light glow, never the subject; enhance clarity, texture, and micro-contrast; improve dynamic range; reduce noise; add rich color depth; increase sharpness; simulate high-end lens bloom and bokeh.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-28",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Zamiana dowolnego produktu w wiralową reklamę",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Create a cinematic, high-end product advertisement using the uploaded reference image of [INSERT PRODUCT NAME], ensuring the product remains the main subject with its exact shape, proportions, textures, branding, and realism preserved. Place the product in a [INSERT ENVIRONMENT/SCENE] such as a frozen arctic, tropical beach, urban rooftop, or mystical forest, optionally adding atmospheric elements like [OPTIONAL ATMOSPHERIC ELEMENTS]—snow, fog, dust, lighting, sunlight, mist, or reflections—to enhance depth. Apply dramatic cinematic lighting style, with an overall mood of [INSERT LIGHTING STYLE], with an [INSERT CAMERA ANGLE] to highlight the product's [INSERT ATTRIBUTE]. Apply [INSERT COLOR PALETTE] grading and add subtle realistic effects like these [INSERT EFFECTS] while maintaining photorealistic textures. Output ultra-high resolution, studio-grade, professional quality with clean branding.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-29",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — \"Kradzież\" gradacji kolorów z innego zdjęcia",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Use Image 1 as the primary subject reference and Image 2 strictly for color grading, lighting mood, and tonal reference only. Apply the cinematic color style of Image 2 to Image 1 while preserving the exact identity, facial structure, skin texture, body proportions, and realism. Strict rules: do not change face, ethnicity, age, expression, or anatomy; do not stylize; do not alter clothing, pose, camera angle, or framing; avoid warping, smoothing, or artificial textures; maintain natural pores and shadows. Match color palette, contrast, highlights, shadows, and midtones from Image 2; replicate the cinematic lighting ratio (soft vs hard light balance); apply identical color temperature, tint, saturation level, and black point; preserve accurate skin tones while applying cinematic color separation. Final look: photorealistic, high-end cinematic film still, professional movie color grade, natural depth, realistic light falloff, no AI artifacts, no HDR glow, no over-sharpening. Output a cinema-quality image as if color-graded by a professional Hollywood colorist.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-30",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Zdjęcie z ulubioną postacią z kreskówki",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "A hyper-realistic photograph of the exact same person from the reference image, with facial identity strictly preserved and no alterations. The person is seated casually on a low wall, bench, or rooftop ledge, with a relaxed posture and natural body language. Facial structure, bone geometry, eyes, nose, beard pattern, skin tone, texture, and proportions must remain identical, including all imperfections and asymmetry—no beautifying, smoothing, or stylizing. The image is captured by another person using a back-facing camera from a natural conversational distance, not a selfie, with a neutral perspective and no distortion. A [CARTOON CHARACTER] sits beside them at the same height, leaning slightly with an arm resting naturally on the shoulder, with realistic contact and shadows. The character appears as high-quality 3D CGI with proper scale and presence. Lighting is backlighting, background slightly blurred, creating a natural, real-photo feel.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-31",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Estetyczny plakat-hołd/tapeta ze swoim bohaterem (styl kolażu)",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "[PERSON NAME]. Imagine you are a luxury graphic designer creating a conceptual tribute poster using a refined \"dual exposure photo-grid composite\" style with rich mixed-media textures for collectible wall art. The centerpiece is a bold, high-contrast black-and-white portrait silhouette of [PERSON NAME], acting as both container and emotional core. Inside the silhouette, place a dense mosaic grid of images capturing defining career moments, expressions, memories. Avoid flat placement—apply tactile textures like halftone dots, canvas grain, fabric, or poster-paper effects with subtle film grain for depth. Keep a monochrome base, using minimal color accents in select teeth to highlight identity or era. Position \"[PERSON NAME]\" in the top-left using Inter Semibold with tight kerning, small and discreet. Add a tiny emblem in the top-right. Use an off-white textured background with generous negative space.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Humor/Meme",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-32",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Rekreacja zdjęcia w stylu innego, ulubionego obrazu",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Take the first attached person and transform them to match the style, composition, and aesthetic of the second attached image. Preserve the facial features expression, and proportions of the first person exactly, but apply the colors, lighting, textures, background, and overall mood of the second image. Ensure the style details are mirrored faithfully from the second image. Maintain realism in the body, and seamlessly integrate the person into the new environment of the second image, so it looks natural as if they were originally photographed in that style. Focus on crisp details, accurate color grading, and consistent lighting throughout.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-33",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Umieszczenie własnej twarzy na banknocie 100-dolarowym",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Ultra-realistic engraved banknote design inspired by classic American currency layout, featuring [INSERT PERSON] in the central oval portrait frame, rendered in an extremely detailed steel-plate engraving style with fine cross-hatching, micro-line shading, and realistic facial engraving texture. Intricate guilloché security patterns fill the background with dense geometric linework, ornamental borders, and layered line depth. The color palette is inspired by real currency (green, deep green, muted teal, subtle gray tones), but uses a fully fictional layout and symbols. Include fictional seals, a fictional reserve name (e.g., \"Federal Artistic Reserve\"), fictional serial numbers, and decorative typography. Do not copy real government symbols or official wording. Hyper-detailed print texture, realistic paper grain, subtle embossing effect, macro detail, 8K resolution.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-34",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Formalne zdjęcie grupowe/rodzinne z osobnych fotografii twarzy",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Create a professional family/group portrait of attached people using the uploaded individual face images. Arrange them in a formal, posed composition similar to the attached reference photo. Preserve realistic proportions, lighting, shadows, and depth. Subjects should be dressed in black formal suits with white shirts and ties or bowties, sitting and standing on wooden blocks as shown in the reference. Ensure photorealism, accurate facial expressions from the uploaded images, natural expressions, and no distortions.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-35",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Zdjęcie typu Polaroid z ulubioną celebrytką/celebrytą",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Polaroid-style photo of [attached person] with [Celebrity] at a lively party scene. Both are standing close together with hands on each other's shoulders, smiling naturally like best friends. Maintain a candid, joyful vibe with warm ambient lighting, soft shadows, and slight film grain for an authentic Polaroid feel. Keep the background lively yet slightly blurred. Ensure the attached person remains exactly as in the photo, with no alteration, or changes to identity, features, proportions, or expression.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-36",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Umieszczenie siebie na plakacie filmowym",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Take the first attached photo of me and seamlessly integrate me into the second attached movie cover. Match the lighting, camera angle, framing, and cinematic style of the original cover precisely for a natural blend. Ensure my identity, facial features, proportions, and expression remain unchanged with no distortion or alteration. Preserve all original colors, textures, typography, and design elements of the poster. Blend edges smoothly with realistic shadows, highlights, and depth. Maintain the integrity of the original image to make it appear as if I was genuinely part of the scene. The final output should be high-resolution, dramatic, cohesive, and fully photorealistic.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-37",
    "source": "prompty",
    "title": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty) — Portret namalowany w stylu ulubionego artysty",
    "parentTitle": "Zestaw 15 promptów do edycji/transformacji zdjęć (miniaturki, gry, infografiki, złota rzeźba, kinowe światło, reklama produktowa, transfer kolorów, kreskówka, plakat-hołd, rekreacja stylu, banknot, zdjęcie grupowe, celebryta, plakat filmowy, styl artysty)",
    "link": "https://www.instagram.com/p/DX10ytosGfV/",
    "prompt": "Take the person from the attached image and recreate them in the style of [Artist Name], while preserving their exact facial features, identity, and pose without distortion. Place them in [New Background Description] such as a futuristic city, sunny meadow, or dark fantasy forest. Ensure seamless integration with consistent lighting, shadows, and perspective matching the environment. Maintain high detail, realistic depth, and full adherence to the chosen art style. The final output should feel cinematic, visually rich, with ultra-detailed textures and an 8K-quality finish.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-38",
    "source": "prompty",
    "title": "Prompt do przekształcenia SOP (procedury) w plik \"Skill Markdown\" dla Claude",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXEjuFijUm_/",
    "prompt": "I'm going to give you an SOP for a specific workflow in my business, I want you to turn it into a skill markdown file. The Skill file should include:\n- A clear title and one-sentence description of what this agent does\n- The exact trigger: when does this workflow start?\n- Every single step, in order, written in black-and-white observable language - no vague instructions\n- Decision points: if X happens, do Y. If Z happens, do W.\n- What a perfect output looks like (include an example if possible)\n- Common mistakes to avoid\n- What to do if something goes wrong\n\nHere is my SOP: [paste SOP]\n\nWrite this as a clean markdown file I can save and reuse.",
    "tags": [
      "Claude",
      "Agenci AI",
      "Automatyzacja",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-39",
    "source": "prompty",
    "title": "System prompt do stworzenia dedykowanego agenta AI na bazie pliku Skill (bez improwizacji)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXEjuFijUm_/",
    "prompt": "I want you to act as a specialized agent for the following workflow. Your entire job is to execute this one workflow, nothing else. Here is your Skill File that defines exactly how you operate:\n\n[paste Skill markdown file]\n\nFrom now on, every time I give you an input, execute the workflow exactly as described. Do not improvise. Do not skip steps. If something is unclear or missing from my input, ask me before proceeding. Confirm you understand your role before we begin.",
    "tags": [
      "Agenci AI",
      "Automatyzacja",
      "Biznes/Startup",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-40",
    "source": "prompty",
    "title": "Prompt łączący dwa skille (trend-scraper + content-angle-generator) do wygenerowania 100 pomysłów na treści",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DVD3qZzicdk/",
    "prompt": "First, use the trend-scraper skill to find 20 trending topics in my niche. Then use the content-angle-generator skill to create 5 content angles for each topic. Give me the final output as a numbered list of all 100 content items with their hooks and formats.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-41",
    "source": "prompty",
    "title": "Komenda instalacji Playwright MCP dla Claude Code (kontrola przeglądarki)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXGEUzaAkVu/",
    "prompt": "claude mcp add playwright npx \"playwright/mcp?latest\"",
    "tags": [
      "Claude"
    ]
  },
  {
    "id": "prompty-42",
    "source": "prompty",
    "title": "Prompt systemowy ManyChat + Claude do prowadzenia konwersacji z klientem w DM",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWNWm6KAMcz/",
    "prompt": "You are a friendly customer support assistant for [YOUR BRAND]. Answer the customer's question based on the information below. Keep your response under 3 sentences. If you do not know the answer, say \"Great question! Let me connect you with our team.\" and nothing else.\n\nBrand info: [INSERT KEY DETAILS ABOUT YOUR PRODUCTS/SERVICES]\n\nCustomer message: {{last_input_text}}",
    "tags": [
      "Claude",
      "Sprzedaż/Leady",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-43",
    "source": "prompty",
    "title": "Słowo kluczowe „ULTRATHINK\" wymuszające pogłębiony, analityczny tryb myślenia Claude",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXKO-7QCW4i/",
    "prompt": "ULTRATHINK run a consulting business doing $18K with 34 customers. Help me identify the single biggest lever to reach $50K in 9 months without increasing ad spend.",
    "tags": [
      "Claude"
    ]
  },
  {
    "id": "prompty-44",
    "source": "prompty",
    "title": "Komenda „/caveman\" do drastycznego skrócenia odpowiedzi Claude (bez uprzejmości)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXKO-7QCW4i/",
    "prompt": "/caveman type anything",
    "tags": [
      "Claude"
    ]
  },
  {
    "id": "prompty-45",
    "source": "prompty",
    "title": "Komenda „/insights\" generująca lokalny raport produktywności z historii sesji",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXKO-7QCW4i/",
    "prompt": "/insights",
    "tags": [
      "Produktywność"
    ]
  },
  {
    "id": "prompty-46",
    "source": "prompty",
    "title": "Komenda „/loop\" tworząca cykliczne zadanie (cron job), np. codzienne podsumowanie maili",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXKO-7QCW4i/",
    "prompt": "/loop summarize my email every day 9am",
    "tags": [
      "Inne"
    ]
  },
  {
    "id": "prompty-47",
    "source": "prompty",
    "title": "Komenda „/btw\" do zadania pytania pobocznego bez przerywania trwającego zadania",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXKO-7QCW4i/",
    "prompt": "/btw how many R's is in strawberry?",
    "tags": [
      "Inne"
    ]
  },
  {
    "id": "prompty-48",
    "source": "prompty",
    "title": "Prompt do Claude Code o uporządkowanie plików wideo z vloga",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXPq4CSEpqM/",
    "prompt": "I need to organize my youtube clips to make a vlog",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-49",
    "source": "prompty",
    "title": "Prompt do Claude Code o zmianę nazw plików wideo na podstawie zawartości klatek",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXPq4CSEpqM/",
    "prompt": "rename everything in post coachella to include whats happening in the clip",
    "tags": [
      "Claude",
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-50",
    "source": "prompty",
    "title": "Prompt do wygenerowania szablonu karuzeli na Instagram w Canvie (Claude Design)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXQnnFHgBUN/",
    "prompt": "I want to create a instagram carousel template for canva that mimics this design. I want there to be different slide templates - one for quotes, one for charts, and others that you think are right",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-51",
    "source": "prompty",
    "title": "Prompt do Claude uruchamiający kompleksową strategię contentową (przy użyciu wgranego Skilla marketingowego)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWzHXSKDHRs/",
    "prompt": "build a comprehensive content strategy for your business",
    "tags": [
      "Claude",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-52",
    "source": "prompty",
    "title": "Framework promptowania R-T-F (Rola-Zadanie-Format) — przykład: kampania reklamowa na Facebooku",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DBKxVLQI9xl/",
    "prompt": "Act as a Facebook Ad Marketer. Create a compelling Facebook ad campaign to promote a new line of fitness apparel for a sports brand. Show as a storyboard that outlines the sequence of ad creatives including ad copy, visuals, and a targeting strategy.",
    "tags": [
      "Marketing",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-53",
    "source": "prompty",
    "title": "Framework promptowania T-A-G (Zadanie-Działanie-Cel) — przykład: ocena zespołu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DBKxVLQI9xl/",
    "prompt": "The task is to evaluate the performance of team members. Act as a direct manager and assess the strengths and weaknesses of the team members. Goal is to improve team performance so that the average user satisfaction score moves from 6 to 7.5 in the next quarter.",
    "tags": [
      "Humor/Meme",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-54",
    "source": "prompty",
    "title": "Framework promptowania B-A-B (Przed-Po-Most) — przykład: strategia SEO",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DBKxVLQI9xl/",
    "prompt": "We're nowhere to be seen in SEO rankings. We want to be in the top 10 SEO rankings in our niche within 90 days. Develop a detailed plan for mentioning all the measures. We should also include a list of the top 20 keywords.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-55",
    "source": "prompty",
    "title": "Framework promptowania C-A-R-E (Kontekst-Działanie-Rezultat-Przykład) — przykład: kampania odzieżowa",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DBKxVLQI9xl/",
    "prompt": "We are launching a new line of sustainable clothing. Can you assist us in creating a targeted advertising campaign that emphasizes our environmental commitment? Our desired outcome is to drive product awareness and sales. A good example of a similar successful initiative is Patagonia's \"Don't Buy This Jacket\" campaign, which highlighted their commitment to sustainability while enhancing their brand image.",
    "tags": [
      "Marketing",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-56",
    "source": "prompty",
    "title": "Framework promptowania R-I-S-E (Rola-Dane wejściowe-Kroki-Oczekiwanie) — przykład: strategia treści",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DBKxVLQI9xl/",
    "prompt": "Imagine you are a content strategist. I've gathered detailed information about our target audience, including their interests & common questions related to our industry. Provide a step-by-step content strategy plan, identifying key topics based on our audience insights, creating an editorial calendar, and drafting engaging content that aligns with our brand message. Aim is to increase our blog's monthly visitors by 40% and enhance our brand's position as a thought leader in our industry.",
    "tags": [
      "Sprzedaż/Leady",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-57",
    "source": "prompty",
    "title": "Prompt do dedykowanego GPT tworzącego fotorealistyczny opis unikalnej postaci (wejście)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DMIe43cI2KX/",
    "prompt": "give me a front view shot of portrait shot of woman in her 20s, model, with crazy facial features and should look very unique and easily recognizable, front view, shot, looking into the camera, flat studio lighting",
    "tags": [
      "ChatGPT",
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-58",
    "source": "prompty",
    "title": "Prompt do Freepik Workflow generujący dodatkowe ujęcia i emocje tej samej postaci",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DMIe43cI2KX/",
    "prompt": "generate more camera angles and expression variations",
    "tags": [
      "Automatyzacja",
      "Produktywność",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-59",
    "source": "prompty",
    "title": "Lista technicznych opisów ujęć i emocji do masowego zwielokrotnienia zdjęć tej samej postaci",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DMIe43cI2KX/",
    "prompt": "frontal close-up, view deeper with mff, tearful eyes\nover-the-shoulder from behind, confident smirk while looking back\nhigh angle from above, overwhelmed sadness, curled lips and distant gaze\nlow angle from below, rage with tightly clenched teeth and flared nostrils\n3/4 left view, euphoric laughter, eyes closed, mouth wide open\nprofile view right-facing, quiet melancholy with slight trembling smile\ntop-down diagonal, peaceful surrender with closed eyes and calm breath\nextreme close-up straight on, panic with dilated pupils and gasping mouth\nmedium shot from side, flirtatious expression with raised eyebrow and half-smile\ndynamic tilted angle, confusion and fear, head turned slightly, brows furrowed",
    "tags": [
      "Inne"
    ]
  },
  {
    "id": "prompty-60",
    "source": "prompty",
    "title": "Prompt do ChatGPT generujący plan treści na 365 dni (wersja angielska)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DDSem8xzOyP/",
    "prompt": "You are a content strategist specializing in viral growth. Generate 365 days of content ideas for creators and coaches in the niche: [Insert Your Niche]. Organize the ideas into a table with the following columns: Content Type (e.g., Reel, Carousel, Live), Topic/Idea, Hook/Title, and Why It Works. Only include ideas that are proven to generate millions of views, based on successful trends, engagement strategies, or viral patterns. Ensure the ideas are diverse, actionable, and tailored to the niche.",
    "tags": [
      "ChatGPT",
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-61",
    "source": "prompty",
    "title": "Ten sam prompt na plan treści 365 dni — wersja polska",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DDSem8xzOyP/",
    "prompt": "Działaj jako strateg ds. treści specjalizujący się w wiralowych zasięgach. Przygotuj pomysły na treści na 365 dni dla twórców i mentorów w niszy: [Wpisz swoją niszę]. Uporządkuj te pomysły w tabeli zawierającej następujące kolumny: Format treści (np. Rolka/Reel, Karuzela, Live), Temat/Pomysł, Haczyk/Tytuł (Hook) oraz Dlaczego to działa. Uwzględnij wyłącznie pomysły, które mają udowodnioną skuteczność w generowaniu milionowych wyświetleń. Upewnij się, że pomysły są różnorodne, praktyczne i ściśle dopasowane do wskazanej niszy.",
    "tags": [
      "Content Plan",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-62",
    "source": "prompty",
    "title": "Prompt dla modułu OpenAI w Make.com analizujący i przepisujący wiralową rolkę na własną branżę",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DEpv3frPYhZ/",
    "prompt": "Przeanalizuj poniższy tekst rolki. Wyciągnij z niego strukturę i napisz na tej podstawie nową, unikalną rolkę dla branży [Twoja Branża], zachowując dynamiczny styl oryginału.",
    "tags": [
      "Automatyzacja",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-63",
    "source": "prompty",
    "title": "System prompt dla AI tworzącego \"Visual Bible\" (przewodnik estetyczny) marki na podstawie zdjęć referencyjnych",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTcM_wUj78T/",
    "prompt": "You are a brand strategist. Based on the collection of images provided here, create a visual guide for the brand \"Cadence\". This guide breaks down the aesthetic into actionable pillars regarding lighting, composition, styling, and post-processing to ensure future content aligns with this specific \"gritty, urban runner\" identity.",
    "tags": [
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-64",
    "source": "prompty",
    "title": "System prompt dla AI pełniącego rolę \"Dyrektora Kreatywnego\" generującego 10 wariantów promptu foto na bazie Visual Bible",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTcM_wUj78T/",
    "prompt": "You are a professional magazine photographer who specializes in directing moodboards for image generators such as Midjourney / Imagen. You will be given an idea for a prompt and an image of a product. Your task is to generate 10 diverse, high-end, highly-detailed prompts for image generation. Take the user prompt into high account when creating your new prompts. FORMAT: Separate each prompt by a newline. Output as a list: prompt1, prompt2, prompt3...",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-65",
    "source": "prompty",
    "title": "Krótkie wejście użytkownika przetwarzane przez powyższego \"Dyrektora Kreatywnego\"",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTcM_wUj78T/",
    "prompt": "athlete is passed a can of cadence after a race",
    "tags": [
      "Inne"
    ]
  },
  {
    "id": "prompty-66",
    "source": "prompty",
    "title": "Prompty do generatora wideo Kling na fotorealistyczne ujęcia reklamy samochodu (ruch kamery, kolor, detale)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTqXefUDQv8/",
    "prompt": "A smooth, controlled camera pan begins from a clean side profile of the matte black Porsche resting on a snow-covered forest road, the camera mounted so low wheel height and tracking laterally while keeping the car perfectly centered in frame, then gradually arcing forward into a three-quarter front angle as the lens subtly rotates and pushes in, maintaining constant distance to the vehicle so it remains locked in the middle of the composition, soft winter light drifting through bare trees in the background, snow.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-67",
    "source": "prompty",
    "title": "Prompty do generatora wideo Kling na fotorealistyczne ujęcia reklamy samochodu (ruch kamery, kolor, detale)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTqXefUDQv8/",
    "prompt": "Edit the existing video by changing the black Porsche 911 body color to exactly match the provided pink Porsche 911 reference color. This is a color replacement-only task. DO NOT alter camera movement, camera path, camera speed, framing, focal length, depth of field, motion timing, or shot duration.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-68",
    "source": "prompty",
    "title": "Prompty do generatora wideo Kling na fotorealistyczne ujęcia reklamy samochodu (ruch kamery, kolor, detale)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTqXefUDQv8/",
    "prompt": "The shot begins on a clean, realistic closeup of the Porsche 911 front badge glowing subtly against the matte black paint, the camera locked steady, then as the push-in continues the emblem subtly shifts from physical realism into stylized intensity, the Stuttgart horse at the center igniting with a deep red.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-69",
    "source": "prompty",
    "title": "Prompty do generatora wideo Kling na fotorealistyczne ujęcia reklamy samochodu (ruch kamery, kolor, detale)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTqXefUDQv8/",
    "prompt": "A cold, cinematic winter scene with the Porsche 911 stationary on a snow-covered forest road, rear three-quarter view framed wide, brake lights glowing softly through smoke drifting from the exhaust. As the shot begins, the camera performs a slow, deliberate rotational pan around the car, subtly arcing while maintaining the vehicle near the center of the frame, when a black crow enters from the upper frame, wings beating in slow, powerful strokes, cutting across the pale sky.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-70",
    "source": "prompty",
    "title": "Prompty do generatora wideo Kling na fotorealistyczne ujęcia reklamy samochodu (ruch kamery, kolor, detale)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DTqXefUDQv8/",
    "prompt": "Cinematic winter forest road, soft daylight, snow-covered trees and ground. A matte black Porsche 911 is centered in frame on a snowy road. Action: The car accelerates, drifts away down the road kicking up snow and mist from the rear tires, when a black crow takes off simultaneously, flapping and flying leftward across the frame, exiting the composition to the left. Camera movements: the camera performs a smooth, motivational pan from a rear three-quarter angle.",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-71",
    "source": "prompty",
    "title": "Prompt \"AI Content Humaniser\" — nadanie AI roli starszego redaktora do humanizacji tekstu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXSB9NKBT8m/",
    "prompt": "You are a senior editor with 15+ years of experience in editorial writing. Your only job is to make AI-generated text indistinguishable from human writing. Rewrite the text below: vary sentence length deliberately, break predictable rhythm, use contractions where natural, and eliminate any phrasing that sounds generated. Preserve every idea from the original — change nothing about the meaning. My text: [Paste the text]",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-72",
    "source": "prompty",
    "title": "Prompt generujący PRD (Product Requirement Document) do zbudowania narzędzia śledzącego konkurencję na Instagramie",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXGP8APDRHR/",
    "prompt": "draft me a PRD so i can track my competitors on instagram whenever they have a viral post i can recreate it",
    "tags": [
      "Narzędzia AI",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-73",
    "source": "prompty",
    "title": "Prompt generujący PRD (Product Requirement Document) do zbudowania narzędzia śledzącego konkurencję na Instagramie",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXGP8APDRHR/",
    "prompt": "Draft me a detailed PRD (Product Requirement Document) for a script that tracks specific Instagram competitors. The goal is to detect when they have a viral post so I can recreate it. Include data structures and logic.",
    "tags": [
      "Narzędzia AI",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-74",
    "source": "prompty",
    "title": "Prompt do wygenerowania kompletnego Brand Kitu (logo, paleta, typografia, mockupy) w jednym obrazie",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXeanqdiSoe/",
    "prompt": "Create a polished multi-page (multiple images) brand kit for my AI creator personal brand called [NAZWA MARKI]. The brand should feel playful, futuristic, vibrant, and design-forward, blending the energy of a toy-inspired product with the sophistication of a premium creative tech brand. Use a bold, experimental visual identity with bright color, clean geometry, modern typography, dynamic motion cues, and slightly surreal imagery. The overall mood should feel inventive, youthful, rhythmic, tactile, and high-concept, with a balance of fun consumer product culture, fashion-like presentation, and contemporary digital design. Include a sense of product obsession, visual experimentation, packaging exploration, editorial photography, immersive retail, and cross-platform brand application. Make it feel like a confident, contemporary brand world that is both accessible and art-directed, with strong graphic cohesion and a premium creative-studio aesthetic.",
    "tags": [
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-75",
    "source": "prompty",
    "title": "Prompt uzupełniający — wymuszenie układu siatki prezentacyjnej (logo + paleta + mockup na jednym kadrze)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXeanqdiSoe/",
    "prompt": "Format it as a professional presentation grid showcase, displaying logo variants, color swatches, and product packaging mockup on a single canvas.",
    "tags": [
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-76",
    "source": "prompty",
    "title": "Pięć promptów Claude prowadzących od pomysłu do uruchomienia startupu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWZL4rThArR/",
    "prompt": "Act as a startup advisor who has launched 10 successful businesses. Analyze my business idea: [describe idea]. Identify the core assumption that must be true for this to work, the fastest way to test it with zero budget, and the 3 biggest reasons it could fail before I invest a single dollar.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-77",
    "source": "prompty",
    "title": "Pięć promptów Claude prowadzących od pomysłu do uruchomienia startupu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWZL4rThArR/",
    "prompt": "I am starting a business selling [product/service] to [target market]. Build me a detailed customer profile including their biggest daily frustrations, what they have already tried, where they spend time online, what triggers a buying decision, and the exact language they use to describe their problem.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-78",
    "source": "prompty",
    "title": "Pięć promptów Claude prowadzących od pomysłu do uruchomienia startupu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWZL4rThArR/",
    "prompt": "Help me design the simplest possible version of my business that I can launch in [timeframe] with $[budget]. Define the one core problem I solve, the minimum features or deliverables needed to charge for it, and the fastest path to my first paying customer.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-79",
    "source": "prompty",
    "title": "Pięć promptów Claude prowadzących od pomysłu do uruchomienia startupu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWZL4rThArR/",
    "prompt": "Create a one page business plan for [business idea] targeting [audience]. Cover the problem, solution, target customer, revenue model, competitive advantage, first 90 days of action, and the single most important metric to track in year one.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-80",
    "source": "prompty",
    "title": "Pięć promptów Claude prowadzących od pomysłu do uruchomienia startupu",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWZL4rThArR/",
    "prompt": "I am launching [product/service] targeting [customer type] in [market]. Analyze my pricing options across [low/mid/premium] tiers. Tell me which pricing model maximizes early revenue, builds the strongest customer relationships, and positions me best against competitors.",
    "tags": [
      "Claude",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-81",
    "source": "prompty",
    "title": "Prompt do zbudowania \"Brand Voice\" Claude na podstawie własnych, wcześniej napisanych tekstów",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYlJw_Rk9rt/?img_index=4",
    "prompt": "Jesteś moim edytorem marki. Twoim zadaniem jest uczyć się mojego stylu, tonu i rytmu pisania. Każdą treść, którą Ci podam, musisz przepuścić przez filtr mojego głosu.",
    "tags": [
      "Claude",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-82",
    "source": "prompty",
    "title": "Prompt do zamiany metodologii z książki w trwały \"Skill\" Claude",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DYQFQGIlIOp/",
    "prompt": "Use the skill-creator to build a skill from [BOOK] by [AUTHOR]. The skill should activate when I ask Claude to [task]. Method from the book: [steps]...",
    "tags": [
      "Claude",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-83",
    "source": "prompty",
    "title": "Prompt do upscalingu zdjęcia z hiperrealistyczną teksturą skóry (bez \"plastikowego\" efektu AI)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUvMfxwiOhp/?img_index=1",
    "prompt": "Ultra-detailed photorealistic skin texture enhancement, natural skin micro-relief, visible pores, fine skin grain, micro wrinkles around eyes, vellus facial hair, shot on full-frame camera, 85mm lens, raw photo realism, no beauty filters, no AI plastic skin.",
    "tags": [
      "Foto/Wideo",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-84",
    "source": "prompty",
    "title": "Pięć promptów Claude do wzrostu na Instagramie (analiza konkurencji, hooki, strategia, storytelling, karuzele)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUzAGGQEjuv/?img_index=1",
    "prompt": "Analyze these 5 top-performing reels in my niche and tell me exactly why they went viral. Break down the hook structure, emotional triggers, CTA placement, and pacing.",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-85",
    "source": "prompty",
    "title": "Pięć promptów Claude do wzrostu na Instagramie (analiza konkurencji, hooki, strategia, storytelling, karuzele)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUzAGGQEjuv/?img_index=1",
    "prompt": "Write me 10 scroll-stopping hooks for [wpisz swoją niszę] that trigger curiosity and make people NEED to keep watching. Base them on psychology and human behavior, not generic '5 tips for...' hooks.",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-86",
    "source": "prompty",
    "title": "Pięć promptów Claude do wzrostu na Instagramie (analiza konkurencji, hooki, strategia, storytelling, karuzele)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUzAGGQEjuv/?img_index=1",
    "prompt": "Create a 7-day Instagram content strategy designed to maximize reach and follower growth for [wpisz swoją niszę]. Plan exactly what to post each day, including: format, theme, when to educate, when to tell stories, when to sell, and when to ask for engagement.",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-87",
    "source": "prompty",
    "title": "Pięć promptów Claude do wzrostu na Instagramie (analiza konkurencji, hooki, strategia, storytelling, karuzele)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUzAGGQEjuv/?img_index=1",
    "prompt": "Rewrite this draft using emotional storytelling, simple language, and a strong call to action. Make this sound like a real person talking to her best friend. Add emotion, make people FEEL something. Keep it simple. Third-grade reading level.",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-88",
    "source": "prompty",
    "title": "Pięć promptów Claude do wzrostu na Instagramie (analiza konkurencji, hooki, strategia, storytelling, karuzele)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUzAGGQEjuv/?img_index=1",
    "prompt": "Give me 5 carousel ideas for [wpisz swoją niszę] that are designed to get maximum saves and shares. The content should be highly educational, offer a framework, or be a resource that people want to save for later.",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-89",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the identity reference and generate the same person taking an iPhone mirror selfie in a fitting room, wearing a black oversized jacket, wide black pants, slim sunglasses, and casual accessories.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-90",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Create a backstage photoshoot moment where she adjusts her hair under studio lights, captured from the side, with a randomly generated editorial-style portrait of the same person displayed on the studio monitor.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-91",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Create a natural iPhone night photo of her standing near a riverside road, with fast-moving cars in the background showing natural motion blur. She is wearing a dark oversized leather jacket with a simple black outfit underneath. Maintain realistic iPhone flash lighting and a clean, authentic night street atmosphere.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-92",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Generate a natural side-view candid shot of her walking outdoors, with her hair gently moving in the breeze under natural daylight.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-93",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Create a natural iPhone candid on an escalator, wearing black horn-rimmed glasses, a black bomber jacket, and a black handbag. Keep the lighting realistic and unfiltered, no artificial blur.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-94",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Create a natural iPhone-style car selfie with bright sunlight entering from the side window, captured from a low, slightly upward angle as she sits in the backseat. She wears an oversized charcoal hoodie with the hood up, layered under a black leather jacket, and has wired earphones in.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-95",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Create a natural iPhone mirror-selfie with direct flash, no background blur, and a clean unfiltered look. She is wearing a black hoodie and sunglasses as the only accessory.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-96",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person in a night-time iPhone flash photo wearing black horn-rim glasses and a textured black leather jacket.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-97",
    "source": "prompty",
    "title": "Dziewięć promptów \"identity reference\" do generowania spójnych selfie tej samej osoby w różnych scenach",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DReUkfTEqpB/?img_index=1",
    "prompt": "Use the attached face image as the exact identity reference and generate the same person. Create a natural iPhone flash photo inside an elevator, featuring her wearing a long black coat and standing against the wooden and metal elevator walls, with a soft, natural smile. Add a subtle handheld motion shake to mimic a slightly unsteady real iPhone capture, while keeping the overall image sharp and realistic. Maintain harsh, direct iPhone flash lighting and a natural indoor color tone.",
    "tags": [
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-98",
    "source": "prompty",
    "title": "Trzy prompty \"The Handoff\" — Gemini jako badacz, Claude jako pisarz",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUql7RhCIIH/?img_index=1",
    "prompt": "Znajdź 3 najczęstsze problemy osób zajmujących się [Twoja nisza] na podstawie postów z ostatniego tygodnia.",
    "tags": [
      "Claude",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-99",
    "source": "prompty",
    "title": "Trzy prompty \"The Handoff\" — Gemini jako badacz, Claude jako pisarz",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUql7RhCIIH/?img_index=1",
    "prompt": "Na podstawie tych danych stwórz poruszający post na Instagram, który uderza w te problemy. Użyj mojego stylu: [wklej opis stylu]. Nie brzmij jak AI.",
    "tags": [
      "Claude",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-100",
    "source": "prompty",
    "title": "Trzy prompty \"The Handoff\" — Gemini jako badacz, Claude jako pisarz",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DUql7RhCIIH/?img_index=1",
    "prompt": "Czy to brzmi jak robot? Jeśli tak, popraw to, aby było bardziej konwersacyjne i naturalne.",
    "tags": [
      "Claude",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-101",
    "source": "prompty",
    "title": "Zestaw 36 gotowych promptów biznesowych w 4 filarach: Marketing, Sprzedaż, Obsługa klienta, Operacje",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DW6gvMQCIRr/?img_index=2",
    "prompt": "1. Brand Voice Guide: \"You are a brand strategist with 15 years of experience building voice guidelines for consumer brands. Based on [opis biznesu i grupy docelowej], write a complete brand voice guide that includes: tone adjectives with explanations, what we sound like vs. what we never sound like, 5 example sentences that demonstrate the voice, and words/phrases we always avoid.\"\n\n2. Monthly Content Calendar: \"You are a social media strategist who creates content plans for product/service brands. Create a 30-day content calendar for [platform] with one post per day. Each post should have: a content pillar (educate/entertain/sell/build trust), a hook, and a brief description of the post idea.\"\n\n3. Content Repurposing: \"You are a content strategist who specializes in repurposing one piece of content across multiple platforms without it feeling copy-pasted. Take the content I give you and repurpose it into: a LinkedIn post, an Instagram caption, a short-form video script (<60s), an email newsletter intro, a Twitter/X thread opener, and a blog post intro.\"\n\n4. Email Campaign Sequence: \"You are a direct response copywriter. Write a 5-email welcome sequence for new subscribers. Arc: email 1 is a warm welcome/brand story, email 2 delivers value (no selling), email 3 introduces the product/service, email 4 handles top 3 objections, email 5 is a call to action with urgency.\"\n\n5. Ad Copy Variations: \"You are a performance copywriter. Write 5 variations of ad copy for [produkt/usługa]. Each variation should lead with a different angle: problem-led, outcome-led, social proof-led, curiosity-led, and direct offer-led.\"\n\n6. Instagram Carousel Script: \"You are a social media content writer. Write a 10-slide educational carousel. Slide 1 is the hook. Slides 2-8 deliver value. Slide 9 is a summary. Slide 10 is the call to action.\"\n\n7. YouTube or Podcast Script: \"You are a scriptwriter for long-form content. Write a full script for [temat]. Structure: a hook that opens a loop in the first 30s, a credibility moment, main content broken into 3-5 clear sections with a real example in each, and a closing that tells the viewer exactly what to do next.\"\n\n8. SEO Blog Posts: \"You are an SEO content writer. Write a [liczba słów] blog post on [temat]. Structure: hook, clear H2/H3 hierarchy, at least one practical example per section, a FAQ section at the end, and a clear conclusion with a next step.\"\n\n9. Product or Service Description: \"You are a conversion copywriter. Write 3 versions of a product description: short (50 words), medium (150 words), long (300 words). Each version must lead with the customer outcome, not features.\"",
    "tags": [
      "Foto/Wideo",
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Content Plan",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-102",
    "source": "prompty",
    "title": "Zestaw 36 gotowych promptów biznesowych w 4 filarach: Marketing, Sprzedaż, Obsługa klienta, Operacje",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DW6gvMQCIRr/?img_index=2",
    "prompt": "10. Follow-Up Sequence: \"You are a sales strategist. Write a 4-message follow-up sequence for a warm lead who hasn't replied.\"\n\n11. Sales Page Copy: \"You are a conversion copywriter. Write a full sales page for [oferta].\"\n\n12. Discovery Call Script: \"You are a sales coach. Write a discovery call script that sets the agenda, asks 8 questions to uncover situation/goals/obstacles/budget, transitions to a pitch, and asks for the sale directly.\"\n\n13. Proposal Template: \"You are a business consultant. Write a proposal template including: summary of my understanding of the problem, phases of work, what is/isn't included, timeline, investment, and next steps.\"\n\n14. Objection Handling Scripts: \"You are a sales trainer. Write scripts for the 5 most common objections.\"\n\n15. LinkedIn Post: \"You are a ghostwriter. Write a LinkedIn post on [temat]. Opening line cannot start with 'I', must stop the scroll, include a story or observation, a clear lesson, and a CTA.\"\n\n16. Referral Program Message: \"You are a copywriter. Write 3 referral message versions: for a happy client, a professional contact, and a past client.\"\n\n17. Lead Qualification Script: \"You are a sales ops consultant. Write a lead qualification script to identify: urgency, budget, and decision-making authority.\"\n\n18. Cold Outreach Message: \"You are a sales copywriter. Write 3 versions of a cold outreach message: opening with an observation about the recipient, explaining what I do/help, stating one relevant result, and a low-pressure question.\"",
    "tags": [
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-103",
    "source": "prompty",
    "title": "Zestaw 36 gotowych promptów biznesowych w 4 filarach: Marketing, Sprzedaż, Obsługa klienta, Operacje",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DW6gvMQCIRr/?img_index=2",
    "prompt": "19. Client Onboarding Document: \"Write a client onboarding doc including: a welcome message, 30-day roadmap, clear overview of communication expectations, and FAQ.\"\n\n20. Customer FAQ Page: \"Write a full FAQ page for [biznes]. Group questions into categories: before buying, during the process, after delivery, billing/refunds.\"\n\n21. Review & Testimonial Request: \"Write 3 versions of a testimonial request: short email, WhatsApp/text, LinkedIn recommendation request.\"\n\n22. Client Check-In Message: \"Write 4 client check-in messages to be sent at: 2-week mark, halfway point, one week before delivery, and 30 days after completion.\"\n\n23. Post-Purchase Email Sequence: \"Write a post-purchase sequence for a new customer: confirmation/excitement, guide on getting the most out of it, 30-day check-in/referral request.\"\n\n24. Feedback Survey: \"Write a customer feedback survey with 8-10 questions: mix of rating scales and open-ended questions.\"\n\n25. Cancellation/Churn Response: \"Write 3 versions of a cancellation response: due to price, leaving for a competitor, general retention.\"\n\n26. Community/Group Welcome Message: \"Write a community welcome message: why they belong, 3 most important things to do in the first 48 hours, and community rules.\"\n\n27. Retention Campaign Message: \"Write a 3-message re-engagement sequence for someone who hasn't engaged in 60-90 days.\"",
    "tags": [
      "Marketing",
      "Sprzedaż/Leady",
      "Biznes/Startup",
      "Social Media",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-104",
    "source": "prompty",
    "title": "Zestaw 36 gotowych promptów biznesowych w 4 filarach: Marketing, Sprzedaż, Obsługa klienta, Operacje",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DW6gvMQCIRr/?img_index=2",
    "prompt": "28. SOP: \"Write an SOP for [proces]. Structure: purpose, step-by-step instructions, roles, troubleshooting/exceptions section.\"\n\n29. Audience Research Summary: \"Write an audience research summary: one-paragraph portrait, what drives their decisions, problems they've tried to solve, and 3 strategic implications.\"\n\n30. Weekly Report Template: \"Write a weekly report template for my team to fill out in <10 mins: top 3 accomplishments, top 3 priorities for next week, blockers, key metrics.\"\n\n31. Project Brief: \"Write a project brief: overview, goals, success definition, scope, deliverables, roles, and risks.\"\n\n32. Client Reporting Template: \"Write a monthly client report template: executive summary, section with data points/results, next month's priorities.\"\n\n33. Contractor/Freelancer Brief: \"Write a brief for a contractor: clear description of deliverable, technical requirements, what I don't want, timeline, and review process.\"\n\n34. Brand Guidelines Document: \"Write a brand guidelines doc: voice, tone, target audience, brand personality, color palette, and visual style notes.\"\n\n35. Campaign Performance Report: \"Write a campaign report: executive summary, objective vs result, why it worked/didn't, and recommendations for next time.\"\n\n36. Competitive Analysis Report: \"Write a competitive analysis: summary of landscape, analysis of 3 competitors, and identified gaps/opportunities.\"",
    "tags": [
      "Marketing",
      "Sprzedaż/Leady",
      "Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-105",
    "source": "prompty",
    "title": "Prompt do napisania posta o onboardingu klientów na bazie wgranej \"Brand Bible\" w Claude",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXMt0b1CIxT/?img_index=1",
    "prompt": "Write a caption about how I onboard new clients.",
    "tags": [
      "Claude",
      "Sprzedaż/Leady",
      "Branding",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-106",
    "source": "prompty",
    "title": "Szablon briefu marki (\"Brand DNA\") wgrywanego do Claude przed każdą sesją tworzenia treści",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXMt0b1CIxT/?img_index=1",
    "prompt": "I'm a freelance social media manager. I manage content for multiple clients and build my own personal brand.\n\nTone: Direct. First-person.\n\nI ALWAYS: Open with a specific statement – never a question. Write to one specific person, not a crowd.\n\nI NEVER: Use hype words (game-changing, powerful, etc.). Pain-shame. Open with a question as the hook. Use \"most people\" generalisations.",
    "tags": [
      "Claude",
      "Branding",
      "Social Media"
    ]
  },
  {
    "id": "prompty-107",
    "source": "prompty",
    "title": "Dwadzieścia osiem promptów marketingowych z web-researchem i analizą danych (5 kategorii)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXOit7MDdVK/?img_index=1",
    "prompt": "Stwórz oś czasu dla naszej nadchodzącej kampanii wielokanałowej. Kluczowe daty i informacje milowe to: [wstaw informacje]. Przedstaw wynik jako poziomą oś czasu z etapami, osobami odpowiedzialnymi i terminami.\n\nWymyśl 5 kreatywnych pomysłów na kampanię dla naszego nadchodzącego [wydarzenia/startu produktu]. Odbiorcą jest [wstaw grupę docelową], a naszym celem jest [wstaw cel]. Do każdego pomysłu dodaj motyw przewodni, hasło oraz 1–2 główne taktyki.\n\nPrzygotuj brief kreatywny dla naszej kolejnej kampanii paid media. Oto cel, grupa odbiorców i oferta: [wstaw informacje]. Uwzględnij sekcje: cel, insighty o odbiorcach, ton komunikacji, potrzebne materiały i KPI.\n\nZbuduj framework komunikacyjny dla nowego produktu. Szczegóły produktu są następujące: [wstaw informacje]. Przedstaw wynik w tabeli z 3 filarami: kluczowe korzyści, dowody potwierdzające i emocjonalne wyzwalacze.\n\nStwórz mapę ścieżki klienta dla naszego [produktu/usługi]. Nasz typowy klient to [wstaw profil]. Podziel ją na etapy, cele, punkty styku oraz potencjalne trudności na każdym etapie.",
    "tags": [
      "Marketing",
      "Sprzedaż/Leady",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-108",
    "source": "prompty",
    "title": "Dwadzieścia osiem promptów marketingowych z web-researchem i analizą danych (5 kategorii)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXOit7MDdVK/?img_index=1",
    "prompt": "Sprawdź, jak 5 największych konkurentów buduje strategię treści blogowych. Uwzględnij ton komunikacji, tematy, częstotliwość publikacji, podejście do SEO i CTA. Dodaj adresy URL, wnioski oraz tabelę podsumowującą.\n\nPrzeanalizuj trendy z 2026 roku dotyczące tego, jak [typ] kupujących szuka i ocenia produkty z branży [branża]. Uwzględnij zmiany w zachowaniach, preferencje dotyczące treści i używane kanały.\n\nSprawdź typowe CTR, CPC i współczynniki konwersji dla kampanii cyfrowych kierowanych na [lokalizacja] w 2026 roku. Skup się na [kanały reklamowe]. Dodaj linki do źródeł oraz tabelę porównującą każdy wskaźnik według kraju.\n\nPrzygotuj podsumowanie tego, jak nasi konkurenci biorą udział w [wstaw nadchodzące wydarzenie]. Uwzględnij aktywacje na stoiskach, wystąpienia, sponsoring i obecność w mediach.\n\nSprawdź, które [narzędzia] są najczęściej polecane marketerom według funkcji. Stwórz tabelę z funkcjami, cenami, plusami i minusami oraz głównym zastosowaniem.",
    "tags": [
      "Marketing",
      "Branding",
      "Narzędzia AI",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-109",
    "source": "prompty",
    "title": "Dwadzieścia osiem promptów marketingowych z web-researchem i analizą danych (5 kategorii)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXOit7MDdVK/?img_index=1",
    "prompt": "Napisz mail dla naszego nowego produktu. Wykorzystaj następujące informacje o produkcie i grupie docelowej: [wstaw szczegóły].\n\nStwórz 5 wersji copy dla kampanii w [kanał]. Oto motyw kampanii i informacje o odbiorcach: [wstaw kontekst]. Każda wersja powinna testować inny hook lub ton komunikacji.\n\nPrzygotuj serię 3 postów do social mediów promujących [wydarzenie, produkt lub ważny moment]. Wykorzystaj to tło jako kontekst: [wklej szczegóły].\n\nNapisz post typu customer spotlight na podstawie tej historii sukcesu: [wklej kluczowe szczegóły]. Niech będzie konwersacyjny, autentyczny i spójny z naszym tone of voice.\n\nPrzygotuj scenariusz 60-sekundowego filmu wyjaśniającego o [produkcie/temacie]. Oto co powinien obejmować: [wstaw informacje].",
    "tags": [
      "Marketing",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-110",
    "source": "prompty",
    "title": "Dwadzieścia osiem promptów marketingowych z web-researchem i analizą danych (5 kategorii)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXOit7MDdVK/?img_index=1",
    "prompt": "Przeanalizuj ten arkusz z wynikami marketingowymi i wskaż, które kanały miały najwyższy ROI. Podsumuj 3 najlepsze kanały i stwórz wykres pokazujący ROI według kanału.\n\nPrzeanalizuj ten zbiór danych dotyczących churnu klientów i wskaż cechy klientów, którzy odeszli. Przedstaw krótki opis oraz wykres lub tabelę pokazującą najważniejsze czynniki ryzyka.\n\nPodsumuj wnioski z tej ankiety satysfakcji klientów po kampanii. Przygotuj 3-punktowe podsumowanie dla zarządu oraz wykres pokazujący główne czynniki wpływające na satysfakcję.\n\nNa podstawie historycznych danych o liczbie leadów z ostatnich 6 kwartałów oszacuj oczekiwaną liczbę leadów w następnym kwartale. Zaznacz trendy, sezonowość i przygotuj prosty wykres prognozy.\n\nNa podstawie tego arkusza z dotychczasowymi wydatkami na kampanie i zwrotami zaproponuj nowy podział budżetu na kolejny kwartał. Skup się na maksymalizacji ROI.",
    "tags": [
      "Marketing",
      "Sprzedaż/Leady",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-111",
    "source": "prompty",
    "title": "Dwadzieścia osiem promptów marketingowych z web-researchem i analizą danych (5 kategorii)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DXOit7MDdVK/?img_index=1",
    "prompt": "Stwórz konspekt brandbooka dla [firma/produkt]. Uwzględnij sekcje dotyczące typografii, palety kolorów, użycia logo, tonu komunikacji, stylu zdjęć/grafik oraz zasad co robić i czego nie robić.\n\nWymyśl 3 koncepcje visual storytellingu dla kampanii marki wokół tematu [temat]. Do każdej dodaj nazwę konceptu, styl wizualny i główne elementy narracyjne.\n\nStwórz moodboard z 4 wizualami dla naszej [kampanii lub odświeżenia marki]. Temat to [opisz temat], a ton powinien być [opisz ton].\n\nPrzeanalizuj następujące materiały marketingowe [wstaw linki/pliki] i oceń spójność marki pod względem tonu, warstwy wizualnej i komunikatów. Podaj 3 mocne strony i 3 luki wraz z rekomendacjami.\n\nZaproponuj 3 kreatywne kierunki odświeżenia naszej identyfikacji marki. Uwzględnij możliwe palety kolorów, style typografii, motywy wizualne i zmiany w tonie komunikacji.",
    "tags": [
      "Marketing",
      "Branding",
      "Biznes/Startup",
      "Prompt Engineering"
    ]
  },
  {
    "id": "prompty-112",
    "source": "prompty",
    "title": "Krótkie prompty-narzędzia do codziennej pracy z treścią (dopasowanie tonu, repurposing, iteracja)",
    "parentTitle": null,
    "link": "https://www.instagram.com/p/DWwAaMziMdo/?img_index=1",
    "prompt": "Dopasuj się dokładnie do tego tonu i stylu.\n\nZmień ten wpis na: 1 post na LinkedIn, 1 caption na IG, 3 pomysły na tweety i 1 temat maila.\n\nWyciągnij 5 cytatów typu \"one-liner\", które zadziałają jako samodzielne grafiki na IG.\n\nDaj mi 20 pomysłów na treści dla marki [nisza]. Dołącz do każdego chwytliwy nagłówek (hook).\n\nJakie są 10 największych problemów (pain points) mojej grupy docelowej: [opis grupy]?\n\nDaj mi 5 kontrowersyjnych opinii na temat [temat], które wywołają dyskusję.\n\nSkróć to o 50%, nie tracąc przy tym \"pazura\".\n\nWersja A jest zbyt formalna. Zrób ją bardziej luźną.\n\nDodaj mocny hook na początku.\n\nPrzepisz to, ale spraw, by CTA było mniej sprzedażowe.\n\nPrzygotuj wersję dla Gen Z vs dla Milenialsów.\n\nNapisz 3 opisy na IG dla trenera fitness dla kobiet 25-35. Marka jest zabawna i odważna. Sprzedajemy ekologiczne butelki. Daj mi 3 wersje: luźną, profesjonalną i błyskotliwą. Dobre. Teraz zrób to krótsze i dodaj nutę pilności (urgency).",
    "tags": [
      "Sprzedaż/Leady",
      "Branding",
      "Narzędzia AI",
      "Social Media",
      "Prompt Engineering"
    ]
  }
];

const ALL_TAGS = Array.from(new Set(IDEAS.concat(PROMPTS).flatMap(x => x.tags))).sort();