# Tevkifat inceleme notu ve gereksinim izleri

## Belge durumu

Mevcut çalışma ağacında ve erişilebilen Git geçmişinde ayrı bir tevkifat araştırma raporu, dış kaynakça veya “kullanıcı hikâyeleri” başlıklı dosya bulunamadı. Bu nedenle burada önceki bir araştırma varmış gibi yeniden oluşturulmadı ve mevzuat kaynağı uydurulmadı. Bu not, projede gerçekten bulunan tevkifat varsayımlarını ve ilgili iş gereksinimlerinin izini bir arada tutar.

## Kodda bulunan tevkifat varsayımları

`fatura-kontrol.js` içindeki `TEVKIFAT_AYARLARI` ve `fiyatKontrolEt` uygulamasında şu proje varsayımları görülür:

- KDV dahil işlem bedeli 12.000 TL'yi aşınca tevkifat beklenir.
- Kara taşımacılığı için beklenen oran `0.2` (2/10) olarak tanımlıdır.
- Deniz ve hava taşımacılığı için beklenen oran `0` olarak tanımlıdır.
- Beklenen tevkifat tutarı, kontrol için hesaplanan KDV tutarının uygulanabilir oranla çarpılmasıyla bulunur.
- Oran ve tutar ayrı ayrı kontrol edilir; tutar toleransı 0,01 TL'dir.

Bunlar prototipte kodlanmış proje varsayımlarıdır. Bu not bunların yürürlükteki mevzuatın bütün durumlarına uygun olduğunu ileri sürmez. Güncel ve resmî bir mevzuat doğrulaması için kaynak bulunmadığından burada haricî hukuk kaynağı verilmemiştir.

## Kaynak envanteri

| Kaynak | Belgede doğrulanabilen içerik |
|---|---|
| [`fatura-kontrol.js`](../fatura-kontrol.js) | Eşik, taşıma türlerine göre oranlar, hesaplama ve tolerans uygulaması. |
| [`faturalar.csv`](../faturalar.csv) | Test girdileri. F007, F015 ve F019'da oran ve tutar hatası örnekleri bulunur. |
| [`karsilastirma.csv`](../karsilastirma.csv) | Firma ve taşıma türüne göre fiyat ve KDV oranı girdileri; tevkifat oranı kaynağı değildir. |
| [`beklenen-hatalar.md`](../beklenen-hatalar.md) | Test senaryoları ve F007/F015/F019 için beklenen tevkifat bulguları. |
| [`is-analizi.md`](is-analizi.md) | Paydaş beklentileri ve FR-07 tevkifat gereksinimi. |

Bu dosyaların hiçbiri dış mevzuat kaynağının bibliyografik kaydını içermiyor. Önceden hazırlanmış haricî kaynak listesi bulunamadı.

## Bulunan kullanıcı ihtiyacı ve gereksinim izleri

Depoda biçimsel user story kayıtları bulunmuyor. Aşağıdaki maddeler yeni hikâyeler olarak sunulmamıştır; iş analizi belgesindeki mevcut beklenti ve gereksinimlerin izidir:

| Mevcut kayıt | Tevkifat konusuyla ilişkisi |
|---|---|
| İş analizi, bölüm 5, madde 1 | Hatalı faturaların ödeme yapılmadan önce görüntülenmesi beklenir. |
| İş analizi, bölüm 5, madde 4 | Her faturadaki hata nedeninin ayrı ayrı gösterilmesi beklenir. |
| İş analizi, bölüm 5, madde 8 | Tespit edilen fazla ödemelerin hata türüne göre ayrılması beklenir. |
| FR-07 | Tevkifat bilgilerinin kontrol edilmesi gerekir. |
| FR-10 | Her hata için fatura numarası, kural, beklenen değer ve faturadaki değer gösterilmelidir. |
| FR-14 | Yüklenen faturalar üzerinden tespit edilen fazla ödeme hesaplanmalıdır. |

## Test verisi örnekleri

`beklenen-hatalar.md` içindeki örneklere göre F007 için KDV 3.960 TL, beklenen tevkifat oranı 0,2 ve tutarı 792 TL; CSV'deki oran 0,1 ve tutar 114 TL'dir. F015 ve F019 da oran ve tutar kontrolü için senaryo içerir. Bu tutarlar test verisidir; gerçek fatura veya mevzuat kaynağı değildir.
