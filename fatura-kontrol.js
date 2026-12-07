fetch("faturalar.csv")
    .then(response => response.text())
    .then(veri => {

        const satirlar = veri.trim().split("\n");

        const basliklar = satirlar[0].split(",").map(baslik => baslik.trim());

        const faturalar = satirlar.slice(1).map(satir => {

            const sutunlar = satir.split(",");

            const fatura = {};

            basliklar.forEach((baslik, index) => {
                fatura[baslik] = sutunlar[index];
            });
            const sayisalAlanlar = [
                "tasıma_ucreti" ,
                "ek_ucret" ,
                "kdv_orani" ,
                "kdv_tutari" ,
                "toplam",
                "faturadaki_tasima_ucreti",
                "faturadaki_ek_ucret",
                "fatura_toplami"
            ];

            sayisalAlanlar.forEach(alan => {
                if (fatura[alan] !== undefined && fatura[alan] !== "") {
                    fatura[alan] = Number(fatura[alan]);
                }
            });

            return fatura;
        });

        console.log(faturalar);
        const kontrolAlanlari = [
            "faturadaki_tasima_ucreti",
            "faturadaki_ek_ucret",
            "kdv_orani",
            "kdv_tutari",
            "fatura_toplami"
        ];
        kontrolAlanlari.forEach(alan => {
            console.log(alan, typeof faturalar[0][alan]);
    });
})
    .catch(hata => {
        console.error("CSV dosyası okunamadı:", hata);
    });