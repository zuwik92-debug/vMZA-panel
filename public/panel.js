console.log("JS działa 🔥");

// Aktualna kadra vMZA Warszawa
const DRIVERS = [
    {
        nick: "Marek",
        rank: "Prezes, Egzaminator WORD, Kierownik zajezdni R-6 \"Płochocińska\", Kierowca R-1 \"Woronicza\", Kierowca R-2 \"Kleszczowa\", Dyspozytor",
        role: "Prezes / Kierownik zajezdni R-6 \"Płochocińska\" / Dyspozytor",
        badgeId: "4767",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "xF3rfyx",
        rank: "Członek zarządu, Egzaminator WORD, Kierowca R-2 \"Kleszczowa\", Kierowca R-4 \"Stalowa\"",
        role: "Członek zarządu / Egzaminator WORD",
        badgeId: "1132",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "Ciu",
        rank: "Kierowca R-1 \"Woronicza\", Kierowca R-6 \"Płochocińska\"",
        role: "Kierowca liniowy",
        badgeId: "1483",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "MironPl2.0",
        rank: "Kierowca R-1 \"Woronicza\", Kierowca R-4 \"Stalowa\"",
        role: "Kierowca liniowy",
        badgeId: "1515",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "Lean",
        rank: "Kierownik firm ajencyjnych, Kierowca R-4 \"Stalowa\", Kierowca firm ajencyjnych",
        role: "Kierownik firm ajencyjnych",
        badgeId: "1777",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "antek.avi",
        rank: "Zastępca kierownika zajezdni R-1 \"Woronicza\", Kierowca R-4 \"Stalowa\", Kierowca firm ajencyjnych, Dyspozytor",
        role: "Zastępca kierownika zajezdni R-1 \"Woronicza\" / Dyspozytor",
        badgeId: "2075",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "Lotniczy_Kacper",
        rank: "Kierownik R-2 \"Kleszczowa\", Kierowca R-2 \"Kleszczowa\", Dyspozytor",
        role: "Kierownik R-2 \"Kleszczowa\" / Dyspozytor",
        badgeId: "2139",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "thedevqpl",
        rank: "Kierowca R-1 \"Woronicza\", Kierowca firm ajencyjnych",
        role: "Kierowca liniowy",
        badgeId: "2231",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "_mka_swiecie_",
        rank: "Kierowca R-3 \"Ostrobramska\", Kierowca firm ajencyjnych",
        role: "Kierowca liniowy",
        badgeId: "2506",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "MikolskiMKM",
        rank: "Kierowca R-3 \"Ostrobramska\", Kierowca R-4 \"Stalowa\"",
        role: "Kierowca liniowy",
        badgeId: "2924",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "m4rcele3ekk",
        rank: "Kierownik zajezdni R-3 \"Ostrobramska\", Kierowca R-4 \"Stalowa\", Kierowca R-6 \"Płochocińska\", Dyspozytor",
        role: "Kierownik zajezdni R-3 \"Ostrobramska\" / Dyspozytor",
        badgeId: "3128",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "alxyzz_",
        rank: "Zastępca kierownika R-4 \"Stalowa\", Kierowca R-3 \"Ostrobramska\", Kierowca R-4 \"Stalowa\", Dyspozytor",
        role: "Zastępca kierownika R-4 \"Stalowa\" / Dyspozytor",
        badgeId: "3249",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "szysz",
        rank: "Zastępca kierownika R-3 \"Ostrobramska\", Kierowca R-2 \"Kleszczowa\", Kierowca R-3 \"Ostrobramska\", Dyspozytor",
        role: "Zastępca kierownika R-3 \"Ostrobramska\" / Dyspozytor",
        badgeId: "3266",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "koprek._18386",
        rank: "Kierowca R-1 \"Woronicza\", Kierowca firm ajencyjnych",
        role: "Kierowca liniowy",
        badgeId: "4151",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "underthewater",
        rank: "Kierowca R-1 \"Woronicza\", Kierowca firm ajencyjnych",
        role: "Kierowca liniowy",
        badgeId: "5213",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "El Macieslav",
        rank: "Kierownik zajezdni R-4 \"Stalowa\", Kierowca R-1 \"Woronicza\", Kierowca R-4 \"Stalowa\", Dyspozytor",
        role: "Kierownik zajezdni R-4 \"Stalowa\" / Dyspozytor",
        badgeId: "5355",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "s2ybki_77",
        rank: "Kierowca R-4 \"Stalowa\", Kierowca R-6 \"Płochocińska\"",
        role: "Kierowca liniowy",
        badgeId: "5553",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "zviko",
        rank: "Kierownik zajezdni R-1 \"Woronicza\", Kierowca R-2 \"Kleszczowa\", Kierowca R-4 \"Stalowa\", Dyspozytor",
        role: "Kierownik zajezdni R-1 \"Woronicza\" / Dyspozytor",
        badgeId: "5624",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "wojtekxrr",
        rank: "Kierowca R-1 \"Woronicza\", Kierowca firm ajencyjnych",
        role: "Kierowca liniowy",
        badgeId: "6151",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "rolnik1312",
        rank: "Kierowca R-2 \"Kleszczowa\", Kierowca R-4 \"Stalowa\"",
        role: "Kierowca liniowy",
        badgeId: "6651",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "ftszz",
        rank: "Kierowca R-2 \"Kleszczowa\", Kierowca firm ajencyjnych",
        role: "Kierowca liniowy",
        badgeId: "6767",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    },
    {
        nick: "vtsf",
        rank: "Zastępca kierownika zajezdni R-2 \"Kleszczowa\", Kierowca R-1 \"Woronicza\", Kierowca R-2 \"Kleszczowa\", Dyspozytor",
        role: "Zastępca kierownika zajezdni R-2 \"Kleszczowa\" / Dyspozytor",
        badgeId: "9432",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    }
];

const aktualnyNick = (localStorage.getItem("nick") || "").trim();

if (!aktualnyNick && window.location.pathname.endsWith("panel.html")) {
    window.location.href = "index.html";
}

function getDriverProfile(nick) {
    const found = DRIVERS.find(
        (d) => d.nick.toLowerCase() === String(nick || "").toLowerCase()
    );

    if (found) {
        return found;
    }

    return {
        nick: nick || "Kierowca",
        rank: "Kierowca",
        role: "Kierowca liniowy",
        badgeId: "Brak",
        status: "Aktywny",
        defaultLinia: "",
        defaultZmiana: "",
        defaultBus: ""
    };
}

function renderDriverProfile() {
    const profile = getDriverProfile(aktualnyNick);

    const userDisplay = document.getElementById("user-display");
    if (userDisplay) userDisplay.innerText = profile.nick;

    const userEl = document.getElementById("user");
    if (userEl) userEl.innerText = `Zalogowany jako: ${profile.nick}`;

    const rankEl = document.getElementById("driverRank");
    if (rankEl) rankEl.innerText = profile.rank;

    const profileNick = document.getElementById("profileNick");
    if (profileNick) profileNick.innerText = profile.nick;

    const profileRole = document.getElementById("profileRole");
    if (profileRole) profileRole.innerText = profile.role;

    const profileId = document.getElementById("profileId");
    if (profileId) profileId.innerText = profile.badgeId || "-";

    const profileStatus = document.getElementById("profileStatus");
    if (profileStatus) profileStatus.innerText = profile.status;

    let loginTime = localStorage.getItem("loginTime");
    if (!loginTime) {
        loginTime = new Date().toLocaleTimeString("pl-PL", {
            hour: "2-digit",
            minute: "2-digit"
        });
        localStorage.setItem("loginTime", loginTime);
    }

    const timeEl = document.getElementById("profileLoginTime");
    if (timeEl) timeEl.innerText = loginTime;
}

function applyScheduleView({ linia, zmiana, autobus, sourceLabel }) {
    const liniaEl = document.getElementById("linia");
    const zmianaEl = document.getElementById("zmiana");
    const busInfoEl = document.getElementById("autobusInfo");
    const busImgEl = document.getElementById("busImage");
    const shiftBadge = document.getElementById("shiftBadge");

    if (!linia) {
        if (liniaEl) liniaEl.innerText = "Linia: Brak przypisanego grafiku";
        if (zmianaEl) zmianaEl.innerText = "Zmiana: Brak zaplanowanej zmiany";
        if (busInfoEl) busInfoEl.innerText = "Wóz: brak przypisania";
        if (shiftBadge) shiftBadge.innerText = "Brak grafiku";
        if (busImgEl) {
            busImgEl.src = "";
            busImgEl.classList.remove("visible");
        }
        return;
    }

    if (liniaEl) liniaEl.innerText = `Linia: ${linia}`;
    if (zmianaEl) zmianaEl.innerText = `Zmiana: ${zmiana || "Nie podano"}`;
    if (busInfoEl) {
        busInfoEl.innerText = autobus ? `Wóz: #${autobus}` : "Wóz: brak przypisania";
    }
    if (shiftBadge) {
        shiftBadge.innerText = sourceLabel || "Przypisano";
    }

    if (busImgEl) {
        if (autobus) {
            busImgEl.src = `bus${autobus}.jpg`;
            busImgEl.classList.add("visible");
            busImgEl.onerror = () => {
                busImgEl.classList.remove("visible");
            };
        } else {
            busImgEl.src = "";
            busImgEl.classList.remove("visible");
        }
    }
}

async function pokazGrafik() {
    const profile = getDriverProfile(aktualnyNick);
    if (!aktualnyNick) return;

    try {
        console.log("Pobieram grafik dla:", aktualnyNick);
        const res = await fetch("/grafik/" + encodeURIComponent(aktualnyNick));

        if (!res.ok) {
            throw new Error("Brak odpowiedzi z /grafik");
        }

        const g = await res.json();
        console.log("Dane z bazy:", g);

        if (g && g.linia) {
            applyScheduleView({
                linia: g.linia,
                zmiana: g.zmiana,
                autobus: g.autobus,
                sourceLabel: "Z bazy"
            });
            return;
        }
    } catch (e) {
        console.log("Fallback grafiku (brak wpisu w bazie lub offline):", e.message);
    }

    applyScheduleView({
        linia: profile.defaultLinia,
        zmiana: profile.defaultZmiana,
        autobus: profile.defaultBus,
        sourceLabel: profile.defaultLinia ? "Profil kierowcy" : "Brak grafiku"
    });
}

function showTab(tab) {
    ["home", "grafik", "admin"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });

    const target = document.getElementById(tab);
    if (target) target.style.display = "block";
}

function logout() {
    localStorage.removeItem("nick");
    localStorage.removeItem("loginTime");
    window.location.href = "index.html";
}

async function zapiszGrafik() {
    console.log("klik zapis 🔥");

    const nickInput = document.getElementById("adminNick");
    const liniaInput = document.getElementById("adminLinia");
    const zmianaInput = document.getElementById("adminZmiana");
    const busInput = document.getElementById("adminBus");
    const statusEl = document.getElementById("adminStatus");

    const nick = nickInput ? nickInput.value.trim() : "";
    const linia = liniaInput ? liniaInput.value.trim() : "";
    const zmiana = zmianaInput ? zmianaInput.value.trim() : "";
    const autobus = busInput ? busInput.value.trim() : "";

    try {
        const res = await fetch("/grafik", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nick, linia, zmiana, autobus })
        });

        const data = await res.json();
        console.log("ODPOWIEDŹ:", data);

        if (statusEl) {
            statusEl.innerText = "Zapisano w bazie 🔥";
        }

        if (nick.toLowerCase() === aktualnyNick.toLowerCase()) {
            await pokazGrafik();
        }
    } catch (e) {
        console.log("Błąd zapisu:", e);
    }

    if (nickInput) nickInput.value = "";
    if (liniaInput) liniaInput.value = "";
    if (zmianaInput) zmianaInput.value = "";
    if (busInput) busInput.value = "";
}

// Menu mobilne
const sidebarEl = document.getElementById("sidebar");
const menuToggleEl = document.getElementById("menuToggle");
const backdropEl = document.getElementById("sidebarBackdrop");

if (sidebarEl && menuToggleEl && backdropEl) {
    const setMenu = (open) => {
        sidebarEl.classList.toggle("open", open);
        backdropEl.classList.toggle("open", open);
    };

    menuToggleEl.addEventListener("click", () => {
        setMenu(!sidebarEl.classList.contains("open"));
    });
    backdropEl.addEventListener("click", () => setMenu(false));
    sidebarEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => setMenu(false));
    });
}

// Start
renderDriverProfile();
pokazGrafik();