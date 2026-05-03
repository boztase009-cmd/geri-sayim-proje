const btnBaslat = document.getElementById("baslat");
const btnDuraklat = document.getElementById("duraklat");
const btnSifirla = document.getElementById("sifirla");

const tarih = document.getElementById("tarih");
const saat = document.getElementById("saat");

const sayac = document.getElementById("sayac");

const ust = document.querySelector(".ust");
const alt = document.querySelector(".alt");
const akan = document.getElementById("akan");

let interval = null;
let hedefZaman = null;
let toplamSure = null;
let kalanSure = null;

const format = (s) => s < 10 ? "0" + s : s;

function guncelle() {
    const simdi = new Date().getTime();
    const fark = hedefZaman - simdi;

    if (fark <= 0) {
        sayac.textContent = "Süre doldu!";
        clearInterval(interval);

        ust.style.height = "0%";
        alt.style.height = "100%";

        // 🔴 akışı durdur
        akan.style.display = "none";
        return;
    }

    kalanSure = fark;

    const gun = Math.floor(fark / (1000*60*60*24));
    const saatDeger = Math.floor((fark / (1000*60*60)) % 24);
    const dk = Math.floor((fark / (1000*60)) % 60);
    const sn = Math.floor((fark / 1000) % 60);

    sayac.textContent =
        `Süre: ${gun}g ${format(saatDeger)}s ${format(dk)}dk ${format(sn)}sn`;

    const yuzde = (fark / toplamSure) * 100;

    ust.style.height = yuzde + "%";
    alt.style.height = (100 - yuzde) + "%";
}

btnBaslat.addEventListener("click", () => {

    if (!tarih.value || !saat.value) {
        sayac.textContent = "Tarih ve saat seç!";
        return;
    }

    if (!hedefZaman) {
        hedefZaman = new Date(tarih.value + "T" + saat.value).getTime();

        if (hedefZaman <= new Date().getTime()) {
            sayac.textContent = "Geçerli tarih seç!";
            return;
        }

        toplamSure = hedefZaman - new Date().getTime();
    }

    if (kalanSure) {
        hedefZaman = new Date().getTime() + kalanSure;
    }

    akan.style.display = "block";

    clearInterval(interval);
    interval = setInterval(guncelle, 1000);
});

btnDuraklat.addEventListener("click", () => {
    clearInterval(interval);
});

btnSifirla.addEventListener("click", () => {
    clearInterval(interval);

    interval = null;
    hedefZaman = null;
    toplamSure = null;
    kalanSure = null;

    tarih.value = "";
    saat.value = "";

    sayac.textContent = "Süre: --";

    ust.style.height = "100%";
    alt.style.height = "0%";

    akan.style.display = "block";
});