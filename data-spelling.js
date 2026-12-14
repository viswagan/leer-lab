// ===== data-spelling.js: woorden om spelling mee te oefenen =====
// Ook hier: geen vragen, alleen woorden. De vragen maakt de computer zelf!

const spelling = {

    // Woorden met ei of ij (elk woord heeft er maar één!)
    eiij: [
        "trein", "klein", "plein", "geit", "reis", "meisje", "pleister", "zeil",
        "weiland", "eikel", "brein", "keizer", "sein",
        "ijs", "tijd", "prijs", "vijf", "lijst", "schrijven", "fijn", "dijk",
        "spijker", "pijl", "kijken", "wijzer", "rijst", "bijl"
    ],

    // Woorden met au of ou
    auou: [
        "auto", "pauw", "blauw", "saus", "flauw", "rauw", "sauna", "klauw",
        "gauw", "lauw", "augustus",
        "oud", "goud", "hout", "zout", "fout", "koud", "touw", "kous",
        "mouw", "vrouw", "bouwen", "schouder", "kabouter"
    ],

    // Werkwoorden in de tegenwoordige tijd (vandaag, nu)
    werkwoorden: [
        {
            zin: "Hij ___ elke dag naar school.",
            werkwoord: "fietsen",
            antwoord: "fietst",
            regel: "hij → stam + t: fiets + t."
        },
        {zin: "Ik ___ een spannend boek.", werkwoord: "lezen", antwoord: "lees", regel: "ik → alleen de stam: lees."},
        {zin: "Jij ___ heel hard.", werkwoord: "rennen", antwoord: "rent", regel: "jij → stam + t: ren + t."},
        {
            zin: "___ jij ook mee?",
            werkwoord: "gaan",
            antwoord: "ga",
            regel: "jij staat achter het werkwoord → geen t: ga jij."
        },
        {
            zin: "Hij ___ morgen tien jaar.",
            werkwoord: "worden",
            antwoord: "wordt",
            regel: "hij → stam + t: word + t = wordt."
        },
        {
            zin: "Ik ___ later dierenarts.",
            werkwoord: "worden",
            antwoord: "word",
            regel: "ik → alleen de stam: word (geen t!)."
        },
        {
            zin: "___ jij later ook dierenarts?",
            werkwoord: "worden",
            antwoord: "word",
            regel: "jij staat achter het werkwoord → geen t: word jij."
        },
        {
            zin: "Jij ___ de deur altijd open.",
            werkwoord: "houden",
            antwoord: "houdt",
            regel: "jij → stam + t: houd + t = houdt."
        },
        {
            zin: "Mijn zus ___ heel mooi.",
            werkwoord: "zingen",
            antwoord: "zingt",
            regel: "mijn zus = zij → stam + t: zing + t."
        },
        {zin: "Ik ___ mijn sleutel niet.", werkwoord: "vinden", antwoord: "vind", regel: "ik → alleen de stam: vind."},
        {
            zin: "Zij ___ de sleutel onder de mat.",
            werkwoord: "vinden",
            antwoord: "vindt",
            regel: "zij → stam + t: vind + t = vindt."
        },
        {
            zin: "Wat ___ jij van dit spel?",
            werkwoord: "vinden",
            antwoord: "vind",
            regel: "jij staat achter het werkwoord → geen t: vind jij."
        },
        {zin: "Het ___ al de hele dag.", werkwoord: "regenen", antwoord: "regent", regel: "het → stam + t: regen + t."},
        {
            zin: "Ik ___ elke ochtend een boterham.",
            werkwoord: "eten",
            antwoord: "eet",
            regel: "ik → alleen de stam: eet."
        },
        {
            zin: "De hond ___ in de tuin.",
            werkwoord: "spelen",
            antwoord: "speelt",
            regel: "de hond = hij → stam + t: speel + t."
        },
        {
            zin: "Wij ___ naar het strand.",
            werkwoord: "gaan",
            antwoord: "gaan",
            regel: "wij → het hele werkwoord: gaan."
        },
        {
            zin: "Jullie ___ goed.",
            werkwoord: "voetballen",
            antwoord: "voetballen",
            regel: "jullie → het hele werkwoord: voetballen."
        },
        {
            zin: "De kaars ___ al de hele avond.",
            werkwoord: "branden",
            antwoord: "brandt",
            regel: "de kaars = hij → stam + t: brand + t = brandt."
        },
        {
            zin: "Jij ___ het hardst van iedereen.",
            werkwoord: "lachen",
            antwoord: "lacht",
            regel: "jij → stam + t: lach + t."
        },
        {
            zin: "Ik ___ mijn moeder met de afwas.",
            werkwoord: "helpen",
            antwoord: "help",
            regel: "ik → alleen de stam: help."
        }
    ],

    // Woorden voor het dictee (de computer zegt ze hardop)
    dictee: [
        "vrachtwagen", "pannenkoek", "schoolplein", "verjaardag", "dierentuin", "hagelslag", "boterham", "kampioen", "bibliotheek", "chocolade", "politie", "cadeau", "duizend", "kerstboom", "vliegtuig", "zwembad", "huiswerk", "spannend", "verhaal", "sneeuwpop", "geschiedenis", "knuffel", "brandweer", "avontuur", "ontdekking", "wetenschap", "aardrijkskunde", "wiskunde", "samenwerking", "verbeelding", "nieuwsgierig", "geheimzinnig", "uitdaging", "oplossing", "vergissing", "herinnering", "toekomst", "verleden", "maatschappij", "omgeving", "natuurverschijnsel", "bescherming", "vervuiling", "duurzaamheid", "elektriciteit", "zwaartekracht", "zonnestelsel", "dampkring", "ontwikkeling", "uitvinding", "technologie", "beeldscherm", "wachtwoord", "verbinding", "informatie", "communicatie", "mening", "discussie", "argument", "beslissing", "verantwoordelijk", "zelfstandig", "geduldig", "enthousiast", "teleurgesteld", "zenuwachtig", "opgewonden", "trots", "jaloers", "behulpzaam", "vriendschap", "vertrouwen", "eerlijkheid", "beleefd", "onbeleefd", "gevaarlijk", "veiligheid", "waarschuwing", "noodgeval", "ziekenhuis", "medicijn", "gezondheid", "beweging", "voeding", "ingrediënten", "recept", "smaakvol", "bezienswaardigheid", "bestemming", "reisgenoot", "bagage", "paspoort", "buitenland", "cultuur", "traditie", "feestdag", "viering", "verrassing", "gefeliciteerd", "uitnodiging", "afspraak", "rooster", "werkstuk", "presentatie", "beoordeling", "resultaat", "diploma", "beroep", "toekomstplan", "spaargeld", "zakgeld", "aanbieding", "kassabon", "verzameling", "tentoonstelling", "voorstelling", "instrument", "melodie", "fantasie"
    ]
};
