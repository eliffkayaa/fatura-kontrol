# Beklenen Kontrol Sonuçları

`faturalar.csv` dosyasında toplam 24 fatura kaydı vardır. Aşağıdaki beklenen sonuçlar bu 24 kayda aittir ve 14 hata bulgusu oluşturur. `faturalar-hatasiz-test.csv`, boş sonuç mesajını denemek için kullanılan ayrı, tek kayıtlı test dosyasıdır; 24 kayda dahil değildir.

Test verisinde beklenen bulgular:

| Fatura / kayıt | Kontrol | Beklenen sonuç |
|---|---|---|
| F003 | KDV tutarı | Hata: beklenen 560 TL, gerçekleşen 550 TL |
| F003 | Fatura toplamı | Hata: beklenen 3360 TL, gerçekleşen 3350 TL |
| F001 (FirmaA) | Mükerrer fatura | Mükerrer fatura uyarısı |
| F001 ve F002 | Konteyner numarası | CNT001 farklı fatura numaralarında kullanıldığı için uyarı |
| F005 | Konteyner boyutu | Hata: bulunan boyut 45 FT, fiyat listesinde karşılığı yok |
| F007 | Ek ücret | Hata: beklenen 300 TL, gerçekleşen 350 TL |
| F007 | Tevkifat oranı | Hata: KDV dahil tutar 12.000 TL sınırının altında; beklenen 0, gerçekleşen 0,2 |
| F007 | Tevkifat tutarı | Hata: KDV dahil tutar 12.000 TL sınırının altında; beklenen 0 TL, gerçekleşen 114 TL |
| F012 | Taşıma ücreti | Hata: beklenen 600 TL, gerçekleşen 650 TL |
| F018 | KDV oranı | Hata: beklenen %20, gerçekleşen %10 |
| F019 | Tevkifat oranı | Hata: 12.000 TL sınırının altında tevkifat beklenmez; beklenen 0, gerçekleşen 0,2 |
| F019 | Tevkifat tutarı | Hata: 12.000 TL sınırının altında tevkifat beklenmez; beklenen 0 TL, gerçekleşen 112 TL |
| F015 | Tevkifat oranı | Hata: KDV dahil tutar 12.000 TL sınırının altında; beklenen 0, gerçekleşen 0,2 |
| F015 | Tevkifat tutarı | Hata: KDV dahil tutar 12.000 TL sınırının altında; beklenen 0 TL, gerçekleşen 128 TL |
| F015 | Fatura toplamı kontrolü | Hata beklenmez: beklenen ve gerçekleşen 3840 TL |
| F021 | Taşıma ücreti | Hata beklenmez: fark 0,50 TL, 1 TL tolerans kapsamındadır |
| F022 | Genel kontrol | Hata beklenmez: normal kayıt |
| F023 | Genel kontrol | Hata beklenmez: normal kayıt |
| F001 (FirmaB) | Mükerrer fatura | Hata beklenmez: FirmaA ile fatura numarası aynı, gönderen firma farklıdır |

F005'in konteyner boyutu geçersiz olduğu için bu fatura için fiyat karşılaştırmaları atlanır; ayrıca "Fiyat kuralı bulunamadı" hatası beklenmez.
