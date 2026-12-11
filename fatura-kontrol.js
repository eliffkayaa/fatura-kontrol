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

    // Türkçe biçimde nokta binlik, virgül ondalık ayıracıdır.
    return Number(metin.replace(/\./g, "").replace(",", "."));
}

function fiyatKontrolEt(faturalar, kurallar) {
    const hatalar = [];
    const hataEkle = (fatura, kuralAdi, beklenen, gerceklesen) => {
        hatalar.push({
            fatura_no: fatura.fatura_no,
            kural_adi: kuralAdi,
            beklenen_deger: beklenen,
            gerceklesen_deger: gerceklesen
        });
    };

    faturalar.forEach(fatura => {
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
    });

    return hatalar;
}

Promise.all([
    fetch("faturalar.csv").then(response => {
        if (!response.ok) throw new Error(`faturalar.csv okunamadı (${response.status})`);
        return response.text();
    }),
    fetch("karsilastirma.csv").then(response => {
        if (!response.ok) throw new Error(`karsilastirma.csv okunamadı (${response.status})`);
        return response.text();
    })
]).then(([faturaMetni, kuralMetni]) => {
    const faturalar = csvOku(faturaMetni);
    const kurallar = csvOku(kuralMetni);
    const ikiliKontroller = new Set();

    faturalar.forEach((fatura, index) => {
        faturalar.slice(index + 1).forEach(digerFatura => {
            if (fatura.gonderen_firma === digerFatura.gonderen_firma &&
                fatura.fatura_no === digerFatura.fatura_no) {
                const anahtarDegeri = `${fatura.gonderen_firma}|${fatura.fatura_no}`;
                if (!ikiliKontroller.has(anahtarDegeri)) {
                    console.warn("Mükerrer fatura bulundu:", fatura.fatura_no, fatura.gonderen_firma);
                    ikiliKontroller.add(anahtarDegeri);
                }
            }
            if (fatura.konteyner_no && fatura.konteyner_no === digerFatura.konteyner_no &&
                fatura.fatura_no !== digerFatura.fatura_no) {
                console.warn("Olası mükerrer konteyner:", fatura.konteyner_no, fatura.fatura_no, digerFatura.fatura_no);
            }
        });
    });

    const hatalar = fiyatKontrolEt(faturalar, kurallar);
    console.log("Fatura fiyat kontrolü hataları:", hatalar);
    console.log(`Kontrol tamamlandı: ${faturalar.length} fatura, ${hatalar.length} fiyat hatası (tolerans: ${TOLERANS} TL).`);
}).catch(hata => {
    console.error("CSV dosyaları okunamadı veya kontrol sırasında hata oluştu:", hata);
});
