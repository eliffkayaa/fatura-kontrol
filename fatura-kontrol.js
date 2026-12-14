const TOLERANS = 1;

// CSV alanlarını virgül ve çift tırnak kurallarına göre ayrıştırır.
function csvOku(metin) {
    const satirlar = [];
    let satir = [];
    let alan = "";
    let tirnakIcinde = false;

    for (let i = 0; i < metin.length; i += 1) {
        const karakter = metin[i];
        if (karakter === '"') {
            if (tirnakIcinde && metin[i + 1] === '"') {
                alan += '"';
                i += 1;
            } else {
                tirnakIcinde = !tirnakIcinde;
            }
        } else if (karakter === "," && !tirnakIcinde) {
            satir.push(alan.trim());
            alan = "";
        } else if ((karakter === "\n" || karakter === "\r") && !tirnakIcinde) {
            if (karakter === "\r" && metin[i + 1] === "\n") i += 1;
            satir.push(alan.trim());
            if (satir.some(deger => deger !== "")) satirlar.push(satir);
            satir = [];
            alan = "";
        } else {
            alan += karakter;
        }
    }

    if (alan !== "" || satir.length > 0) {
        satir.push(alan.trim());
        if (satir.some(deger => deger !== "")) satirlar.push(satir);
    }

    if (satirlar.length === 0) return [];
    const basliklar = satirlar[0].map((baslik, index) =>
        index === 0 ? baslik.replace(/^\uFEFF/, "") : baslik
    );
    return satirlar.slice(1).map(degerler => Object.fromEntries(
        basliklar.map((baslik, index) => [baslik, degerler[index] ?? ""])
    ));
}

function anahtar(deger) {
    return (deger ?? "").trim().toLocaleLowerCase("tr-TR");
}

function sayiyaCevir(deger) {
    if (deger === undefined || deger === null) return NaN;

    const metin = String(deger).trim();
    if (metin === "") return NaN;

    // Virgül varsa Türkçe biçimde nokta binlik, virgül ondalık ayıracıdır.
    if (metin.includes(",")) {
        return Number(metin.replace(/\./g, "").replace(",", "."));
    }

    // Virgülsüz biçimde sondaki 1-2 basamağı ondalık, 3 basamağı binlik kabul et.
    if (/\.\d{1,2}$/.test(metin)) return Number(metin);
    return Number(metin.replace(/\./g, ""));
}

function mukerrerKontrolEt(faturalar) {
    const hatalar = [];
    const ikiliKontroller = new Set();
    const konteynerIkilileri = new Set();

    faturalar.forEach((fatura, index) => {
        faturalar.slice(index + 1).forEach(digerFatura => {
            if (fatura.gonderen_firma === digerFatura.gonderen_firma &&
                fatura.fatura_no === digerFatura.fatura_no) {
                const anahtarDegeri = `${fatura.gonderen_firma}|${fatura.fatura_no}`;
                if (!ikiliKontroller.has(anahtarDegeri)) {
                    hatalar.push({
                        fatura_no: fatura.fatura_no,
                        gonderen_firma: fatura.gonderen_firma,
                        kural_adi: "Mükerrer fatura",
                        beklenen_deger: "Aynı firma ve fatura numarası tek kayıt olmalı",
                        gerceklesen_deger: `${fatura.gonderen_firma} / ${fatura.fatura_no} tekrar ediyor`
                    });
                    ikiliKontroller.add(anahtarDegeri);
                }
            }
            if (fatura.konteyner_no && fatura.konteyner_no === digerFatura.konteyner_no &&
                fatura.fatura_no !== digerFatura.fatura_no) {
                const faturaNumaralari = [fatura.fatura_no, digerFatura.fatura_no].sort();
                const konteynerAnahtari = JSON.stringify([fatura.konteyner_no, ...faturaNumaralari]);
                if (!konteynerIkilileri.has(konteynerAnahtari)) {
                    hatalar.push({
                        fatura_no: fatura.fatura_no,
                        gonderen_firma: fatura.gonderen_firma,
                        kural_adi: "Olası mükerrer konteyner",
                        beklenen_deger: "Konteyner farklı fatura numaralarında kullanılmamalı",
                        gerceklesen_deger: `${fatura.konteyner_no}: ${faturaNumaralari[0]} ve ${faturaNumaralari[1]}`
                    });
                    konteynerIkilileri.add(konteynerAnahtari);
                }
            }
        });
    });

    return hatalar;
}

function fiyatKontrolEt(faturalar, kurallar) {
    const hatalar = [];
    const hataEkle = (fatura, kuralAdi, beklenen, gerceklesen) => {
        hatalar.push({
            fatura_no: fatura.fatura_no,
            gonderen_firma: fatura.gonderen_firma,
            kural_adi: kuralAdi,
            beklenen_deger: beklenen,
            gerceklesen_deger: gerceklesen
        });
    };

    faturalar.forEach(fatura => {
        const konteynerKurallari = kurallar.filter(kayit =>
            anahtar(kayit.firma_adi) === anahtar(fatura.gonderen_firma) &&
            anahtar(kayit.tasima_turu) === anahtar(fatura.tasima_turu)
        );

        if (anahtar(fatura.tasima_turu) === anahtar("Deniz") &&
            konteynerKurallari.length > 0 &&
            !konteynerKurallari.some(kayit =>
                anahtar(kayit.konteyner_boyutu) === anahtar(fatura.konteyner_boyutu)
            )) {
            hataEkle(fatura, "Konteyner boyutu", "Fiyat listesinde tanımlı konteyner boyutu", fatura.konteyner_boyutu);
            return;
        }

        const kural = kurallar.find(kayit =>
            anahtar(kayit.firma_adi) === anahtar(fatura.gonderen_firma) &&
            anahtar(kayit.tasima_turu) === anahtar(fatura.tasima_turu) &&
            (anahtar(fatura.tasima_turu) !== anahtar("Deniz") ||
                anahtar(kayit.konteyner_boyutu) === anahtar(fatura.konteyner_boyutu))
        );

        if (!kural) {
            hataEkle(fatura, "Fiyat kuralı bulunamadı", "Firma/taşıma türü/konteyner boyutu eşleşmesi", "Eşleşme yok");
            return;
        }

        [
            {
                alan: "faturadaki_tasima_ucreti",
                beklenenAlan: Object.keys(kural).find(alan => alan.startsWith("anlasmal") && alan.endsWith("_tasima_ucreti")),
                ad: "Taşıma ücreti"
            },
            {
                alan: "faturadaki_ek_ucret",
                beklenenAlan: "beklenen_ek_ucret",
                ad: "Ek ücret"
            },
            {
                alan: "kdv_orani",
                beklenenAlan: "beklenen_kdv_orani",
                ad: "KDV oranı",
                tolerans: 0
            }
        ].forEach(kontrol => {
            const beklenen = sayiyaCevir(kural[kontrol.beklenenAlan]);
            const gerceklesen = sayiyaCevir(fatura[kontrol.alan]);
            if (!Number.isFinite(beklenen) || !Number.isFinite(gerceklesen)) {
                hataEkle(fatura, kontrol.ad, kural[kontrol.beklenenAlan], fatura[kontrol.alan]);
            } else if (Math.abs(gerceklesen - beklenen) > (kontrol.tolerans ?? TOLERANS)) {
                hataEkle(fatura, kontrol.ad, beklenen, gerceklesen);
            }
        });

        const tasimaUcreti = sayiyaCevir(fatura.faturadaki_tasima_ucreti);
        const ekUcret = sayiyaCevir(fatura.faturadaki_ek_ucret);
        const beklenenKdvOrani = sayiyaCevir(kural.beklenen_kdv_orani);
        const kdvTutari = sayiyaCevir(fatura.kdv_tutari);
        const faturaToplami = sayiyaCevir(fatura.fatura_toplami);
        const matrah = tasimaUcreti + ekUcret;
        const beklenenKdvTutari = matrah * beklenenKdvOrani / 100;
        const beklenenToplam = matrah + beklenenKdvTutari;

        if (!Number.isFinite(beklenenKdvTutari) || !Number.isFinite(kdvTutari)) {
            hataEkle(fatura, "KDV tutarı", beklenenKdvTutari, fatura.kdv_tutari);
        } else if (Math.abs(kdvTutari - beklenenKdvTutari) > TOLERANS) {
            hataEkle(fatura, "KDV tutarı", beklenenKdvTutari, kdvTutari);
        }

        if (!Number.isFinite(beklenenToplam) || !Number.isFinite(faturaToplami)) {
            hataEkle(fatura, "Fatura toplamı", beklenenToplam, fatura.fatura_toplami);
        } else if (Math.abs(faturaToplami - beklenenToplam) > TOLERANS) {
            hataEkle(fatura, "Fatura toplamı", beklenenToplam, faturaToplami);
        }
    });

    return hatalar;
}

function tumKontrolleriCalistir(faturalar, kurallar) {
    const hatalar = [];
    hatalar.push(...mukerrerKontrolEt(faturalar));
    hatalar.push(...fiyatKontrolEt(faturalar, kurallar));
    return hatalar;
}

const faturaSutunlari = [
    "fatura_no",
    "gonderen_firma",
    "tasima_turu",
    "konteyner_no",
    "konteyner_boyutu",
    "faturadaki_tasima_ucreti",
    "faturadaki_ek_ucret",
    "kdv_orani",
    "kdv_tutari",
    "fatura_toplami"
];

const faturaFormu = document.querySelector("#invoice-form");
const faturaDosyaAlani = document.querySelector("#invoice-file");
const kontrolDugmesi = document.querySelector("#check-button");
const durumAlani = document.querySelector("#status");
const sonucBolumu = document.querySelector("#results");
const ozetAlani = document.querySelector("#summary");
const bosSonucMesaji = document.querySelector("#empty-results");
const bulguTablosuAlani = document.querySelector("#findings-container");
const filtreAlani = document.querySelector(".filter-bar");
const bulguListesi = document.querySelector("#findings-body");
const bulguAramaAlani = document.querySelector("#finding-search");
const hataTuruFiltresi = document.querySelector("#finding-type");
const filtreSayaci = document.querySelector("#filter-count");

function bulgulariFiltrele() {
    const arama = bulguAramaAlani.value.trim().toLocaleLowerCase("tr-TR");
    const hataTuru = hataTuruFiltresi.value;
    const satirlar = [...bulguListesi.querySelectorAll("tr")];
    let gorunen = 0;

    satirlar.forEach(satir => {
        const hucreler = [...satir.cells];
        const tumMetin = satir.textContent.toLocaleLowerCase("tr-TR");
        const turEslesiyor = !hataTuru || hucreler[2]?.textContent === hataTuru;
        const aramaEslesiyor = !arama || tumMetin.includes(arama);
        const eslesiyor = hucreler.length > 1 && turEslesiyor && aramaEslesiyor;
        satir.hidden = !eslesiyor;
        if (eslesiyor) gorunen += 1;
    });

    filtreSayaci.textContent = `${gorunen} / ${satirlar.length} bulgu gösteriliyor`;
}

bulguAramaAlani.addEventListener("input", bulgulariFiltrele);
hataTuruFiltresi.addEventListener("change", bulgulariFiltrele);

function durumGoster(mesaj, tur = "") {
    durumAlani.textContent = mesaj;
    durumAlani.dataset.kind = tur;
}

function degeriGoster(deger) {
    if (deger === undefined || deger === null || deger === "") return "—";
    if (typeof deger === "number" && Number.isFinite(deger)) {
        return new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(deger);
    }
    return String(deger);
}

function birimliDegeriGoster(deger, kuralAdi, farkMi = false) {
    const sayi = sayiyaCevir(deger);
    if (!Number.isFinite(sayi)) return degeriGoster(deger);

    const bicimliSayi = degeriGoster(sayi);
    if (kuralAdi === "KDV oranı") {
        return farkMi ? `${bicimliSayi} yüzde puan` : `${bicimliSayi}%`;
    }
    return `${bicimliSayi} TL`;
}

function farkiGoster(beklenen, gerceklesen, kuralAdi) {
    const beklenenSayi = sayiyaCevir(beklenen);
    const gerceklesenSayi = sayiyaCevir(gerceklesen);
    if (!Number.isFinite(beklenenSayi) || !Number.isFinite(gerceklesenSayi)) return "—";
    return birimliDegeriGoster(gerceklesenSayi - beklenenSayi, kuralAdi, true);
}

function sonuclariGoster(faturalar, hatalar) {
    ozetAlani.replaceChildren();
    bulguListesi.replaceChildren();
    hataTuruFiltresi.replaceChildren();
    const tumTurler = document.createElement("option");
    tumTurler.value = "";
    tumTurler.textContent = "Tüm hata türleri";
    hataTuruFiltresi.appendChild(tumTurler);
    bulguAramaAlani.value = "";

    const sayac = document.createElement("strong");
    sayac.textContent = `${faturalar.length} fatura kontrol edildi`;
    const rozet = document.createElement("span");
    rozet.className = hatalar.length === 0 ? "badge" : "badge has-findings";
    const hataliFaturaSayisi = new Set(
    hatalar.map(hata => hata.fatura_no)
).size;

rozet.textContent = `${hataliFaturaSayisi} hatalı fatura (${hatalar.length} bulgu)`;
    ozetAlani.append(sayac, rozet);

    if (hatalar.length === 0) {
        bosSonucMesaji.hidden = false;
        bulguTablosuAlani.hidden = true;
        filtreAlani.hidden = true;
        filtreSayaci.hidden = true;
        sonucBolumu.hidden = false;
        return;
}

    bosSonucMesaji.hidden = true;
    bulguTablosuAlani.hidden = false;
    filtreAlani.hidden = false;
    filtreSayaci.hidden = false;

    hatalar.forEach(hata => {
    const satir = document.createElement("tr");

    const ilgiliFatura = faturalar.find(
        fatura => fatura.fatura_no === hata.fatura_no &&
            fatura.gonderen_firma === hata.gonderen_firma
    );
    const faturaFirmasi = hata.gonderen_firma || ilgiliFatura?.gonderen_firma || "Firma belirtilmedi";

    const degerler = [
        `${hata.fatura_no || "Belirtilmedi"} (${faturaFirmasi})`,
        faturaFirmasi,
        hata.kural_adi,
        birimliDegeriGoster(hata.beklenen_deger, hata.kural_adi),
        birimliDegeriGoster(hata.gerceklesen_deger, hata.kural_adi),
        farkiGoster(hata.beklenen_deger, hata.gerceklesen_deger, hata.kural_adi)
    ];

    degerler.forEach(deger => {
        const hucre = document.createElement("td");
        hucre.textContent = deger;
        satir.appendChild(hucre);
    });

    bulguListesi.appendChild(satir);
});

    const hataTurleri = [...new Set(hatalar.map(hata => hata.kural_adi))].sort((a, b) =>
        a.localeCompare(b, "tr-TR")
    );
    hataTurleri.forEach(tur => {
        const secenek = document.createElement("option");
        secenek.value = tur;
        secenek.textContent = tur;
        hataTuruFiltresi.appendChild(secenek);
    });
    bulgulariFiltrele();


    sonucBolumu.hidden = false;
}

faturaFormu.addEventListener("submit", async olay => {
    olay.preventDefault();
    const dosya = faturaDosyaAlani.files[0];

    if (!dosya) {
        durumGoster("Lütfen faturalarınızı içeren bir CSV dosyası seç.", "error");
        faturaDosyaAlani.focus();
        return;
    }

    if (!dosya.name.toLocaleLowerCase("tr-TR").endsWith(".csv")) {
        durumGoster("Seçilen dosya CSV değil. Lütfen faturalarınızı içeren .csv dosyasını seç.", "error");
        faturaDosyaAlani.focus();
        return;
    }

    kontrolDugmesi.disabled = true;
    sonucBolumu.hidden = true;
    durumGoster("Dosyalar okunuyor ve faturalar kontrol ediliyor…");

    try {
        const [faturaMetni, kuralYaniti] = await Promise.all([
            dosya.text(),
            fetch("karsilastirma.csv").then(response => {
                if (!response.ok) throw new Error(`karsilastirma.csv okunamadı (${response.status})`);
                return response.text();
            })
        ]);

        const faturalar = csvOku(faturaMetni);
        if (faturalar.length === 0) {
            throw new Error("Dosyada okunabilir fatura satırı bulunamadı. CSV dosyasının boş olmadığını ve başlık satırı içerdiğini kontrol et.");
        }

        const mevcutSutunlar = Object.keys(faturalar[0]);
        const eksikSutunlar = faturaSutunlari.filter(sutun => !mevcutSutunlar.includes(sutun));
        if (eksikSutunlar.length > 0) {
            throw new Error(`Seçilen dosya faturalar CSV'si gibi görünmüyor. Eksik sütunlar: ${eksikSutunlar.join(", ")}`);
        }

        const kurallar = csvOku(kuralYaniti);
        if (kurallar.length === 0) {
            throw new Error("karsilastirma.csv içinde okunabilir fiyat kuralı bulunamadı.");
        }

        const hatalar = tumKontrolleriCalistir(faturalar, kurallar);
        sonuclariGoster(faturalar, hatalar);
        durumGoster("Kontrol tamamlandı.", "success");
        console.log("Fatura kontrolü bulguları:", hatalar);
        console.log(`Kontrol tamamlandı: ${faturalar.length} fatura, ${hatalar.length} toplam bulgu (tolerans: ${TOLERANS} TL).`);
    } catch (hata) {
        sonucBolumu.hidden = true;
        durumGoster(hata.message || "Dosyalar okunurken beklenmeyen bir hata oluştu.", "error");
        console.error("Fatura kontrolü yapılamadı:", hata);
    } finally {
        kontrolDugmesi.disabled = false;
    }
});
