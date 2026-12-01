/* ============================================================
   Igor Tchetuev — site content & translations
   Edit text here; pages render from this file.
   Languages: en, de, fr, uk
   ============================================================ */

const LANGS = ["en", "de", "fr", "uk"];

/* ---------- UI strings ---------- */
const I18N = {
  en: {
    "name.full": "Igor Tchetuev",
    "hero.badge": "Rubinstein Competition <b>1st Prize</b>",
    "nav.biography": "Biography",
    "nav.discography": "Discography",
    "nav.videos": "Videos",
    "lang.label": "Language",
    "hero.role": "Pianist",
    "hero.tagline": "“A sound that Neuhaus, Sofronitsky and Richter would have recognised.”",
    "hero.cta.disc": "Explore the recordings",
    "hero.cta.video": "Watch performances",
    "bio.title": "Biography",
    "bio.kicker": "Igor Tchetuev",
    "gallery.title": "In performance",
    "disc.title": "Discography",
    "disc.intro": "Recordings for Caro Mitis, Naxos, Orfeo and Tri‑M Classic — from the complete Beethoven and Schnittke sonatas to song cycles with Ferruccio Furlanetto.",
    "disc.filter.all": "All",
    "disc.tracklist": "Tracklist",
    "disc.buy": "Buy CD",
    "disc.listen": "Listen",
    "disc.with": "with",
    "disc.close": "Close",
    "videos.title": "Videos",
    "videos.intro": "Live performances, recordings and interviews, gathered in playlists.",
    "videos.watch": "Play playlist",
    "videos.youtube": "Open on YouTube",
    "contact.title": "Contact",
    "contact.management": "Management",
    "contact.general": "General enquiries",
    "footer.rights": "All rights reserved.",
    "footer.back": "Back to top",
    "misc.loading": "Loading…"
  },
  de: {
    "name.full": "Igor Tchetuev",
    "hero.badge": "Rubinstein-Wettbewerb <b>1. Preis</b>",
    "nav.biography": "Biografie",
    "nav.discography": "Diskografie",
    "nav.videos": "Videos",
    "lang.label": "Sprache",
    "hero.role": "Pianist",
    "hero.tagline": "„Ein Klang, den Neuhaus, Sofronitzki und Richter wiedererkannt hätten.“",
    "hero.cta.disc": "Die Aufnahmen entdecken",
    "hero.cta.video": "Aufführungen ansehen",
    "bio.title": "Biografie",
    "bio.kicker": "Igor Tchetuev",
    "gallery.title": "Auf dem Podium",
    "disc.title": "Diskografie",
    "disc.intro": "Aufnahmen für Caro Mitis, Naxos, Orfeo und Tri‑M Classic — von den vollständigen Beethoven- und Schnittke-Sonaten bis zu Liederzyklen mit Ferruccio Furlanetto.",
    "disc.filter.all": "Alle",
    "disc.tracklist": "Titelliste",
    "disc.buy": "CD kaufen",
    "disc.listen": "Anhören",
    "disc.with": "mit",
    "disc.close": "Schließen",
    "videos.title": "Videos",
    "videos.intro": "Live-Aufführungen, Aufnahmen und Interviews, in Playlists gesammelt.",
    "videos.watch": "Playlist abspielen",
    "videos.youtube": "Auf YouTube öffnen",
    "contact.title": "Kontakt",
    "contact.management": "Management",
    "contact.general": "Allgemeine Anfragen",
    "footer.rights": "Alle Rechte vorbehalten.",
    "footer.back": "Nach oben",
    "misc.loading": "Lädt…"
  },
  fr: {
    "name.full": "Igor Tchetuev",
    "hero.badge": "Concours Rubinstein <b>1<sup>er</sup> Prix</b>",
    "nav.biography": "Biographie",
    "nav.discography": "Discographie",
    "nav.videos": "Vidéos",
    "lang.label": "Langue",
    "hero.role": "Pianiste",
    "hero.tagline": "« Une sonorité que Neuhaus, Sofronitski et Richter auraient reconnue. »",
    "hero.cta.disc": "Découvrir les enregistrements",
    "hero.cta.video": "Voir les concerts",
    "bio.title": "Biographie",
    "bio.kicker": "Igor Tchetuev",
    "gallery.title": "En concert",
    "disc.title": "Discographie",
    "disc.intro": "Enregistrements pour Caro Mitis, Naxos, Orfeo et Tri‑M Classic — de l’intégrale des sonates de Beethoven et Schnittke aux cycles de mélodies avec Ferruccio Furlanetto.",
    "disc.filter.all": "Tous",
    "disc.tracklist": "Plages",
    "disc.buy": "Acheter le CD",
    "disc.listen": "Écouter",
    "disc.with": "avec",
    "disc.close": "Fermer",
    "videos.title": "Vidéos",
    "videos.intro": "Concerts, enregistrements et entretiens, réunis en playlists.",
    "videos.watch": "Lire la playlist",
    "videos.youtube": "Ouvrir sur YouTube",
    "contact.title": "Contact",
    "contact.management": "Direction artistique",
    "contact.general": "Renseignements",
    "footer.rights": "Tous droits réservés.",
    "footer.back": "Haut de page",
    "misc.loading": "Chargement…"
  },
  uk: {
    "name.full": "Ігор Четуєв",
    "hero.badge": "Конкурс Рубінштейна <b>1-ша премія</b>",
    "nav.biography": "Біографія",
    "nav.discography": "Дискографія",
    "nav.videos": "Відео",
    "lang.label": "Мова",
    "hero.role": "Піаніст",
    "hero.tagline": "«Звук, який упізнали б Нейгауз, Софроницький і Ріхтер.»",
    "hero.cta.disc": "Переглянути записи",
    "hero.cta.video": "Дивитися виступи",
    "bio.title": "Біографія",
    "bio.kicker": "Ігор Четуєв",
    "gallery.title": "На сцені",
    "disc.title": "Дискографія",
    "disc.intro": "Записи для Caro Mitis, Naxos, Orfeo та Tri‑M Classic — від повних циклів сонат Бетховена і Шнітке до вокальних циклів із Ферруччо Фурланетто.",
    "disc.filter.all": "Усі",
    "disc.tracklist": "Список творів",
    "disc.buy": "Придбати CD",
    "disc.listen": "Слухати",
    "disc.with": "за участю",
    "disc.close": "Закрити",
    "videos.title": "Відео",
    "videos.intro": "Концертні виступи, записи та інтерв’ю, зібрані в плейлистах.",
    "videos.watch": "Відтворити плейлист",
    "videos.youtube": "Відкрити на YouTube",
    "contact.title": "Контакти",
    "contact.management": "Менеджмент",
    "contact.general": "Загальні запити",
    "footer.rights": "Усі права захищено.",
    "footer.back": "Угору",
    "misc.loading": "Завантаження…"
  }
};

/* ---------- Biography (epigraphs + paragraphs) ---------- */
const BIO = {
  en: {
    epigraphs: [
      { q: "Tchetuev brought a genuine thrill — a sound that Neuhaus, Sofronitsky and Richter would have recognised. That indefinable ‘Russian’ quality in the mid‑range, the crystalline treble and the defined bass, all combined with a very strong interpretative personality. In a word — glorious!", c: "Rob Pennock, Classical Music — Wigmore Hall recital, London" },
      { q: "Beaming like a laser, confident yet unaggressive, shining, colourful, structured without being rigid, the playing of Igor Tchetuev makes every work’s vital force emerge.", c: "Alain Lompech, Le Monde" }
    ],
    paras: [
      "Igor Tchetuev was born in Sevastopol, Ukraine, in 1980. At the age of fourteen he won the Grand Prix of the International Vladimir Krainev Young Pianists Competition and went on to study with Maestro Krainev himself. In 1998, aged eighteen, he was awarded First Prize at the Ninth Arthur Rubinstein International Piano Master Competition in Tel Aviv, where he was also voted “Audience Favourite”.",
      "He has appeared as soloist with the Orchestre National de France, the Mariinsky Orchestra, the WDR Symphony Orchestra Cologne, the Hallé Orchestra, Moscow Virtuosi, the St Petersburg Academic Symphony Orchestra, the Polish National Orchestra, the Israel Chamber Orchestra and the Israel Philharmonic, the New Japan Philharmonic and the New World Symphony, among many others — under conductors including Valery Gergiev, Neeme Järvi, Semyon Bychkov, Evgeny Svetlanov, Vladimir Spivakov, Maxim Vengerov and Jean‑Claude Casadesus.",
      "He gives recitals across Europe — at Wigmore Hall, the Concertgebouw Amsterdam, the Vienna Musikverein, the Berlin Philharmonie, the Prague Rudolfinum and La Scala in Milan — and at festivals including La Roque d’Anthéron, the Klavier‑Festival Ruhr, the Schleswig‑Holstein Festival, the Menuhin Festival Gstaad, Colmar, Husum and the Chopin Festival in Paris. A devoted chamber musician, he partners the bass Ferruccio Furlanetto in recital.",
      "His recordings have earned wide acclaim. With the violinist Andrei Bielov he recorded the complete Prokofiev sonatas for violin and piano for Naxos; his “Romantic Études” (Schumann, Chopin, Liszt, Scriabin) appeared on Tri‑M Classic in Japan, and the three Chopin sonatas on Orfeo. His Schnittke “Complete Piano Sonatas” (Caro Mitis) received the Preis der Deutschen Schallplattenkritik, a Classica R10 and a glowing notice in Gramophone, while his complete Beethoven sonatas cycle (Caro Mitis) continues to draw outstanding reviews."
    ]
  },
  de: {
    epigraphs: [
      { q: "Tchetuev sorgte für einen echten Nervenkitzel — ein Klang, den Neuhaus, Sofronitzki und Richter wiedererkannt hätten. Jene unbestimmbare ‚russische‘ Qualität in der Mittellage, der kristalline Diskant und der klar konturierte Bass, verbunden mit einer sehr starken interpretatorischen Persönlichkeit. Mit einem Wort: herrlich!", c: "Rob Pennock, Classical Music — Klavierabend in der Wigmore Hall, London" },
      { q: "Strahlend wie ein Laser, selbstbewusst und doch unaufdringlich, leuchtend, farbenreich, strukturiert ohne Starrheit — Igor Tchetuevs Spiel lässt die Lebenskraft jedes Werkes hervortreten.", c: "Alain Lompech, Le Monde" }
    ],
    paras: [
      "Igor Tchetuev wurde 1980 in Sewastopol, Ukraine, geboren. Mit vierzehn Jahren gewann er den Grand Prix des Internationalen Wladimir‑Krainew‑Wettbewerbs für junge Pianisten und studierte anschließend bei Maestro Krainew selbst. 1998, mit achtzehn Jahren, erhielt er den Ersten Preis des Neunten Internationalen Arthur‑Rubinstein‑Klavierwettbewerbs in Tel Aviv, wo er zudem zum „Publikumsliebling“ gewählt wurde.",
      "Als Solist konzertierte er mit dem Orchestre National de France, dem Mariinsky-Orchester, dem WDR Sinfonieorchester Köln, dem Hallé Orchestra, den Moscow Virtuosi, dem Akademischen Sinfonieorchester St. Petersburg, dem Polnischen Nationalorchester, dem Israel Chamber Orchestra und dem Israel Philharmonic, dem New Japan Philharmonic und der New World Symphony — unter Dirigenten wie Waleri Gergijew, Neeme Järvi, Semyon Bychkov, Jewgeni Swetlanow, Wladimir Spiwakow, Maxim Vengerov und Jean‑Claude Casadesus.",
      "Er gibt Klavierabende in ganz Europa — in der Wigmore Hall, im Concertgebouw Amsterdam, im Wiener Musikverein, in der Berliner Philharmonie, im Prager Rudolfinum und an der Mailänder Scala — sowie bei Festivals wie La Roque d’Anthéron, dem Klavier‑Festival Ruhr, dem Schleswig‑Holstein Musik Festival, dem Menuhin Festival Gstaad, Colmar, Husum und dem Chopin‑Festival in Paris. Als leidenschaftlicher Kammermusiker begleitet er den Bass Ferruccio Furlanetto im Liederabend.",
      "Seine Aufnahmen wurden vielfach ausgezeichnet. Mit dem Geiger Andrei Bielow spielte er sämtliche Sonaten für Violine und Klavier von Prokofjew für Naxos ein; seine „Romantischen Etüden“ (Schumann, Chopin, Liszt, Skrjabin) erschienen bei Tri‑M Classic in Japan, die drei Chopin‑Sonaten bei Orfeo. Seine „Sämtlichen Klaviersonaten“ von Schnittke (Caro Mitis) erhielten den Preis der Deutschen Schallplattenkritik, ein Classica‑R10 und begeisterte Kritiken in Gramophone; sein Zyklus sämtlicher Beethoven‑Sonaten (Caro Mitis) findet weiterhin herausragende Resonanz."
    ]
  },
  fr: {
    epigraphs: [
      { q: "Tchetuev a suscité un frisson authentique — une sonorité que Neuhaus, Sofronitski et Richter auraient reconnue. Cette indéfinissable qualité « russe » dans le médium, l’aigu cristallin et la basse nettement dessinée, le tout porté par une très forte personnalité d’interprète. En un mot : glorieux !", c: "Rob Pennock, Classical Music — récital au Wigmore Hall, Londres" },
      { q: "Rayonnant comme un laser, assuré mais sans agressivité, lumineux, coloré, structuré sans raideur, le jeu d’Igor Tchetuev fait surgir la force vive de chaque œuvre.", c: "Alain Lompech, Le Monde" }
    ],
    paras: [
      "Igor Tchetuev est né à Sébastopol, en Ukraine, en 1980. À quatorze ans, il remporte le Grand Prix du Concours international de jeunes pianistes Vladimir Krainev, puis étudie auprès du Maestro Krainev lui-même. En 1998, à dix-huit ans, il obtient le Premier Prix du Neuvième Concours international de piano Arthur Rubinstein à Tel-Aviv, où il est également désigné « favori du public ».",
      "Il s’est produit en soliste avec l’Orchestre National de France, l’Orchestre du Mariinsky, l’Orchestre symphonique de la WDR de Cologne, le Hallé Orchestra, les Virtuoses de Moscou, l’Orchestre symphonique académique de Saint-Pétersbourg, l’Orchestre national de Pologne, l’Israel Chamber Orchestra et l’Israel Philharmonic, le New Japan Philharmonic et le New World Symphony, parmi bien d’autres — sous la direction de chefs tels que Valery Gergiev, Neeme Järvi, Semyon Bychkov, Evgueni Svetlanov, Vladimir Spivakov, Maxim Vengerov et Jean-Claude Casadesus.",
      "Il donne des récitals dans toute l’Europe — au Wigmore Hall, au Concertgebouw d’Amsterdam, au Musikverein de Vienne, à la Philharmonie de Berlin, au Rudolfinum de Prague et à la Scala de Milan — ainsi que dans des festivals comme La Roque d’Anthéron, le Klavier-Festival Ruhr, le Festival du Schleswig-Holstein, le Menuhin Festival de Gstaad, Colmar, Husum et le Festival Chopin de Paris. Chambriste passionné, il accompagne la basse Ferruccio Furlanetto en récital.",
      "Ses enregistrements ont été largement salués. Avec le violoniste Andrei Bielov, il a gravé l’intégrale des sonates pour violon et piano de Prokofiev chez Naxos ; ses « Études romantiques » (Schumann, Chopin, Liszt, Scriabine) ont paru chez Tri-M Classic au Japon, et les trois sonates de Chopin chez Orfeo. Ses « Sonates pour piano complètes » de Schnittke (Caro Mitis) ont reçu le Preis der Deutschen Schallplattenkritik, un R10 de Classica et un article élogieux dans Gramophone, tandis que son intégrale des sonates de Beethoven (Caro Mitis) continue de recueillir des critiques remarquables."
    ]
  },
  uk: {
    epigraphs: [
      { q: "Четуєв подарував справжнє хвилювання — звук, який упізнали б Нейгауз, Софроницький і Ріхтер. Та невловима «російська» якість у середньому регістрі, кришталева верхівка й чітко окреслений бас — усе це поєднане з дуже сильною інтерпретаторською індивідуальністю. Одним словом — розкішно!", c: "Роб Пеннок, Classical Music — концерт у Wigmore Hall, Лондон" },
      { q: "Сяючи, мов лазер, упевнено, але без агресії, світло, барвисто, структуровано без жорсткості — гра Ігоря Четуєва виявляє життєву силу кожного твору.", c: "Ален Ломпеш, Le Monde" }
    ],
    paras: [
      "Ігор Четуєв народився в Севастополі (Україна) 1980 року. У чотирнадцять років він здобув Гран-прі Міжнародного конкурсу молодих піаністів імені Володимира Крайнєва, а згодом навчався в самого Маестро Крайнєва. 1998 року, у вісімнадцять, він став лауреатом Першої премії Дев’ятого Міжнародного конкурсу піаністів імені Артура Рубінштейна в Тель-Авіві, де його також було визнано «улюбленцем публіки».",
      "Як соліст він виступав з Національним оркестром Франції, оркестром Маріїнського театру, Симфонічним оркестром WDR (Кельн), Hallé Orchestra, «Віртуозами Москви», Академічним симфонічним оркестром Санкт-Петербурга, Національним оркестром Польщі, Камерним оркестром Ізраїлю та Ізраїльським філармонічним оркестром, New Japan Philharmonic і New World Symphony та багатьма іншими — під орудою таких диригентів, як Валерій Гергієв, Нееме Ярві, Семен Бичков, Євген Светланов, Володимир Співаков, Максим Венгеров і Жан-Клод Казадезюс.",
      "Він дає сольні концерти по всій Європі — у Wigmore Hall, Консертгебау (Амстердам), Віденському Музікферайні, Берлінській філармонії, празькому Рудольфінумі та міланському Ла Скала — а також на фестивалях La Roque d’Anthéron, Klavier-Festival Ruhr, у Шлезвіг-Гольштейні, на Menuhin Festival у Гштааді, у Кольмарі, Хузумі та на Шопенівському фестивалі в Парижі. Відданий камерному музикуванню, він виступає разом із басом Ферруччо Фурланетто.",
      "Його записи здобули широке визнання. Разом зі скрипалем Андрієм Бєловим він записав повне зібрання сонат для скрипки й фортепіано Прокоф’єва для Naxos; його «Романтичні етюди» (Шуман, Шопен, Ліст, Скрябін) вийшли на Tri-M Classic у Японії, а три сонати Шопена — на Orfeo. Його «Повне зібрання фортепіанних сонат» Шнітке (Caro Mitis) відзначене Preis der Deutschen Schallplattenkritik, нагородою Classica R10 та захопленою рецензією в Gramophone, а його цикл усіх сонат Бетховена (Caro Mitis) незмінно отримує блискучі відгуки."
    ]
  }
};

/* ---------- Shared artist / store links (verified) ---------- */
const LINKS = {
  apple: "https://music.apple.com/us/artist/igor-tchetuev/364201858",
  spotify: "https://open.spotify.com/artist/51pqADGK3g5dMn3Q5JHaod",
  amazon: "https://www.amazon.com/s?k=Igor+Tchetuev&i=popular",
  youtube: "https://www.youtube.com/@hdavidagmailcom",
  email: "contact@tchetuev.com"
};

/* ---------- Discography (newest first) ----------
   buy  = specific label store page (Caro Mitis), when known
   tempo markings are language-neutral and shown as-is.           */
const ALBUMS = [
  {
    id: "medtner-violin-sonatas", year: 2013, cover: "medtner-violin-sonatas",
    composer: "Nikolai Medtner", title: "Violin Sonatas Nos. 1 & 3",
    with: "Chloë Hanslip, violin", label: "", buy: "",
    works: [
      { w: "Violin Sonata No. 1 in B minor, Op. 21", t: ["Canzona", "Danza", "Ditirambo"] },
      { w: "Violin Sonata No. 3 “Epica”, Op. 57", t: ["Introduzione", "Scherzo", "Andante con moto", "Finale: Allegro molto"] }
    ]
  },
  {
    id: "beethoven-vol6", year: 2012, cover: "beethoven-vol6",
    composer: "Ludwig van Beethoven", title: "Complete Piano Sonatas, Vol. 6",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0032011.html",
    works: [
      { w: "Sonata (i)", t: ["Allegro", "Allegretto", "Presto"] },
      { w: "Sonata (ii)", t: ["Allegro", "Allegretto", "Rondo: Allegro comodo"] },
      { w: "Sonata (iii)", t: ["Andante", "Allegro molto e vivace", "Adagio con espressione", "Allegro vivace"] }
    ]
  },
  {
    id: "schubert-winterreise", year: 2011, cover: "schubert-winterreise",
    composer: "Franz Schubert", title: "Winterreise",
    with: "Ferruccio Furlanetto, bass", label: "", buy: "",
    works: [
      { w: "Disc 1", t: ["Gute Nacht", "Die Wetterfahne", "Gefrorne Tränen", "Erstarrung", "Der Lindenbaum", "Wasserflut", "Auf dem Flusse", "Rückblick", "Irrlicht", "Rast"] },
      { w: "Disc 2", t: ["Die Post", "Der greise Kopf", "Die Krähe", "Letzte Hoffnung", "Im Dorfe", "Der stürmische Morgen", "Täuschung", "Der Wegweiser", "Das Wirtshaus", "Mut!"] }
    ]
  },
  {
    id: "beethoven-vol5", year: 2011, cover: "beethoven-vol5",
    composer: "Ludwig van Beethoven", title: "Complete Piano Sonatas, Vol. 5",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0062010.html",
    works: [
      { w: "Sonata (i)", t: ["Allegro molto e con brio", "Adagio molto", "Finale: Prestissimo"] },
      { w: "Sonata (ii)", t: ["Allegro", "Andante", "Scherzo: Allegro assai"] },
      { w: "Sonata (iii)", t: ["In tempo d’un Menuetto", "Allegretto"] }
    ]
  },
  {
    id: "beethoven-vol4", year: 2011, cover: "beethoven-vol4",
    composer: "Ludwig van Beethoven", title: "Complete Piano Sonatas, Vol. 4",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0032010.html",
    works: [
      { w: "Sonata (i)", t: ["Allegro molto e con brio", "Largo, con gran espressione", "Allegro", "Rondo: Poco allegretto e grazioso"] },
      { w: "Sonata (ii)", t: ["Largo – Allegro", "Adagio", "Allegretto"] },
      { w: "Sonata (iii)", t: ["Mit Lebhaftigkeit und durchaus mit Empfindung und Ausdruck", "Nicht zu geschwind und sehr singbar vorgetragen"] }
    ]
  },
  {
    id: "schumann-oboe-piano", year: 2010, cover: "schumann-oboe-piano",
    composer: "Robert Schumann", title: "Pieces for Oboe and Piano",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0042008.html",
    works: [
      { w: "Drei Romanzen, Op. 94", t: ["Nicht schnell", "Einfach, innig", "Nicht schnell"] },
      { w: "Adagio und Allegro, Op. 70", t: ["Langsam, mit innigem Ausdruck", "Rasch und feurig"] },
      { w: "Fantasiestücke, Op. 73", t: ["Zart und mit Ausdruck", "Lebhaft, leicht", "Rasch und mit Feuer"] }
    ]
  },
  {
    id: "rachmaninov-mussorgsky-songs", year: 2010, cover: "rachmaninov-mussorgsky-songs",
    composer: "Rachmaninov / Mussorgsky", title: "Songs",
    with: "Ferruccio Furlanetto, bass", label: "", buy: "",
    works: [
      { w: "Rachmaninov", t: ["Fate", "A Dream", "The Lilacs", "In the Silent Night", "I Came to Her", "It’s Time", "Oh Stay, My Love, Forsake Me Not!", "Spring Waters", "The Leaves Were Sadly Rustling", "What Are Words of Love to You?"] },
      { w: "Mussorgsky", t: ["Old Man’s Song", "Night", "The Wild Winds Blow", "Songs and Dances of Death: Lullaby", "Serenade", "Trepak", "The Field‑Marshal"] }
    ]
  },
  {
    id: "beethoven-vol3", year: 2009, cover: "beethoven-vol3",
    composer: "Ludwig van Beethoven", title: "Complete Piano Sonatas, Vol. 3",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0062007.html",
    works: [
      { w: "Sonata (i)", t: ["Allegro", "Adagio", "Menuetto: Allegretto", "Prestissimo"] },
      { w: "Sonata (ii)", t: ["Allegro vivace", "Largo appassionato", "Scherzo: Allegretto", "Rondo: Grazioso"] },
      { w: "Sonata (iii)", t: ["Allegro con brio", "Adagio", "Scherzo: Allegro", "Allegro assai"] }
    ]
  },
  {
    id: "schnittke-sonatas", year: 2008, cover: "schnittke-sonatas",
    composer: "Alfred Schnittke", title: "Complete Piano Sonatas",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0092004.html",
    works: [
      { w: "Piano Sonata No. 1", t: ["Lento", "Allegretto", "Lento", "Allegro"] },
      { w: "Piano Sonata No. 2", t: ["Moderato", "Lento", "Allegro moderato"] },
      { w: "Piano Sonata No. 3", t: ["Lento", "Allegro", "Lento", "Allegro"] },
      { w: "", t: ["Improvisation & Fugue, for piano"] }
    ]
  },
  {
    id: "beethoven-vol2", year: 2007, cover: "beethoven-vol2",
    composer: "Ludwig van Beethoven", title: "Complete Piano Sonatas, Vol. 2",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0062006.html",
    works: [
      { w: "Sonata (i)", t: ["Grave – Allegro di molto e con brio", "Adagio cantabile", "Rondo"] },
      { w: "Sonata (ii)", t: ["Allegro", "Andante", "Scherzo", "Rondo"] },
      { w: "Sonata (iii)", t: ["Adagio cantabile – Allegro ma non troppo", "Allegro vivace"] }
    ]
  },
  {
    id: "beethoven-vol1", year: 2006, cover: "beethoven-vol1",
    composer: "Ludwig van Beethoven", title: "Complete Piano Sonatas, Vol. 1",
    with: "", label: "Caro Mitis", buy: "http://www.caromitis.com/eng/catalogue/cm0042005.html",
    works: [
      { w: "Sonata (i)", t: ["Presto", "Largo e mesto", "Menuetto", "Rondo"] },
      { w: "Sonata (ii)", t: ["Allegro assai", "Andante con moto", "Allegro ma non troppo"] },
      { w: "Sonata (iii)", t: ["Adagio – Allegro", "Andante espressivo", "Vivacissimamente"] }
    ]
  },
  {
    id: "scriabins-groove", year: 2006, cover: "scriabins-groove",
    composer: "Alexander Scriabin", title: "Scriabin’s Groove",
    with: "various artists", label: "", buy: "",
    works: [
      { w: "", t: ["Guirlandes, Op. 73 No. 1", "Nuances, Op. 56 No. 3", "Prelude, Op. 11 No. 2", "Caresse dansée, Op. 57 No. 2", "Feuillet d’album, Op. 45 No. 1", "Flammes sombres, Op. 73 No. 2"] }
    ]
  },
  {
    id: "chopin-piano-sonatas", year: 2005, cover: "chopin-piano-sonatas",
    composer: "Frédéric Chopin", title: "Piano Sonatas Nos. 1–3",
    with: "", label: "Orfeo", buy: "",
    works: [
      { w: "Sonata No. 1 in C minor, Op. 4", t: ["Allegro maestoso", "Minuetto", "Larghetto", "Finale: Presto"] },
      { w: "Sonata No. 2 in B‑flat minor, Op. 35", t: ["Grave – Doppio movimento", "Scherzo", "Marche funèbre: Lento", "Finale: Presto"] },
      { w: "Sonata No. 3 in B minor, Op. 58", t: ["Allegro maestoso", "Scherzo: Molto vivace", "Largo", "Finale: Presto non tanto"] }
    ]
  },
  {
    id: "romantic-etudes", year: 2002, cover: "romantic-etudes",
    composer: "Schumann · Chopin · Liszt · Scriabin", title: "Romantic Études",
    with: "", label: "Tri‑M Classic", buy: "",
    works: [
      { w: "", t: ["Études by Schumann, Chopin, Liszt and Scriabin"] }
    ]
  },
  {
    id: "prokofiev-violin-sonatas", year: 2002, cover: "prokofiev-violin-sonatas",
    composer: "Sergei Prokofiev", title: "Violin Sonatas",
    with: "Andrei Bielov, violin", label: "Naxos", buy: "",
    works: [
      { w: "Sonata No. 1 in F minor, Op. 80", t: ["Andante assai", "Allegro brusco", "Andante", "Allegrissimo"] },
      { w: "Sonata No. 2 in D major, Op. 94bis", t: ["Moderato", "Scherzo: Presto", "Andante", "Allegro con brio"] },
      { w: "Sonata in D major, Op. 115", t: ["Moderato", "Andante dolce", "Tema – Variations II–V"] },
      { w: "5 Melodies, Op. 35bis", t: ["Andante", "Lento, ma non troppo", "Animato, ma non allegro", "Allegretto leggero e scherzando", "Andante non troppo"] }
    ]
  }
];

/* ---------- Videos (verified YouTube playlists) ---------- */
const VIDEOS = [
  { id: "PLltBL-BDEuKMorNoSYaIPrWSU310hiXjl", thumb: "https://i.ytimg.com/vi/pYoGDlwUqz8/hqdefault.jpg", title: { en: "Rachmaninov", de: "Rachmaninow", fr: "Rachmaninov", uk: "Рахманінов" } },
  { id: "PLltBL-BDEuKNL6P3Do2QBqs0cfcoyPLe5", thumb: "assets/img/photos/photo-21.jpg", title: { en: "Mozart", de: "Mozart", fr: "Mozart", uk: "Моцарт" } },
  { id: "PLltBL-BDEuKMlm4npCPYyy8aEJ4oex1gA", thumb: "https://i.ytimg.com/vi/P3_Q0Aw8k0Q/hqdefault.jpg", title: { en: "Liszt", de: "Liszt", fr: "Liszt", uk: "Ліст" } },
  { id: "PLltBL-BDEuKO3X5x7Kzm9t1wfAT2Rtthm", thumb: "https://i.ytimg.com/vi/xTeOg6mr--s/hqdefault.jpg", title: { en: "Recitals & more", de: "Konzerte & mehr", fr: "Récitals & autres", uk: "Концерти та інше" } },
  { id: "PLltBL-BDEuKNpv0FIiIXPaZSEb7HFa_M5", thumb: "https://i.ytimg.com/vi/Xp5VEjf_n6E/hqdefault.jpg", title: { en: "Interviews", de: "Interviews", fr: "Entretiens", uk: "Інтерв’ю" } }
];
