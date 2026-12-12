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
        const beklenenToplam = matrah + kdvTutari;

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
    const hatalar = tumKontrolleriCalistir(faturalar, kurallar);
    console.log("Fatura kontrolü bulguları:", hatalar);
    console.log(`Kontrol tamamlandı: ${faturalar.length} fatura, ${hatalar.length} toplam bulgu (tolerans: ${TOLERANS} TL).`);
}).catch(hata => {
    console.error("CSV dosyaları okunamadı veya kontrol sırasında hata oluştu:", hata);
});
