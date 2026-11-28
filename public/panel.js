console.log("JS działa 🔥");

// 🆕 NOWA LISTA KIEROWCÓW (wpisz tutaj aktualnych kierowców zamiast starych)
const DRIVERS = [
    {
        nick: "Maciek",
        rank: "Kierowca",
        role: "Kierowca liniowy",
        badgeId: "VMZA-101",
        status: "Na służbie",
        defaultLinia: "116",
        defaultZmiana: "A (05:10 - 13:25)",
        defaultBus: ""
    },
    {
        nick: "Kamil",
        rank: "Dyspozytor",
        role: "Dyspozytor ruchu",
        badgeId: "VMZA-010",
        status: "Dostępny",
        defaultLinia: "-",
        defaultZmiana: "Dyżur centrali",
        defaultBus: ""
    }
    // Dodawaj kolejnych kierowców według tego samego wzoru:
    // {
    //     nick: "NowyNick",
    //     rank: "Kierowca",
    //     role: "Kierowca liniowy",
    //     badgeId: "VMZA-102",
    //     status: "Aktywny",
    //     defaultLinia: "180",
    //     defaultZmiana: "B (13:30 - 21:45)",
    //     defaultBus: ""
    // }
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
        badgeId: "VMZA-NEW",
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
    if (userEl) userEl.innerText = `Zalogowany jako: ${profile.nick} (${profile.rank})`;

    const rankEl = document.getElementById("driverRank");
    if (rankEl) rankEl.innerText = profile.rank;

    const profileNick = document.getElementById("profileNick");
    if (profileNick) profileNick.innerText = profile.nick;

    const profileRole = document.getElementById("profileRole");
    if (profileRole) profileRole.innerText = profile.role;

    const profileId = document.getElementById("profileId");
    if (profileId) profileId.innerText = profile.badgeId;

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

    // Jeśli baza nie zwróciła grafiku, użyj domyślnego z karty nowego kierowcy (jeśli jest)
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