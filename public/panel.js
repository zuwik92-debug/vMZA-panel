console.log("JS działa 🔥");

const aktualnyNick = localStorage.getItem("nick");
console.log("Aktualny nick:", aktualnyNick);

const userEl = document.getElementById("user");
if (userEl && aktualnyNick) {
    userEl.innerText = "Zalogowany jako: " + aktualnyNick;
}

async function pokazGrafik() {
    const liniaEl = document.getElementById("linia");
    const zmianaEl = document.getElementById("zmiana");
    const busImgEl = document.getElementById("busImage");

    if (!aktualnyNick || (!liniaEl && !zmianaEl && !busImgEl)) {
        return;
    }

    try {
        console.log("Pobieram grafik dla:", aktualnyNick);
        const res = await fetch("/grafik/" + encodeURIComponent(aktualnyNick));
        const g = await res.json();
        console.log("Dane z bazy:", g);

        if (!g || !g.linia) {
            if (liniaEl) liniaEl.innerText = "Brak grafiku";
            if (zmianaEl) zmianaEl.innerText = "";
            if (busImgEl) busImgEl.src = "";
            return;
        }

        if (liniaEl) liniaEl.innerText = "Linia: " + g.linia;
        if (zmianaEl) zmianaEl.innerText = "Zmiana: " + g.zmiana;
        if (busImgEl) {
            busImgEl.src = g.autobus ? "bus" + g.autobus + ".jpg" : "";
        }
    } catch (e) {
        console.log("Błąd pobierania:", e);
    }
}

pokazGrafik();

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
    window.location.href = "index.html";
}

async function zapiszGrafik() {
    console.log("klik zapis 🔥");

    const nickInput = document.getElementById("adminNick");
    const liniaInput = document.getElementById("adminLinia");
    const zmianaInput = document.getElementById("adminZmiana");
    const busInput = document.getElementById("adminBus");
    const statusEl = document.getElementById("adminStatus");

    const nick = nickInput ? nickInput.value : "";
    const linia = liniaInput ? liniaInput.value : "";
    const zmiana = zmianaInput ? zmianaInput.value : "";
    const autobus = busInput ? busInput.value : "";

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

        if (nick === aktualnyNick) {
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

// Obsługa menu mobilnego (jeśli na stronie są odpowiednie elementy)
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