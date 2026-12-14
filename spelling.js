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

// De computer zegt iets hardop
function zeg(tekst) {
    const stem = new SpeechSynthesisUtterance(tekst);
    stem.lang = "nl-NL";
    stem.rate = 0.8;
    speechSynthesis.cancel();
    speechSynthesis.speak(stem);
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
    spellingVraag = maakSpellingVraag();
    spellingVraag.foutGehad = false;
    document.getElementById("vraag-spelling").textContent = spellingVraag.tekst;
    document.getElementById("feedback-spelling").textContent = "";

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