// ===== Traveller utazási iroda - közös JavaScript =====

// 1. FŐOLDAL: napszaknak megfelelő köszönés
// Csak akkor fut le, ha az oldalon van "udvozles" azonosítójú elem (vagyis a főoldalon).
let udvozles = document.getElementById("udvozles");

if (udvozles != null) {
    let ora = new Date().getHours();

    if (ora < 10) {
        udvozles.innerHTML = "Jó reggelt! Üdvözlünk a Traveller oldalán!";
    } else if (ora < 18) {
        udvozles.innerHTML = "Jó napot! Üdvözlünk a Traveller oldalán!";
    } else {
        udvozles.innerHTML = "Jó estét! Üdvözlünk a Traveller oldalán!";
    }
}

// 2. AJÁNLATOK: a kedvezmények doboz megjelenítése és elrejtése
function kedvezmenyMutat() {
    let doboz = document.getElementById("kedvezmenyek");

    if (doboz.style.display == "none") {
        doboz.style.display = "block";
    } else {
        doboz.style.display = "none";
    }
}

// 3. FOGLALÁS: az utazás árának kiszámítása
function arSzamitas() {
    let nev = document.getElementById("nev").value;
    let ar = Number(document.getElementById("uticel").value);
    let letszam = Number(document.getElementById("letszam").value);
    let diak = document.getElementById("diak").checked;
    let eredmeny = document.getElementById("eredmeny");

    // Ellenőrzés: név és létszám meg van-e adva
    if (nev == "") {
        eredmeny.innerHTML = "Kérlek, add meg a neved!";
        return;
    }

    if (letszam < 1 || letszam > 10) {
        eredmeny.innerHTML = "Az utazók száma 1 és 10 között lehet!";
        return;
    }

    let osszeg = ar * letszam;

    // Diák kedvezmény: 10%
    if (diak == true) {
        osszeg = osszeg * 0.9;
    }

    eredmeny.innerHTML = "Kedves " + nev + "! Az utazás ára " + letszam + " főre: " + osszeg + " Ft";
}

// 4. KAPCSOLAT: az űrlap ellenőrzése küldés előtt
function uzenetKuldes() {
    let nev = document.getElementById("knev").value;
    let email = document.getElementById("email").value;
    let uzenet = document.getElementById("uzenet").value;

    if (nev == "" || email == "" || uzenet == "") {
        alert("Kérlek, tölts ki minden mezőt!");
    } else if (email.includes("@") == false) {
        alert("Az e-mail cím nem megfelelő!");
    } else {
        alert("Köszönjük, " + nev + "! Az üzenetedet megkaptuk.");
    }
}
