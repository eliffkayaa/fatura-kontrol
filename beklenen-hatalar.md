# Beklenen Kontrol Sonuçları

`faturalar.csv` dosyasında 24 fatura satırı ve firma adı + fatura numarasına göre 23 farklı fatura kimliği bulunur. Ödeme durumları satır bazında 21 `Ödendi`, 1 `Bekliyor` ve 2 `Ödenmedi` kaydıdır. `gecmis-faturalar.csv` bağımsız bir geçmiş örneklemi içerir; yüklenen dosyanın kopyası değildir. Yalnızca aynı firma ve numarayla eşleşen geçmiş kaydın durumu tam olarak `Ödendi` ise geçmiş mükerrer uyarısı üretilir.

Tam `faturalar.csv` örneği toplam **16 bulgu** üretir: 1 geçmişte ödenmiş fatura uyarısı, 1 normal CSV içi mükerrer fatura bulgusu ve 14 diğer kontrol bulgusu. Aynı FirmaA/F001 kimliği hem geçmişte ödenmiş hem de yüklenen CSV içinde iki kez bulunduğu için iki ayrı kontrol uyarısı alır; farklı bir firma veya numara eşleşmez. Toplamda 23 farklı kimliğin **8'i hatalı**, **15'i sorunsuzdur**. Tutarlar örnek test verisidir; gerçek şirket fiyatı veya anlaşması iddiası taşımaz. `faturalar-hatasiz-test.csv`, eşleşen ama bekleyen geçmiş kaydın uyarı üretmemesi ve sorunsuz fatura ekranı için ayrı test dosyasıdır; 24 satıra dahil değildir.

Sonuç ekranında **Kontrol Sonuçları** açılır alanı 24 satırın tamamını, hata bulunsun veya bulunmasın, gösterir. **Hatalı Faturalar** tablosu yalnızca kontrol bulgularını listeler. Ödeme durumu tek başına bulgu olmadığından FirmaA/F022 (`Bekliyor`), FirmaA/F023 (`Ödenmedi`) ve FirmaB/F001 (`Ödenmedi`) başka bir kontrol ihlali yoksa bu tabloya girmez.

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

### Geçmişte ödenmiş fatura uyarıları

Yalnızca FirmaA/F001 geçmiş kaydı `Ödendi` durumundadır ve yüklenen CSV ile eşleşir; bu nedenle **1 geçmiş mükerrer uyarısı** beklenir. FirmaGecmis/ARSIV-001 geçmişte ödenmiş olsa da yüklenen faturalarla eşleşmediği için uyarı üretmez. FirmaA/F001'in iki CSV satırı tek geçmiş eşleşme uyarısı üretir.

FirmaA/F022 geçmişte `Bekliyor`, FirmaA/F023 ve FirmaB/F001 geçmişte `Ödenmedi` durumundadır; bunlar geçmişte ödenmiş uyarısı üretmez. Boş ödeme durumu da ödenmiş sayılmaz. FirmaA/F021, FirmaA/F001 ile aynı firmaya ait ancak farklı numaralıdır; bu nedenle F001 geçmiş kaydıyla eşleşmez. FirmaA/F001 ile FirmaB/F001'in numarası aynı olsa da firma adları farklı olduğundan birbirleriyle eşleşmez.

### Mevcut CSV içi mükerrer ve diğer kontroller

| Fatura / kayıt | Kontrol | Beklenen sonuç |
|---|---|---|
| F003 | KDV tutarı | Hata: beklenen 560 TL, gerçekleşen 550 TL |
| F003 | Fatura toplamı | Hata: beklenen 3.360 TL, gerçekleşen 3.350 TL |
| F001 (FirmaA) | Normal mükerrer fatura | Yüklenen CSV'de aynı firma ve numaraya sahip ikinci satır için bir uyarı |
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
| F010 | Geçmiş kaydı eşleşmesi | Hata beklenmez: geçmişte ödenmiş başka bir kaydın eşleşmemesi tek başına uyarı üretmez |
| F021 | Taşıma ücreti | Hata beklenmez: 0,50 TL fark 1 TL tolerans içindedir; F001'den farklı numaralı olduğu için geçmiş uyarısı da yoktur |
| F022 (FirmaA) | Geçmiş ödeme durumu | Hata beklenmez: eşleşen geçmiş kayıt `Bekliyor` durumundadır |
| F023 (FirmaA) | Geçmiş ödeme durumu | Hata beklenmez: eşleşen geçmiş kayıt `Ödenmedi` durumundadır |
| F001 (FirmaB) | Geçmiş ödeme durumu | Hata beklenmez: FirmaB kaydı `Ödenmedi`; FirmaA/F001 ile firma farklı olduğu için eşleşmez |

## Hata türlerine göre beklenen sayım

| Hata türü | Beklenen bulgu |
|---|---:|
| Mükerrer fatura (geçmişte ödendi) | 1 |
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
| **Toplam bulgu** | **16** |

Fatura kimliği firma adı ve fatura numarası birlikte değerlendirilerek sayılır. Bu veri setinde 24 satır, 23 farklı fatura kimliği vardır. FirmaA/F001, FirmaA/F001 mükerrer kayıtları, KDV/total bulguları ve geçmiş ödenmiş uyarısı nedeniyle hatalıdır. Hatalı kimlikler FirmaA/F001, FirmaC/F003, FirmaB/F005, FirmaC/F007, FirmaA/F012, FirmaA/F015, FirmaA/F018 ve FirmaC/F019 olmak üzere **8** tanedir; diğer **15 kimlik sorunsuzdur**. Aynı firma+numara anahtarının birden fazla CSV satırında bulunması tek fatura kimliği ve bir normal mükerrer bulgusu sayılır.

F005'in geçersiz konteyner boyutu nedeniyle fiyat karşılaştırmaları atlanır; ayrıca “Fiyat kuralı bulunamadı” hatası beklenmez. F021'deki 0,50 TL fark tolerans nedeniyle hata değildir.

## Yasal İtiraz Süresi Takibi

Sonuç ekranındaki kapalı varsayılan açılır kutu, yalnızca hata veya olası hata bulunan firma+fatura numarası kimliklerini izler. Ödeme durumu tek başına takip nedeni değildir. Süre, fatura tarihinden değil CSV'deki `gelis_tarihi` takvim gününden hesaplanır; son itiraz günü geliş tarihine 8 takvim günü eklenerek bulunur. Tarihler saat dilimine çevrilmeden takvim günü seri numarasıyla karşılaştırılır.

8–4 gün `Süre devam ediyor`, 3–1 gün `Süre yaklaşıyor`, 0 gün `Son gün`, negatif değer `Süresi dolmuş` olarak gösterilir. “3 gün ve altı” özeti 0 günü de kapsar; son gün ayrı kırmızı gruptadır. `gelis_tarihi` boş veya geçersizse tarih tahmin edilmez ve ayrı eksik tarih grubunda gösterilir. Tarihler yalnızca sentetik test verisidir, gerçek şirket kayıtlarını temsil etmez.

Güncel örnekte hatalı kimlikler içinde FirmaA/F001 8 gün, FirmaC/F003 4 gün, FirmaB/F005 3 gün, FirmaC/F007 1 gün, FirmaA/F012 son gün, FirmaA/F015 süresi dolmuş, FirmaA/F018 geliş tarihi eksik, FirmaC/F019 8 gün olarak test edilir. Hatasız dosyadaki fatura takip listesine eklenmemelidir.

| Senaryo (sentetik) | Fatura | Beklenen | Tarayıcıda bulunan |
|---|---|---|---|
| 8 gün kalan | F001 / FirmaA | Süre devam ediyor, 8 gün | Süre devam ediyor, 8 gün |
| 4 gün kalan | F003 / FirmaC | Süre devam ediyor, 4 gün | Süre devam ediyor, 4 gün |
| 3 gün kalan | F005 / FirmaB | Süre yaklaşıyor, 3 gün | Süre yaklaşıyor, 3 gün |
| 1 gün kalan | F007 / FirmaC | Süre yaklaşıyor, 1 gün | Süre yaklaşıyor, 1 gün |
| Son gün (0) | F012 / FirmaA | Son gün, 0 gün | Son gün, 0 gün |
| Süre dolmuş (-1) | F015 / FirmaA | Süresi dolmuş, -1 gün | Süresi dolmuş, -1 gün |
| Geliş tarihi boş | F018 / FirmaA | Eksik tarih; hesaplanamaz | Eksik tarih; tarih tahmini yapılmadı |

Ana dosyada takip özeti 3 süre devam eden, 3 “3 gün ve altı” (son günü de içerir), 1 süresi dolmuş ve ayrıca 1 eksik geliş tarihidir. Açılır kutu ilk yüklemede kapalıdır. `faturalar-hatasiz-test.csv` ile 0 bulgulu sonuçta takip listesi boş kalır. Ana CSV'deki mevcut kontrol bulguları 16 olarak bulunmuştur; normal mükerrer, geçmişte ödenmiş eşleşmesi ve fiyat/vergi bulguları korunmuştur. Bu test tarihleri sentetiktir.
