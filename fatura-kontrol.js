const TOLERANS = 1;
// Proje varsayımları: yerel kara yolu yük taşımacılığı, 2/10 tevkifat.
// Eşik, işlem tarihindeki mevzuata göre yıllık güncellenmelidir.
const TEVKIFAT_AYARLARI = {
    kdvDahilSinirTL: 12000,
    oranlar: { kara: 0.2, deniz: 0, hava: 0 },
    oranToleransi: 0.0001,
    tutarToleransiTL: 0.01
};

function parayaYuvarla(tutar) {
    return Math.round((tutar + Number.EPSILON) * 100) / 100;
}

// CSV ayırıcısını başlık satırından seçer, sonra alanları tırnak kurallarıyla ayrıştırır.
function csvOku(metin) {
    let virguller = 0;
    let noktaliVirguller = 0;
    let baslikTirnakIcinde = false;
    for (let i = 0; i < metin.length && metin[i] !== "\n" && metin[i] !== "\r"; i += 1) {
        if (metin[i] === '"') {
            if (baslikTirnakIcinde && metin[i + 1] === '"') i += 1;
            else baslikTirnakIcinde = !baslikTirnakIcinde;
        } else if (!baslikTirnakIcinde && metin[i] === ",") virguller += 1;
        else if (!baslikTirnakIcinde && metin[i] === ";") noktaliVirguller += 1;
    }
    const ayirici = noktaliVirguller > virguller ? ";" : ",";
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
        } else if (karakter === ayirici && !tirnakIcinde) {
            satir.push(alan);
            alan = "";
        } else if ((karakter === "\n" || karakter === "\r") && !tirnakIcinde) {
            if (karakter === "\r" && metin[i + 1] === "\n") i += 1;
            satir.push(alan);
            if (satir.some(deger => deger !== "")) satirlar.push(satir);
            satir = [];
            alan = "";
        } else {
            alan += karakter;
        }
    }

    if (alan !== "" || satir.length > 0) {
        satir.push(alan);
        if (satir.some(deger => deger !== "")) satirlar.push(satir);
    }

    if (satirlar.length === 0) return [];
    const basliklar = satirlar[0].map((baslik, index) =>
        (index === 0 ? baslik.replace(/^\uFEFF/, "") : baslik).trim()
    );
    return satirlar.slice(1).map(degerler => Object.fromEntries(
        basliklar.map((baslik, index) => [
            baslik,
            baslik === "odeme_durumu" ? (degerler[index] ?? "") : (degerler[index] ?? "").trim()
        ])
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
            const firmaAnahtari = anahtar(fatura.gonderen_firma);
            const faturaNoAnahtari = anahtar(fatura.fatura_no);
            if (firmaAnahtari && faturaNoAnahtari &&
                firmaAnahtari === anahtar(digerFatura.gonderen_firma) &&
                faturaNoAnahtari === anahtar(digerFatura.fatura_no)) {
                const anahtarDegeri = JSON.stringify([firmaAnahtari, faturaNoAnahtari]);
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

function gecmisFaturaKontrolEt(faturalar, gecmisFaturalar) {
    const bulunanlar = [];
    const bulunanAnahtarlar = new Set();

    faturalar.forEach(fatura => {
        const firmaAnahtari = anahtar(fatura.gonderen_firma);
        const faturaNoAnahtari = anahtar(fatura.fatura_no);
        if (!firmaAnahtari || !faturaNoAnahtari) return;
        const gecmisKaydi = gecmisFaturalar.find(kayit =>
            anahtar(kayit.firma_adi) === firmaAnahtari &&
            anahtar(kayit.fatura_no) === faturaNoAnahtari &&
            anahtar(kayit.fatura_tarihi) === anahtar(fatura.fatura_tarihi) &&
            kayit.odeme_durumu === "Ödendi"
        );
        if (!gecmisKaydi) return;

        const kayitAnahtari = JSON.stringify([firmaAnahtari, faturaNoAnahtari]);
        if (bulunanAnahtarlar.has(kayitAnahtari)) return;
        bulunanAnahtarlar.add(kayitAnahtari);
        bulunanlar.push({
            fatura_no: fatura.fatura_no,
            gonderen_firma: fatura.gonderen_firma,
            kural_adi: "Mükerrer fatura (geçmişte ödendi)",
            beklenen_deger: `Ödeme durumu: ${gecmisKaydi.odeme_durumu}`,
            gerceklesen_deger: `Geçmiş fatura tarihi: ${gecmisKaydi.fatura_tarihi || "Belirtilmedi"}`
        });
    });

    return bulunanlar;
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

        const konteynerBoyutuGecersiz = anahtar(fatura.tasima_turu) === anahtar("Deniz") &&
            konteynerKurallari.length > 0 &&
            !konteynerKurallari.some(kayit =>
                anahtar(kayit.konteyner_boyutu) === anahtar(fatura.konteyner_boyutu)
            );

        if (konteynerBoyutuGecersiz) {
            hataEkle(fatura, "Konteyner boyutu", "Fiyat listesinde tanımlı konteyner boyutu", fatura.konteyner_boyutu);
        }

        const bulunanKural = kurallar.find(kayit =>
            anahtar(kayit.firma_adi) === anahtar(fatura.gonderen_firma) &&
            anahtar(kayit.tasima_turu) === anahtar(fatura.tasima_turu) &&
            (anahtar(fatura.tasima_turu) !== anahtar("Deniz") ||
                anahtar(kayit.konteyner_boyutu) === anahtar(fatura.konteyner_boyutu))
        );
        const kural = bulunanKural ?? (
            konteynerBoyutuGecersiz && konteynerKurallari.length === 1
                ? konteynerKurallari[0]
                : undefined
        );

        if (!kural && !konteynerBoyutuGecersiz) {
            hataEkle(fatura, "Fiyat kuralı bulunamadı", "Firma/taşıma türü/konteyner boyutu eşleşmesi", "Eşleşme yok");
        }

        if (kural) {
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
        }

        const tasimaUcreti = sayiyaCevir(fatura.faturadaki_tasima_ucreti);
        const ekUcret = sayiyaCevir(fatura.faturadaki_ek_ucret);
        const beklenenKdvOrani = kural ? sayiyaCevir(kural.beklenen_kdv_orani) : NaN;
        const kdvTutari = sayiyaCevir(fatura.kdv_tutari);
        const faturaToplami = sayiyaCevir(fatura.fatura_toplami);
        const matrah = tasimaUcreti + ekUcret;
        const beklenenKdvTutari = Number.isFinite(matrah) && Number.isFinite(beklenenKdvOrani)
            ? parayaYuvarla(matrah * beklenenKdvOrani / 100)
            : NaN;
        const beklenenToplam = Number.isFinite(beklenenKdvTutari)
            ? parayaYuvarla(matrah + beklenenKdvTutari)
            : NaN;

        // Önce KDV doğrulanır; tevkifat hesabında hatalı bildirilen KDV yerine
        // fiyat kuralından hesaplanan KDV kullanılarak zincirleme hata önlenir.
        if (kural) {
            if (!Number.isFinite(beklenenKdvTutari) || !Number.isFinite(kdvTutari)) {
                hataEkle(fatura, "KDV tutarı", beklenenKdvTutari, fatura.kdv_tutari);
            } else if (Math.abs(kdvTutari - beklenenKdvTutari) > TOLERANS) {
                hataEkle(fatura, "KDV tutarı", beklenenKdvTutari, kdvTutari);
            }
        }

        const tevkifatOrani = sayiyaCevir(fatura.tevkifat_orani);
        const tevkifatTutari = sayiyaCevir(fatura.tevkifat_tutari);
        const tasimaTuru = anahtar(fatura.tasima_turu);
        const uygulanabilirOran = TEVKIFAT_AYARLARI.oranlar[tasimaTuru] ?? 0;
        const esikBedeli = Number.isFinite(faturaToplami) ? faturaToplami : beklenenToplam;
        const tevkifatGerekli = uygulanabilirOran > 0 && Number.isFinite(esikBedeli) &&
            esikBedeli > TEVKIFAT_AYARLARI.kdvDahilSinirTL;
        const beklenenTevkifatOrani = tevkifatGerekli ? uygulanabilirOran : 0;
        const tevkifataEsasKdv = Number.isFinite(beklenenKdvTutari) ? beklenenKdvTutari : kdvTutari;
        const beklenenTevkifatTutari = tevkifatGerekli && Number.isFinite(tevkifataEsasKdv)
            ? parayaYuvarla(tevkifataEsasKdv * uygulanabilirOran)
            : tevkifatGerekli ? NaN : 0;

        if (!Number.isFinite(tevkifatOrani) ||
            Math.abs(tevkifatOrani - beklenenTevkifatOrani) > TEVKIFAT_AYARLARI.oranToleransi) {
            hataEkle(fatura, "Tevkifat oranı", beklenenTevkifatOrani, fatura.tevkifat_orani);
        }
        if (!Number.isFinite(tevkifatTutari) || !Number.isFinite(beklenenTevkifatTutari) ||
            Math.abs(tevkifatTutari - beklenenTevkifatTutari) > TEVKIFAT_AYARLARI.tutarToleransiTL) {
            hataEkle(fatura, "Tevkifat tutarı", beklenenTevkifatTutari, fatura.tevkifat_tutari);
        }

        if (kural) {
            if (!Number.isFinite(beklenenToplam) || !Number.isFinite(faturaToplami)) {
                hataEkle(fatura, "Fatura toplamı", beklenenToplam, fatura.fatura_toplami);
            } else if (Math.abs(faturaToplami - beklenenToplam) > TOLERANS) {
                hataEkle(fatura, "Fatura toplamı", beklenenToplam, faturaToplami);
            }
        }
    });

    return hatalar;
}

function tumKontrolleriCalistir(faturalar, kurallar, gecmisFaturalar) {
    const hatalar = [];
    hatalar.push(...mukerrerKontrolEt(faturalar));
    hatalar.push(...gecmisFaturaKontrolEt(faturalar, gecmisFaturalar));
    hatalar.push(...fiyatKontrolEt(faturalar, kurallar));
    return hatalar;
}

const faturaSutunlari = [
    "fatura_no",
    "gonderen_firma",
    "tasima_turu",
    "fatura_tarihi",
    "gelis_tarihi",
    "konteyner_no",
    "konteyner_boyutu",
    "faturadaki_tasima_ucreti",
    "faturadaki_ek_ucret",
    "kdv_orani",
    "kdv_tutari",
    "tevkifat_orani",
    "tevkifat_tutari",
    "fatura_toplami",
    "odeme_durumu"
];

const faturaFormu = document.querySelector("#invoice-form");
const faturaDosyaAlani = document.querySelector("#invoice-file");
const kontrolDugmesi = document.querySelector("#check-button");
const ornekVeriDugmesi = document.querySelector("#example-data-button");
const durumAlani = document.querySelector("#status");
const sonucBolumu = document.querySelector("#results");
const yeniKontrolDugmesi = document.querySelector("#new-check");
const kontrolEdilenSayaci = document.querySelector("#summary-checked");
const hataliFaturaSayaci = document.querySelector("#summary-faulty");
const fazlaOdemeSayaci = document.querySelector("#summary-overpayment");
const hatasizFaturaSayaci = document.querySelector("#summary-clean");
const hataDagilimiAlani = document.querySelector("#summary-distribution");
const odemeBolumu = document.querySelector("#payment-summary");
const yasalTakipKutusu = document.querySelector("#legal-deadline-tracker");
const yasalTakipGruplari = document.querySelector("#legal-deadline-groups");
const yasalAktifSayaci = document.querySelector("#legal-count-active");
const yasalYaklasanSayaci = document.querySelector("#legal-count-approaching");
const yasalDolmusSayaci = document.querySelector("#legal-count-expired");
const odemeTablosuGovdesi = document.querySelector("#payment-body");
const gecmisUyariAlani = document.querySelector("#paid-invoice-alert");
const gecmisUyariListesi = document.querySelector("#paid-invoice-alert-list");
const tumFaturalarBolumu = document.querySelector("#all-invoices");
const tumFaturalarGovdesi = document.querySelector("#all-invoices-body");
const tumFaturaSayaci = document.querySelector("#all-invoice-count");
const bosSonucMesaji = document.querySelector("#empty-results");
const bulguTablosuAlani = document.querySelector("#findings-container");
const filtreAlani = document.querySelector(".filter-bar");
const bulguListesi = document.querySelector("#findings-body");
const bulguAramaAlani = document.querySelector("#finding-search");
const firmaFiltresi = document.querySelector("#finding-company");
const hataTuruFiltresi = document.querySelector("#finding-type");
const filtreSayaci = document.querySelector("#filter-count");
const bulgulariIndirDugmesi = document.querySelector("#download-findings");
const filtreleriTemizleDugmesi = document.querySelector("#clear-filters");
const oncekiSayfaDugmesi = document.querySelector("#page-prev");
const sonrakiSayfaDugmesi = document.querySelector("#page-next");
const sayfaGostergesi = document.querySelector("#page-indicator");
const sayfalamaOzeti = document.querySelector("#pagination-summary");
const sonKontrolZamani = document.querySelector("#last-check-time");
const sonGunSayaci = document.querySelector("#legal-count-last-day");
let gorunenBulguKayitlari = [];
let aktifSayfa = 1;
const sayfaBoyutu = window.matchMedia("(min-width: 900px)").matches ? 12 : 7;
let aktifFaturalar = [];
let aktifHatalar = [];
let bulguSatirlari = [];

function faturaAnahtari(kayit) {
    return JSON.stringify([
        anahtar(kayit.gonderen_firma),
        anahtar(kayit.fatura_no)
    ]);
}

function pozitifFark(beklenen, gerceklesen) {
    const beklenenSayi = sayiyaCevir(beklenen);
    const gerceklesenSayi = sayiyaCevir(gerceklesen);
    return Number.isFinite(beklenenSayi) && Number.isFinite(gerceklesenSayi)
        ? Math.max(0, gerceklesenSayi - beklenenSayi)
        : 0;
}

function fazlaOdemeHesapla(hatalar, faturalar) {
    const faturaGruplari = new Map();
    hatalar.forEach(hata => {
        const anahtarDegeri = faturaAnahtari(hata);
        if (!faturaGruplari.has(anahtarDegeri)) faturaGruplari.set(anahtarDegeri, []);
        faturaGruplari.get(anahtarDegeri).push(hata);
    });

    let toplam = 0;
    faturaGruplari.forEach((faturaHatalari, anahtarDegeri) => {
        const kayitlar = faturalar.filter(fatura => faturaAnahtari(fatura) === anahtarDegeri);
        const fatura = kayitlar[0];
        if (!fatura) return;

        const hataTurleri = new Set(faturaHatalari.map(hata => hata.kural_adi));
        const gecmisMukumerr = hataTurleri.has("Mükerrer fatura (geçmişte ödendi)");
        const dosyaIciMukumerr = hataTurleri.has("Mükerrer fatura");
        if (gecmisMukumerr || dosyaIciMukumerr) {
            const dosyaIciRisk = dosyaIciMukumerr
                ? kayitlar.slice(1).reduce((araToplam, tekrar) => {
                    const faturaTutari = sayiyaCevir(tekrar.fatura_toplami);
                    return Number.isFinite(faturaTutari) ? araToplam + Math.max(0, faturaTutari) : araToplam;
                }, 0)
                : 0;
            // Geçmiş CSV'sinde tutar yok; eşleşen yükleme kaydındaki gerçek toplam kullanılır.
            const gecmisRisk = gecmisMukumerr
                ? kayitlar.map(kayit => sayiyaCevir(kayit.fatura_toplami)).find(Number.isFinite) ?? 0
                : 0;
            toplam += Math.max(dosyaIciRisk, gecmisRisk);
        }

        // Aynı faturanın birden çok kopyasında aynı kalem farkını bir kez say.
        const sayilanFiyatTurleri = new Set();
        faturaHatalari.forEach(hata => {
            if (hata.kural_adi !== "Taşıma ücreti" && hata.kural_adi !== "Ek ücret") return;
            if (sayilanFiyatTurleri.has(hata.kural_adi)) return;
            toplam += pozitifFark(hata.beklenen_deger, hata.gerceklesen_deger);
            sayilanFiyatTurleri.add(hata.kural_adi);
        });

        if (hataTurleri.has("KDV tutarı")) {
            const hata = faturaHatalari.find(kayit => kayit.kural_adi === "KDV tutarı");
            toplam += pozitifFark(hata.beklenen_deger, hata.gerceklesen_deger);
        } else if (hataTurleri.has("KDV oranı")) {
            const matrah = sayiyaCevir(fatura.faturadaki_tasima_ucreti) + sayiyaCevir(fatura.faturadaki_ek_ucret);
            const beklenenOran = sayiyaCevir(faturaHatalari.find(kayit => kayit.kural_adi === "KDV oranı").beklenen_deger);
            const gerceklesenKdv = sayiyaCevir(fatura.kdv_tutari);
            if (Number.isFinite(matrah) && Number.isFinite(beklenenOran) && Number.isFinite(gerceklesenKdv)) {
                toplam += Math.max(0, gerceklesenKdv - matrah * beklenenOran / 100);
            }
        }

        if (hataTurleri.has("Tevkifat tutarı")) {
            const hata = faturaHatalari.find(kayit => kayit.kural_adi === "Tevkifat tutarı");
            // Daha az tevkifat kesilmesi, taşıyıcıya fazla ödeme doğurabilir.
            toplam += pozitifFark(hata.gerceklesen_deger, hata.beklenen_deger);
        }
 
        const fiyatVeyaVergiHatasi = faturaHatalari.some(hata => [
            "Taşıma ücreti", "Ek ücret", "KDV oranı", "KDV tutarı", "Tevkifat oranı", "Tevkifat tutarı"
        ].includes(hata.kural_adi));
        if (hataTurleri.has("Fatura toplamı") && !fiyatVeyaVergiHatasi) {
            const hata = faturaHatalari.find(kayit => kayit.kural_adi === "Fatura toplamı");
            toplam += pozitifFark(hata.beklenen_deger, hata.gerceklesen_deger);
        }
    });

    return parayaYuvarla(toplam);
}

function bulguFazlaOdemeHesapla(hata, hatalar, faturalar) {
    if (hata.kural_adi === "Tevkifat oranı") return 0;

    const faturaHatalari = hatalar.filter(kayit => faturaAnahtari(kayit) === faturaAnahtari(hata));
    const ayniTurHatalari = faturaHatalari.filter(kayit => kayit.kural_adi === hata.kural_adi);
    if (ayniTurHatalari[0] !== hata) return 0;

    const mukerrerHatalari = faturaHatalari.filter(kayit =>
        kayit.kural_adi === "Mükerrer fatura" || kayit.kural_adi === "Mükerrer fatura (geçmişte ödendi)"
    );
    if (mukerrerHatalari.includes(hata)) {
        const gecmisHatasi = mukerrerHatalari.find(kayit => kayit.kural_adi === "Mükerrer fatura (geçmişte ödendi)");
        const birincilMukumerr = gecmisHatasi || mukerrerHatalari[0];
        return hata === birincilMukumerr ? fazlaOdemeHesapla(mukerrerHatalari, faturalar) : 0;
    }

    if (hata.kural_adi === "KDV oranı" && faturaHatalari.some(kayit => kayit.kural_adi === "KDV tutarı")) return 0;
    if (hata.kural_adi === "Fatura toplamı" && faturaHatalari.some(kayit => [
        "Taşıma ücreti", "Ek ücret", "KDV oranı", "KDV tutarı", "Tevkifat oranı", "Tevkifat tutarı"
    ].includes(kayit.kural_adi))) return 0;

    return fazlaOdemeHesapla([hata], faturalar);
}

function kartlariGuncelle(hatalar) {
    const firma = firmaFiltresi.value;
    const arama = bulguAramaAlani.value.trim().toLocaleLowerCase("tr-TR");
    const hataTuru = hataTuruFiltresi.value;
    const gorunenHatalar = hatalar.filter(hata => {
        const firmaUyuyor = !firma || anahtar(hata.gonderen_firma) === firma;
        const turUyuyor = !hataTuru || hata.kural_adi === hataTuru;
        const metin = [hata.fatura_no, hata.gonderen_firma, hata.kural_adi,
            hata.beklenen_deger, hata.gerceklesen_deger].join(" ").toLocaleLowerCase("tr-TR");
        return firmaUyuyor && turUyuyor && (!arama || metin.includes(arama));
    });
    const gorunenFaturaKumesi = new Set(gorunenHatalar.map(faturaAnahtari));
    const tumKayitFiltreleriBos = !hataTuru && !arama;
    const gorunenFaturalar = aktifFaturalar.filter(fatura => {
        const firmaUyuyor = !firma || anahtar(fatura.gonderen_firma) === firma;
        return firmaUyuyor && (tumKayitFiltreleriBos || gorunenFaturaKumesi.has(faturaAnahtari(fatura)));
    });
    const gorunenFaturaKimlikleri = new Set(gorunenFaturalar.map(faturaAnahtari));
    const hataliFaturalar = new Set(gorunenHatalar.map(faturaAnahtari));

    gorunenBulguKayitlari = gorunenHatalar;
    const sayfaSayisi = Math.max(1, Math.ceil(gorunenHatalar.length / sayfaBoyutu));
    aktifSayfa = Math.min(aktifSayfa, sayfaSayisi);
    const sayfaBaslangici = (aktifSayfa - 1) * sayfaBoyutu;

    bulgulariIndirDugmesi.disabled = gorunenHatalar.length === 0;
    kontrolEdilenSayaci.textContent = degeriGoster(gorunenFaturaKimlikleri.size);
    hataliFaturaSayaci.textContent = degeriGoster(hataliFaturalar.size);
    hatasizFaturaSayaci.textContent = degeriGoster(Math.max(0, gorunenFaturaKimlikleri.size - hataliFaturalar.size));
    fazlaOdemeSayaci.textContent = `${degeriGoster(fazlaOdemeHesapla(gorunenHatalar, aktifFaturalar))} TL`;
    hataDagilimiAlani.replaceChildren();
    const dagilim = new Map();
    gorunenHatalar.forEach(hata => dagilim.set(hata.kural_adi, (dagilim.get(hata.kural_adi) || 0) + 1));
    if (dagilim.size === 0) {
        const bos = document.createElement("li");
        bos.className = "summary-empty";
        bos.textContent = "Bulgu yok";
        hataDagilimiAlani.appendChild(bos);
    } else {
        const enYuksekSayi = Math.max(...dagilim.values());
        [...dagilim.entries()].sort(([a], [b]) => a.localeCompare(b, "tr-TR")).forEach(([tur, sayi]) => {
            const satir = document.createElement("li");
            const etiket = document.createElement("span");
            etiket.className = "distribution-label";
            etiket.textContent = tur;
            const miktar = document.createElement("strong");
            miktar.className = "distribution-count";
            miktar.textContent = `${degeriGoster(sayi)} bulgu`;
            const baslik = document.createElement("div");
            baslik.className = "distribution-item-heading";
            baslik.append(etiket, miktar);
            const cubuk = document.createElement("span");
            cubuk.className = "distribution-bar";
            cubuk.setAttribute("role", "img");
            cubuk.setAttribute("aria-label", `${tur}: ${sayi} bulgu`);
            const dolgu = document.createElement("span");
            dolgu.className = "distribution-bar-fill";
            dolgu.style.width = `${Math.max(8, sayi / enYuksekSayi * 100)}%`;
            cubuk.appendChild(dolgu);
            satir.append(baslik, cubuk);
            hataDagilimiAlani.appendChild(satir);
        });
    }

    bulguSatirlari.forEach(({ satir, hata }) => {
        const sira = gorunenHatalar.indexOf(hata);
        satir.hidden = sira < sayfaBaslangici || sira >= sayfaBaslangici + sayfaBoyutu;
    });
    filtreSayaci.textContent = `${gorunenHatalar.length} / ${hatalar.length} bulgu gösteriliyor`;
    sayfalamaOzeti.textContent = gorunenHatalar.length ? `${gorunenHatalar.length} kayıttan ${sayfaBaslangici + 1}–${Math.min(sayfaBaslangici + sayfaBoyutu, gorunenHatalar.length)} arası gösteriliyor` : "Gösterilecek kayıt yok";
    sayfaGostergesi.textContent = `${aktifSayfa} / ${sayfaSayisi}`;
    oncekiSayfaDugmesi.disabled = aktifSayfa <= 1;
    sonrakiSayfaDugmesi.disabled = aktifSayfa >= sayfaSayisi;
    bosSonucMesaji.hidden = gorunenHatalar.length > 0;
    bulguTablosuAlani.hidden = gorunenHatalar.length === 0;
}

function csvHucreyeCevir(deger) {
    const metin = String(deger ?? "");
    return `"${metin.replace(/"/g, '""')}"`;
}

function gorunenBulgulariCsvIndir() {
    const gorunenBulgular = gorunenBulguKayitlari;
    if (gorunenBulgular.length === 0) return;

    const basliklar = [
        "fatura no",
        "firma",
        "fatura tarihi",
        "hata türü",
        "beklenen",
        "faturadaki",
        "fark",
        "nakliyeciye ödenecek tutar"
    ];
    const csvSatirlari = [basliklar, ...gorunenBulgular.map(hata => {
        const fatura = aktifFaturalar.find(kayit => faturaAnahtari(kayit) === faturaAnahtari(hata));
        const toplam = sayiyaCevir(fatura?.fatura_toplami);
        const tevkifat = sayiyaCevir(fatura?.tevkifat_tutari);
        const odenecekTutar = Number.isFinite(toplam) && Number.isFinite(tevkifat)
            ? `${degeriGoster(toplam - tevkifat)} TL`
            : "";
        return [
            hata.fatura_no,
            hata.gonderen_firma,
            fatura?.fatura_tarihi || "",
            hata.kural_adi,
            birimliDegeriGoster(hata.beklenen_deger, hata.kural_adi),
            birimliDegeriGoster(hata.gerceklesen_deger, hata.kural_adi),
            farkiGoster(hata.beklenen_deger, hata.gerceklesen_deger, hata.kural_adi),
            odenecekTutar
        ];
    })];
    const csvMetni = "\uFEFF" + csvSatirlari
        .map(satir => satir.map(csvHucreyeCevir).join(";"))
        .join("\r\n");
    const dosya = new Blob([csvMetni], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(dosya);
    const baglanti = document.createElement("a");
    const bugun = new Date();
    const yil = bugun.getFullYear();
    const ay = String(bugun.getMonth() + 1).padStart(2, "0");
    const gun = String(bugun.getDate()).padStart(2, "0");
    baglanti.href = url;
    baglanti.download = `hatali-faturalar-${yil}-${ay}-${gun}.csv`;
    baglanti.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function bulgulariFiltrele() {
    aktifSayfa = 1;
    kartlariGuncelle(aktifHatalar);
}

bulguAramaAlani.addEventListener("input", bulgulariFiltrele);
firmaFiltresi.addEventListener("change", bulgulariFiltrele);
hataTuruFiltresi.addEventListener("change", bulgulariFiltrele);
bulgulariIndirDugmesi.addEventListener("click", gorunenBulgulariCsvIndir);
filtreleriTemizleDugmesi.addEventListener("click", () => {
    firmaFiltresi.value = "";
    hataTuruFiltresi.value = "";
    bulguAramaAlani.value = "";
    bulgulariFiltrele();
});
oncekiSayfaDugmesi.addEventListener("click", () => { if (aktifSayfa > 1) { aktifSayfa--; kartlariGuncelle(aktifHatalar); } });
sonrakiSayfaDugmesi.addEventListener("click", () => { aktifSayfa++; kartlariGuncelle(aktifHatalar); });
document.querySelectorAll("[data-legal-filter]").forEach(button => button.addEventListener("click", () => {
    yasalTakipKutusu.open = true;
    const key = button.dataset.legalFilter;
    const groups = [...yasalTakipGruplari.querySelectorAll(".legal-group")];
    groups.forEach(group => { group.hidden = group.dataset.legalGroup !== key; });
    yasalTakipGruplari.querySelector(".legal-empty")?.remove();
    if (!groups.some(group => group.dataset.legalGroup === key)) {
        const empty = document.createElement("p");
        empty.className = "legal-empty";
        empty.textContent = "Bu durumda takip edilecek fatura bulunmuyor.";
        yasalTakipGruplari.appendChild(empty);
    }
    yasalTakipGruplari.scrollIntoView({ behavior: "smooth", block: "nearest" });
}));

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
    if (kuralAdi === "Konteyner boyutu") {
        return bicimliSayi;
    }
    if (kuralAdi === "KDV oranı") {
        return `${bicimliSayi}%`;
    }
    if (kuralAdi === "Tevkifat oranı") {
        return farkMi
            ? `${degeriGoster(sayi * 100)}%`
            : `${bicimliSayi} (${degeriGoster(sayi * 100)}%)`;
    }
    return `${bicimliSayi} TL`;
}

function farkiGoster(beklenen, gerceklesen, kuralAdi) {
    const beklenenSayi = sayiyaCevir(beklenen);
    const gerceklesenSayi = sayiyaCevir(gerceklesen);
    if (!Number.isFinite(beklenenSayi) || !Number.isFinite(gerceklesenSayi)) return "—";
    return birimliDegeriGoster(gerceklesenSayi - beklenenSayi, kuralAdi, true);
}

function takvimGunuSerisi(tarih) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(tarih || "")) return null;
    const [yil, ay, gun] = tarih.split("-").map(Number);
    const zaman = Date.UTC(yil, ay - 1, gun);
    const kontrol = new Date(zaman);
    if (kontrol.getUTCFullYear() !== yil || kontrol.getUTCMonth() !== ay - 1 || kontrol.getUTCDate() !== gun) return null;
    return Math.floor(zaman / 86400000);
}

function itirazKalanGun(gelisTarihi, bugun = new Date()) {
    const gelisSerisi = takvimGunuSerisi(gelisTarihi);
    if (gelisSerisi === null) return null;
    const bugunSerisi = Math.floor(Date.UTC(bugun.getFullYear(), bugun.getMonth(), bugun.getDate()) / 86400000);
    return gelisSerisi + 8 - bugunSerisi;
}

function yasalDurumGoster(fatura, kalanGun) {
    const kart = document.createElement("article");
    let durum; let sinif;
    if (kalanGun === null) { durum = "Geliş tarihi eksik"; sinif = "missing"; }
    else if (kalanGun < 0) { durum = "Süresi dolmuş"; sinif = "expired"; }
    else if (kalanGun === 0) { durum = "Son gün"; sinif = "last-day"; }
    else if (kalanGun <= 3) { durum = "Süre yaklaşıyor"; sinif = "approaching"; }
    else { durum = "Süre devam ediyor"; sinif = "active"; }
    kart.className = `legal-item ${sinif}`;
    const degerler = [
        ["Fatura", fatura.fatura_no || "Belirtilmedi"],
        ["Firma", fatura.gonderen_firma || "Belirtilmedi"],
        ["Şirkete ulaşma tarihi", fatura.gelis_tarihi || "Belirtilmedi"],
        ["Son itiraz tarihi", kalanGun === null ? "Hesaplanamadı" : new Date((takvimGunuSerisi(fatura.gelis_tarihi) + 8) * 86400000).toISOString().slice(0, 10)],
        ["Kalan gün", kalanGun === null ? "—" : String(kalanGun)],
        ["Durum", durum]
    ];
    degerler.forEach(([etiket, deger], index) => {
        if (index) kart.append(" · ");
        const strong = document.createElement("strong"); strong.textContent = `${etiket}: `; kart.appendChild(strong);
        kart.append(document.createTextNode(deger));
    });
    return {kart, durum, sinif, kalanGun};
}

function yasalTakibiGuncelle(faturalar, hatalar) {
    const sorunluAnahtarlar = new Set(hatalar.map(faturaAnahtari));
    const gorulen = new Set();
    const gruplar = {active: [], approaching: [], "last-day": [], expired: [], missing: []};
    faturalar.forEach(fatura => {
        const key = faturaAnahtari(fatura);
        if (!sorunluAnahtarlar.has(key) || gorulen.has(key)) return;
        gorulen.add(key);
        const sonuc = yasalDurumGoster(fatura, itirazKalanGun(fatura.gelis_tarihi));
        const group = sonuc.sinif;
        gruplar[group].push(sonuc.kart);
    });
    yasalAktifSayaci.textContent = String(gruplar.active.length);
    yasalYaklasanSayaci.textContent = `${gruplar.approaching.length} Fatura`;
    yasalDolmusSayaci.textContent = String(gruplar.expired.length);
    sonGunSayaci.textContent = `${gruplar["last-day"].length} Fatura`;
    yasalTakipGruplari.replaceChildren();
    const basliklar = [["active", "Süre devam ediyor (8–4 gün)"], ["approaching", "Süre yaklaşıyor (3–1 gün)"], ["last-day", "Son gün (0 gün)"], ["expired", "Süresi dolmuş"], ["missing", "Geliş tarihi eksik"]];
    let toplam = 0;
    basliklar.forEach(([key, baslik]) => {
        const kartlar = gruplar[key]; toplam += kartlar.length;
        if (!kartlar.length) return;
        const bolum = document.createElement("section"); bolum.className = "legal-group"; bolum.dataset.legalGroup = key; bolum.hidden = true;
        const h = document.createElement("h3"); h.textContent = `${baslik} (${kartlar.length})`; bolum.appendChild(h);
        const liste = document.createElement("ul"); liste.className = "legal-list";
        kartlar.forEach(kart => { const li = document.createElement("li"); li.appendChild(kart); liste.appendChild(li); });
        bolum.appendChild(liste); yasalTakipGruplari.appendChild(bolum);
    });
    if (!toplam) { const bos = document.createElement("p"); bos.className = "legal-empty"; bos.textContent = "Takip edilecek hatalı fatura bulunmuyor."; yasalTakipGruplari.appendChild(bos); }
    yasalTakipKutusu.open = false;
}

function sonuclariGoster(faturalar, hatalar) {
    aktifFaturalar = faturalar;
    aktifHatalar = hatalar;
    sonKontrolZamani.textContent = new Intl.DateTimeFormat("tr-TR", { dateStyle: "short", timeStyle: "short" }).format(new Date());
    yasalTakibiGuncelle(faturalar, hatalar);
    bulguSatirlari = [];
    odemeTablosuGovdesi.replaceChildren();
    tumFaturalarGovdesi.replaceChildren();
    tumFaturalarBolumu.open = false;
    tumFaturaSayaci.textContent = `${faturalar.length} fatura`;
    gecmisUyariListesi.replaceChildren();
    bulguListesi.replaceChildren();
    firmaFiltresi.replaceChildren();
    hataTuruFiltresi.replaceChildren();
    const tumFirmalar = document.createElement("option");
    tumFirmalar.value = "";
    tumFirmalar.textContent = "Tüm firmalar";
    firmaFiltresi.appendChild(tumFirmalar);
    [...new Set(faturalar.map(fatura => fatura.gonderen_firma).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b, "tr-TR"))
        .forEach(firma => {
            const secenek = document.createElement("option");
            secenek.value = anahtar(firma);
            secenek.textContent = firma;
            firmaFiltresi.appendChild(secenek);
        });
    const tumTurler = document.createElement("option");
    tumTurler.value = "";
    tumTurler.textContent = "Tüm hata türleri";
    hataTuruFiltresi.appendChild(tumTurler);
    bulguAramaAlani.value = "";

    const gecmisMukumerrleri = hatalar.filter(hata =>
        hata.kural_adi === "Mükerrer fatura (geçmişte ödendi)"
    );
    gecmisMukumerrleri.forEach(hata => {
        const satir = document.createElement("li");
        satir.textContent = `${hata.gonderen_firma} / ${hata.fatura_no} — ${hata.gerceklesen_deger}; ${hata.beklenen_deger}.`;
        gecmisUyariListesi.appendChild(satir);
    });
    gecmisUyariAlani.hidden = gecmisMukumerrleri.length === 0;

    const fazlaOdemeYazilanFaturalar = new Set();
    faturalar.forEach(fatura => {
        const toplam = sayiyaCevir(fatura.fatura_toplami);
        const tevkifat = sayiyaCevir(fatura.tevkifat_tutari);
        const faturaKimligi = faturaAnahtari(fatura);
        const faturaHatalari = hatalar.filter(hata => faturaAnahtari(hata) === faturaKimligi);
        const sonucSatiri = document.createElement("tr");
        const hataBilgisi = faturaHatalari.length
            ? faturaHatalari.map(hata => `${hata.kural_adi}: ${birimliDegeriGoster(hata.beklenen_deger, hata.kural_adi)} → ${birimliDegeriGoster(hata.gerceklesen_deger, hata.kural_adi)}`).join(" · ")
            : "Bulgu yok";
        [
            fatura.fatura_no,
            fatura.gonderen_firma,
            fatura.fatura_tarihi,
            fatura.odeme_durumu,
            faturaHatalari.length ? "Hatalı" : "Hatasız",
            hataBilgisi
        ].forEach((deger, index) => {
            const hucre = document.createElement("td");
            if (index === 4) hucre.className = faturaHatalari.length ? "invoice-error-status" : "invoice-clean-status";
            if (index === 5) hucre.className = "invoice-error-info";
            hucre.textContent = deger || "Belirtilmedi";
            sonucSatiri.appendChild(hucre);
        });
        tumFaturalarGovdesi.appendChild(sonucSatiri);

        const satir = document.createElement("tr");
        const fazlaOdeme = fazlaOdemeYazilanFaturalar.has(faturaKimligi)
            ? 0
            : fazlaOdemeHesapla(faturaHatalari, faturalar);
        if (fazlaOdeme > 0) fazlaOdemeYazilanFaturalar.add(faturaKimligi);
        const odenecekTutar = Number.isFinite(toplam) && Number.isFinite(tevkifat)
            ? `${degeriGoster(toplam - tevkifat)} TL`
            : "—";
        [
            fatura.fatura_no,
            fatura.gonderen_firma,
            odenecekTutar,
            fazlaOdeme > 0 ? `${degeriGoster(fazlaOdeme)} TL` : "—"
        ].forEach((metin, index) => {
            const hucre = document.createElement("td");
            if (index === 3 && fazlaOdeme > 0) hucre.className = "overpayment-value";
            hucre.textContent = metin;
            satir.appendChild(hucre);
        });
        odemeTablosuGovdesi.appendChild(satir);
    });
    odemeBolumu.hidden = false;
    odemeBolumu.open = false;

    hatalar.forEach(hata => {
        const satir = document.createElement("tr");
        const degerler = [
            hata.fatura_no || "Belirtilmedi",
            hata.gonderen_firma || "Firma belirtilmedi",
            hata.kural_adi,
            birimliDegeriGoster(hata.beklenen_deger, hata.kural_adi),
            birimliDegeriGoster(hata.gerceklesen_deger, hata.kural_adi),
            hata.kural_adi === "Tevkifat oranı"
                ? "-"
                : `${degeriGoster(bulguFazlaOdemeHesapla(hata, hatalar, aktifFaturalar))} TL`
        ];
        degerler.forEach(deger => {
            const hucre = document.createElement("td");
            if (deger === hata.kural_adi) {
                const etiket = document.createElement("span");
                etiket.className = `error-tag ${/KDV|tevkifat/i.test(hata.kural_adi) ? "tax" : ""}`;
                etiket.textContent = deger;
                hucre.appendChild(etiket);
            } else hucre.textContent = deger;
            satir.appendChild(hucre);
        });
        bulguListesi.appendChild(satir);
        bulguSatirlari.push({ satir, hata });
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
    kartlariGuncelle(hatalar);
    filtreAlani.hidden = false;
    filtreSayaci.hidden = false;
    sonucBolumu.hidden = false;
    document.body.classList.add("has-results");
}

yeniKontrolDugmesi.addEventListener("click", () => {
    sonucBolumu.hidden = true;
    document.body.classList.remove("has-results");
    gecmisUyariListesi.replaceChildren();
    gecmisUyariAlani.hidden = true;
    faturaDosyaAlani.value = "";
    durumGoster("Kontrole başlamak için bir CSV dosyası seç.");
    faturaDosyaAlani.focus();
});

ornekVeriDugmesi.addEventListener("click", async () => {
    ornekVeriDugmesi.disabled = true;
    durumGoster("Örnek faturalar yükleniyor…");
    try {
        const yanit = await fetch("faturalar.csv");
        if (!yanit.ok) throw new Error(`faturalar.csv okunamadı (${yanit.status})`);
        const metin = await yanit.text();
        const dosyaAktarimi = new DataTransfer();
        dosyaAktarimi.items.add(new File([metin], "faturalar.csv", {type: "text/csv"}));
        faturaDosyaAlani.files = dosyaAktarimi.files;
        faturaFormu.requestSubmit();
    } catch (hata) {
        durumGoster(hata.message || "Örnek fatura dosyası okunamadı.", "error");
        console.error("Örnek fatura yüklenemedi:", hata);
        ornekVeriDugmesi.disabled = false;
    }
});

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
    ornekVeriDugmesi.disabled = true;
    sonucBolumu.hidden = true;
    durumGoster("Dosyalar okunuyor ve faturalar kontrol ediliyor…");

    try {
        const [faturaMetni, kuralYaniti, gecmisYaniti] = await Promise.all([
            dosya.text(),
            fetch("karsilastirma.csv").then(response => {
                if (!response.ok) throw new Error(`karsilastirma.csv okunamadı (${response.status})`);
                return response.text();
            }),
            fetch("gecmis-faturalar.csv").then(response => {
                if (!response.ok) throw new Error(`gecmis-faturalar.csv okunamadı (${response.status})`);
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

        const gecmisFaturalar = csvOku(gecmisYaniti);
        const gerekliGecmisSutunlar = ["firma_adi", "fatura_no", "fatura_tarihi", "odeme_durumu"];
        const mevcutGecmisSutunlar = Object.keys(gecmisFaturalar[0] ?? {});
        const eksikGecmisSutunlar = gerekliGecmisSutunlar.filter(sutun => !mevcutGecmisSutunlar.includes(sutun));
        if (gecmisFaturalar.length === 0 || eksikGecmisSutunlar.length > 0) {
            throw new Error(`gecmis-faturalar.csv boş veya gerekli sütunlar eksik: ${eksikGecmisSutunlar.join(", ")}`);
        }

        const hatalar = tumKontrolleriCalistir(faturalar, kurallar, gecmisFaturalar);
        sonuclariGoster(faturalar, hatalar);
        durumGoster("Kontrol tamamlandı.", "success");
        console.log("Fatura kontrolü bulguları:", hatalar);
        console.log(`Kontrol tamamlandı: ${faturalar.length} fatura, ${hatalar.length} toplam bulgu (genel tolerans: ${TOLERANS} TL; tevkifat tutarı toleransı: ${TEVKIFAT_AYARLARI.tutarToleransiTL} TL).`);
    } catch (hata) {
        sonucBolumu.hidden = true;
        document.body.classList.remove("has-results");
        durumGoster(hata.message || "Dosyalar okunurken beklenmeyen bir hata oluştu.", "error");
        console.error("Fatura kontrolü yapılamadı:", hata);
    } finally {
        kontrolDugmesi.disabled = false;
        ornekVeriDugmesi.disabled = false;
    }
});
