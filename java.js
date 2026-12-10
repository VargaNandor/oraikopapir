
let jatekosPont = 0;
let gepPont = 0;
let nev = "";
let email = "";

// Felhasználók tömbje
let felhasznalok = [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0
    }
];

// Regisztráció
function regisztracio() {

    try {

        nev = document.getElementById("nev").value.trim();
        email = document.getElementById("email").value.trim();

        // Név ellenőrzése
        if (nev === "") {
            throw "A név nem lehet üres!";
        }

        if (nev.length < 8) {
            throw "A név legalább 5 karakter legyen!";
        }
        if (nev.length > 20) {
            throw "A név legfeljebb 20 karakter legyen!";
        }

        if (!/^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ\s]+$/.test(nev)) {
            throw "A név csak betűket tartalmazhat!";
        }

        // Email ellenőrzése
        if (
            !email.includes("@") ||
            !email.includes(".") ||
            email.indexOf("@") === 0 ||
            email.indexOf(".") === email.length - 1 ||
            email.indexOf("@") > email.lastIndexOf(".") ||
            email.includes("@.") ||
            email.includes(".@") ||
            email.includes(" ")
        ) {
            throw "Hibás email cím!";
        }

        // Egyediség ellenőrzése
        for (let i = 0; i < felhasznalok.length; i++) {

            if (
                felhasznalok[i].nev.toLowerCase() === nev.toLowerCase()
            ) {
                throw "Ez a név már foglalt!";
            }

            if (
                felhasznalok[i].email.toLowerCase() === email.toLowerCase()
            ) {
                throw "Ez az email cím már foglalt!";
            }
        }

        // Új felhasználó hozzáadása
        felhasznalok.push({
            nev: nev,
            email: email,
            nyeresSzam: 0
        });

        document.getElementById("hiba").style.color = "green";
        document.getElementById("hiba").innerHTML =
            "Sikeres regisztráció! Most már beléphetsz.";

    }
    catch (hiba) {

        document.getElementById("hiba").style.color = "red";
        document.getElementById("hiba").innerHTML = hiba;

    }
}

// Belépés

function belepes() {

    try {

        nev = document.getElementById("nev").value.trim();
        email = document.getElementById("email").value.trim();

        if (nev === "" || email === "") {
            throw "Töltsd ki az összes mezőt!";
        }

        let letezik = false;

        for (let i = 0; i < felhasznalok.length; i++) {

            if (
                felhasznalok[i].nev.toLowerCase() === nev.toLowerCase() &&
                felhasznalok[i].email.toLowerCase() === email.toLowerCase()
            ) {
                letezik = true;
            }
        }

        if (letezik === false) {
            throw "Hibás név vagy email! Először regisztrálj!";
        }

        document.getElementById("hiba").innerHTML = "";

        document.getElementById("belepes").style.display = "none";
        document.getElementById("jatek").style.display = "block";

        document.getElementById("jatekosNev").innerHTML =
            "Játékos: " + nev;

        for (let i = 0; i < felhasznalok.length; i++) {

            if (felhasznalok[i].nev.toLowerCase() === nev.toLowerCase()) {

                document.getElementById("nyeresek").innerHTML =
                    "Eddigi győzelmek: " + felhasznalok[i].nyeresSzam;
            }
        }

    }
    catch (hiba) {

        document.getElementById("hiba").style.color = "red";
        document.getElementById("hiba").innerHTML = hiba;

    }
}

// Játék
// 1 = kő, 2 = papír, 3 = olló


function jatek(valasztas) {

    document.getElementById("belepes").style.display = "none";
    document.getElementById("jatek").style.display = "block";

    if (jatekosPont === 10 || gepPont === 10) {
        return;
    }

    let gep = Math.floor(Math.random() * 3) + 1;

    let kepek = ["ko.png", "papir.png", "ollo.png"];

    document.getElementById("gepValasztas").src =
        "kepek/" + kepek[gep - 1];

    if (valasztas === gep) {

        document.getElementById("eredmeny").innerHTML =
            "Döntetlen!";

    }

    else if (
        (valasztas === 1 && gep === 3) ||
        (valasztas === 2 && gep === 1) ||
        (valasztas === 3 && gep === 2)
    ) {

        document.getElementById("eredmeny").innerHTML =
            "Nyertél!";

        jatekosPont++;

    }

    else {

        document.getElementById("eredmeny").innerHTML =
            "Vesztettél!";

        gepPont++;

    }

    document.getElementById("jatekosPont").innerHTML = jatekosPont;
    document.getElementById("gepPont").innerHTML = gepPont;

    // Ha a játékos nyer
    if (jatekosPont === 10) {

        document.getElementById("vegeredmeny").innerHTML =
            "Megnyerted a játékot! " + nev;

        document.getElementById("ujrakezdes").style.display = "inline";

        // Győzelmek számának növelése
        for (let i = 0; i < felhasznalok.length; i++) {

            if (felhasznalok[i].nev.toLowerCase() === nev.toLowerCase()) {

                felhasznalok[i].nyeresSzam++;

                document.getElementById("nyeresek").innerHTML =
                    "Eddigi győzelmek: " + felhasznalok[i].nyeresSzam;
            }
        }
    }

    // Ha a gép nyer
    if (gepPont === 10) {

        document.getElementById("vegeredmeny").innerHTML =
            "A gép nyert!";

        document.getElementById("ujrakezdes").style.display = "inline";

    }
}

// Újrakezdés
function ujrakezdes() {

    jatekosPont = 0;
    gepPont = 0;

    document.getElementById("jatekosPont").innerHTML = 0;
    document.getElementById("gepPont").innerHTML = 0;

    document.getElementById("eredmeny").innerHTML = "Válassz!";
    document.getElementById("vegeredmeny").innerHTML = "";

    document.getElementById("gepValasztas").src =
        "kepek/semmi.png";

    document.getElementById("ujrakezdes").style.display = "none";
}



// ### **1. Felhasználók betöltése**
//
// A jelenlegi részed:
// ```javascript
// let felhasznalok = [
//     {
//         nev: "superadmin",
//         email: "superadmin@admin.hu",
//         nyeresSzam: 0
//     }
// ];
// ```
//
// Cseréld erre:
// ```javascript
// let felhasznalok = JSON.parse(localStorage.getItem("felhasznalok")) || [
//     {
//         nev: "superadmin",
//         email: "superadmin@admin.hu",
//         nyeresSzam: 0
//     }
// ];
// ```
//
// ### **2. Regisztráció mentése**
//
// A regisztracio() függvényben keresd meg ezt:
// ```javascript
// felhasznalok.push({
//     nev: nev,
//     email: email,
//     nyeresSzam: 0
// });
// ```
//
// Közvetlenül alá illeszd be:
// ```javascript
// localStorage.setItem("felhasznalok", JSON.stringify(felhasznalok));
// ```
//
// ### **3. Győzelmek mentése**
//
// A jatek() függvényben keresd meg ezt:
// ```javascript
// felhasznalok[i].nyeresSzam++;
// ```
//
// Közvetlenül alá illeszd be:
// ```javascript
// localStorage.setItem("felhasznalok", JSON.stringify(felhasznalok));
// ```