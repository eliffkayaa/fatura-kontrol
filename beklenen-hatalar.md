# Beklenen Kontrol Sonuçları

`faturalar.csv` dosyasında 24 fatura kaydı bulunur. Aşağıdaki test senaryosu toplam **15 bulgu** üretir. Tutarlar örnek test verisidir; gerçek şirket fiyatı veya anlaşması iddiası taşımaz. `faturalar-hatasiz-test.csv`, boş sonuç mesajını denemek için kullanılan ayrı, tek kayıtlı test dosyasıdır ve 24 kayda dahil değildir.

## Fiyat senaryosu ve hesaplamalar

Kara taşımacılığı referansları firma bazında şöyledir: FirmaA 15.000 TL taşıma + 1.500 TL ek ücret; FirmaB 16.000 TL + 1.500 TL; FirmaC 15.500 TL + 1.800 TL. FirmaA/Hava referansı, F012 fiyat hatası senaryosunda 12.000 TL taşıma + 100 TL ek ücrettir. Bu değerlerin tamamı test amaçlıdır.

| Fatura | Matrah hesabı | KDV (%20) | Fatura toplamı | Beklenen tevkifat | Faturadaki tevkifat | Beklenen fiyat bulgusu |
|---|---:|---:|---:|---:|---:|---|
| F002 | 16.000 + 1.500 = 17.500 TL | 3.500 TL | 21.000 TL | 0,2 / 700 TL | 0,2 / 700 TL | Yok |
| F007 | 15.500 + 4.300 = 19.800 TL | 3.960 TL | 23.760 TL | 0,2 / 792 TL | 0,1 / 114 TL | Ek ücret 2.500 TL fazla |
| F011 | 16.000 + 1.500 = 17.500 TL | 3.500 TL | 21.000 TL | 0,2 / 700 TL | 0,2 / 700 TL | Yok |
| F015 | 17.500 + 1.500 = 19.000 TL | 3.800 TL | 22.800 TL | 0,2 / 760 TL | 0,1 / 128 TL | Taşıma 2.500 TL fazla |
| F019 | 15.500 + 1.800 = 17.300 TL | 3.460 TL | 20.760 TL | 0,2 / 692 TL | 0,1 / 112 TL | Yok |
| F012 | 14.500 + 100 = 14.600 TL | 2.920 TL | 17.520 TL | 0 / 0 TL (hava) | 0 / 0 TL | Taşıma 2.500 TL fazla |

Kara taşımacılığı için proje kuralında KDV dahil işlem bedeli 12.000 TL'yi aştığında KDV'nin 2/10'u tevkif edilir. F007, F015 ve F019'da tevkifat oranı ve tutarı kasıtlı olarak yanlış bırakılmıştır; her biri iki tevkifat bulgusu üretir. F002 ve F011'in tevkifat değerleri doğrudur. Hava taşımacılığı için proje kuralı tevkifat beklemez.

Fiyat bulgularının fazla ödeme etkisi F007 2.500 TL + F015 2.500 TL + F012 2.500 TL = **7.500 TL**'dir. Bu fiyat farkı toplamına mükerrer fatura riski dahil değildir. FirmaA/F001'in yinelenen kopyası için olası mükerrer ödeme riski ayrı olarak 840 TL'dir.

## Beklenen bulgular

| Fatura / kayıt | Kontrol | Beklenen sonuç |
|---|---|---|
| F003 | KDV tutarı | Hata: beklenen 560 TL, gerçekleşen 550 TL |
| F003 | Fatura toplamı | Hata: beklenen 3.360 TL, gerçekleşen 3.350 TL |
| F001 (FirmaA) | Mükerrer fatura | Aynı firma ve fatura numarasına sahip ikinci kayıt için uyarı |
| F001 ve F002 | Olası mükerrer konteyner | CNT001 farklı fatura numaralarında kullanıldığı için uyarı |
| F005 | Konteyner boyutu | Hata: 45 FT boyutunun fiyat listesinde karşılığı yok; fiyat karşılaştırmaları atlanır |
| F007 | Ek ücret | Hata: beklenen 1.800 TL, gerçekleşen 4.300 TL; fazla ödeme farkı 2.500 TL |
| F007 | Tevkifat oranı | Hata: beklenen 0,2, gerçekleşen 0,1 |
| F007 | Tevkifat tutarı | Hata: beklenen 792 TL, gerçekleşen 114 TL |
| F012 | Taşıma ücreti | Hata: beklenen 12.000 TL, gerçekleşen 14.500 TL; fazla ödeme farkı 2.500 TL |
| F015 | Taşıma ücreti | Hata: beklenen 15.000 TL, gerçekleşen 17.500 TL; fazla ödeme farkı 2.500 TL |
| F015 | Tevkifat oranı | Hata: beklenen 0,2, gerçekleşen 0,1 |
| F015 | Tevkifat tutarı | Hata: beklenen 760 TL, gerçekleşen 128 TL |
| F018 | KDV oranı | Hata: beklenen %20, gerçekleşen %10 |
| F019 | Tevkifat oranı | Hata: beklenen 0,2, gerçekleşen 0,1 |
| F019 | Tevkifat tutarı | Hata: beklenen 692 TL, gerçekleşen 112 TL |
| F021 | Taşıma ücreti | Hata beklenmez: 0,50 TL fark 1 TL tolerans içindedir |
| F022 | Genel kontrol | Hata beklenmez: normal kayıt |
| F023 | Genel kontrol | Hata beklenmez: normal kayıt |
| F001 (FirmaB) | Mükerrer fatura | Hata beklenmez: FirmaA ile fatura numarası aynı, gönderen firma farklıdır |

## Hata türlerine göre beklenen sayım

| Hata türü | Beklenen bulgu |
|---|---:|
| Mükerrer fatura | 1 |
| Olası mükerrer konteyner | 1 |
| Konteyner boyutu | 1 |
| Taşıma ücreti | 2 |
| Ek ücret | 1 |
| KDV oranı | 1 |
| KDV tutarı | 1 |
| Tevkifat oranı | 3 |
| Tevkifat tutarı | 3 |
| Fatura toplamı | 1 |
| **Toplam bulgu** | **15** |

Fatura kimliği firma adı ve fatura numarası birlikte değerlendirilerek sayılır. Bu veri setinde 24 satır, 23 farklı fatura kimliği oluşturur. FirmaA/F001, F003, F005, F007, F012, F015, F018 ve F019 olmak üzere **8 farklı kimlik hatalı**, **15 kimlik hatasızdır**. FirmaA/F001'in yinelenen iki CSV satırı aynı fatura kimliği altında değerlendirilir.

F005'in geçersiz konteyner boyutu nedeniyle fiyat karşılaştırmaları atlanır; ayrıca “Fiyat kuralı bulunamadı” hatası beklenmez. F021'deki 0,50 TL fark tolerans nedeniyle hata değildir.
