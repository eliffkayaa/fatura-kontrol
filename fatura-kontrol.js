fetch("faturalar.csv")
    .then(response => response.text())
    .then(veri => {

        const satirlar = veri.trim().split("\n");

        const basliklar = satirlar[0].split(",");

        const faturalar = satirlar.slice(1).map(satir => {

            const sutunlar = satir.split(",");

            const fatura = {};

            basliklar.forEach((baslik, index) => {
                fatura[baslik] = sutunlar[index];
            });

            return fatura;
        });

        console.log(faturalar);
    })
    .catch(hata => {
        console.error("CSV dosyası okunamadı:", hata);
    });