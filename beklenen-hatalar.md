# Beklenen Kontrol Sonuçları

`faturalar.csv` dosyasında toplam 24 fatura kaydı vardır. Aşağıdaki beklenen sonuçlar bu 24 kayda aittir ve 9 hata bulgusu oluşturur. `faturalar-hatasiz-test.csv`, boş sonuç mesajını denemek için kullanılan ayrı, tek kayıtlı test dosyasıdır; 24 kayda dahil değildir.

Test verisinde beklenen bulgular:

| Fatura / kayıt | Kontrol | Beklenen sonuç |
|---|---|---|
| F003 | KDV tutarı | Hata: beklenen 560 TL, gerçekleşen 550 TL |
| F003 | Fatura toplamı | Hata: beklenen 3360 TL, gerçekleşen 3350 TL |
| F001 (FirmaA) | Mükerrer fatura | Mükerrer fatura uyarısı |
| F001 ve F002 | Konteyner numarası | CNT001 farklı fatura numaralarında kullanıldığı için uyarı |
| F005 | Konteyner boyutu | Hata: bulunan boyut 45 FT, fiyat listesinde karşılığı yok |
| F007 | Ek ücret | Hata: beklenen 300 TL, gerçekleşen 350 TL |
| F012 | Taşıma ücreti | Hata: beklenen 600 TL, gerçekleşen 650 TL |
| F015 | Fatura toplamı | Hata: beklenen 3840 TL, gerçekleşen 3850 TL |
| F018 | KDV oranı | Hata: beklenen %20, gerçekleşen %10 |
| F021 | Taşıma ücreti | Hata beklenmez: fark 0,50 TL, 1 TL tolerans kapsamındadır |
| F022 | Genel kontrol | Hata beklenmez: normal kayıt |
| F023 | Genel kontrol | Hata beklenmez: normal kayıt |
| F001 (FirmaB) | Mükerrer fatura | Hata beklenmez: FirmaA ile fatura numarası aynı, gönderen firma farklıdır |

F005'in konteyner boyutu geçersiz olduğu için bu fatura için fiyat karşılaştırmaları atlanır; ayrıca "Fiyat kuralı bulunamadı" hatası beklenmez.
