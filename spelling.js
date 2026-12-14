// ===== spelling.js: oefenen met spelling =====

let spellingVraag = null;   // de vraag die nu op het scherm staat

// Schoonmaken: spaties eromheen weg en alles in kleine letters
function schoon(tekst) {
    return tekst.trim().toLowerCase();
}

// Maak een gatenwoord: "trein" wordt "tr__n"
function maakGat(woord, stukje) {
    return woord.replace(stukje, "__");
}

// Laat de browser alvast alle stemmen ophalen
speechSynthesis.getVoices();

// Zoek een Nederlandse stem die op deze computer zelf staat
function nederlandseStem() {
    const stemmen = speechSynthesis.getVoices().filter(function (s) {
        return s.lang.replace("_", "-") === "nl-NL" && s.localService;
    });
    const mooi = stemmen.find(function (s) {
        return s.name.includes("Premium") || s.name.includes("Enhanced");
    });
    return mooi || stemmen[0] || null;
}

// De computer zegt iets hardop
function zeg(tekst) {
    const stem = nederlandseStem();
    if (stem === null) {
        document.getElementById("feedback-spelling").textContent =
            "🔇 Geen Nederlandse stem op deze computer. Kies een andere oefening, of vraag je ouder om een Nederlandse stem te installeren.";
        return;
    }
    const kaartje = new SpeechSynthesisUtterance(tekst);
    kaartje.voice = stem;
    kaartje.lang = stem.lang;
    kaartje.rate = 0.8;
    speechSynthesis.cancel();
    speechSynthesis.speak(kaartje);

}

// ---------- De vragenmakers ----------
function vraagKlank(lijst, klank1, klank2) {
    const woord = pakEen(lijst);
    let stukje = klank1;
    if (woord.includes(klank2)) {
        stukje = klank2;
    }
    return {
        tekst: klank1 + " of " + klank2 + "? Typ het hele woord: " + maakGat(woord, stukje),
        antwoord: woord,
        uitleg: "Je schrijft " + woord + " met " + stukje + ".",
        dictee: false
    };
}

function vraagWerkwoord() {
    const w = pakEen(spelling.werkwoorden);
    return {
        tekst: w.zin + " (" + w.werkwoord + ")",
        antwoord: w.antwoord,
        uitleg: "Het is: " + w.antwoord + ". " + w.regel,
        dictee: false
    };
}

function vraagDictee() {
    const woord = pakEen(spelling.dictee);
    zeg(woord);
    return {
        tekst: "🔊 Luister goed en typ het woord.",
        antwoord: woord,
        uitleg: "Het woord was: " + woord + ".",
        dictee: true
    };
}

function maakSpellingVraag() {
    let soort = document.getElementById("soort-spelling").value;
    if (soort === "mix") {
        soort = pakEen(["eiij", "auou", "werkwoorden", "dictee"]);
    }
    if (soort === "eiij") {
        return vraagKlank(spelling.eiij, "ei", "ij");
    }
    if (soort === "auou") {
        return vraagKlank(spelling.auou, "au", "ou");
    }
    if (soort === "werkwoorden") {
        return vraagWerkwoord();
    }
    return vraagDictee();
}

// ---------- Een nieuwe vraag op het scherm zetten ----------
function nieuwSpellingWoord() {
    document.getElementById("feedback-spelling").textContent = "";
    spellingVraag = maakSpellingVraag();
    spellingVraag.foutGehad = false;
    document.getElementById("vraag-spelling").textContent = spellingVraag.tekst;

    const knop = document.getElementById("luister-knop");
    if (spellingVraag.dictee) {
        knop.classList.remove("verborgen");
    } else {
        knop.classList.add("verborgen");
    }

    const invoer = document.getElementById("antwoord-spelling");
    invoer.value = "";
    invoer.focus();
}

function nogEenKeerHoren() {
    zeg(spellingVraag.antwoord);
}

// ---------- Nakijken ----------
function controleerSpelling() {
    const invoer = document.getElementById("antwoord-spelling");
    const feedback = document.getElementById("feedback-spelling");
    if (schoon(invoer.value) === "") {
        return;
    }
    if (schoon(invoer.value) === schoon(spellingVraag.antwoord)) {
        feedback.textContent = "✅ Goed zo! " + spellingVraag.uitleg;
        feedback.className = "feedback goed";
        if (!spellingVraag.foutGehad) {
            geefSter("spelling");
        }
        invoer.value = "";
        setTimeout(nieuwSpellingWoord, 2000);
    } else {
        spellingVraag.foutGehad = true;
        feedback.textContent = "❌ Bijna! " + spellingVraag.uitleg + " Typ het nog een keer goed.";
        feedback.className = "feedback fout";
        invoer.value = "";
        invoer.focus();
    }
}á